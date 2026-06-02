import { model } from "../config/llm.js";

export async function chat(message: string) {
    const response = await model.invoke(message)

    console.log(typeof response.content);
    console.log(response.content);

    return response.content
}