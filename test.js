const isPortOpen = require('./index');

async function runTests() {
  console.log('Running tests...\n');

  // Test 1: Check a commonly open port (DNS)
  console.log('Test 1: Checking port 53 on 8.8.8.8 (Google DNS)');
  try {
    const result = await isPortOpen(53, '8.8.8.8', 3000);
    console.log(`✓ Result: ${result ? 'OPEN' : 'CLOSED'}\n`);
  } catch (error) {
    console.log(`✗ Error: ${error.message}\n`);
  }

  // Test 2: Check a likely closed port
  console.log('Test 2: Checking port 9999 on localhost');
  try {
    const result = await isPortOpen(9999, 'localhost', 1000);
    console.log(`✓ Result: ${result ? 'OPEN' : 'CLOSED'}\n`);
  } catch (error) {
    console.log(`✗ Error: ${error.message}\n`);
  }

  // Test 3: Check HTTPS port on Google
  console.log('Test 3: Checking port 443 on google.com');
  try {
    const result = await isPortOpen(443, 'google.com', 3000);
    console.log(`✓ Result: ${result ? 'OPEN' : 'CLOSED'}\n`);
  } catch (error) {
    console.log(`✗ Error: ${error.message}\n`);
  }

  // Test 4: Invalid port number
  console.log('Test 4: Testing invalid port number (99999)');
  try {
    await isPortOpen(99999);
    console.log('✗ Should have thrown an error\n');
  } catch (error) {
    console.log(`✓ Correctly threw error: ${error.message}\n`);
  }

  console.log('Tests completed!');
}

runTests();
