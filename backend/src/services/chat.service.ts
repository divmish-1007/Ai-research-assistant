import { HumanMessage, ToolMessage } from "@langchain/core/messages";
import { StructuredTool } from "@langchain/core/tools";  // ← add this
import { calculatorTool } from "../tools/calculator.tools.js";
import { model } from "../config/llm.js";
import { searchTool } from "../tools/search.tool.js";

export async function chat(message: string) {
    try {
        const modelWithTool = model.bindTools([
            calculatorTool,
            searchTool
        ]);

        const toolsByName: Record<string, any> = {
            Calculator: calculatorTool,
            tavily_search: searchTool
        };

        const aiMessage = await modelWithTool.invoke(message);
        const toolCall = aiMessage.tool_calls?.[0];


        if (!toolCall) {
            return typeof aiMessage.content === "string"
                ? aiMessage.content
                : JSON.stringify(aiMessage.content);
        }

        console.log(toolCall.name);
        console.log(toolCall.args);

        const selectedTool = toolsByName[toolCall.name];

        if (!selectedTool) {
            throw new Error(`Tool not found: ${toolCall.name}`);
        }

        const toolResult = await selectedTool.invoke(toolCall.args);

        const toolMessage = new ToolMessage({
            content: String(toolResult),
            tool_call_id: toolCall.id!,
        });

        const allMessages = [
            new HumanMessage(message),
            aiMessage,
            toolMessage,
        ];

        const finalResponse = await modelWithTool.invoke(allMessages);

        return typeof finalResponse.content === "string"
            ? finalResponse.content
            : JSON.stringify(finalResponse.content);

    } catch (err) {
        console.error("Chat error:", err);
        throw new Error("Something went wrong in chat service");
    }
}