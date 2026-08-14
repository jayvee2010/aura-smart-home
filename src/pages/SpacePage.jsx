import { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  PerspectiveCamera,
  Environment,
} from "@react-three/drei";

import House from "../components/House";
import CameraController from "../components/CameraController";

function SpacePage({ devices, security, toggleDevice }) {
  const [activeRoom, setActiveRoom] = useState("OVERVIEW");
  const controlsRef = useRef();

  const activeDevices = Object.values(devices).filter(Boolean).length;

  const rooms = [
    "OVERVIEW",
    "LIVING",
    "BEDROOM",
    "KITCHEN",
  ];

  return (
    <div className="space-page">
      <div className="space-topbar">
        <div>
          <div className="eyebrow">SPATIAL DIGITAL TWIN</div>

          <h1>Your home, made interactive.</h1>

          <p>
            Explore every room, zoom into your home and control
            connected devices directly inside the digital twin.
          </p>
        </div>

        <div className="space-stats">
          <div>
            <span>{activeDevices}</span>
            <small>ACTIVE</small>
          </div>

          <div>
            <span>{security.mode}</span>
            <small>SECURITY</small>
          </div>
        </div>
      </div>

      <div className="room-navigation">
        <span className="room-nav-label">
          SPATIAL VIEW
        </span>

        <div className="room-buttons">
          {rooms.map((room) => (
            <button
              key={room}
              className={
                activeRoom === room ? "room-active" : ""
              }
              onClick={() => setActiveRoom(room)}
            >
              {room}
            </button>
          ))}
        </div>

        <div className="current-room">
          VIEWING: {activeRoom}
        </div>
      </div>

      <div className="scene-shell">
        <div className="scene-instructions">
          <span>DRAG</span> ROTATE
          <span>SCROLL</span> ZOOM
          <span>CLICK</span> CONTROL
        </div>

        <Canvas shadows>
          <PerspectiveCamera
            makeDefault
            position={[11, 10, 13]}
            fov={42}
          />

          <ambientLight intensity={1.4} />

          <directionalLight
            position={[6, 10, 7]}
            intensity={2}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />

          <House
            devices={devices}
            security={security}
            toggleDevice={toggleDevice}
          />

          <Environment preset="city" />

          <CameraController
            activeRoom={activeRoom}
            controlsRef={controlsRef}
          />

          <OrbitControls
            ref={controlsRef}
            enablePan={true}
            enableZoom={true}
            minDistance={5}
            maxDistance={22}
            maxPolarAngle={Math.PI / 2.05}
            target={[1, 1, -1]}
          />
        </Canvas>

        <div className="space-legend">
          <div>
            <span className="legend-light active"></span>
            DEVICE ON
          </div>

          <div>
            <span className="legend-light"></span>
            DEVICE OFF
          </div>

          <div>
            CLICK LIGHTS / TV / FAN / SWITCHES
          </div>
        </div>
      </div>
    </div>
  );
}

export default SpacePage;