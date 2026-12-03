import { useCallback, useEffect, useRef, useState } from "react";
import { getCurrentLocation } from "./currentLocation.js";

export default function useCurrentLocation() {
  const [location, setLocation] = useState(null);
  const requestVersion = useRef(0);

  useEffect(() => {
    let active = true;
    const version = ++requestVersion.current;
    getCurrentLocation().then((position) => {
      if (active && version === requestVersion.current) setLocation(position);
    }).catch(() => {
      // Maps use their Busan fallback when location is unavailable or denied.
    });
    return () => { active = false; };
  }, []);

  const requestLocation = useCallback(async () => {
    const version = ++requestVersion.current;
    const position = await getCurrentLocation({ refresh: true });
    if (version === requestVersion.current) setLocation(position);
    return position;
  }, []);

  return { location, requestLocation };
}
