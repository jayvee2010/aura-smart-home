import { useMemo } from "react";
import { Text } from "@react-three/drei";

function RoomLabel({ position, children }) {
    return (
        <Text
            position={position}
            rotation={[-Math.PI / 2, 0, 0]}
            fontSize={0.42}
            color="#8d96a6"
            anchorX="center"
            anchorY="middle"
        >
            {children}
        </Text>
    );
}

function Wall({ position, scale }) {
    return (
        <mesh position={position} castShadow receiveShadow>
            <boxGeometry args={scale} />
            <meshStandardMaterial color="#242936" roughness={0.8} />
        </mesh>
    );
}

function Floor({ position, size }) {
    return (
        <mesh position={position} receiveShadow>
            <boxGeometry args={[size[0], 0.12, size[1]]} />
            <meshStandardMaterial color="#161a23" roughness={0.9} />
        </mesh>
    );
}

function Sofa() {
    return (
        <group position={[-2.1, 0.55, 0.6]}>
            <mesh castShadow>
                <boxGeometry args={[1.6, 0.55, 0.75]} />
                <meshStandardMaterial color="#555d6c" />
            </mesh>

            <mesh position={[0, 0.48, -0.23]} castShadow>
                <boxGeometry args={[1.6, 0.5, 0.18]} />
                <meshStandardMaterial color="#626b7b" />
            </mesh>
        </group>
    );
}

function CoffeeTable() {
    return (
        <group position={[-0.8, 0.3, 0.8]}>
            <mesh castShadow>
                <boxGeometry args={[1.2, 0.16, 0.65]} />
                <meshStandardMaterial color="#8b7660" />
            </mesh>

            <mesh position={[0, -0.23, 0]}>
                <boxGeometry args={[0.08, 0.5, 0.08]} />
                <meshStandardMaterial color="#5b4637" />
            </mesh>
        </group>
    );
}

function Bed() {
    return (
        <group position={[2.25, 0.45, 1.4]}>
            <mesh castShadow>
                <boxGeometry args={[1.55, 0.45, 2.2]} />
                <meshStandardMaterial color="#485363" />
            </mesh>

            <mesh position={[0, 0.3, 0.62]} castShadow>
                <boxGeometry args={[1.45, 0.18, 0.65]} />
                <meshStandardMaterial color="#d2d7df" />
            </mesh>

            <mesh position={[0, 0.85, -0.85]} castShadow>
                <boxGeometry args={[1.55, 0.8, 0.15]} />
                <meshStandardMaterial color="#596474" />
            </mesh>
        </group>
    );
}

function KitchenCounter() {
    return (
        <group position={[0.1, 0.55, -2.6]}>
            <mesh castShadow>
                <boxGeometry args={[3.3, 1.1, 0.65]} />
                <meshStandardMaterial color="#3d4654" />
            </mesh>

            <mesh position={[0, 0.58, 0]}>
                <boxGeometry args={[3.4, 0.12, 0.72]} />
                <meshStandardMaterial color="#9198a3" />
            </mesh>
        </group>
    );
}

function TV({ isOn, onClick }) {
    return (
        <group
            position={[-3.1, 1.5, 0.1]}
            onClick={(event) => {
                event.stopPropagation();
                onClick();
            }}
        >
            <mesh castShadow>
                <boxGeometry args={[0.12, 1.25, 2]} />
                <meshStandardMaterial color="#10131a" />
            </mesh>

            <mesh position={[0.07, 0, 0]}>
                <boxGeometry args={[0.03, 1.05, 1.75]} />
                <meshStandardMaterial
                    color={isOn ? "#6f8cae" : "#171b24"}
                    emissive={isOn ? "#315a83" : "#000000"}
                    emissiveIntensity={isOn ? 1.2 : 0}
                />
            </mesh>
        </group>
    );
}

