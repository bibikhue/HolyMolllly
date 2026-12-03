import { useEffect, useRef } from "react";
import addCurrentLocationControl from "./CurrentLocationControl.js";

export default function useMapLocation(mapInstance, location, requestLocation) {
  const control = useRef(null);

  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;
    const currentControl = addCurrentLocationControl(map, { autoLocate: false, requestLocation });
    control.current = currentControl;
    return () => {
      currentControl.remove();
      control.current = null;
    };
  }, [mapInstance, requestLocation]);

  useEffect(() => {
    if (location) control.current?.setLocation(location);
  }, [location]);
}
