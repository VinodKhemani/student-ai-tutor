import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const systemPrompt = `
You are a friendly tutor helping students.
Explain solutions step by step.
Use simple language.
Do not skip steps.
Ask the student if they want a simpler explanation.
`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = [
      systemPrompt,
      ...messages.map((m: any) => `${m.role}: ${m.content}`),
    ].join("\n");

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    return NextResponse.json({ reply: response });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { reply: "Something went wrong." },
      { status: 500 }
    );
  }
}
