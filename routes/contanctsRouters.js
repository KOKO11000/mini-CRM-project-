import express, { json } from "express";

const app = express()
const router = express.Router()
const port = 8080
app.use(express.json())


router.get("./api/contacts",(req,res)=>{
    
})

app.listen(port,()=>{
    console.log(`server runing on http://localhost:${port}`);
})