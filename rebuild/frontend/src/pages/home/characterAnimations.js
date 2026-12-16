export function prepareCharacterClips(runningSource, jumpingSource) {
  const running = runningSource.clone();
  const jumping = jumpingSource.clone();
  running.name = "running";
  jumping.name = "jumping";
  const runningHips = running.tracks.find(track => track.name.endsWith("Hips.position"));
  const [x, groundY, z] = runningHips.values;

  for (const clip of [running, jumping]) {
    const hips = clip.tracks.find(track => track.name.endsWith("Hips.position"));
    const initialY = hips.values[1];
    for (let i = 0; i < hips.values.length; i += 3) {
      // Both actions share a ground position and stay inside the side gutter.
      hips.values[i] = x;
      hips.values[i + 2] = z;
      if (clip === jumping) {
        const rise = hips.values[i + 1] - initialY;
        // Keep the original crouch/landing; amplify only upward travel.
        hips.values[i + 1] = groundY + (rise > 0 ? rise * 2.5 : rise);
      }
    }
  }
  return { running, jumping };
}
