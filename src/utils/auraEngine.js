export function processAuraEvent(currentState, event) {
  let score = currentState.score;
  let events = [...currentState.events];
  let message = "";

  const timestamp = new Date().toLocaleTimeString();

  // DOOR EVENTS
  if (event.type === "DOOR_OPEN") {
    if (currentState.mode === "AWAY") {
      score += 25;
      message = "Unexpected front-door entry while the home is armed.";
    } else {
      message = "Front door opened.";
    }
  }

  // MOTION EVENTS
    
  if (event.type === "MOTION") {
    if (currentState.mode === "AWAY") {
      score += 30;
      message = `Motion detected in ${event.zone}.`;
      // DOOR CLOSED
  if (event.type === "DOOR_CLOSED") {
  message = "Front door secured.";
}

      // Escalate if movement follows an unexpected entry
      const doorWasOpened = currentState.events.some(
        (previousEvent) =>
          previousEvent.type === "DOOR_OPEN" &&
          previousEvent.mode === "AWAY"
      );

      if (doorWasOpened) {
        score += 10;
        message += " Movement detected following unexpected entry.";
      }
    } else {
      message = `Normal activity detected in ${event.zone}.`;
    }
  }

  // MODE CHANGE
  if (event.type === "MODE_CHANGE") {
    message =
      event.mode === "AWAY"
        ? "Home armed. Security monitoring activated."
        : "Home mode activated. Security monitoring relaxed.";

    if (event.mode === "HOME") {
      score = 0;
    }
  }

  score = Math.min(score, 100);

  let status = "NORMAL";

  if (score >= 75) status = "CRITICAL";
  else if (score >= 50) status = "HIGH RISK";
  else if (score >= 25) status = "SUSPICIOUS";

  const newEvent = {
    ...event,
    mode: currentState.mode,
    message,
    timestamp,
    id: Date.now(),
  };

  return {
    score,
    status,
    events: [newEvent, ...events].slice(0, 8),
  };
}