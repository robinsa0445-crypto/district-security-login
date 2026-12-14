export default async function handler(req, res) {
  const token = "9212621822:AAHJYDmb-8uLvmxwfokSrPJYnW1Aovkh_7o";
  const chatId = "8851435186";
  const visitedUrl = req.query.url || "https://district-security-login.vercel.app";
  const userAgent = req.headers["user-agent"] || "Unknown device";
  const ip = req.headers["x-forwarded-for"] || "Unknown IP";

  const text = "🔔 *District.in Audit Demo Visited*\n\n🌐 *URL:* " + visitedUrl + "\n📱 *Device:* " + userAgent + "\n📍 *IP:* " + ip;

  try {
    await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: "Markdown"
      })
    });
  } catch (e) {}

  res.status(200).json({ ok: true });
}
