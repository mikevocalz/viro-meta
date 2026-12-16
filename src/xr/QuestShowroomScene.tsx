/**
 * QuestShowroomScene - Main VR Scene for the XR Product Showroom
 *
 * This is the primary scene component that renders when the user enters VR mode.
 * It includes:
 * - GLB model on pedestal
 * - Professional lighting rig
 * - Floating control panel
 * - Info panel
 * - Horizon OS optimizations
 */

import React, { useEffect } from "react";
import {
  ViroScene,
  ViroSphere,
  ViroMaterials,
  ViroCamera,
} from "@reactvision/react-viro";
import { ModelPedestal } from "./components/ModelPedestal";
import { LightingRig } from "./components/LightingRig";
import { FloatingControlPanel } from "./components/FloatingControlPanel";
import { InfoPanel } from "./components/InfoPanel";
import { horizonLog, getDeviceContext } from "./utils/horizon";

ViroMaterials.createMaterials({
  showroomStudio: { lightingModel: "Constant", diffuseColor: "#0A0A0F" },
});

interface QuestShowroomSceneProps {
  // Optional model source override
  modelSource?: string | number;
}

export function QuestShowroomScene({ modelSource }: QuestShowroomSceneProps) {
  // Log device context on mount
  useEffect(() => {
    const device = getDeviceContext();
    horizonLog("QuestShowroomScene mounted:", device);

    // Warn if not on Quest
    if (!device.isQuest) {
      console.warn(
        "[QuestShowroom] Not running on Quest hardware. VR features may be limited.",
      );
    }
  }, []);

  return (
    <ViroScene>
      {/* Camera setup - comfortable viewing position */}
      <ViroCamera position={[0, 0, 0]} rotation={[0, 0, 0]} active />

      <ViroSphere radius={30} facesOutward={false} materials={["showroomStudio"]} />

      {/* Professional Lighting */}
      <LightingRig />

      {/* GLB Model on Pedestal */}
      <ModelPedestal modelSource={modelSource} position={[0, -0.5, -3]} />

      {/* Spatial Control Panel */}
      <FloatingControlPanel position={[0, 1.2, -2.5]} />

      {/* Info Panel */}
      <InfoPanel position={[2, 0.5, -3]} />
    </ViroScene>
  );
}

export default QuestShowroomScene;
