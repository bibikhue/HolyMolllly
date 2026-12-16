import { Component, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import PoseCharacter from "./PoseCharacter.jsx";
import useCharacterCamera from "./useCharacterCamera.js";
import "./home-character.css";

// Extend the view upward by half its height, preserving character size and feet.
const viewHalfHeight = 5.5 * Math.tan(35 * Math.PI / 360);
const viewLift = viewHalfHeight / 2;
const viewFov = 360 / Math.PI * Math.atan(1.5 * Math.tan(35 * Math.PI / 360));

class CharacterBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed
      ? <p className="home-character__loading" role="status">캐릭터를 표시할 수 없습니다. 페이지를 새로고침해 주세요.</p>
      : this.props.children;
  }
}

export default function HomeCharacter() {
  const { poseRef, videoRef } = useCharacterCamera();
  return (
    <section className="home-character" aria-label="동작을 따라 하는 3D 캐릭터">
      <video ref={videoRef} hidden muted playsInline aria-hidden="true" />
      <div className="home-character__stage">
        <CharacterBoundary>
          <Canvas camera={{ position: [-5.5 * Math.sin(40 * Math.PI / 180), viewLift, 5.5 * Math.cos(40 * Math.PI / 180)], fov: viewFov }} dpr={[1, 2]}
            aria-label="3D 캐릭터. 드래그하면 시점을 회전합니다."
            fallback={<p className="home-character__loading">3D를 지원하는 브라우저에서 열어 주세요.</p>}>
            <OrbitControls target={[0, viewLift, 0]} enablePan={false} enableZoom={false} rotateSpeed={0.6} />
            <ambientLight intensity={1.2} />
            <directionalLight position={[3, 5, 6]} intensity={1.5} />
            <Suspense fallback={null}>
              <PoseCharacter poseRef={poseRef} />
            </Suspense>
          </Canvas>
        </CharacterBoundary>
      </div>
    </section>
  );
}
