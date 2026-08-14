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

function Floor({ position, size, color = "#161a23" }) {
    return (
        <mesh position={position} receiveShadow>
            <boxGeometry args={[size[0], 0.12, size[1]]} />
            <meshStandardMaterial color={color} roughness={0.9} />
        </mesh>
    );
}

function Sofa({ position, rotation }) {
    return (
        <group position={position} rotation={rotation}>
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

function CoffeeTable({ position, rotation }) {
    return (
        <group position={position} rotation={rotation}>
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

function Bed({ position, rotation }) {
    return (
        <group position={position} rotation={rotation}>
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

function KitchenCounter({ position, rotation }) {
    return (
        <group position={position} rotation={rotation}>
            <mesh castShadow>
                <boxGeometry args={[2.0, 1.1, 0.6]} />
                <meshStandardMaterial color="#3d4654" />
            </mesh>

            <mesh position={[0, 0.58, 0]}>
                <boxGeometry args={[2.1, 0.12, 0.66]} />
                <meshStandardMaterial color="#9198a3" />
            </mesh>
        </group>
    );
}

function Toilet({ position, rotation }) {
    return (
        <group position={position} rotation={rotation}>
            {/* Bowl */}
            <mesh castShadow position={[0, 0.25, 0]}>
                <boxGeometry args={[0.5, 0.5, 0.7]} />
                <meshStandardMaterial color="#e5e8ed" />
            </mesh>
            {/* Tank */}
            <mesh castShadow position={[0, 0.65, -0.25]}>
                <boxGeometry args={[0.5, 0.5, 0.25]} />
                <meshStandardMaterial color="#e5e8ed" />
            </mesh>
        </group>
    );
}

function BathroomSink({ position, rotation }) {
    return (
        <group position={position} rotation={rotation}>
            <mesh castShadow position={[0, 0.5, 0]}>
                <boxGeometry args={[0.5, 1.0, 0.5]} />
                <meshStandardMaterial color="#3d4654" />
            </mesh>
            <mesh position={[0, 0.52, 0]}>
                <boxGeometry args={[0.54, 0.08, 0.54]} />
                <meshStandardMaterial color="#e5e8ed" />
            </mesh>
        </group>
    );
}

function DiningTable({ position, rotation }) {
    return (
        <group position={position} rotation={rotation}>
            <mesh castShadow position={[0, 0.45, 0]}>
                <boxGeometry args={[1.2, 0.1, 0.8]} />
                <meshStandardMaterial color="#8b7660" />
            </mesh>
            <mesh position={[-0.5, 0.2, -0.3]}>
                <boxGeometry args={[0.08, 0.4, 0.08]} />
                <meshStandardMaterial color="#5b4637" />
            </mesh>
            <mesh position={[0.5, 0.2, -0.3]}>
                <boxGeometry args={[0.08, 0.4, 0.08]} />
                <meshStandardMaterial color="#5b4637" />
            </mesh>
            <mesh position={[-0.5, 0.2, 0.3]}>
                <boxGeometry args={[0.08, 0.4, 0.08]} />
                <meshStandardMaterial color="#5b4637" />
            </mesh>
            <mesh position={[0.5, 0.2, 0.3]}>
                <boxGeometry args={[0.08, 0.4, 0.08]} />
                <meshStandardMaterial color="#5b4637" />
            </mesh>
        </group>
    );
}

function WashingMachine({ position, rotation, isOn, onClick }) {
    return (
        <group
            position={position}
            rotation={rotation}
            onClick={(event) => {
                event.stopPropagation();
                onClick();
            }}
        >
            <mesh castShadow position={[0, 0.5, 0]}>
                <boxGeometry args={[0.7, 1.0, 0.7]} />
                <meshStandardMaterial color="#e5e8ed" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.5, 0.36]}>
                <cylinderGeometry args={[0.22, 0.22, 0.05, 16]} rotation={[Math.PI / 2, 0, 0]} />
                <meshStandardMaterial
                    color={isOn ? "#65d69a" : "#10131a"}
                    emissive={isOn ? "#2a8f5b" : "#000000"}
                    emissiveIntensity={isOn ? 1.5 : 0}
                />
            </mesh>
        </group>
    );
}

function TV({ position, rotation, isOn, onClick }) {
    return (
        <group
            position={position}
            rotation={rotation}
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

function Fan({ position, isOn, onClick }) {
    const rotation = useMemo(
        () => (isOn ? [0.1, 0.4, 0.05] : [0, 0, 0]),
        [isOn]
    );

    return (
        <group
            position={position}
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

function WallSwitch({ position, rotation = [0, 0, 0], label, isOn, onClick }) {
    return (
        <group
            position={position}
            rotation={rotation}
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
            <mesh position={[0, 0.1, 0]}>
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
                position={[0, 0.32, 0]}
                fontSize={0.13}
                color={active ? "#8ff0bb" : "#6e7785"}
                anchorX="center"
                rotation={[-Math.PI / 2, 0, 0]}
            >
                PIR · {label}
            </Text>
        </group>
    );
}

function FrontDoor({ position, isOpen }) {
    return (
        <group
            position={position}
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

function SecurityBeacon({ position, status }) {
    const danger =
        status === "HIGH RISK" || status === "CRITICAL";

    return (
        <group position={position}>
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
            {/* Living / Dining */}
            <Floor position={[3.5, 0, -0.25]} size={[5, 5.5]} />
            {/* Balcony */}
            <Floor position={[3.5, 0, -4]} size={[5, 2]} color="#1d222e" />
            {/* Bedroom */}
            <Floor position={[-1.5, 0, -3.25]} size={[5, 3.5]} />
            {/* Bath & WC */}
            <Floor position={[-2.75, 0, 0.5]} size={[2.5, 4]} color="#11151d" />
            {/* Kitchen */}
            <Floor position={[-0.25, 0, 1.25]} size={[2.5, 2.5]} />
            {/* Passage */}
            <Floor position={[-0.25, 0, -0.75]} size={[2.5, 1.5]} />

            {/* OUTER WALLS - open front and roof for dollhouse view */}
            <Wall position={[-4, 1.5, -1.25]} scale={[0.15, 3, 7.5]} />
            <Wall position={[6, 1.5, -1.25]} scale={[0.15, 3, 7.5]} />
            <Wall position={[1, 1.5, 2.5]} scale={[10, 3, 0.15]} />
            <Wall position={[1, 1.5, -5]} scale={[10, 3, 0.15]} />

            {/* ROOM DIVIDERS */}
            {/* Bedroom - Living / Balcony */}
            <Wall position={[1, 1.5, -3.25]} scale={[0.15, 3, 3.5]} />
            {/* Bedroom - Bath / Passage */}
            <Wall position={[-1.5, 1.5, -1.5]} scale={[5, 3, 0.15]} />
            {/* Bath - WC */}
            <Wall position={[-2.75, 1.5, 0.5]} scale={[2.5, 3, 0.15]} />
            {/* Bath/WC - Passage/Kitchen */}
            <Wall position={[-1.5, 1.5, 0.5]} scale={[0.15, 3, 4]} />
            {/* Passage - Kitchen */}
            <Wall position={[-0.25, 1.5, 0]} scale={[2.5, 3, 0.15]} />
            {/* Kitchen - Living (leaves 1.5 opening for passage at Z = -1.5 to 0) */}
            <Wall position={[1, 1.5, 1.25]} scale={[0.15, 3, 2.5]} />

            {/* ROOM LABELS */}
            <RoomLabel position={[3.5, 0.08, -0.25]}>
                LIVING / DINING
            </RoomLabel>

            <RoomLabel position={[-1.5, 0.08, -3.25]}>
                BEDROOM
            </RoomLabel>

            <RoomLabel position={[-0.25, 0.08, 1.25]}>
                KITCHEN
            </RoomLabel>

            <RoomLabel position={[-2.75, 0.08, 1.5]}>
                WC
            </RoomLabel>

            <RoomLabel position={[-2.75, 0.08, -0.5]}>
                BATH
            </RoomLabel>

            <RoomLabel position={[3.5, 0.08, -4]}>
                BALCONY
            </RoomLabel>

            {/* FURNITURE */}
            {/* Sofa along the right wall facing left */}
            <Sofa position={[5.2, 0.55, 0.5]} rotation={[0, -Math.PI / 2, 0]} />
            <CoffeeTable position={[4.0, 0.3, 0.5]} rotation={[0, -Math.PI / 2, 0]} />
            
            {/* Bed in bedroom headboard against left wall facing right */}
            <Bed position={[-2.5, 0.45, -3.25]} rotation={[0, Math.PI / 2, 0]} />
            
            {/* Kitchen counter along left kitchen wall */}
            <KitchenCounter position={[-1.2, 0.55, 1.25]} rotation={[0, Math.PI / 2, 0]} />
            
            {/* Toilet in WC */}
            <Toilet position={[-3.5, 0, 1.5]} rotation={[0, Math.PI / 2, 0]} />
            
            {/* Bathroom sink in Bath */}
            <BathroomSink position={[-3.5, 0, -0.5]} rotation={[0, Math.PI / 2, 0]} />
            
            {/* Dining table in Living/Dining area */}
            <DiningTable position={[2.5, 0, 1.5]} rotation={[0, 0, 0]} />
            
            {/* Washing machine on Balcony */}
            <WashingMachine
                position={[5.4, 0, -4.0]}
                rotation={[0, -Math.PI / 2, 0]}
                isOn={devices.washer}
                onClick={() => toggleDevice("washer")}
            />

            {/* DEVICES */}
            <TV
                position={[0.9, 1.5, -3.25]}
                rotation={[0, Math.PI, 0]}
                isOn={devices.tv}
                onClick={() => toggleDevice("tv")}
            />

            <Fan
                position={[3.5, 2.85, -0.25]}
                isOn={devices.fan}
                onClick={() => toggleDevice("fan")}
            />

            <LightFixture
                position={[3.5, 2.75, -0.25]}
                isOn={devices.livingLight}
                onClick={() => toggleDevice("livingLight")}
            />

            <LightFixture
                position={[-1.5, 2.75, -3.25]}
                isOn={devices.bedroomLight}
                onClick={() => toggleDevice("bedroomLight")}
            />

            <LightFixture
                position={[-0.25, 2.75, 1.25]}
                isOn={devices.kitchenLight}
                onClick={() => toggleDevice("kitchenLight")}
            />

            {/* ACTIVE SECURITY SYSTEM INTEGRATION */}
            <FrontDoor
                position={[3.5, 1.35, 2.42]}
                isOpen={security?.doorOpen}
            />

            <SecurityBeacon
                position={[3.5, 2.75, 2.15]}
                status={security?.status}
            />

            <MotionZone
                position={[3.5, 0.05, -0.25]}
                active={security?.activeZones?.living}
                label="LIVING"
            />

            <MotionZone
                position={[-1.5, 0.05, -3.25]}
                active={security?.activeZones?.bedroom}
                label="BEDROOM"
            />

            <MotionZone
                position={[-0.25, 0.05, 1.25]}
                active={security?.activeZones?.kitchen}
                label="KITCHEN"
            />

            {/* CLICKABLE WALL SWITCHES */}
            <WallSwitch
                position={[5.9, 1.3, 1.6]}
                rotation={[0, -Math.PI / 2, 0]}
                label="LIGHT"
                isOn={devices.livingLight}
                onClick={() => toggleDevice("livingLight")}
            />

            <WallSwitch
                position={[5.9, 1.3, 1.0]}
                rotation={[0, -Math.PI / 2, 0]}
                label="FAN"
                isOn={devices.fan}
                onClick={() => toggleDevice("fan")}
            />

            <WallSwitch
                position={[-3.9, 1.3, -3.25]}
                rotation={[0, Math.PI / 2, 0]}
                label="LIGHT"
                isOn={devices.bedroomLight}
                onClick={() => toggleDevice("bedroomLight")}
            />
        </group>
    );
}