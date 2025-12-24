import express, { json } from "express";

const app = express()
const port = 8080
app.use(express.json())


app.use("routes/contanctsRouters.js",)


app.listen(port,()=>{
    console.log(`server runing on http://localhost:${port}`);
})