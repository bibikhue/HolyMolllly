import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { AnimationMixer, Box3, Euler, LoadingManager, LoopOnce, MathUtils, Quaternion, Vector3 } from "three";
import { FBXLoader } from "three/addons/loaders/FBXLoader.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { prepareCharacterClips } from "./characterAnimations.js";

function configureRunningLoader(loader) {
  // The FBX references an extensionless image at the creator's machine path.
  // Keep FBX's native UV orientation and resolve that image locally.
  loader.manager = new LoadingManager().setURLModifier(url =>
    /(?:^|[/\\])image_0$/i.test(url)
      ? import.meta.env.BASE_URL + "three/character-base-color.png" : url);
}

// Mirror the user's movement to the front-facing character, as in the reference.
const limbs = [
  ["RightArm", 11, 13], ["RightForeArm", 13, 15],
  ["LeftArm", 12, 14], ["LeftForeArm", 14, 16],
  ["RightUpLeg", 23, 25], ["RightLeg", 25, 27],
  ["LeftUpLeg", 24, 26], ["LeftLeg", 26, 28],
];
const screenAxis = new Vector3(0, 0, 1);
const bodyBones = ["Hips", "Spine", "Spine1", "Spine2", "Neck", "Head"];

function bodyRotation(left, right, pitch, aspect) {
  const width = Math.max((left.x - right.x) * aspect, 0.01);
  return new Quaternion().setFromEuler(new Euler(
    MathUtils.clamp(pitch, -0.4, 0.4),
    MathUtils.clamp(Math.atan2(right.z - left.z, width), -0.85, 0.85),
    MathUtils.clamp(Math.atan2(left.y - right.y, width), -0.55, 0.55),
    "YXZ",
  ));
}

function readBody(pose) {
  const points = pose.world ?? pose.joints;
  const aspect = pose.world ? 1 : pose.aspect;
  const visible = (...ids) => ids.every(id => points[id]?.visibility >= 0.5);
  const hips = new Quaternion();
  if (visible(23, 24)) hips.copy(bodyRotation(points[23], points[24], 0, aspect));
  const chest = hips.clone();
  if (visible(11, 12)) {
    let pitch = 0;
    if (visible(23, 24)) {
      const depth = points[23].z + points[24].z - points[11].z - points[12].z;
      const height = points[23].y + points[24].y - points[11].y - points[12].y;
      pitch = Math.atan2(depth, height);
    }
    chest.copy(bodyRotation(points[11], points[12], pitch, aspect));
  }
  const head = chest.clone();
  if (visible(0, 7, 8)) {
    const [nose, left, right] = [points[0], points[7], points[8]];
    const depth = pose.world ? (left.z + right.z) / 2 - nose.z : 0.06;
    const pitch = Math.atan2(nose.y - (left.y + right.y) / 2, Math.max(depth, 0.03));
    head.copy(bodyRotation(left, right, pitch, aspect));
  }
  return [hips, hips.clone().slerp(chest, 1 / 3), hips.clone().slerp(chest, 2 / 3),
    chest, chest.clone().slerp(head, 0.4), head];
}

