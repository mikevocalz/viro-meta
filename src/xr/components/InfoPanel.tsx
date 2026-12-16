/**
 * InfoPanel - Spatial information display for Quest XR Showroom
 *
 * Shows product details, controls help, and app info
 */

import React, { memo } from "react";
import { ViroUICard, ViroUIText } from "@reactvision/react-viro";
import { useQuestShowroomStore } from "../state/useQuestShowroomStore";

interface InfoPanelProps {
  position?: [number, number, number];
}

const InfoPanelComponent: React.FC<InfoPanelProps> = ({
  position = [1.5, 0, -2],
}) => {
  const isVisible = useQuestShowroomStore((state) => state.isInfoPanelVisible);

  if (!isVisible) return null;

  return (
    <ViroUICard position={position} width={1.35} movable resizable billboard="y">
      <ViroUIText text="XR Product Showroom" bold />
      <ViroUIText text="Premium Headset · Quest Pro Edition" />
      <ViroUIText text="Controls" bold />
      <ViroUIText text="Select with the trigger, A button or a pinch." />
      <ViroUIText text="Use the thumbstick to navigate." />
      <ViroUIText text="Powered by React Native and Viro" />
    </ViroUICard>
  );
};

export const InfoPanel = memo(InfoPanelComponent);
export default InfoPanel;
