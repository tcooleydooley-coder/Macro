import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true,
});

/**
 * Ask Claude to calculate macros for a food description.
 * Returns { calories, protein, carbs, fat, name } or throws.
 */
export async function calculateMacros(foodDescription, quantity = '1 serving') {
  const prompt = `You are a nutrition expert. Calculate the macronutrients for the following food item and quantity.

Food: ${foodDescription}
Quantity: ${quantity}

Respond ONLY with a JSON object in this exact format (no markdown, no explanation):
{
  "name": "descriptive food name",
  "calories": <number>,
  "protein": <number in grams>,
  "carbs": <number in grams>,
  "fat": <number in grams>
}

Use your best nutritional knowledge. Round to one decimal place.`;

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 256,
    messages: [{ role: 'user', content: prompt }],
  });

  const text = message.content[0].text.trim();
  return JSON.parse(text);
}

/**
 * Ask Claude to calculate macros from a food product object (from Open Food Facts).
 */
export async function calculateMacrosFromProduct(product, quantity, unit) {
  const productInfo = `
Product name: ${product.product_name || 'Unknown'}
Brand: ${product.brands || 'Unknown'}
Per 100g - Calories: ${product.nutriments?.['energy-kcal_100g'] ?? 'unknown'} kcal, Protein: ${product.nutriments?.proteins_100g ?? 'unknown'}g, Carbs: ${product.nutriments?.carbohydrates_100g ?? 'unknown'}g, Fat: ${product.nutriments?.fat_100g ?? 'unknown'}g
Serving size: ${product.serving_size || 'unknown'}
`;

  const prompt = `You are a nutrition expert. Given this food product's nutritional data, calculate the macros for the quantity specified.

${productInfo}

Quantity consumed: ${quantity} ${unit}

Respond ONLY with a JSON object in this exact format (no markdown, no explanation):
{
  "name": "descriptive food name with brand",
  "calories": <number>,
  "protein": <number in grams>,
  "carbs": <number in grams>,
  "fat": <number in grams>
}

If per-100g data is available, scale it to the quantity. Round to one decimal place.`;

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 256,
    messages: [{ role: 'user', content: prompt }],
  });

  const text = message.content[0].text.trim();
  return JSON.parse(text);
}
