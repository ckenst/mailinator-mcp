# Mailinator MCP Extension - Usage Guide

## Prerequisites

1. **Mailinator API Token**: Sign up at [Mailinator](https://www.mailinator.com/) and obtain an API token
2. **Node.js**: Version 18 or higher

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Token

Choose one of the following methods:

#### Option A: Environment Variables (Recommended)

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and add your API token:

```env
MAILINATOR_API_TOKEN=your_actual_api_token_here
MAILINATOR_BASE_URL=https://api.mailinator.com/v2
```

#### Option B: Configuration File

Create a `config/config.json` file:

```bash
cp config/config.example.json config/config.json
```

Edit `config/config.json`:

```json
{
  "apiToken": "your_actual_api_token_here",
  "baseUrl": "https://api.mailinator.com/v2",
  "serverName": "mailinator-mcp",
  "serverVersion": "1.0.0"
}
```

### 3. Test Connection

Verify your setup:

```bash
npm test
```

Expected output:
```
🔍 Testing Mailinator API connection...
✅ Configuration loaded successfully
✅ Client created successfully
✅ Connection test PASSED
🎉 All tests passed!
```

## Running the MCP Server

### Standalone Mode

```bash
npm start
```

### With Goose

Add to your Goose configuration file (e.g., `~/.config/goose/profiles.yaml`):

```yaml
extensions:
  mailinator:
    command: node
    args:
      - /path/to/mailinator-mcp/src/index.js
    env:
      MAILINATOR_API_TOKEN: your_api_token_here
```

Or reference the .env file location:

```yaml
extensions:
  mailinator:
    command: node
    args:
      - /path/to/mailinator-mcp/src/index.js
    env_file: /path/to/mailinator-mcp/.env
```

## Available Tools

### 1. `get_inbox`
Fetch emails from a Mailinator inbox.

**Parameters:**
- `inbox` (required): Inbox name (e.g., "testuser" for testuser@mailinator.com)
- `limit` (optional): Max messages to retrieve (default: 50)
- `skip` (optional): Number of messages to skip (default: 0)

### 2. `get_message`
Fetch a specific email message by ID.

**Parameters:**
- `inbox` (required): Inbox name
- `messageId` (required): Message ID

### 3. `delete_message`
Delete a specific email message.

**Parameters:**
- `inbox` (required): Inbox name
- `messageId` (required): Message ID

### 4. `delete_all_messages`
Delete all messages in an inbox.

**Parameters:**
- `inbox` (required): Inbox name

### 5. `get_domains`
Get list of available Mailinator domains.

**Parameters:** None

### 6. `get_message_links`
Get links and attachments from a message.

**Parameters:**
- `inbox` (required): Inbox name
- `messageId` (required): Message ID

## Example Usage

### With Goose

```
> Check my emails in the testuser inbox

> Get the full content of message abc123 from testuser inbox

> Delete all messages from the testuser inbox
```

### Direct API Testing (Node.js)

```javascript
import { MailinatorClient } from './src/mailinator-client.js';

const client = new MailinatorClient({
  apiToken: 'your_api_token',
  baseUrl: 'https://api.mailinator.com/v2'
});

// Get inbox
const inbox = await client.getInbox('testuser', { limit: 10 });
console.log(inbox);

// Get specific message
const message = await client.getMessage('testuser', 'message-id-123');
console.log(message);

// Delete message
await client.deleteMessage('testuser', 'message-id-123');
```

## Troubleshooting

### "Missing required configuration" Error
- Ensure `MAILINATOR_API_TOKEN` is set in `.env` or `config/config.json`
- Check that the token is not empty or whitespace

### "Connection test failed" Error
- Verify your API token is correct
- Check internet connectivity
- Ensure the token has proper permissions
- Try the test script: `npm test`

### "Mailinator API error: 401" Error
- Your API token is invalid or expired
- Get a new token from Mailinator dashboard

### "Mailinator API error: 403" Error
- Your API token doesn't have permission for this operation
- Check your Mailinator plan limits

## Development

### Project Structure

```
mailinator-mcp/
├── src/
│   ├── index.js              # Main MCP server
│   ├── mailinator-client.js  # API client wrapper
│   └── config.js             # Configuration management
├── tests/
│   └── test-connection.js    # Connection test script
├── config/
│   └── config.example.json   # Example config file
├── .env.example              # Example environment file
├── package.json              # Project dependencies
└── README.md                 # Project overview
```

### Adding New Features

1. Add methods to `MailinatorClient` class in `src/mailinator-client.js`
2. Add corresponding tools in `src/index.js` in the `ListToolsRequestSchema` handler
3. Add tool call handlers in the `CallToolRequestSchema` handler
4. Update JSDoc documentation
5. Test with `npm test` and manual verification

## API Reference

For detailed Mailinator API documentation, visit:
https://www.mailinator.com/docs/

## License

MIT
