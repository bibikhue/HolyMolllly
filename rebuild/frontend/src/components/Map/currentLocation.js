let initialRequest;

export function getCurrentLocation({ refresh = false } = {}) {
  // Share the initial request, including React StrictMode's repeated mount effect.
  if (!refresh && initialRequest) return initialRequest;
  initialRequest = new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject({ code: 2, message: "이 브라우저에서는 위치 기능을 사용할 수 없습니다." });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve({ latitude: coords.latitude, longitude: coords.longitude, accuracy: coords.accuracy }),
      reject,
      { enableHighAccuracy: refresh, timeout: refresh ? 15000 : 7000, maximumAge: refresh ? 0 : 60000 },
    );
  });
  return initialRequest;
}