function Fan({ isOn, onClick }) {
    const rotation = useMemo(
        () => (isOn ? [0.1, 0.4, 0.05] : [0, 0, 0]),
        [isOn]
    );

    return (
        <group
            position={[-0.3, 2.85, 0.4]}
            rotation={rotation}
            onClick={(event) => {
                event.stopPropagation();
                onClick();
            }}
        >
            <mesh castShadow>
                <cylinderGeometry args={[0.12, 0.12, 0.35]} />
                <meshStandardMaterial color="#727b88" />
            </mesh>

            <mesh rotation={[0, Math.PI / 2, 0]} castShadow>
                <boxGeometry args={[3, 0.08, 0.25]} />
                <meshStandardMaterial color="#657080" />
            </mesh>

            <mesh rotation={[0, Math.PI / 2, Math.PI / 2]} castShadow>
                <boxGeometry args={[3, 0.08, 0.25]} />
                <meshStandardMaterial color="#657080" />
            </mesh>
        </group>
    );
}

function LightFixture({ position, isOn, onClick }) {
    return (
        <group
            position={position}
            onClick={(event) => {
                event.stopPropagation();
                onClick();
            }}
        >
            <mesh>
                <sphereGeometry args={[0.18, 24, 24]} />
                <meshStandardMaterial
                    color={isOn ? "#fff3c4" : "#505661"}
                    emissive={isOn ? "#ffd76a" : "#000000"}
                    emissiveIntensity={isOn ? 2.5 : 0}
                />
            </mesh>

            {isOn && (
                <pointLight
                    intensity={2.2}
                    distance={5}
                    color="#ffd98a"
                    castShadow
                />
            )}
        </group>
    );
}

function WallSwitch({ position, label, isOn, onClick }) {
    return (
        <group
            position={position}
            onClick={(event) => {
                event.stopPropagation();
                onClick();
            }}
        >
            <mesh castShadow>
                <boxGeometry args={[0.38, 0.48, 0.08]} />
                <meshStandardMaterial color="#e5e8ed" />
            </mesh>

            <mesh position={[0, 0, 0.055]}>
                <boxGeometry args={[0.16, 0.26, 0.04]} />
                <meshStandardMaterial
                    color={isOn ? "#65d69a" : "#353b47"}
                    emissive={isOn ? "#2a8f5b" : "#000000"}
                    emissiveIntensity={isOn ? 1 : 0}
                />
            </mesh>

            <Text
                position={[0, -0.42, 0.06]}
                fontSize={0.13}
                color="#aab2bf"
                anchorX="center"
            >
                {label}
            </Text>
        </group>
    );
}
function MotionZone({ position, active, label }) {
    return (
        <group position={position}>
            {/* PIR sensor */}
            <mesh>
                <boxGeometry args={[0.28, 0.18, 0.18]} />
                <meshStandardMaterial
                    color={active ? "#65d69a" : "#38404d"}
                    emissive={active ? "#2a8f5b" : "#000000"}
                    emissiveIntensity={active ? 2 : 0}
                />
            </mesh>

            {/* Detection area */}
            {active && (
                <mesh position={[0, 0.01, 0]}>
                    <cylinderGeometry args={[1.1, 1.1, 0.015, 32]} />
                    <meshStandardMaterial
                        color="#65d69a"
                        transparent
                        opacity={0.18}
                        emissive="#2a8f5b"
                        emissiveIntensity={1}
                    />
                </mesh>
            )}

            <Text
                position={[0, 0.22, 0]}
                fontSize={0.13}
                color={active ? "#8ff0bb" : "#6e7785"}
                anchorX="center"
            >
                PIR · {label}
            </Text>
        </group>
    );
}
function FrontDoor({ isOpen }) {
    return (
        <group
            position={[-0.3, 1.35, 2.42]}
            rotation={[0, isOpen ? -Math.PI / 2.4 : 0, 0]}
        >
            <mesh position={[0.7, 0, 0]} castShadow>
                <boxGeometry args={[1.4, 2.7, 0.12]} />
                <meshStandardMaterial color="#70594a" />
            </mesh>

            <mesh position={[1.25, 0, 0.08]}>
                <sphereGeometry args={[0.06, 16, 16]} />
                <meshStandardMaterial
                    color="#d4b06a"
                    metalness={0.8}
                    roughness={0.25}
                />
            </mesh>
        </group>
    );
}
function SecurityBeacon({ status }) {
    const danger =
        status === "HIGH RISK" || status === "CRITICAL";

    return (
        <group position={[0, 2.75, 2.15]}>
            <mesh>
                <cylinderGeometry args={[0.13, 0.13, 0.15, 24]} />
                <meshStandardMaterial
                    color={danger ? "#e34d4d" : "#39414e"}
                    emissive={danger ? "#a00000" : "#000000"}
                    emissiveIntensity={danger ? 2 : 0}
                />
            </mesh>

            {danger && (
                <pointLight
                    color="#ff3030"
                    intensity={3}
                    distance={6}
                />
            )}
        </group>
    );
}

