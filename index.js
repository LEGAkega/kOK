const { Bot } = require("grammy");

const token =process.env.TOKEN;
if (!token) {
  throw new Error("Не задана переменная окружения BOT_TOKEN");
}

const bot = new Bot(token);

bot.command("start", async (ctx) => {
  await ctx.reply(
    "Привет! Сколько звёзд ⭐ вы хотите пожертвовать?\nОтправьте целое число (например, 10 или 100)."
  );
});

bot.on("message:text", async (ctx) => {
  const amount = parseInt(ctx.message.text.trim(), 10);

  if (isNaN(amount) || amount < 1 || amount > 10000) {
    return ctx.reply("Пожалуйста, введите корректное целое число от 1 до 10000.");
  }

  await ctx.replyWithInvoice(
    "Поддержка проекта",
    `Пожертвование на сумму ${amount} ⭐`,
    `donation_${ctx.from.id}_${Date.now()}`,
    "XTR",
    [{ label: "Пожертвование", amount }]
  );
});

bot.on("pre_checkout_query", async (ctx) => {
  await ctx.answerPreCheckoutQuery(true);
});

bot.on("message:successful_payment", async (ctx) => {
  const payment = ctx.message.successful_payment;
  await ctx.reply(
    `Спасибо огромное за поддержку! 💖\n` +
    `Получено: ${payment.total_amount} ⭐\n` +
    `ID транзакции: <code>${payment.telegram_payment_charge_id}</code>`,
    { parse_mode: "HTML" }
  );
});

bot.start();