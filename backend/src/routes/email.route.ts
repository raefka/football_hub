import { Hono } from "hono";
import { Resend } from "resend";
import Email from "../../../frontend/emails/Email.js";

const resend = new Resend(process.env.RESEND_API_KEY);
const email = new Hono();

email.post("/send", async (c) => {
  try {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "raefkacem20@gmail.com",
      subject: "Hello World",
      react: Email({ name: "Raef" }), // pass props if needed
    });

    return c.json({ success: true, message: "Email sent successfully!" }); // ✅ return response
  } catch (err) {
    console.error(err);
    return c.json({ success: false, message: "Failed to send email" }, 500); // ✅ return response
  }
});

export default email;