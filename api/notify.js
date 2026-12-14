export default async function handler(req, res) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const visitedUrl = req.query.url || "https://district-security-login.vercel.app";
  const userAgent = req.headers["user-agent"] || "Unknown device";
  const ip = req.headers["x-forwarded-for"] || "Unknown IP";

  if (!token || !chatId) {
    return res.status(200).json({ ok: false, error: "Missing Telegram env vars" });
  }

  const text = 🔔 *District.in Audit Demo Visited*\n\n🌐 *URL:* ${visitedUrl}\n📱 *Device:* ${userAgent}\n📍 *IP:* ${ip};

  try {
    await fetch(https://api.telegram.org/bot${token}/sendMessage, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "Markdown"
      })
    });
  } catch (e) {}

  res.status(200).json({ ok: true });
    }
