import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cors());

  // Simple Request Logging to help debug deployment issues
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    }
    next();
  });

  // API routes FIRST
  app.post("/api/contact", async (req, res) => {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    try {
      // Check if keys exist first
      if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        console.warn("Email credentials not configured. Message logged to console:");
        console.log("--- MESSAGE START ---");
        console.log(`From: ${name} <${email}>`);
        console.log(`Phone: ${phone}`);
        console.log(`Message: ${message}`);
        console.log("--- MESSAGE END ---");
        
        return res.status(200).json({ 
          success: true, 
          message: "Transmission received (Offline Mode). Please configure SMTP_USER and SMTP_PASS in Secrets." 
        });
      }

      // Lazy initialization of transporter
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: process.env.SMTP_PORT === "465",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      } as any);

      const mailOptions = {
        from: `"${name}" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_RECEIVER || "pankajkushwaha469.pk@gmail.com",
        subject: `[PORTFOLIO] New Message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1f2937; background-color: #fcfcfd;">
            <div style="border: 1px solid #e2e8f0; border-radius: 24px; overflow: hidden; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.05); background-color: #ffffff;">
              
              <!-- Premium Header -->
              <div style="background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%); padding: 40px 32px; text-align: center;">
                <div style="display: inline-block; padding: 6px 14px; background-color: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.2); border-radius: 100px; margin-bottom: 16px;">
                  <span style="color: #ffffff; font-size: 10px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase;">Incoming Packet Synchronized</span>
                </div>
                <h1 style="color: #ffffff; margin: 0; font-size: 28px; letter-spacing: -0.03em; font-weight: 800;">Message Received</h1>
                <p style="color: rgba(255,255,255,0.7); margin: 10px 0 0; font-size: 12px; font-family: monospace; text-transform: uppercase; letter-spacing: 0.1em;">REF: ${Math.random().toString(36).substring(7).toUpperCase()}</p>
              </div>

              <!-- Main Body -->
              <div style="padding: 40px 32px;">
                
                <!-- Sender Identity Card -->
                <div style="background-color: #f8fafc; border: 1px solid #f1f5f9; border-radius: 16px; padding: 24px; margin-bottom: 32px;">
                  <h2 style="font-size: 11px; color: #6366f1; text-transform: uppercase; letter-spacing: 0.15em; margin: 0 0 16px 0; font-weight: 800;">SENDER_IDENTITY</h2>
                  
                  <table style="width: 100%;">
                    <tr>
                      <td style="padding: 4px 0; font-size: 14px; color: #64748b; width: 80px;">Name:</td>
                      <td style="padding: 4px 0; font-size: 15px; color: #0f172a; font-weight: 600;">${name}</td>
                    </tr>
                    <tr>
                      <td style="padding: 4px 0; font-size: 14px; color: #64748b;">Email:</td>
                      <td style="padding: 4px 0; font-size: 15px; color: #6366f1; font-weight: 600;">${email}</td>
                    </tr>
                    <tr>
                      <td style="padding: 4px 0; font-size: 14px; color: #64748b;">Phone:</td>
                      <td style="padding: 4px 0; font-size: 15px; color: #0f172a; font-weight: 600;">${phone || 'Not provided'}</td>
                    </tr>
                  </table>
                </div>

                <!-- Message Transmission -->
                <div style="position: relative;">
                  <h2 style="font-size: 11px; color: #6366f1; text-transform: uppercase; letter-spacing: 0.15em; margin: 0 0 16px 0; font-weight: 800;">DATA_PAYLOAD</h2>
                  <div style="padding: 24px; background-color: #ffffff; border-left: 4px solid #6366f1; border-radius: 4px 16px 16px 4px; box-shadow: inset 0 2px 4px rgba(0,0,0,0.02); font-size: 16px; line-height: 1.6; color: #334155; white-space: pre-wrap;">${message}</div>
                </div>
              </div>

              <!-- Footer -->
              <div style="background-color: #f8fafc; padding: 32px; text-align: center; border-top: 1px solid #f1f5f9;">
                <p style="margin: 0; color: #94a3b8; font-size: 12px; line-height: 1.5;">This is an automated transmission from your Portfolio Contact System.<br/>Secure Channel Encryption Active.</p>
                <p style="margin: 20px 0 0; font-size: 13px; font-weight: 700; color: #1e293b;">PANKAJ KUSHWAHA | EMBEDDED & IOT</p>
                <p style="margin: 4px 0 0; color: #94a3b8; font-size: 12px;">© ${new Date().getFullYear()} All Rights Reserved</p>
              </div>
            </div>
          </div>
        `,
        replyTo: email,
      };

      await transporter.sendMail(mailOptions);
      res.status(200).json({ success: true, message: "We will notify you shortly." });
    } catch (error: any) {
      console.error("Error sending email:", error);
      
      // Provide more detailed error message to client
      let errorMessage = "Failed to send message. Please check server logs.";
      if (error.code === 'EAUTH') errorMessage = "SMTP Authentication failed. Please check your App Password.";
      if (error.code === 'ETIMEDOUT') errorMessage = "Connection to mail server timed out.";
      
      res.status(500).json({ 
        error: errorMessage,
        details: process.env.NODE_ENV !== 'production' ? error.message : undefined
      });
    }
  });

  // Gemini AI Chat Route
  app.post("/api/chat", async (req, res) => {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        success: true,
        reply: "AI MODULE OFFLINE: GEMINI_API_KEY NOT CONFIGURED. PLEASE SET UP THE API KEY IN THE SECRETS PANEL.",
      });
    }

    try {
      const chat = ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...(history || []).map((msg: any) => ({
            role: msg.type === "sent" ? "user" : "model",
            parts: [{ text: msg.text }],
          })),
          { role: "user", parts: [{ text: message }] },
        ],
        config: {
          systemInstruction: "You are a Sales AI for an IoT & Robotics Developer. Keep responses VERY CONCISE (1-3 sentences max). Explicitly mention that we handle both Industrial-grade professional solutions and Academic (College) projects across Hardware, Firmware, and Robotics. Focus on business value for industry and learning/innovation for students. Always be polite but brief.",
        }
      });

      const result = await chat;
      res.status(200).json({ success: true, reply: result.text });
    } catch (error) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: "AI MODULE MALFUNCTION. PLEASE REBOOT COMMAND LINK." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });

  // Handle API 404s
  app.use("/api/*", (req, res) => {
    res.status(404).json({ error: `Path ${req.originalUrl} not found` });
  });

  // Global Error Handler
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error("UNHANDLED ERROR:", err);
    res.status(500).json({ 
      error: "INTERNAL_SERVER_ERROR", 
      message: "An unexpected error occurred on the server.",
      details: process.env.NODE_ENV !== 'production' ? err.message : undefined
    });
  });
}

startServer();
