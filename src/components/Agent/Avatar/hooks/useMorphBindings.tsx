import {
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
} from 'react';
import { Mesh, type Group } from 'three';


type MorphBinding = { mesh: Mesh; index: number };
type MorphBindings = Map<string, MorphBinding[]>;

export function useMorphBindings(
  scene: Group | undefined
): {
  availableMorphTargets: string[];
  bindingsRef: MutableRefObject<MorphBindings>;
} {
  const bindingsRef = useRef<MorphBindings>(new Map());
  const [availableMorphTargets, setAvailableMorphTargets] = useState<
    string[]
  >([]);

  useEffect(() => {
    if (!scene) return;

    const bindings: MorphBindings = new Map();
    const available = new Set<string>();

    scene.traverse((obj) => {
      const mesh = obj as Mesh;
      if (!mesh.isMesh || !mesh.morphTargetDictionary) return;

      const dict = mesh.morphTargetDictionary;
      for (const key of Object.keys(dict)) {
        available.add(key);
        const index = dict[key];
        if (!bindings.has(key)) bindings.set(key, []);
        bindings.get(key)!.push({ mesh, index });
      }
    });

    bindingsRef.current = bindings;
    setAvailableMorphTargets([...available]);
  }, [scene]);

  return { availableMorphTargets, bindingsRef };
}
