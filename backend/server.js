import express from "express";
import Anthropic from "@anthropic-ai/sdk";

const app = express();
app.use(express.json());
const client = new Anthropic(); // membaca ANTHROPIC_API_KEY dari environment

app.get("/", (_req, res) => res.send("JARVIS backend aktif"));

app.post("/chat", async (req, res) => {
  const secret = process.env.JARVIS_SECRET;
  if (secret && req.get("x-jarvis-key") !== secret) {
    return res.status(401).json({ reply: "Kode rahasia salah." });
  }
  try {
    const r = await client.messages.create({
      model: "claude-sonnet-5-5",
      max_tokens: 500,
      system:
        "Kamu JARVIS, asisten suara pribadi. Jawab singkat, natural, dan dalam bahasa Indonesia, karena jawabanmu akan dibacakan.",
      messages: [{ role: "user", content: String(req.body.message || "") }],
    });
    res.json({ reply: r.content[0].text });
  } catch (e) {
    console.error(e);
    res.status(500).json({ reply: "Terjadi kesalahan di server." });
  }
});

app.listen(process.env.PORT || 3000, () => console.log("JARVIS backend jalan"));
