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

  useEffect(() => {
    targetPosition.current = [...cameraViews[activeRoom].position];
    targetLookAt.current = [...cameraViews[activeRoom].target];
  }, [activeRoom]);

  useFrame(() => {
    // Smoothly move camera
    camera.position.x +=
      (targetPosition.current[0] - camera.position.x) * 0.05;

    camera.position.y +=
      (targetPosition.current[1] - camera.position.y) * 0.05;

    camera.position.z +=
      (targetPosition.current[2] - camera.position.z) * 0.05;

    // Smoothly move OrbitControls target
    if (controlsRef.current) {
      controlsRef.current.target.x +=
        (targetLookAt.current[0] - controlsRef.current.target.x) * 0.05;

      controlsRef.current.target.y +=
        (targetLookAt.current[1] - controlsRef.current.target.y) * 0.05;

      controlsRef.current.target.z +=
        (targetLookAt.current[2] - controlsRef.current.target.z) * 0.05;

      controlsRef.current.update();
    }
  });

  return null;
}