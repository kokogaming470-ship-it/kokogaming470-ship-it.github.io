window.ICE_CONFIG = {
  iceServers: [
    { urls: 'stun:stun.relay.metered.ca:80' },
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'turn:global.relay.metered.ca:80', username: 'f7c08b43847cae4d248de0bd', credential: '8X7y7bqlMk8d8T3t' },
    { urls: 'turn:global.relay.metered.ca:80?transport=tcp', username: 'f7c08b43847cae4d248de0bd', credential: '8X7y7bqlMk8d8T3t' },
    { urls: 'turn:global.relay.metered.ca:443', username: 'f7c08b43847cae4d248de0bd', credential: '8X7y7bqlMk8d8T3t' },
    { urls: 'turns:global.relay.metered.ca:443?transport=tcp', username: 'f7c08b43847cae4d248de0bd', credential: '8X7y7bqlMk8d8T3t' }
  ]
};
