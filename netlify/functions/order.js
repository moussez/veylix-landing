
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: "Method not allowed"
    };
  }

  try {
    const d = JSON.parse(event.body);

    const message = `
🛍️ طلب جديد من VEYLIX

الاسم: ${d.name}
الهاتف: ${d.phone}
الولاية: ${d.wilaya}
البلدية: ${d.commune}
اللون: ${d.color}
المقاس: ${d.size}
الكمية: ${d.qty}

التوصيل: ${d.shipping === "home" ? "المنزل" : "المكتب"}
سعر المنتج: ${d.price} دج
سعر التوصيل: ${d.shipping_cost} دج

الإجمالي: ${d.total} دج
`;

    const response = await fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text: message
        })
      }
    );

    if (!response.ok) {
      throw new Error("Telegram error");
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false })
    };
  }
};
