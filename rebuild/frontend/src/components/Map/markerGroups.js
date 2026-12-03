// Group in screen space so clustering follows the current zoom level.
export function groupMapPoints(points, { project, contains, zoom, cellSize = 56 }) {
  const buckets = new Map();
  for (const point of points) {
    if (!contains(point.latlng)) continue;
    const pixel = project(point.latlng);
    const key = zoom >= 18 ? `point:${point.id}`
      : `${point.kind}:${point.color}:${Math.floor(pixel.x / cellSize)}:${Math.floor(pixel.y / cellSize)}`;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(point);
  }
  return [...buckets.values()];
}
