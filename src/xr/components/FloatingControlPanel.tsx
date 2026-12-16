/**
 * FloatingControlPanel - Spatial UI for Quest XR Showroom
 *
 * Features:
 * - 3D positioned control panel in front of user
 * - Large buttons sized for controller/finger interaction
 * - Visual feedback on hover/selection
 * - Multiple sections: Animation, View, Lighting, Info
 */

import React, { memo, useCallback } from "react";
import { ViroUICard, ViroUIRow, ViroUIButton, ViroUIText } from "@reactvision/react-viro";
import { useQuestShowroomStore } from "../state/useQuestShowroomStore";
import { horizonLog } from "../utils/horizon";

interface FloatingControlPanelProps {
  position?: [number, number, number];
}

const FloatingControlPanelComponent: React.FC<FloatingControlPanelProps> = ({
  position = [0, 1, -2],
}) => {
  // Store selectors
  const isVisible = useQuestShowroomStore((state) => state.isControlPanelVisible);
  const animationState = useQuestShowroomStore((state) => state.animationState);
  const lightingMode = useQuestShowroomStore((state) => state.activeLightingMode);
  const isInfoVisible = useQuestShowroomStore((state) => state.isInfoPanelVisible);

  // Store actions
  const setAnimationState = useQuestShowroomStore((state) => state.setAnimationState);
  const setLightingMode = useQuestShowroomStore((state) => state.setLightingMode);
  const toggleInfoPanel = useQuestShowroomStore((state) => state.toggleInfoPanel);
  const resetModelTransform = useQuestShowroomStore((state) => state.resetModelTransform);
  const rotateModel = useQuestShowroomStore((state) => state.rotateModel);
  const scaleModel = useQuestShowroomStore((state) => state.scaleModel);

  // Button handlers with logging
  const handleAnimate = useCallback(() => {
    const nextState = animationState === "rotate" ? "idle" : "rotate";
    horizonLog("Animation button:", animationState, "→", nextState);
    setAnimationState(nextState);
  }, [animationState, setAnimationState]);

  const handleInspect = useCallback(() => {
    horizonLog("Inspect mode enabled");
    setAnimationState("inspect");
  }, [setAnimationState]);

  const handleReset = useCallback(() => {
    horizonLog("Reset model transform");
    resetModelTransform();
  }, [resetModelTransform]);

  const handleRotateLeft = useCallback(() => {
    rotateModel("y", -45);
  }, [rotateModel]);

  const handleRotateRight = useCallback(() => {
    rotateModel("y", 45);
  }, [rotateModel]);

  const handleScaleUp = useCallback(() => {
    scaleModel(1.2);
  }, [scaleModel]);

  const handleScaleDown = useCallback(() => {
    scaleModel(0.8);
  }, [scaleModel]);

  const handleToggleInfo = useCallback(() => {
    horizonLog("Toggle info panel");
    toggleInfoPanel();
  }, [toggleInfoPanel]);

  const handleLightingChange = useCallback(() => {
    const modes = ["studio", "dramatic", "ambient", "product"] as const;
    const currentIndex = modes.indexOf(lightingMode);
    const nextMode = modes[(currentIndex + 1) % modes.length];
    horizonLog("Lighting mode:", lightingMode, "→", nextMode);
    setLightingMode(nextMode);
  }, [lightingMode, setLightingMode]);

  if (!isVisible) return null;

  return (
    <ViroUICard position={position} width={1.66} movable resizable>
      <ViroUIText text="XR Showroom Controls" bold align="center" />
      <ViroUIRow>
        <ViroUIButton label={animationState === "rotate" ? "Stop" : "Rotate"} onPress={handleAnimate} />
        <ViroUIButton label="Inspect" tone={animationState === "inspect" ? "success" : "secondary"} onPress={handleInspect} />
        <ViroUIButton label="Reset" tone="secondary" onPress={handleReset} />
      </ViroUIRow>
      <ViroUIRow>
        <ViroUIButton label="Left" onPress={handleRotateLeft} />
        <ViroUIButton label="Right" onPress={handleRotateRight} />
        <ViroUIButton label="Smaller" onPress={handleScaleDown} />
        <ViroUIButton label="Larger" onPress={handleScaleUp} />
      </ViroUIRow>
      <ViroUIRow>
        <ViroUIButton label={`Light · ${lightingMode}`} onPress={handleLightingChange} />
        <ViroUIButton label={isInfoVisible ? "Hide info" : "Show info"} onPress={handleToggleInfo} />
      </ViroUIRow>
    </ViroUICard>
  );
};

export const FloatingControlPanel = memo(FloatingControlPanelComponent);
export default FloatingControlPanel;
