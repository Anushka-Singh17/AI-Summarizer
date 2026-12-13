import express from "express";
import { GoogleGenAI } from "@google/genai";

process.loadEnvFile(new URL(".env", import.meta.url));

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/api/summarize" , async(req , res)=> {
    //lo
    const {text} = req.body || {};
    //check
    if(!text) {
        return res.status(400).json({
           error: "Send me your text"
        })
    }
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3.8-flash",
            contents: `Is text ko 3 lines mein summarize karo:\n${text}`,
        })

        res.json({
            summary: response.text
        })
    } catch(err) {
        console.log(err);
        res.status(500).json({
            error: "AI is not responding"
        })
    }
})
app.get("/", (req, res) => {
  res.send("Server is working !");
});
const PORT = 2000;
app.listen(PORT, () => {
  console.log(`server is working on http://localhost:${PORT}`);
});
