/**
 * @fileoverview Configuration management for Mailinator MCP server.
 * Handles loading configuration from environment variables and config files.
 * @module config
 */

import { readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const PROJECT_ROOT = dirname(__dirname);

/**
 * Loads configuration from a JSON file.
 * @private
 * @param {string} filepath - Path to the config file
 * @returns {Object|null} Parsed configuration or null if file doesn't exist
 */
function loadConfigFile(filepath) {
  try {
    if (existsSync(filepath)) {
      const content = readFileSync(filepath, 'utf-8');
      return JSON.parse(content);
    }
  } catch (error) {
    console.warn(`Warning: Failed to load config file ${filepath}: ${error.message}`);
  }
  return null;
}

/**
 * Gets the configuration for the Mailinator MCP server.
 * Priority order:
 * 1. Environment variables
 * 2. config/config.json file
 * 3. Default values
 * 
 * @returns {Object} Configuration object
 * @property {string} apiToken - Mailinator API token
 * @property {string} baseUrl - Mailinator API base URL
 * @property {string} serverName - MCP server name
 * @property {string} serverVersion - MCP server version
 */
export function getConfig() {
  // Try to load from config file
  const configFile = loadConfigFile(join(PROJECT_ROOT, 'config', 'config.json'));
  
  const config = {
    // API Configuration
    apiToken: process.env.MAILINATOR_API_TOKEN || configFile?.apiToken || '',
    baseUrl: process.env.MAILINATOR_BASE_URL || configFile?.baseUrl || 'https://api.mailinator.com/v2',
    
    // Server Configuration
    serverName: process.env.MCP_SERVER_NAME || configFile?.serverName || 'mailinator-mcp',
    serverVersion: process.env.MCP_SERVER_VERSION || configFile?.serverVersion || '1.0.0',
  };

  return config;
}

/**
 * Validates that all required configuration values are present.
 * @param {Object} config - Configuration object to validate
 * @throws {Error} If required configuration is missing
 */
export function validateConfig(config) {
  const required = ['apiToken'];
  const missing = required.filter(key => !config[key]);
  
  if (missing.length > 0) {
    throw new Error(
      `Missing required configuration: ${missing.join(', ')}\n` +
      'Please set MAILINATOR_API_TOKEN in your environment variables or config/config.json file.'
    );
  }
}
