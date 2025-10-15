import { Resend } from "resend";
import Email from "../../../frontend/emails/Email.js";
import bcrypt from "bcrypt";
import { PrismaClient } from "../../generated/prisma/index.js";
import { Hono } from "hono";

const resend = new Resend(process.env.RESEND_API_KEY);
const prisma = new PrismaClient();
const email = new Hono();

export async function SendEmail({code,email}:{code:string,email:string}) {

  try {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Hello World",
      react: Email({code}), 
    });

  } catch (err) {
    console.error(err);
  }
}

export async function generateCode(email?:string) {
  const code = Math.floor(100000 + Math.random() * 900000).toString()
  const expires_At = new Date(Date.now() + 10 * 60 * 1000)
  const hashedCode = await bcrypt.hash(code, 10)

  await prisma.verificationCode.create({
    data: {
      code: hashedCode,
      expires_At,
    },
  })

  await SendEmail({ code,email:email! });
}

email.post("/verification", async (c) => {
  await generateCode();
  return c.json({ message: "Verification code sent" })
})

email.post("/verify", async (c) => {
  const { code, userEmail } = await c.req.json()

  const storedCode = await prisma.verificationCode.findFirst({
    orderBy: { created_At: "desc" },
  })

  if (!storedCode) return c.json({ message: "Invalid code" }, 400)

  if (storedCode.expires_At < new Date()) {
    return c.json({ message: "Code expired" }, 400)
  }

  const isMatch = await bcrypt.compare(code, storedCode.code)
  if (!isMatch) return c.json({ message: "Invalid code" }, 400)

  await prisma.user.update({
    where: { email: userEmail },
    data: { isVerified: true },
  })

  return c.json({ message: "Code verified successfully" })
})

export default email

