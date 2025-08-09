import { NextApiRequest, NextApiResponse } from 'next';
import OpenAI from 'openai';
import { z } from 'zod';
import { mergeUserModels, initUserModel } from '../../lib/userModel';

const bodySchema = z.object({
  url: z.string().url(),
  note: z.string().min(3),
  type: z.enum(['image','video'])
});

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

// naive in-memory "user profile" for demo; replace with Supabase row by user id.
let DEMO_USER_MODEL = initUserModel();

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'});
  const parse = bodySchema.safeParse(req.body);
  if(!parse.success) return res.status(400).json({error: parse.error.flatten()});

  const { url, note, type } = parse.data;

  try {
    const system = `You are FocusLens, a practical visual analyst.
Task: Based on the ${type} content and the user's narrative, do ALL of the following:
- Summarize what matters in 3-5 sentences (no fluff).
- Verify or sanity-check any claims or visible details. Flag uncertainty.
- Provide 3-5 concrete recommendations or next steps.
- Extract user preference signals: brands, style notes, budget hints, interests. Return as minified JSON under "user_delta".`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: system },
        { role: "user", content: [
            { type: "text", text: "Analyze this content and the note."},
            { type: "input_text", text: note },
            { type: "input_image", image_url: url }
        ] }
      ],
      temperature: 0.2
    } as any);

    const text = response.choices?.[0]?.message?.content || "";
    let user_delta: any = null;
    const match = text.match(/\{[\s\S]*\}/);
    if(match){
      try { user_delta = JSON.parse(match[0]); } catch {}
    }

    if(user_delta){
      DEMO_USER_MODEL = mergeUserModels(DEMO_USER_MODEL, {
        interests: user_delta.interests || [],
        brands_mentioned: user_delta.brands_mentioned || [],
        style_notes: user_delta.style_notes || [],
        budget_hint: user_delta.budget_hint
      });
    }

    function section(label:string){
      const rx = new RegExp(label + "[:\-]\s*([\s\S]*?)(?=\n\n|$)", "i");
      const m = text.match(rx);
      return m ? m[1].trim() : "";
    }
    const summary = section("summary");
    const verification = section("verify|verification");
    let recsRaw = section("recommendations|next steps");
    const recommendations = recsRaw ? recsRaw.split(/\n|\•|\-/).map(x=>x.trim()).filter(Boolean).slice(0,5) : [];

    const price_check = "Price-check integration is not enabled in this demo.";

    return res.status(200).json({
      summary: summary || text.slice(0, 400),
      verification: verification || "No explicit verification returned; treat results as guidance, not absolute fact.",
      recommendations,
      price_check,
      user_model: DEMO_USER_MODEL
    });
  } catch (e:any){
    console.error(e);
    return res.status(500).json({error: e.message});
  }
}