export default function House({ devices, security, toggleDevice }) {
    return (
        <group>
            {/* FLOORS */}
            <Floor position={[-1.5, 0, 0]} size={[5, 5]} />
            <Floor position={[3.5, 0, 0]} size={[5, 5]} />
            <Floor position={[1, 0, -3.8]} size={[5, 2.5]} />

            {/* OUTER WALLS - open front and roof for dollhouse view */}
            <Wall position={[-4, 1.5, 0]} scale={[0.15, 3, 5]} />
            <Wall position={[6, 1.5, 0]} scale={[0.15, 3, 5]} />
            <Wall position={[1, 1.5, 2.5]} scale={[10, 3, 0.15]} />
            <Wall position={[1, 1.5, -5]} scale={[10, 3, 0.15]} />

            {/* ROOM DIVIDERS */}
            <Wall position={[1, 1.5, 0.8]} scale={[0.15, 3, 3.4]} />
            <Wall position={[1, 1.5, -2.5]} scale={[10, 3, 0.15]} />

            {/* ROOM LABELS */}
            <RoomLabel position={[-1.5, 0.08, -1]}>
                LIVING ROOM
            </RoomLabel>

            <RoomLabel position={[3.5, 0.08, -1]}>
                BEDROOM
            </RoomLabel>

            <RoomLabel position={[1, 0.08, -3.8]}>
                KITCHEN
            </RoomLabel>

            {/* FURNITURE */}
            <Sofa />
            <CoffeeTable />
            <Bed />
            <KitchenCounter />

            {/* DEVICES */}
            <TV
                isOn={devices.tv}
                onClick={() => toggleDevice("tv")}
            />

            <Fan
                isOn={devices.fan}
                onClick={() => toggleDevice("fan")}
            />

            <LightFixture
                position={[-1.5, 2.75, -0.5]}
                isOn={devices.livingLight}
                onClick={() => toggleDevice("livingLight")}
            />

            <LightFixture
                position={[3.5, 2.75, -0.5]}
                isOn={devices.bedroomLight}
                onClick={() => toggleDevice("bedroomLight")}
            />

            <LightFixture
                position={[1, 2.75, -3.8]}
                isOn={devices.kitchenLight}
                onClick={() => toggleDevice("kitchenLight")}
            />

            {/* CLICKABLE WALL SWITCHES */}
            <WallSwitch
                position={[-3.88, 1.3, 1.6]}
                label="LIGHT"
                isOn={devices.livingLight}
                onClick={() => toggleDevice("livingLight")}
            />

            <WallSwitch
                position={[-3.88, 1.3, 1.05]}
                label="FAN"
                isOn={devices.fan}
                onClick={() => toggleDevice("fan")}
            />

            <WallSwitch
                position={[5.88, 1.3, 1.6]}
                label="LIGHT"
                isOn={devices.bedroomLight}
                onClick={() => toggleDevice("bedroomLight")}
            />
        </group>
    );
}