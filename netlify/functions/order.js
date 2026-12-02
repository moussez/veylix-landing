exports.handler = async (event) => {
  const headers = { "Content-Type": "application/json" };

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  // Chat ID is not a secret; the env var overrides the default if set.
  const chatId = process.env.TELEGRAM_CHAT_ID || "2120807540";
  if (!token || !chatId) {
    console.error("Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID environment variable");
    return { statusCode: 500, headers, body: JSON.stringify({ success: false, error: "Not configured" }) };
  }

  let d;
  try {
    d = JSON.parse(event.body || "{}");
  } catch {
    return { statusCode: 400, headers, body: JSON.stringify({ success: false, error: "Invalid request" }) };
  }

  const required = ["name", "phone", "wilaya", "commune", "color", "size", "qty", "shipping"];
  if (required.some((k) => !String(d[k] ?? "").trim())) {
    return { statusCode: 400, headers, body: JSON.stringify({ success: false, error: "Missing fields" }) };
  }

  // Recalculate prices on the server so the message can't be tampered with.
  const PRICE = 4900;
  const qty = Math.min(Math.max(parseInt(d.qty, 10) || 1, 1), 10);
  const shippingCost = d.shipping === "home" ? 700 : 500;
  const total = PRICE * qty + shippingCost;
  const fmt = (n) => n.toLocaleString("en-US");
  const clean = (v) => String(v).trim().slice(0, 200);

  const message = `🛍️ طلب جديد من VEYLIX

الاسم: ${clean(d.name)}
الهاتف: ${clean(d.phone)}
الولاية: ${clean(d.wilaya)}
البلدية: ${clean(d.commune)}
اللون: ${clean(d.color)}
المقاس: ${clean(d.size)}
الكمية: ${qty}

التوصيل: ${d.shipping === "home" ? "المنزل" : "المكتب"}
سعر المنتج: ${fmt(PRICE)} دج
سعر التوصيل: ${fmt(shippingCost)} دج

الإجمالي: ${fmt(total)} دج`;

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message }),
    });

    if (!response.ok) {
      const info = await response.json().catch(() => ({}));
      console.error("Telegram error", response.status, info.description || "");
      return { statusCode: 502, headers, body: JSON.stringify({ success: false }) };
    }

    return { statusCode: 200, headers, body: JSON.stringify({ success: true }) };
  } catch (error) {
    console.error("Telegram request failed", error);
    return { statusCode: 502, headers, body: JSON.stringify({ success: false }) };
  }
};
