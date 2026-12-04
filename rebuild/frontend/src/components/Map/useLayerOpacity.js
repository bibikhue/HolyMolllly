import { useEffect, useRef } from "react";

export default function useLayerOpacity(mapInstance, layers, routeLayers, densityLayers, opacity) {
  const originalStyles = useRef(new WeakMap());

  useEffect(() => {
    const map = mapInstance.current;
    if (!map) return;
    let frame;
    const originals = originalStyles.current;
    const applied = new WeakSet();
    const apply = (layer) => {
      if (!layer) return;
      if (layer.eachLayer) {
        layer.eachLayer(apply);
        return;
      }
      if (applied.has(layer)) return;
      applied.add(layer);
      if (!originals.has(layer)) originals.set(layer, {
        opacity: layer.options?.opacity ?? 1,
        fillOpacity: layer.options?.fillOpacity ?? 1,
      });
      const base = originals.get(layer);
      if (layer.setStyle) layer.setStyle({ opacity: base.opacity * opacity, fillOpacity: base.fillOpacity * opacity });
      else if (layer.setOpacity) layer.setOpacity(base.opacity * opacity);
    };
    const update = () => {
      Object.values(layers.current).forEach(apply);
      routeLayers.current.forEach(apply);
      densityLayers.current.forEach(apply);
    };
    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    // New bus clusters and toggled layers must inherit the current slider setting.
    map.on("layeradd", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      map.off("layeradd", scheduleUpdate);
    };
  }, [mapInstance, layers, routeLayers, densityLayers, opacity]);
}
