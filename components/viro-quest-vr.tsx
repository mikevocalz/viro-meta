/**
 * VRQuestScene — root component mounted by VRActivity on Quest.
 * Registered in index.js as "VRQuestScene".
 * Launch: NativeModules.VRLauncher.launchVRScene()
 * Exit:   NativeModules.VRLauncher.exitVRScene()
 */

import {
  Viro3DObject,
  ViroAmbientLight,
  ViroAnimations,
  ViroBox,
  ViroDirectionalLight,
  ViroMaterials,
  ViroNode,
  ViroScene,
  ViroText,
  ViroVRSceneNavigator,
  ViroUICard, ViroUIButton, ViroUIRow, ViroUIText, exitVRScene, VRModuleOpenXR,
} from '@reactvision/react-viro';
import { useCallback, useRef } from 'react';
import { findNodeHandle, StyleSheet, Vibration } from 'react-native';
import { useVRSceneStore } from '@/store/vr-scene-store';

// ── Animations ────────────────────────────────────────────────────────────────
ViroAnimations.registerAnimations({
  spinY:     { properties: { rotateY: '+=360' }, duration: 5000, easing: 'Linear' },
  pulseUp:   { properties: { scaleX: 1.12, scaleY: 1.12, scaleZ: 1.12 }, duration: 800, easing: 'EaseInEaseOut' },
  pulseDown: { properties: { scaleX: 1.0,  scaleY: 1.0,  scaleZ: 1.0  }, duration: 800, easing: 'EaseInEaseOut' },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pulseLoop: [['pulseUp', 'pulseDown']] as any,

});

// ── Materials ─────────────────────────────────────────────────────────────────
ViroMaterials.createMaterials({
  groundRing:        { diffuseColor: '#1E1B4B', lightingModel: 'Constant' },
});

// ── Shared text styles ────────────────────────────────────────────────────────
/* eslint-disable @typescript-eslint/no-explicit-any */
const labelStyle: any = { fontFamily: 'Arial', fontSize: 20, color: '#FFFFFF', textAlign: 'center', textAlignVertical: 'center' };
const dimStyle:   any = { fontFamily: 'Arial', fontSize: 14, color: '#64748B', textAlign: 'center', textAlignVertical: 'center' };
/* eslint-enable @typescript-eslint/no-explicit-any */

function press(action: () => void) {
  return () => {
    Vibration.vibrate(30);
    action();
  };
}

// ── ShowroomScene ─────────────────────────────────────────────────────────────
type ShowroomProps = {
  sceneNavigator: unknown;
  onTogglePassthrough: () => void;
  onRecenter: () => void;
};

