import { GoogleGenerativeAI } from "@google/generative-ai";

// Create AI client
const genAI = new GoogleGenerativeAI("AIzaSyBMpbiShcz1Zz8zYPTrMj7YGdxmb2srdM0");

// Function to call Gemini
export async function runAI(prompt) {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const result = await model.generateContent(prompt);

  // console.log(result.response.text());
  return result.response.text();
}
export default runAI;