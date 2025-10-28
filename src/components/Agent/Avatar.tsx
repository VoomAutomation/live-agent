import {
  useEffect,
  useRef,
  useState,
} from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { MathUtils } from 'three';
import { Canvas, useFrame, type CameraProps } from '@react-three/fiber';
import { useBlink } from './Avatar/hooks/useBlink';
import { useCenterModel } from './Avatar/hooks/useCenterModel';
import { useMorphBindings } from './Avatar/hooks/useMorphBindings';
import { Agent } from '@live-agent';

interface AvatarProps {
  modelUrl: string;
  targetInfluences?: Map<string, number>;
}

const LERP_SPEED = 0.2;


export function AvatarModel({
  modelUrl,
  targetInfluences,
}: AvatarProps): JSX.Element {
  const { scene, animations } = useGLTF(modelUrl);
  const { ref: group, actions } = useAnimations(animations);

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
    window.addEventListener('agent:avatar:animation', onAnimation as EventListener);
    return () =>
      window.removeEventListener('agent:avatar:animation', onAnimation as EventListener);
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

    const external = targetInfluences;
    const internal = internalInfluencesRef.current;

    // Iterate only over keys existing in the model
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
        MathUtils.degToRad(10),
        MathUtils.degToRad(20),
        MathUtils.degToRad(0),
      ]}
    >
      <primitive object={scene} />
    </group>
  );
}

function FadingMessage({
  children,
  durationMs = 5000,
}: {
  children: React.ReactNode;
  durationMs?: number;
}) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), durationMs);
    return () => clearTimeout(timer);
  }, [durationMs]);

  return (
    <div
      className={`transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"
        }`}
    >
      {children}
    </div>
  );
}

export default function ChatBubbles() {
  return (
    <>
      <Agent.Messages className="size-fit absolute left-0 top-0 z-50 p-4">
        {({ messages }) => {
          const lastAssistant = messages
            .filter((m) => m.role === "assistant")
            .pop();
          return lastAssistant ? (
            <FadingMessage key={lastAssistant.id} durationMs={5000}>
              <div className="rounded-2xl bg-blue-600 text-white px-4 py-2 shadow-lg max-w-[60ch]">
                AGENT: {lastAssistant.content}
              </div>
            </FadingMessage>
          ) : null;
        }}
      </Agent.Messages>

      <Agent.Messages className="size-fit absolute right-0 top-0 z-50 p-4">
        {({ messages }) => {
          const lastUser = messages
            .filter((m) => m.role !== "assistant")
            .pop();
          return lastUser ? (
            <FadingMessage key={lastUser.id} durationMs={5000}>
              <div className="rounded-2xl bg-gray-200 text-gray-900 px-4 py-2 shadow-lg max-w-[60ch]">
                {lastUser.role.toUpperCase()}: {lastUser.content}
              </div>
            </FadingMessage>
          ) : null;
        }}
      </Agent.Messages>
    </>
  );
}
export function Avatar() {
  const camera = {
    position: [0, 0, 10],
    fov: 15,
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
        <ambientLight {...ambientLightControls} />
        <directionalLight {...directionalLightControls} />
        {/* Omit targetInfluences to avoid creating a new Map() each render */}
        <AvatarModel modelUrl="/avatar-snow.glb" />
      </Canvas>
      <ChatBubbles />
    </div>
  );
}
