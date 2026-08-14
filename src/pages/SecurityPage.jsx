import { processAuraEvent } from "../utils/auraEngine";

function SecurityPage({ security, setSecurity }) {
  function addEvent(event) {
    if (event.type === "MODE_CHANGE") {
      setSecurity((previous) => {
        const updatedMode = event.mode;

        const result = processAuraEvent(
          {
            ...previous,
            mode: updatedMode,
          },
          event
        );

        return {
          ...previous,
          mode: updatedMode,
          score: result.score,
          status: result.status,
          events: result.events,
        };
      });

      return;
    }

    setSecurity((previous) => {
      const result = processAuraEvent(previous, event);

      return {
        ...previous,
        score: result.score,
        status: result.status,
        events: result.events,
        activeZones: {
          ...previous.activeZones,
          ...(event.type === "MOTION"
            ? {
                [event.zone.toLowerCase()]: true,
              }
            : {}),
        },
        doorOpen:
          event.type === "DOOR_OPEN"
            ? true
            : event.type === "DOOR_CLOSED"
            ? false
            : previous.doorOpen,
      };
    });
  }

  function resetZones() {
    setSecurity((previous) => ({
      ...previous,
      activeZones: {
        living: false,
        bedroom: false,
        kitchen: false,
      },
    }));
  }

  const statusClass =
    security.status === "NORMAL"
      ? "status-normal"
      : security.status === "SUSPICIOUS"
      ? "status-suspicious"
      : security.status === "HIGH RISK"
      ? "status-high"
      : "status-critical";

  return (
    <div className="security-page">
      <section className="security-header">
        <div>
          <div className="eyebrow">AURA SECURITY INTELLIGENCE</div>
          <h1>The house knows when something is wrong.</h1>
          <p>
            Live sensor activity is analysed across your home to detect
            unusual sequences of events.
          </p>
        </div>

        <div className={`risk-panel ${statusClass}`}>
          <span>LIVE RISK SCORE</span>
          <strong>{String(security.score).padStart(2, "0")}</strong>
          <small>{security.status}</small>
        </div>
      </section>

      <section className="security-overview">
        <div className="security-mode-card">
          <span className="card-label">SECURITY MODE</span>

          <div className="mode-controls">
            <button
              className={security.mode === "HOME" ? "selected" : ""}
              onClick={() =>
                addEvent({
                  type: "MODE_CHANGE",
                  mode: "HOME",
                })
              }
            >
              HOME
            </button>

            <button
              className={security.mode === "AWAY" ? "selected" : ""}
              onClick={() =>
                addEvent({
                  type: "MODE_CHANGE",
                  mode: "AWAY",
                })
              }
            >
              AWAY
            </button>
          </div>

          <p>
            {security.mode === "AWAY"
              ? "Monitoring for unexpected entry and movement."
              : "Normal household activity is expected."}
          </p>
        </div>

        <div className="door-status-card">
          <span className="card-label">FRONT DOOR</span>
          <strong>{security.doorOpen ? "OPEN" : "SECURE"}</strong>

          <button
            onClick={() =>
              addEvent({
                type: security.doorOpen
                  ? "DOOR_CLOSED"
                  : "DOOR_OPEN",
              })
            }
          >
            SIMULATE {security.doorOpen ? "CLOSE" : "OPEN"}
          </button>
        </div>

        <div className="zone-card">
          <span className="card-label">MOTION ZONES</span>

          <div className="zone-list">
            {["living", "bedroom", "kitchen"].map((zone) => (
              <div key={zone} className="zone-row">
                <span
                  className={`zone-indicator ${
                    security.activeZones[zone] ? "active" : ""
                  }`}
                ></span>

                <span>{zone.toUpperCase()}</span>

                <button
                  onClick={() =>
                    addEvent({
                      type: "MOTION",
                      zone:
                        zone.charAt(0).toUpperCase() +
                        zone.slice(1),
                    })
                  }
                >
                  TEST
                </button>
              </div>
            ))}
          </div>

          <button className="reset-zones" onClick={resetZones}>
            CLEAR ACTIVITY
          </button>
        </div>
      </section>

      <section className="event-section">
        <div className="event-heading">
          <div>
            <span className="section-number">LIVE</span>
            <h2>System timeline</h2>
          </div>

          <span>{security.events.length} RECENT EVENTS</span>
        </div>

        <div className="event-list">
          {security.events.length === 0 ? (
            <div className="empty-events">
              No events recorded. System monitoring is active.
            </div>
          ) : (
            security.events.map((event) => (
              <div className="event-item" key={event.id}>
                <span className="event-time">{event.timestamp}</span>

                <div className="event-content">
                  <strong>{event.type.replace("_", " ")}</strong>
                  <p>{event.message}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default SecurityPage;