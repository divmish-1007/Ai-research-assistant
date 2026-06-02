import type { Request, Response } from "express";
import { chat } from "../services/chat.service.js";

export async function chatController(req:Request,
    res: Response
) {
  const { message } = req.body
  if(!message){
    res.status(400).json({
        message:"Ask your query"
    })
  }
  const answer = await chat(message)  

  res.status(200).json({
    answer
  })
}