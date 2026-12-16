// Original: webapp-3d / ThreeAdvancedPage / 21_pose_estimation.jsx.
// Used while the camera is off, starting, or cannot see a person.
export function demoPose(time) {
  const joints = [];
  const tilt = Math.sin(time / 800);
  const turn = Math.sin(time / 1050);
  joints[0] = { x: 0.5 + tilt * 0.04 - turn * 0.02, y: 0.16 + turn * 0.014, visibility: 1 };
  for (const side of [-1, 1]) {
    const offset = side === -1 ? 1 : 0;
    const wave = Math.sin(time / 500) * side;
    const point = (x, y) => ({ x: 0.5 + side * x, y, visibility: 1 });
    joints[7 + offset] = point(0.05, 0.16 + side * tilt * 0.023);
    joints[3 + offset * 3] = point(0.023, 0.13 + side * tilt * 0.011);
    joints[11 + offset] = point(0.08, 0.26 + side * tilt * 0.02);
    for (const index of [7 + offset, 3 + offset * 3, 11 + offset]) {
      joints[index].x += tilt * 0.04;
      joints[index].z = -side * turn * 0.025;
    }
    joints[13 + offset] = point(0.18, 0.31 + wave * 0.07);
    joints[15 + offset] = point(0.2 + 0.07 * Math.cos(time / 500), 0.18 + wave * 0.07);
    joints[23 + offset] = point(0.06, 0.55 - side * tilt * 0.01);
    joints[23 + offset].z = side * turn * 0.012;
    joints[25 + offset] = point(0.08, 0.73);
    joints[27 + offset] = point(0.1, 0.91);
  }
  return { joints, aspect: 640 / 480 };
}
