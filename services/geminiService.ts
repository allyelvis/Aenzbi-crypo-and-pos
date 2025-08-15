
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getCryptoNewsSummary = async (): Promise<string> => {
  try {
    const prompt = `
      Summarize the top 3 most important cryptocurrency market news stories from the last 24 hours.
      For each story, provide a brief, easy-to-understand summary.
      Format the output as a single block of text, using markdown for headers and bullet points.
      Example:
      ### Bitcoin Hits New High
      - Bitcoin surged past $70,000 due to increased institutional investment...
      ### Ethereum Upgrade Successful
      - The latest Ethereum network upgrade, 'Dencun', went live, reducing transaction fees...
      ### Solana DeFi Growth
      - The Solana ecosystem has seen a significant increase in DeFi activity...
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching crypto news summary:", error);
    return "Could not fetch AI-powered news summary. Please check your API key and network connection.";
  }
};
