import 'dotenv/config';
import { Hono } from "hono";
import { OpenAI } from "openai";

const aiChat = new Hono();

aiChat.post("/api/ask", async (c) => {
  try {
    const { prompt } = await c.req.json();
    
    const huggingFace = process.env.HUGGINGFACE_API_KEY;
    
    

    if (!prompt || prompt.trim() === '') {
      return c.text("Prompt is required", 400);
    }

    console.log("Sending prompt:", prompt); 
          
    const client = new OpenAI({
	baseURL: "https://router.huggingface.co/v1",
	apiKey: huggingFace,
});

const chatCompletion = await client.chat.completions.create({
	model: "openai/gpt-oss-120b:fireworks-ai",
    messages: [
        {
            role: "user",
            content: prompt,
        },
    ],
});

    return c.json(chatCompletion.choices[0].message.content);
  } catch (error) {
    console.error("Full error:", error );
    
    return c.text(
      "Error fetching data from Hugging Face API: " + (error),
      500
    );
  }
});

export default aiChat;