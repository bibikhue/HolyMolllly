import { PoseLandmarker } from "@mediapipe/tasks-vision";
import wasmLoaderPath from "@mediapipe/tasks-vision/vision_wasm_module_internal.js?url";
import wasmBinaryPath from "@mediapipe/tasks-vision/vision_wasm_module_internal.wasm?url";

let detector;

self.onmessage = async ({ data }) => {
  const { model, frame, timestamp } = data;
  try {
    if (model) {
      detector = await PoseLandmarker.createFromOptions(
        { wasmLoaderPath, wasmBinaryPath },
        { baseOptions: { modelAssetPath: model }, runningMode: "VIDEO", numPoses: 1 },
      );
      self.postMessage({ ready: true });
      return;
    }
    const result = detector.detectForVideo(frame, timestamp);
    self.postMessage({ joints: result.landmarks[0], world: result.worldLandmarks[0] });
  } catch {
    self.postMessage({ failed: true });
  } finally {
    frame?.close();
  }
};
