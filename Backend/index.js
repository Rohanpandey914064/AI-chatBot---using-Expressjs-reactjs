const express = require("express");
const cors = require("cors");
require("dotenv").config();
const {GoogleGenerativeAI}=require("@google/generative-ai");

const app =  express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.KEY);
const model = genAI.getGenerativeModel({model:"gemini-2.5-flash"});
const port = process.env.PORT||5000;

app.post('/ask',
    async (req,res)=>{
        let {question} = req.body;

        let data = await model.generateContent(question);
        console.log(data);
        let textcontent = data.response.text();
        res.send(
            {
                _status:true,
                _message:"new things",
                textcontent
            }
        )
    }
)

app.listen(port,()=>{
    console.log("server start......");
});