# Mailinator MCP Extension

A Model Context Protocol (MCP) server that provides access to the Mailinator API for email testing and automation.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure API token:**
   ```bash
   cp .env.example .env
   # Edit .env and add your Mailinator API token
   ```

3. **Test connection:**
   ```bash
   npm test
   ```

4. **Run the server:**
   ```bash
   npm start
   ```

## 📋 Features

- ✅ Fetch emails from Mailinator inbox
- ✅ Read email content and metadata
- ✅ Delete individual or all emails
- ✅ Get message links and attachments
- ✅ List available domains
- ✅ Full JSDoc documentation
- ✅ ES modules support
- ✅ MCP-compliant implementation

## 📖 Documentation

- **[USAGE.md](./USAGE.md)** - Detailed usage guide and examples
- **[.env.example](./.env.example)** - Environment variable template
- **[config/config.example.json](./config/config.example.json)** - Config file template

## 🔧 Configuration

### Environment Variables

```env
MAILINATOR_API_TOKEN=your_api_token_here
MAILINATOR_BASE_URL=https://api.mailinator.com/v2
```

### Using with Goose

Add to your Goose configuration:

```yaml
extensions:
  mailinator:
    command: node
    args:
      - /absolute/path/to/mailinator-mcp/src/index.js
    env:
      MAILINATOR_API_TOKEN: your_api_token_here
```

## 🛠️ Available Tools

| Tool | Description |
|------|-------------|
| `get_inbox` | Fetch emails from an inbox |
| `get_message` | Get specific email by ID |
| `delete_message` | Delete a specific email |
| `delete_all_messages` | Delete all emails in inbox |
| `get_domains` | List available domains |
| `get_message_links` | Get links/attachments from message |

## 📁 Project Structure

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
└── package.json              # Dependencies & scripts
```

## 🧪 Testing

Run the connection test:

```bash
npm test
```

This will verify:
- Configuration is loaded correctly
- API token is valid
- Connection to Mailinator API works
- Available domains can be fetched

## 📝 Requirements

- Node.js 18 or higher
- Mailinator API token ([Get one here](https://www.mailinator.com/))

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please ensure:
- JSDoc documentation is updated
- Code follows existing patterns
- Tests pass with `npm test`

## 🔗 Resources

- [Mailinator API Documentation](https://www.mailinator.com/docs/)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [MCP SDK Documentation](https://github.com/modelcontextprotocol/sdk)
