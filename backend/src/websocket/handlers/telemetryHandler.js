export function createTelemetryHandler(connectionManager) {
  return (clientId, payload) => {
    const { action, topics } = payload;
    if (action === 'subscribe' && topics) {
      topics.forEach((t) => connectionManager.subscribe(clientId, t));
    } else if (action === 'unsubscribe' && topics) {
      topics.forEach((t) => connectionManager.unsubscribe(clientId, t));
    }
  };
}
