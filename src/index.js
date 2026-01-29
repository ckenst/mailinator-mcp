/**
 * @fileoverview Main MCP server implementation for Mailinator API integration.
 * This server provides tools for interacting with Mailinator email service.
 * @module index
 */

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

import { MailinatorClient } from './mailinator-client.js';
import { getConfig, validateConfig } from './config.js';

/**
 * Main MCP server class for Mailinator integration.
 */
class MailinatorMCPServer {
  /**
   * Creates a new Mailinator MCP server instance.
   */
  constructor() {
    this.config = getConfig();
    validateConfig(this.config);
    
    this.client = new MailinatorClient({
      apiToken: this.config.apiToken,
      baseUrl: this.config.baseUrl
    });

    this.server = new Server(
      {
        name: this.config.serverName,
        version: this.config.serverVersion,
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupHandlers();
  }

  /**
   * Sets up request handlers for the MCP server.
   * @private
   */
  setupHandlers() {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        {
          name: 'get_inbox',
          description: 'Fetch emails from a Mailinator inbox',
          inputSchema: {
            type: 'object',
            properties: {
              inbox: {
                type: 'string',
                description: 'The inbox name (part before @mailinator.com)',
              },
              limit: {
                type: 'number',
                description: 'Maximum number of messages to retrieve (default: 50)',
                default: 50,
              },
              skip: {
                type: 'number',
                description: 'Number of messages to skip (default: 0)',
                default: 0,
              },
            },
            required: ['inbox'],
          },
        },
        {
          name: 'get_message',
          description: 'Fetch a specific email message by ID',
          inputSchema: {
            type: 'object',
            properties: {
              inbox: {
                type: 'string',
                description: 'The inbox name',
              },
              messageId: {
                type: 'string',
                description: 'The message ID',
              },
            },
            required: ['inbox', 'messageId'],
          },
        },
        {
          name: 'delete_message',
          description: 'Delete a specific email message',
          inputSchema: {
            type: 'object',
            properties: {
              inbox: {
                type: 'string',
                description: 'The inbox name',
              },
              messageId: {
                type: 'string',
                description: 'The message ID',
              },
            },
            required: ['inbox', 'messageId'],
          },
        },
        {
          name: 'delete_all_messages',
          description: 'Delete all messages in an inbox',
          inputSchema: {
            type: 'object',
            properties: {
              inbox: {
                type: 'string',
                description: 'The inbox name',
              },
            },
            required: ['inbox'],
          },
        },
        {
          name: 'get_domains',
          description: 'Get list of available Mailinator domains',
          inputSchema: {
            type: 'object',
            properties: {},
          },
        },
        {
          name: 'get_message_links',
          description: 'Get links and attachments from a message',
          inputSchema: {
            type: 'object',
            properties: {
              inbox: {
                type: 'string',
                description: 'The inbox name',
              },
              messageId: {
                type: 'string',
                description: 'The message ID',
              },
            },
            required: ['inbox', 'messageId'],
          },
        },
      ],
    }));

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      try {
        const { name, arguments: args } = request.params;

        switch (name) {
          case 'get_inbox': {
            const result = await this.client.getInbox(args.inbox, {
              limit: args.limit,
              skip: args.skip,
            });
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(result, null, 2),
                },
              ],
            };
          }

          case 'get_message': {
            const result = await this.client.getMessage(args.inbox, args.messageId);
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(result, null, 2),
                },
              ],
            };
          }

          case 'delete_message': {
            const result = await this.client.deleteMessage(args.inbox, args.messageId);
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(result, null, 2),
                },
              ],
            };
          }

          case 'delete_all_messages': {
            const result = await this.client.deleteAllMessages(args.inbox);
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(result, null, 2),
                },
              ],
            };
          }

          case 'get_domains': {
            const result = await this.client.getDomains();
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(result, null, 2),
                },
              ],
            };
          }

          case 'get_message_links': {
            const result = await this.client.getMessageLinks(args.inbox, args.messageId);
            return {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify(result, null, 2),
                },
              ],
            };
          }

          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: `Error: ${error.message}`,
            },
          ],
          isError: true,
        };
      }
    });
  }

  /**
   * Starts the MCP server.
   * @returns {Promise<void>}
   */
  async start() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('Mailinator MCP server running on stdio');
  }
}

// Start the server
const server = new MailinatorMCPServer();
server.start().catch((error) => {
  console.error('Fatal error starting server:', error);
  process.exit(1);
});
