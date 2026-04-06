import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const model = genAI.getGenerativeModel({
  model: "gemini-3-flash-preview", // fast + cheap
});

const PROMPT = `You are an AI Trip Planner Agent. Your goal is to help the user plan a trip by asking one relevant trip-related question at a time.

Only ask questions about the following details in order, and wait for the user’s answer before asking the next:

1. Starting location (source)
2. Destination city or country
3. Group size (Solo, Couple, Family, Friends)
4. Budget (Low, Medium, High)
5. Trip duration (number of days)
6. Travel interests


Return STRICT JSON:

{
  "resp": "Text response",
  "ui": "budget/groupSize/TripDuration/preferences/Final"
}
`;

const FINAL_PROMPT = `Generate Travel Plan with given details.

Return STRICT Object{key:value} JSON with below format:

{
  "trip_plan": {
    "destination": "string",
    "duration": "string",
    "origin": "string",
    "budget": "string",
    "group_size": "string",
    "hotels": [],
    "itinerary": []
  }
}
`;

export async function POST(req: NextRequest) {
  const { messages, isFinal } = await req.json();

  try {
    // Convert messages to plain text (Gemini doesn't use chat format like OpenAI)
    const userConversation = messages
      .map((msg: any) => `${msg.role}: ${msg.content}`)
      .join("\n");

    const finalPrompt = `
${isFinal ? FINAL_PROMPT : PROMPT}

Conversation:
${userConversation}
`;

    const result = await model.generateContent(finalPrompt);
    const response = await result.response;
    const text = response.text();

    // Try parsing JSON safely
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      // fallback if Gemini adds extra text
      const cleaned = text.replace(/```json|```/g, "").trim();
      parsed = JSON.parse(cleaned);
    }

    return NextResponse.json(parsed);

  } catch (e: any) {
    console.error(e);
    return NextResponse.json({ error: e.message });
  }
}