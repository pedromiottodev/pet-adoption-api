//app -> config da aplicação (rotas, middlewares)

import express, { type Express} from "express"

export const app: Express = express()

app.use(express.json())

app.get("/", (req, res) => {
    return res.send("Server running")
})
