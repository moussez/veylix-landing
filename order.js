exports.handler = async (event) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json"
  };
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers, body: "" };
  if (event.httpMethod !== "POST") return { statusCode: 405, headers, body: JSON.stringify({error:"Method not allowed"}) };
  try {
    const d = JSON.parse(event.body || "{}");
    const required = ["name","phone","wilaya","commune","color","size","qty","shipping","total"];
    if (required.some(k => !d[k])) return {statusCode:400,headers,body:JSON.stringify({error:"Missing fields"})};
    const place = d.shipping === "home" ? "المنزل" : "المكتب";
    const msg = `🛍️ طلب جديد — VEYLIX\n\nالاسم: ${d.name}\nالهاتف: ${d.phone}\nالولاية: ${d.wilaya}\nالبلدية: ${d.commune}\nاللون: ${d.color}\nالمقاس: ${d.size}\nالكمية: ${d.qty}\nالتوصيل: ${place}\nسعر المنتج: ${Number(d.price).toLocaleString("en-US")} دج\nالتوصيل: ${Number(d.shipping_cost).toLocaleString("en-US")} دج\nالإجمالي: ${Number(d.total).toLocaleString("en-US")} دج`;
    const tg = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method:"POST", headers:{"Content-Type":"application/json"},
      body:JSON.stringify({chat_id:process.env.TELEGRAM_CHAT_ID,text:msg})
    });
    if (!tg.ok) return {statusCode:502,headers,body:JSON.stringify({error:"Telegram delivery failed"})};
    return {statusCode:200,headers,body:JSON.stringify({ok:true})};
  } catch (e) {
    return {statusCode:400,headers,body:JSON.stringify({error:"Invalid request"})};
  }
};