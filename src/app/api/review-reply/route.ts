import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";

interface ReplyOption {
  tone: string;
  reply: string;
  seoTip: string;
}

function buildFallbackReplies(
  businessName: string,
  city: string,
  service: string,
  rating: number,
  reviewText: string
): { mode: "instant-preview"; replies: ReplyOption[] } {
  const biz = businessName.trim() || "our team";
  const loc = city.trim() ? ` in ${city.trim()}` : "";
  const svc = service.trim() || "service";
  const isNegative = rating <= 3;

  if (isNegative) {
    return {
      mode: "instant-preview",
      replies: [
        {
          tone: "Calm & De-escalating",
          reply: `Thank you for sharing this feedback. At ${biz}, we take every experience seriously and we're sorry we fell short on your recent ${svc}${loc}. Please reach out to our manager directly so we can look into what happened and make this right for you.`,
          seoTip: "Moves the conversation offline fast while showing future Google readers you care.",
        },
        {
          tone: "Short & Professional",
          reply: `We appreciate you letting us know about your experience with ${biz}. This isn't the standard we hold ourselves to for ${svc}${loc}. Please call or email our office with your name so we can resolve this promptly.`,
          seoTip: "Concise, non-defensive, and protects your brand reputation.",
        },
        {
          tone: "Accountable & Solution-First",
          reply: `I'm truly sorry to hear about the frustration described here. We'd love the chance to review your ${svc} order and fix this immediately. Please contact our owner directly at your convenience—we want every customer${loc} to feel 100% taken care of.`,
          seoTip: "Directly counters negative sentiment for prospects reading 1-star reviews first.",
        },
      ],
    };
  }

  const snippet = reviewText.slice(0, 45).trim();
  return {
    mode: "instant-preview",
    replies: [
      {
        tone: "Local SEO Power Reply",
        reply: `Thank you so much for the ${rating}-star review! Our crew at ${biz} loved helping with your ${svc}${loc}. Hearing feedback like yours makes our day—please reach out anytime you or your neighbors need reliable ${svc}!`,
        seoTip: `Naturally reinforces "${svc}" and "${city || "local area"}" keywords for Google Maps ranking.`,
      },
      {
        tone: "Warm & Personal",
        reply: `We really appreciate you taking a moment to share this! Thank you for trusting ${biz} with your ${svc}. We're thrilled everything went smoothly and look forward to serving you again whenever you need us.`,
        seoTip: "Feels genuine and human—boosts click-to-call conversion from Google Maps.",
      },
      {
        tone: "Short & Punchy",
        reply: `Thanks a ton for the ${rating} stars and kind words${snippet ? "" : ""}! We're grateful for your business at ${biz} and are always here whenever you need ${svc}${loc}.`,
        seoTip: "Quick to post when replying to a batch of weekly 5-star reviews.",
      },
    ],
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const reviewText = String(body.reviewText || "").trim();
    const businessName = String(body.businessName || "").trim();
    const city = String(body.city || "").trim();
    const service = String(body.service || "").trim();
    const rating = Math.min(5, Math.max(1, Number(body.rating || 5)));

    if (!reviewText) {
      return NextResponse.json(
        { error: "Please paste a customer review first." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        buildFallbackReplies(businessName, city, service, rating, reviewText)
      );
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are a Local SEO and customer-reputation specialist. Write 3 distinct Google Business Profile review replies for this customer review.

Business Name: ${businessName || "Local Business"}
City: ${city || "Not specified"}
Main Service/Keyword: ${service || "Not specified"}
Star Rating: ${rating}/5
Customer Review: "${reviewText.slice(0, 2000)}"

Rules:
- Never sound robotic or generic.
- Naturally weave in the city and main service keyword once in the SEO-focused option (without stuffing).
- If rating <= 3, stay calm, empathetic, non-defensive, and invite them offline to resolve it.
- Keep each reply 2–4 sentences.

Return strict JSON: { "replies": [{ "tone": string, "reply": string, "seoTip": string }] }`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            replies: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  tone: { type: Type.STRING },
                  reply: { type: Type.STRING },
                  seoTip: { type: Type.STRING },
                },
                required: ["tone", "reply", "seoTip"],
              },
            },
          },
          required: ["replies"],
        },
      },
    });

    const parsed = JSON.parse(response.text || "{}") as { replies: ReplyOption[] };
    return NextResponse.json({
      mode: "gemini-live",
      replies: parsed.replies || [],
    });
  } catch (err) {
    console.error("Review reply API error:", err);
    return NextResponse.json(
      { error: "Could not generate replies right now. Please try again." },
      { status: 500 }
    );
  }
}
