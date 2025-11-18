/**
 * Check if a port is open on a given host
 * @param port - Port number to check
 * @param host - Host to check (default: 'localhost')
 * @param timeout - Timeout in milliseconds (default: 2000)
 * @returns Returns true if port is open, false otherwise
 */
declare function isPortOpen(
  port: number,
  host?: string,
  timeout?: number
): Promise<boolean>;

export = isPortOpen;
