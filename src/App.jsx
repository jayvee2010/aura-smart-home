import { useState } from "react";
import "./App.css";
import SpacePage from "./pages/SpacePage";
import ControlPage from "./pages/ControlPage";
import SecurityPage from "./pages/SecurityPage";

function App() {
  // Which section of AURA is currently open?
  const [activePage, setActivePage] = useState("SPACE");

  // ONE central source of truth for all devices
  const [devices, setDevices] = useState({
    livingLight: false,
    bedroomLight: false,
    kitchenLight: false,
    fan: false,
    tv: false,
    washer: false,
  });

  // Security state
  const [security, setSecurity] = useState({
    mode: "HOME",
    doorOpen: false,
    score: 0,
    status: "NORMAL",
    events: [],
    activeZones: {
      living: false,
      bedroom: false,
      kitchen: false,
    },
  });

  // This function will eventually also send commands to the ESP32
  function toggleDevice(deviceName) {
    setDevices((previousDevices) => ({
      ...previousDevices,
      [deviceName]: !previousDevices[deviceName],
    }));

    // Later:
    // sendCommandToESP32(deviceName, newState)
  }

  function changeDeviceState(deviceName, newState) {
    setDevices((previousDevices) => ({
      ...previousDevices,
      [deviceName]: newState,
    }));
  }

  function renderPage() {
    switch (activePage) {
      case "CONTROL":
        return (
          <ControlPage
            devices={devices}
            toggleDevice={toggleDevice}
          />
        );

      case "SECURITY":
        return (
          <SecurityPage
            security={security}
            setSecurity={setSecurity}
          />
        );

      case "SPACE":
      default:
        return (
          <SpacePage
            devices={devices}
            security={security}
            toggleDevice={toggleDevice}
            changeDeviceState={changeDeviceState}
          />
        );
    }
  }

  return (
    <div className="aura-app">
      <header className="app-header">
        <div className="brand">
          <div className="brand-name">AURA</div>
          <div className="brand-subtitle">
            INTELLIGENT SPATIAL HOME OS
          </div>
        </div>

        <nav className="main-navigation">
          <button
            className={activePage === "SPACE" ? "nav-active" : ""}
            onClick={() => setActivePage("SPACE")}
          >
            SPACE
          </button>

          <button
            className={activePage === "CONTROL" ? "nav-active" : ""}
            onClick={() => setActivePage("CONTROL")}
          >
            CONTROL
          </button>

          <button
            className={activePage === "SECURITY" ? "nav-active" : ""}
            onClick={() => setActivePage("SECURITY")}
          >
            SECURITY
          </button>
        </nav>

        <div className="system-status">
          <span className="live-dot"></span>
          SYSTEM ONLINE
        </div>
      </header>

      <main className="app-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;