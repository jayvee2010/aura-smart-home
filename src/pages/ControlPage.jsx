function DeviceToggle({ icon, name, room, deviceKey, isOn, toggleDevice }) {
  return (
    <div className={`device-card ${isOn ? "device-on" : ""}`}>
      <div className="device-card-top">
        <div className="device-icon">{icon}</div>

        <div className="device-info">
          <h3>{name}</h3>
          <p>{room}</p>
        </div>

        <div className={`device-state ${isOn ? "on" : ""}`}>
          <span className="state-dot"></span>
          {isOn ? "ON" : "OFF"}
        </div>
      </div>

      <div className="device-card-bottom">
        <span>{isOn ? "Currently active" : "Currently inactive"}</span>

        <button
          className={`power-toggle ${isOn ? "active" : ""}`}
          onClick={() => toggleDevice(deviceKey)}
          aria-label={`Toggle ${name}`}
        >
          <span></span>
        </button>
      </div>
    </div>
  );
}

function ControlPage({ devices, toggleDevice }) {
  const totalOn = Object.values(devices).filter(Boolean).length;

  return (
    <div className="control-page">
      <section className="page-heading">
        <div>
          <div className="eyebrow">HOME CONTROL</div>
          <h1>Everything, at your command.</h1>
          <p>
            Control your connected home from one place.
          </p>
        </div>

        <div className="home-summary">
          <div className="summary-number">{totalOn}</div>
          <div>
            <strong>Devices active</strong>
            <span>of {Object.keys(devices).length} connected devices</span>
          </div>
        </div>
      </section>

      <section className="control-section">
        <div className="section-heading">
          <div>
            <span className="section-number">01</span>
            <h2>Living Room</h2>
          </div>
          <span className="room-status">2 DEVICES</span>
        </div>

        <div className="device-grid">
          <DeviceToggle
            icon="✦"
            name="Main Light"
            room="Living Room"
            deviceKey="livingLight"
            isOn={devices.livingLight}
            toggleDevice={toggleDevice}
          />

          <DeviceToggle
            icon="◌"
            name="Ceiling Fan"
            room="Living Room"
            deviceKey="fan"
            isOn={devices.fan}
            toggleDevice={toggleDevice}
          />

          <DeviceToggle
            icon="▣"
            name="Television"
            room="Living Room"
            deviceKey="tv"
            isOn={devices.tv}
            toggleDevice={toggleDevice}
          />
        </div>
      </section>

      <section className="control-section">
        <div className="section-heading">
          <div>
            <span className="section-number">02</span>
            <h2>Bedroom</h2>
          </div>
          <span className="room-status">1 DEVICE</span>
        </div>

        <div className="device-grid">
          <DeviceToggle
            icon="✦"
            name="Bedroom Light"
            room="Bedroom"
            deviceKey="bedroomLight"
            isOn={devices.bedroomLight}
            toggleDevice={toggleDevice}
          />
        </div>
      </section>

      <section className="control-section">
        <div className="section-heading">
          <div>
            <span className="section-number">03</span>
            <h2>Utility</h2>
          </div>
          <span className="room-status">2 DEVICES</span>
        </div>

        <div className="device-grid">
          <DeviceToggle
            icon="✦"
            name="Kitchen Light"
            room="Kitchen"
            deviceKey="kitchenLight"
            isOn={devices.kitchenLight}
            toggleDevice={toggleDevice}
          />

          <DeviceToggle
            icon="◉"
            name="Washer"
            room="Utility"
            deviceKey="washer"
            isOn={devices.washer}
            toggleDevice={toggleDevice}
          />
        </div>
      </section>
    </div>
  );
}

export default ControlPage;