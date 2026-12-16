import { useEffect, useRef } from "react";

export default function useCharacterCamera() {
  const poseRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    let stream;
    let worker;
    let timer;
    let watchdog;
    let stopped = false;
    let lastTime = -1;

    function stop() {
      if (stopped) return;
      stopped = true;
      clearTimeout(timer);
      clearTimeout(watchdog);
      worker?.terminate();
      stream?.getTracks().forEach(track => track.stop());
      video.pause();
      video.srcObject = null;
      poseRef.current = null;
    }

    function armWatchdog() {
      clearTimeout(watchdog);
      watchdog = setTimeout(stop, 30000);
    }

    async function capture() {
      if (stopped) return;
      if (document.hidden || video.readyState < 2 || video.currentTime === lastTime) {
        timer = setTimeout(capture, 100);
        return;
      }
      lastTime = video.currentTime;
      try {
        const frame = await createImageBitmap(video);
        if (stopped) { frame.close(); return; }
        armWatchdog();
        worker.postMessage({ frame, timestamp: performance.now() }, [frame]);
      } catch {
        stop();
      }
    }

    async function start() {
      if (!navigator.mediaDevices?.getUserMedia) {
        stop();
        return;
      }
      try {
        const input = await navigator.mediaDevices.getUserMedia({
          audio: false, video: { facingMode: "user", width: 640, height: 480 },
        });
        // Permission may resolve after the user has left Home.
        if (stopped) { input.getTracks().forEach(track => track.stop()); return; }
        stream = input;
        stream.getVideoTracks()[0].onended = stop;
        video.srcObject = stream;
        await video.play();
        if (stopped) return;
        worker = new Worker(new URL("./pose.worker.js", import.meta.url), { type: "module" });
        worker.onerror = stop;
        worker.onmessage = ({ data }) => {
          if (stopped) return;
          clearTimeout(watchdog);
          if (data.failed) { stop(); return; }
          if (!data.ready) {
            poseRef.current = {
              joints: data.joints, world: data.world,
              aspect: video.videoWidth / video.videoHeight, timestamp: performance.now(),
            };
          }
          timer = setTimeout(capture, 65);
        };
        armWatchdog();
        worker.postMessage({ model: new URL(import.meta.env.BASE_URL + "three/pose_landmarker_lite.task", document.baseURI).href });
      } catch {
        stop();
      }
    }

    timer = setTimeout(start, 0);
    return () => stop();
  }, []);

  return { poseRef, videoRef };
}