export default function PoseCharacter({ poseRef }) {
  const [source, jumpSource] = useLoader(FBXLoader, [
    import.meta.env.BASE_URL + "Running.fbx",
    import.meta.env.BASE_URL + "Jumping.fbx",
  ], configureRunningLoader);
  const { gl } = useThree();
  const { scene, mixer, action, jumpAction, offset, scale } = useMemo(() => {
    const scene = clone(source);
    scene.traverse(node => {
      if (!node.isMesh) return;
      // Avoid sharing mutable materials with the loader's cached model.
      node.material = node.material.clone();
      if (node.material.map) node.material.map.anisotropy = gl.capabilities.getMaxAnisotropy();
    });
    const { running, jumping } = prepareCharacterClips(source.animations[0], jumpSource.animations[0]);
    const mixer = new AnimationMixer(scene);
    const action = mixer.clipAction(running);
    const jumpAction = mixer.clipAction(jumping).setLoop(LoopOnce, 1);
    jumpAction.clampWhenFinished = true;
    // Frame the running pose, whose center differs from the FBX bind pose.
    action.play();
    mixer.update(0);
    scene.updateMatrixWorld(true);
    scene.traverse(node => { if (node.isSkinnedMesh) node.computeBoundingBox(); });
    const bounds = new Box3().setFromObject(scene);
    const center = bounds.getCenter(new Vector3());
    const scale = 2 / bounds.getSize(new Vector3()).y;
    action.stop();
    return { scene, mixer, action, jumpAction, scale,
      offset: center.multiplyScalar(-1).toArray() };
  }, [source, jumpSource, gl]);
  const model = useRef(null);
  const jump = useRef({ waiting: 6, active: false });
  const rig = useRef([]);
  const body = useRef([]);

  useLayoutEffect(() => {
    const root = model.current;
    root.updateWorldMatrix(true, true);
    body.current = bodyBones.map(name => {
      const bone = root.getObjectByName("mixamorig" + name);
      return { bone, rest: bone.getWorldQuaternion(new Quaternion()), inverse: new Quaternion() };
    });
    rig.current = limbs.map(([name, start, end]) => {
      const bone = root.getObjectByName("mixamorig" + name);
      const direction = bone.children[0].position.clone().transformDirection(bone.matrixWorld);
      return { bone, start, end,
        restAngle: Math.atan2(direction.y, direction.x),
        restRotation: bone.getWorldQuaternion(new Quaternion()),
        target: new Quaternion(), parentInverse: new Quaternion() };
    });
  }, [scene]);

  useEffect(() => () => {
    mixer.stopAllAction();
    mixer.uncacheRoot(scene);
    scene.traverse(node => { if (node.isMesh) node.material.dispose(); });
  }, [mixer, scene]);

  useFrame((_, delta) => {
    const live = poseRef.current;
    const step = Math.min(delta, 0.05);
    if (!live?.joints || performance.now() - live.timestamp >= 750) {
      const state = jump.current;
      if (!state.active) {
        if (!action.isRunning()) action.reset().play();
        state.waiting -= step;
        if (state.waiting <= 0) {
          state.active = true;
          jumpAction.reset().play().crossFadeFrom(action, 0.15, false);
        }
      }
      mixer.update(step);
      if (state.active) {
        // Blend back during the end of the landing, before the clip holds.
        if (jumpAction.time >= jumpAction.getClip().duration - 0.18) {
          action.reset().play().crossFadeFrom(jumpAction, 0.18, false);
          state.active = false;
          state.waiting = MathUtils.randFloat(6, 12);
        }
      }
      return;
    }
    // Camera tracking takes over without adding an automatic jump to the pose.
    jump.current.active = false;
    jump.current.waiting = 6;
    mixer.stopAllAction();
    const pose = live;
    const smoothing = 1 - Math.exp(-18 * delta);
    const rotations = readBody(pose);
    body.current.forEach(({ bone, rest, inverse }, index) => {
      bone.parent.getWorldQuaternion(inverse).invert();
      bone.quaternion.slerp(rotations[index].multiply(rest).premultiply(inverse), smoothing);
    });
    for (const { bone, start, end, restAngle, restRotation, target, parentInverse } of rig.current) {
      const a = pose.joints[start];
      const b = pose.joints[end];
      if (!a || !b || a.visibility < 0.5 || b.visibility < 0.5) continue;
      const angle = Math.atan2(a.y - b.y, (a.x - b.x) * pose.aspect);
      bone.parent.getWorldQuaternion(parentInverse).invert();
      target.setFromAxisAngle(screenAxis, angle - restAngle);
      target.multiply(restRotation).premultiply(parentInverse);
      bone.quaternion.slerp(target, smoothing);
    }
  });

  return <group scale={scale}><group position={offset}>
    <primitive ref={model} object={scene} dispose={null} />
  </group></group>;
}
