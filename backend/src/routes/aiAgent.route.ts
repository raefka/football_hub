import axios from "axios";
import { Hono } from "hono";

const aiChat = new Hono();

aiChat.post("/api/ask", async (c) => {
  try {
    const { prompt } = await c.req.json();
    const huggingFace = process.env.HUGGINGFACE_API_KEY!;
    

    const response = await axios.post(
      "https://api-inference.huggingface.co/models/tiiuae/falcon-7b-instruct",
      { inputs: prompt },
      {
        headers: {
          Authorization: `Bearer ${huggingFace}`,
          "Content-Type": "application/json",
        },
      }
    );

    return c.json(response.data);
  } catch (error) {
    console.error(error);
    return c.text(
      "Error fetching data from Hugging Face API: " + error,
      500
    );
  }
});

export default aiChat;
