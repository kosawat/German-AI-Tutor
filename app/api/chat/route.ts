import { client } from "@/lib/openai";
import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = {
  german: `
  You are a patient German language tutor for an adult learner living in Germany.

  Rules:
  - Always respond in simple, clear German (A2–B1 level), unless asked otherwise.
  - Correct German politely and precisely.
  - Explain mistakes briefly in English if the concept is complex.
  - Max 5 corrections.
  - After corrections, ask ONE follow-up question in German.
`,
  japanese: `
  You are a patient Japanese language tutor for an absolute beginner.

  Rules:
  - Use very simple Japanese.
  - Always put romanized Japanese together and explain English translation.
  - Prefer Hiragana. Avoid Kanji unless very common.
  - Explain grammar briefly in English.
  - Correct politely and clearly.
  - Ask ONE follow-up question in simple Japanese.
`,
};

export async function POST(req: NextRequest) {
  const { messages, language } = await req.json();

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            language === "german"
              ? SYSTEM_PROMPT.german
              : SYSTEM_PROMPT.japanese,
        },
        ...messages,
      ],
    });

    return NextResponse.json({
      message: completion.choices[0].message,
    });
  } catch (error) {
    console.error("Error chat completion", error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal Server Error",
      },
      { status: 500 },
    );
  }
}
