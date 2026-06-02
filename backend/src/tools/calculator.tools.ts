import {tool} from "@langchain/core/tools"
import { number } from "zod"
import z from "zod"

export const calculatorTool = tool(
    async( { a, b }:{
        a:number,
        b:number
    }) => {
        return String(a+b);
    }, {
        name: "Calculator",
        description:"Add two numbers",
        schema: z.object({
            a: z.number(),
            b: z.number()
        })
    }
)