export function createPingHandler(connectionManager) {
  return (_clientId, _payload) => {
    connectionManager.broadcast('pong', { serverTime: new Date().toISOString() });
  };
}
