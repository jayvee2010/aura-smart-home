/* eslint-disable react-hooks/immutability */
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";

const cameraViews = {
  OVERVIEW: {
    position: [11, 10, 13],
    target: [1, 1, -1],
  },

  LIVING: {
    position: [8.5, 5, 4.5],
    target: [3.5, 1, -0.25],
  },

  BEDROOM: {
    position: [3.5, 5, 1.5],
    target: [-1.5, 1, -3.25],
  },

  KITCHEN: {
    position: [4.5, 5, 5.5],
    target: [-0.25, 1, 1.25],
  },
};

export default function CameraController({ activeRoom, controlsRef }) {
  const { camera } = useThree();

  const targetPosition = useRef([...cameraViews.OVERVIEW.position]);
  const targetLookAt = useRef([...cameraViews.OVERVIEW.target]);
  const isTransitioning = useRef(false);

  useEffect(() => {
    targetPosition.current = [...cameraViews[activeRoom].position];
    targetLookAt.current = [...cameraViews[activeRoom].target];
    isTransitioning.current = true;
  }, [activeRoom]);

  useFrame(() => {
    if (!isTransitioning.current) return;

    // Smoothly move camera
    const dx = targetPosition.current[0] - camera.position.x;
    const dy = targetPosition.current[1] - camera.position.y;
    const dz = targetPosition.current[2] - camera.position.z;

    camera.position.x += dx * 0.05;
    camera.position.y += dy * 0.05;
    camera.position.z += dz * 0.05;

    // Smoothly move OrbitControls target
    if (controlsRef.current) {
      const tx = targetLookAt.current[0] - controlsRef.current.target.x;
      const ty = targetLookAt.current[1] - controlsRef.current.target.y;
      const tz = targetLookAt.current[2] - controlsRef.current.target.z;

      controlsRef.current.target.x += tx * 0.05;
      controlsRef.current.target.y += ty * 0.05;
      controlsRef.current.target.z += tz * 0.05;

      controlsRef.current.update();

      // Check if both position and target are close to destination
      const posDistSq = dx * dx + dy * dy + dz * dz;
      const targetDistSq = tx * tx + ty * ty + tz * tz;

      if (posDistSq < 0.001 && targetDistSq < 0.001) {
        camera.position.set(...targetPosition.current);
        controlsRef.current.target.set(...targetLookAt.current);
        controlsRef.current.update();
        isTransitioning.current = false;
      }
    }
  });

  return null;
}