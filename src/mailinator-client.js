/**
 * @fileoverview Mailinator API client wrapper for making HTTP requests to the Mailinator API.
 * @module mailinator-client
 */

/**
 * Client for interacting with the Mailinator API.
 * Provides methods for fetching, reading, and managing emails.
 */
export class MailinatorClient {
  /**
   * Creates a new Mailinator API client.
   * @param {Object} config - Configuration options
   * @param {string} config.apiToken - Mailinator API token
   * @param {string} [config.baseUrl='https://api.mailinator.com/v2'] - Base URL for the API
   */
  constructor(config) {
    if (!config.apiToken) {
      throw new Error('Mailinator API token is required');
    }
    
    this.apiToken = config.apiToken;
    this.baseUrl = config.baseUrl || 'https://api.mailinator.com/v2';
  }

  /**
   * Makes an HTTP request to the Mailinator API.
   * @private
   * @param {string} endpoint - API endpoint path
   * @param {Object} [options={}] - Fetch options
   * @returns {Promise<Object>} API response data
   * @throws {Error} If the request fails
   */
  async _request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const headers = {
      'Authorization': this.apiToken,
      'Content-Type': 'application/json',
      ...options.headers
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `Mailinator API error: ${response.status} ${response.statusText} - ${errorText}`
        );
      }

      return await response.json();
    } catch (error) {
      if (error.message.includes('Mailinator API error')) {
        throw error;
      }
      throw new Error(`Failed to connect to Mailinator API: ${error.message}`);
    }
  }

  /**
   * Tests the connection to the Mailinator API by fetching account info.
   * @returns {Promise<boolean>} True if connection is successful
   * @throws {Error} If connection fails
   */
  async testConnection() {
    try {
      // Try to fetch domains as a simple connectivity test
      await this._request('/domains');
      return true;
    } catch (error) {
      throw new Error(`Connection test failed: ${error.message}`);
    }
  }

  /**
   * Gets the list of available domains.
   * @returns {Promise<Object>} Domain information
   */
  async getDomains() {
    return await this._request('/domains');
  }

  /**
   * Fetches the inbox for a specific email address.
   * @param {string} inbox - The inbox name (part before @)
   * @param {Object} [options={}] - Query options
   * @param {number} [options.limit=50] - Maximum number of messages to retrieve
   * @param {number} [options.skip=0] - Number of messages to skip
   * @returns {Promise<Object>} Inbox data with messages
   */
  async getInbox(inbox, options = {}) {
    const { limit = 50, skip = 0 } = options;
    const queryParams = new URLSearchParams({ limit, skip });
    return await this._request(`/domains/public/inboxes/${inbox}?${queryParams}`);
  }

  /**
   * Fetches a specific email message.
   * @param {string} inbox - The inbox name
   * @param {string} messageId - The message ID
   * @returns {Promise<Object>} Message data
   */
  async getMessage(inbox, messageId) {
    return await this._request(`/domains/public/inboxes/${inbox}/messages/${messageId}`);
  }

  /**
   * Deletes a specific email message.
   * @param {string} inbox - The inbox name
   * @param {string} messageId - The message ID
   * @returns {Promise<Object>} Deletion confirmation
   */
  async deleteMessage(inbox, messageId) {
    return await this._request(
      `/domains/public/inboxes/${inbox}/messages/${messageId}`,
      { method: 'DELETE' }
    );
  }

  /**
   * Deletes all messages in an inbox.
   * @param {string} inbox - The inbox name
   * @returns {Promise<Object>} Deletion confirmation
   */
  async deleteAllMessages(inbox) {
    return await this._request(
      `/domains/public/inboxes/${inbox}`,
      { method: 'DELETE' }
    );
  }

  /**
   * Gets message links/attachments.
   * @param {string} inbox - The inbox name
   * @param {string} messageId - The message ID
   * @returns {Promise<Object>} Links and attachments data
   */
  async getMessageLinks(inbox, messageId) {
    return await this._request(
      `/domains/public/inboxes/${inbox}/messages/${messageId}/links`
    );
  }
}
