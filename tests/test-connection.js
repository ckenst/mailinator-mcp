/**
 * @fileoverview Test script to verify Mailinator API connectivity.
 */

import { MailinatorClient } from '../src/mailinator-client.js';
import { getConfig, validateConfig } from '../src/config.js';

/**
 * Tests the connection to Mailinator API.
 */
async function testConnection() {
  console.log('🔍 Testing Mailinator API connection...\n');

  try {
    // Load and validate configuration
    console.log('📋 Loading configuration...');
    const config = getConfig();
    validateConfig(config);
    console.log('✅ Configuration loaded successfully');
    console.log(`   API Base URL: ${config.baseUrl}`);
    console.log(`   API Token: ${config.apiToken.substring(0, 10)}...`);
    console.log('');

    // Create client
    console.log('🔌 Creating Mailinator client...');
    const client = new MailinatorClient({
      apiToken: config.apiToken,
      baseUrl: config.baseUrl
    });
    console.log('✅ Client created successfully\n');

    // Test connection
    console.log('🌐 Testing API connectivity...');
    const connected = await client.testConnection();
    
    if (connected) {
      console.log('✅ Connection test PASSED\n');
      
      // Fetch domains to show more info
      console.log('📬 Fetching available domains...');
      const domains = await client.getDomains();
      console.log('✅ Available domains:');
      console.log(JSON.stringify(domains, null, 2));
      console.log('');
      
      console.log('🎉 All tests passed! Mailinator MCP server is ready to use.');
      return true;
    }
  } catch (error) {
    console.error('❌ Connection test FAILED');
    console.error(`   Error: ${error.message}`);
    console.error('');
    console.error('💡 Troubleshooting:');
    console.error('   1. Verify your API token is correct');
    console.error('   2. Check that you have internet connectivity');
    console.error('   3. Ensure the API token has proper permissions');
    console.error('   4. Create a .env file with MAILINATOR_API_TOKEN set');
    process.exit(1);
  }
}

// Run the test
testConnection();
