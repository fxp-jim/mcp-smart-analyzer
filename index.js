
const mcpTools = require('./mcp-tools.js');
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello from Express MCP Server!');
});

app.get('/.well-known/model-context.json', (req, res) => {
    res.json(mcpTools);
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});