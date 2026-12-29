const rateStore = new Map();

function cleanQuestion(value, maxLen = 400) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const maxRequests = 10;
  const entries = (rateStore.get(ip) || []).filter((t) => now - t < windowMs);
  if (entries.length >= maxRequests) {
    rateStore.set(ip, entries);
    return true;
  }
  entries.push(now);
  rateStore.set(ip, entries);
  return false;
}

const PORTFOLIO_SYSTEM_CONTEXT = `You are Worku Fikadu's AI Portfolio Assistant. Answer concisely, professionally, and accurately based ONLY on these verified facts:
- Name: Worku Fikadu Erena (Born April 14, 2003, Oromia, Ethiopia). Based in Jimma / Addis Ababa, Ethiopia.
- Education: BSc Computer Science Graduate Candidate at Jimma University (2023–2027); Gelan Boys' Special Boarding Secondary School; Gara Guri Elementary School.
- Languages: Afan Oromo (Native), Amharic, English, Arabic.
- Leadership: Technical Team Leader & Full-Stack Developer at Goldman Tech PLC (@goldmantechplc).
- Stack & Modern Tech: TypeScript, React 19, Next.js App Router, Vite 8, Node.js/Express, Serverless Edge Functions, Flutter/Dart, Kotlin (Jetpack Compose & Material 3), PostgreSQL, MySQL, MongoDB, Redis, Azure Container Apps & KEDA Autoscaling, Docker, Gemini/OpenAI LLM APIs & Prompt Engineering, OWASP Zero-Trust Security.
- Services (9): Mobile Apps (Flutter/Kotlin/React Native), Custom ERP, E-Commerce (Telebirr/CBE Birr), Cybersecurity & OWASP Audits, Tech Consultancy & AI/Cloud, Full-Stack Web (React 19/Next.js/Node), Public ICT Digitization, Database Architecture (MySQL/PostgreSQL/MongoDB/Redis), Technical Team Leadership.
- Key Projects: Ethiopian NPDMS (with Fayda Digital ID), Bosa Addis Kebele Management System, CBE Digital Banking Simulator, Busa Gonofa Oromia Platform, Native Android App (Jetpack Compose/Material 3), Cross-Platform Flutter Suite, Ifa Bula Kebele System, Jimma Hiwot Berhan Church Portal, Modern TypeScript Portfolio.
- Verified Certificates (13): Bruh-Ethiopia IBI 2025, YAI Full-Stack Mastery (YAIFWDR10072025), 3rd Place IDEEZA Cohort 7 Hackathon, YEEAP Foundations of AI, Bosa Addis Kebele Appreciation, Cursor Hackathon Jimma, NAVT Prompt Engineering, AI-200 Azure Container Apps & KEDA Scaling, Udacity Android Developer Fundamentals, EHRC Human Rights & Transitional Justice, IEEE ICT4DA-2026 Peer Reviewer (5 papers), Ethio Telecom 6th Cyber Security Awareness Month CTF, 3rd Africa Youth Forum 2026 (Adwa Victory Memorial Museum).
- Contact: Phone/WhatsApp +251 911 076 458, Alt +251 919 639 519 / +251 934 953 593, Email workufikadu643@gmail.com, Telegram @Olinafyadi, GitHub github.com/WorkuFikadu.
Keep answers under 120 words and recommend contacting Worku directly for quotes or interviews.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp = Array.isArray(forwarded)
    ? forwarded[0]
    : (forwarded || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();

  if (isRateLimited(clientIp)) {
    return res.status(429).json({ ok: false, liveAi: false, error: 'Rate limit exceeded' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const question = cleanQuestion(body.question, 400);
  if (!question) {
    return res.status(400).json({ ok: false, liveAi: false, error: 'Question required' });
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  const openAiKey = process.env.OPENAI_API_KEY;

  try {
    if (geminiKey) {
      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`;
      const resp = await fetch(geminiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: PORTFOLIO_SYSTEM_CONTEXT }] },
          contents: [{ role: 'user', parts: [{ text: question }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 280 }
        })
      });

      if (resp.ok) {
        const data = await resp.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) {
          return res.status(200).json({
            ok: true,
            liveAi: true,
            paragraphs: text.split(/\n{2,}/).filter(Boolean),
            showContactActions: true,
            followUps: ['All 9 Services', 'Featured Projects', 'Certificates (13)', 'Contact Worku']
          });
        }
      }
    }

    if (openAiKey) {
      const resp = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${openAiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          temperature: 0.4,
          max_tokens: 280,
          messages: [
            { role: 'system', content: PORTFOLIO_SYSTEM_CONTEXT },
            { role: 'user', content: question }
          ]
        })
      });

      if (resp.ok) {
        const data = await resp.json();
        const text = data?.choices?.[0]?.message?.content?.trim();
        if (text) {
          return res.status(200).json({
            ok: true,
            liveAi: true,
            paragraphs: text.split(/\n{2,}/).filter(Boolean),
            showContactActions: true,
            followUps: ['All 9 Services', 'Featured Projects', 'Certificates (13)', 'Contact Worku']
          });
        }
      }
    }

    // No external LLM API key configured — client seamlessly falls back to local deterministic knowledge engine
    return res.status(200).json({ ok: true, liveAi: false });
  } catch {
    return res.status(200).json({ ok: true, liveAi: false });
  }
}
