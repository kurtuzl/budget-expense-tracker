const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_KEY,
});

exports.validateExpense = async (data) => {
  const prompt = `
  Check if this expense data is valid:
  ${JSON.stringify(data)}

  Return missing or invalid fields only.
  `;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  return response.choices[0].message.content;
};