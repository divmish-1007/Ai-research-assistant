import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import chatRouter from "./routes/chat.route.js"
dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())


app.use('/chat', chatRouter)

export default app