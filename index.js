const net = require('net');

/**
 * Check if a port is open on a given host
 * @param {number} port - Port number to check
 * @param {string} host - Host to check (default: 'localhost')
 * @param {number} timeout - Timeout in milliseconds (default: 2000)
 * @returns {Promise<boolean>} - Returns true if port is open, false otherwise
 */
async function isPortOpen(port, host = 'localhost', timeout = 2000) {
  if (!port || typeof port !== 'number' || port < 1 || port > 65535) {
    throw new Error('Invalid port number. Must be between 1 and 65535');
  }

  return new Promise((resolve) => {
    const socket = new net.Socket();
    let isOpen = false;

    socket.setTimeout(timeout);

    socket.on('connect', () => {
      isOpen = true;
      socket.destroy();
    });

    socket.on('timeout', () => {
      socket.destroy();
    });

    socket.on('error', () => {
      // Port is closed or unreachable
    });

    socket.on('close', () => {
      resolve(isOpen);
    });

    socket.connect(port, host);
  });
}

module.exports = isPortOpen;