function ShowroomScene({ onTogglePassthrough, onRecenter }: ShowroomProps) {
  const { mode, scale, passthrough, setMode, scaleUp, scaleDown, reset } =
    useVRSceneStore();

  const exitVR = useCallback(() => {
    void exitVRScene().catch((err) => console.warn('Could not return to the panel', err));
  }, []);

  return (
    <ViroScene>
      <ViroAmbientLight color="#8899CC" intensity={180} />
      <ViroDirectionalLight color="#FFFFFF" direction={[0.2, -1, -0.5]} intensity={400} />
      <ViroDirectionalLight color="#4466FF" direction={[-1, 0, 0.5]}    intensity={120} />

      {/* ── Hero GLB model (center) ── */}
      <ViroNode
        position={[0, 0.15, -2.5]}
        scale={[scale, scale, scale]}
        animation={{ name: 'spinY', run: mode === 'rotate', loop: true }}
      >
        <ViroNode animation={{ name: 'pulseLoop', run: mode === 'pulse', loop: true }}>
          {/* eslint-disable-next-line @typescript-eslint/no-require-imports */}
          <Viro3DObject
            source={require('@/assets/models/demo.glb')}
            type="GLB"
            animation={{ name: 'Take 001', run: mode === 'idle', loop: true }}
          />
        </ViroNode>
      </ViroNode>
      <ViroText text="DEMO  GLB  MODEL" position={[0, 0.88, -2.5]} scale={[0.33, 0.33, 0.33]} style={labelStyle} />
      <ViroText text={`${mode.toUpperCase()}  ×${scale.toFixed(2)}`} position={[0, 0.66, -2.5]} scale={[0.21, 0.21, 0.21]} style={dimStyle} />
      <ViroBox  position={[0, -0.62, -2.5]} scale={[1.3, 0.012, 1.3]} materials={['groundRing']} />

      {/* ── Kenney character (left) — animation driven by showroom mode ── */}
      {/* eslint-disable-next-line @typescript-eslint/no-require-imports */}
      <Viro3DObject
        source={require('@/assets/models/character-male-d.glb')}
        type="GLB"
        position={[-1.6, -0.62, -2.5]}
        scale={[4.5, 4.5, 4.5]}
        rotation={[0, 180, 0]}
        animation={{
          name: mode === 'rotate' ? 'walk' : mode === 'pulse' ? 'emote-yes' : 'idle',
          run: true,
          loop: true,
        }}
      />
      <ViroText text="MINI CHARACTER" position={[-1.6, 1.10, -2.5]} scale={[0.30, 0.30, 0.30]} style={labelStyle} />
      <ViroText
        text={mode === 'rotate' ? 'WALK' : mode === 'pulse' ? 'EMOTE YES' : 'IDLE'}
        position={[-1.6, 0.88, -2.5]} scale={[0.20, 0.20, 0.20]} style={dimStyle}
      />
      <ViroBox position={[-1.6, -0.625, -2.5]} scale={[1.1, 0.01, 1.1]} materials={['groundRing']} />

      <ViroUICard position={[0, -0.70, -1.60]} width={1.67} movable resizable>
        <ViroUIText text="Showroom controls" align="center" bold />
        <ViroUIRow>
          <ViroUIButton label="Rotate" onPress={press(() => setMode('rotate'))} />
          <ViroUIButton label="Stop" tone="secondary" onPress={press(() => setMode('idle'))} />
          <ViroUIButton label="Pulse" onPress={press(() => setMode('pulse'))} />
        </ViroUIRow>
        <ViroUIRow>
          <ViroUIButton label="Scale +" onPress={press(scaleUp)} />
          <ViroUIButton label="Reset" tone="secondary" onPress={press(reset)} />
          <ViroUIButton label="Scale −" onPress={press(scaleDown)} />
        </ViroUIRow>
        <ViroUIRow>
          <ViroUIButton label="Passthrough" width={0.62} tone={passthrough ? 'success' : 'secondary'} onPress={press(onTogglePassthrough)} />
          <ViroUIButton label="Recenter" onPress={press(onRecenter)} />
          <ViroUIButton label="Exit VR" tone="danger" onPress={press(exitVR)} />
        </ViroUIRow>
        <ViroUIText text="Point and press the trigger or pinch to interact" align="center" />
      </ViroUICard>
    </ViroScene>
  );
}

// ── VRQuestScene (AppRegistry root) ──────────────────────────────────────────
export default function VRQuestScene() {
  const { passthrough, togglePassthrough } = useVRSceneStore();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const navRef = useRef<any>(null);

  const recenter = useCallback(() => {
    try {
      const tag = findNodeHandle(navRef.current);
      if (tag != null) VRModuleOpenXR?.recenterTracking?.(tag);
    } catch {
      // viewTag unavailable on this build — silent fail
    }
  }, []);

  return (
    <ViroVRSceneNavigator
      ref={navRef}
      vrModeEnabled
      passthroughEnabled={passthrough}
      handTrackingEnabled
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      initialScene={{
        scene: ShowroomScene,
        passProps: { onTogglePassthrough: togglePassthrough, onRecenter: recenter },
      } as any}
      style={StyleSheet.absoluteFill}
    />
  );
}
