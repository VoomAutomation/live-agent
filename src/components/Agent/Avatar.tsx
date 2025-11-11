import {
  useEffect,
  useRef,
  useState,
} from 'react';
import { useGLTF, useAnimations, PerspectiveCamera, OrbitControls, CameraControls } from '@react-three/drei';
import { MathUtils, } from 'three';
import { Canvas, useFrame, useThree, type CameraProps } from '@react-three/fiber';
import { useBlink } from './Avatar/hooks/useBlink';
import { useCenterModel } from './Avatar/hooks/useCenterModel';
import { useMorphBindings } from './Avatar/hooks/useMorphBindings';
import ChatBubbles from './ChatBubbles';

interface AvatarProps {
  modelUrl: string;
}

const LERP_SPEED = 0.2;


export function AvatarModel({
  modelUrl,
}: AvatarProps) {
  const { scene, animations } = useGLTF(modelUrl);
  const { ref: group, actions } = useAnimations(animations);

  const targetInfluences = useRef<Map<string, number>>(new Map());

  // Compute centering offset once per scene (optionally per axis)
  const centeringOffset = useCenterModel(scene, { axis: 'all' });

  // Apply centering offset when it changes
  useEffect(() => {
    if (!group.current) return;
    group.current.position.set(centeringOffset.x, centeringOffset.y, centeringOffset.z);
  }, [centeringOffset, group]);

  const { availableMorphTargets, bindingsRef } = useMorphBindings(scene);

  // Internal map for autonomous influences (e.g., blinking)
  const internalInfluencesRef = useRef<Map<string, number>>(new Map());

  useBlink({
    availableMorphTargets,
    scene,
    targetInfluences: internalInfluencesRef.current,
  });

  // Animation handling
  const [animation, setAnimation] = useState('idle');
  const prevAnimationRef = useRef<string | null>(null);

  useEffect(() => {
    const onAnimation = (e: Event) => {
      const ce = e as CustomEvent<{ animation: string }>;
      setAnimation(ce.detail.animation);
    };
    const onViseme = (e: CustomEvent<string>) => {
      // this is intentional to allow more control on the applied morphs
      targetInfluences.current.clear()
      targetInfluences.current.set(`viseme_${e.detail}`, 1)
    }
    window.addEventListener('agent:avatar:animation', onAnimation as EventListener);
    window.addEventListener('agent:viseme', onViseme as EventListener);
    return () => {
      window.removeEventListener('agent:avatar:animation', onAnimation as EventListener)
      window.removeEventListener('agent:viseme', onViseme as EventListener)
    }
  }, []);

  useEffect(() => {
    if (!actions) return;

    const next = actions[animation];
    if (!next) return;

    const prevKey = prevAnimationRef.current;
    if (prevKey && actions[prevKey]) {
      actions[prevKey]!.fadeOut(0.5);
    }

    next.reset().fadeIn(0.5).play();
    prevAnimationRef.current = animation;

    return () => {
      next.fadeOut(0.5);
    };
  }, [animation, actions]);

  useFrame((_, delta) => {
    // Frame-rate–independent smoothing factor
    const alpha = 1 - Math.pow(1 - LERP_SPEED, delta * 60);

    const external = targetInfluences.current;
    const internal = internalInfluencesRef.current;

    // Iterate only over keys existing in the model
    // We are setting all the morph targets to 0 except the active ones.
    for (const [key, targets] of bindingsRef.current) {
      const targetValueRaw =
        (external && external.get(key)) ?? internal.get(key) ?? 0;

      const targetValue = MathUtils.clamp(targetValueRaw, 0, 1);

      for (const { mesh, index } of targets) {
        if (!mesh.morphTargetInfluences) continue;
        const current = mesh.morphTargetInfluences[index] ?? 0;
        mesh.morphTargetInfluences[index] = MathUtils.lerp(
          current,
          targetValue,
          alpha
        );
      }
    }
  });

  return (
    <group
      ref={group}
      rotation={[
        MathUtils.degToRad(0),
        MathUtils.degToRad(0),
        MathUtils.degToRad(0),
      ]}
    >
      <primitive object={scene} />
    </group>
  );
}

function CameraController() {
  const { camera } = useThree();
  
  useEffect(() => {
    camera.lookAt(0, 0.85, 0);  // Look at point (x, y, z)
  }, [camera]);
  
  return null;
}

export function Avatar() {
  const camera = {
    position: [0, 0, 5],
    fov: 4,
    near: 0.1,
    far: 1000.0,
  } satisfies CameraProps;

  const ambientLightControls = {
    intensity: 1.6,
    color: '#ffffff',
  };

  const directionalLightControls = {
    intensity: 3.2,
    color: '#ffffff',
    position: [-1.5, 10.0, 5.0] as [number, number, number],
    castShadow: true,
    'shadow-mapSize-width': 1024,
    'shadow-mapSize-height': 1024,
  };

  return (
    <div className="size-full relative">
      <Canvas camera={camera} shadows>
        <CameraController />
        <ambientLight {...ambientLightControls} />
        <directionalLight {...directionalLightControls} />
        <AvatarModel modelUrl="/avatar-real.glb" />
      </Canvas>
    </div>
  );
}
