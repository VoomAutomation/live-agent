import { useEffect, useState } from 'react';
import { Box3, Vector3, type Group } from 'three';

interface UseCenterModelOptions {
  axis?: 'all' | 'vertical' | 'horizontal';
}

/**
 * Computes an offset to center the given scene around the origin.
 * Returns a stable Vector3 instance that updates when the scene or axis changes.
 */
export function useCenterModel(
  scene: Group | undefined,
  options?: UseCenterModelOptions
): Vector3 {
  const [offset, setOffset] = useState<Vector3>(() => new Vector3(0, 0, 0));
  const { axis = 'all' } = options ?? {};

  useEffect(() => {
    if (!scene) return;

    const box = new Box3().setFromObject(scene);
    const center = box.getCenter(new Vector3());

    const finalOffset = center.clone().negate();

    if (axis === 'vertical') {
      finalOffset.x = 0;
      finalOffset.z = 0;
    } else if (axis === 'horizontal') {
      finalOffset.y = 0;
    }

    setOffset(finalOffset);
  }, [scene, axis]);

  return offset;
}
