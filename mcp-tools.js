const toolDefinitions = {
    // The official spec wraps the tools in a discovery document.
    // We'll prepare for that structure now.
    "mcp_version": "1.0",
    "tool_authentication": {
        "type": "none" // For now, our tool requires no authentication.
    },
    "tools": [
        {
            "name": "summarizeText",
            "description": "Generates a concise summary of a given block of text.",
            "parameters": {
                "type": "object",
                "properties": {
                    "textToSummarize": {
                        "type": "string",
                        "description": "The text content that needs to be summarized."
                    }
                },
                "required": ["textToSummarize"]
            },
            "output": {
                "type": "object",
                "properties": {
                    "summary": {
                        "type": "string",
                        "description": "The generated summary."
                    }
                }
            }
        },
        {
            "name": "extractKeywords",
            "description": "Identifies and extracts important keywords from a text.",
            "parameters": {
                "type": "object",
                "properties": {
                    "textToAnalzye": {
                        "type": "string",
                        "description": "The text content to analzye for keywords."
                    }
                },
                "required": ["textToAnalyze"]
            }
        },
        {
            "output": {
                "type": "object",
                "properties": {
                    "keywords": {
                        "type": "array",
                        "description": "A list of extracted keywords.",
                        "items": {
                            "type": "string"
                        }
                    }
                }
            }
        }
    ]
};

module.exports = toolDefinitions;