import { useState } from "react";

const SECTIONS = [
  {
    id: "brand",
    title: "Brand Basics",
    icon: "🏷️",
    color: "#FF6584",
    subtitle: "Let's start with the foundation — who your brand truly is.",
    fields: [
      { id: "brandName", label: "What is the brand name?", type: "text", placeholder: "e.g. Nova Skincare" },
      { id: "industry", label: "What industry or niche are you in?", type: "text", placeholder: "e.g. Beauty, Fitness, Tech, Food & Beverage" },
      { id: "brandAge", label: "How long has the brand been active?", type: "text", placeholder: "e.g. Just launched, 2 years, 10+ years" },
      { id: "oneLiner", label: "What does your brand do? Describe it in one sentence.", type: "textarea", placeholder: "Imagine explaining it to someone at a party who has never heard of you.", rows: 2 },
      { id: "mission", label: "What is the brand's mission or core belief?", type: "textarea", placeholder: "Why does this brand exist beyond making money? What does it stand for?", rows: 3 },
      { id: "differentiation", label: "What makes your brand different from competitors?", type: "textarea", placeholder: "What is your unique edge? Why should someone choose you?", rows: 3 },
      { id: "website", label: "Brand Website / URL", type: "text", placeholder: "https://yourbrand.com" },
      { id: "market", label: "Primary Location / Market", type: "text", placeholder: "e.g. Global, Nigeria, UK, US, West Africa" },
      { id: "personality", label: "Describe your brand's personality in your own words.", type: "textarea", placeholder: "If your brand was a person, how would you describe them? Funny? Sophisticated? Bold? Caring?", rows: 3 },
    ],
  },
  {
    id: "audience",
    title: "Your Audience & Competitors",
    icon: "🎯",
    color: "#43C6AC",
    subtitle: "Who are you speaking to, and who are you up against?",
    fields: [
      { id: "ageRange", label: "Who is your ideal customer? (Age range)", type: "text", placeholder: "e.g. 18–24, 25–35, 35–50" },
      { id: "gender", label: "Gender (if relevant)", type: "text", placeholder: "e.g. Mostly women, mixed, primarily men" },
      { id: "interests", label: "What are their interests, hobbies, and values?", type: "textarea", placeholder: "What do they care about in life? What do they spend time and money on?", rows: 3 },
      { id: "problemSolved", label: "What problem does your brand solve for them?", type: "textarea", placeholder: "What pain point, frustration, or desire does your brand address?", rows: 3 },
      { id: "customerPersona", label: "Describe your ideal customer as a person.", type: "textarea", placeholder: 'Give them a name, job, lifestyle. e.g. "Sarah, 28, works in marketing, loves clean eating, shops online."', rows: 4 },
      { id: "competitors", label: "Who are your top 2–3 competitors?", type: "textarea", placeholder: "List brand names. Include their social media handles if you know them.", rows: 2 },
      { id: "competitorLikes", label: "What do you like or dislike about how competitors show up on social media?", type: "textarea", placeholder: "Any accounts — competitor or not — that you admire? What do they do well?", rows: 3 },
    ],
  },
  {
    id: "goals",
    title: "Goals & Platforms",
    icon: "🚀",
    color: "#F7971E",
    subtitle: "Where do you want to show up, and what does success look like?",
    fields: [
      { id: "platforms", label: "Which platforms do you want to be active on?", type: "checkbox", options: ["Instagram", "TikTok", "LinkedIn", "X / Twitter", "Facebook", "YouTube", "Threads", "Pinterest"] },
      { id: "goals", label: "What are your main goals for social media?", type: "checkbox", options: ["Grow followers / audience", "Drive website traffic", "Generate leads / enquiries", "Sell products / services", "Build brand awareness", "Educate my audience", "Build community", "Establish thought leadership"] },
      { id: "success3m", label: "What does success look like to you in 3 months?", type: "textarea", placeholder: 'Be specific. e.g. "500 new followers, 3 new client enquiries/month, 10k TikTok views."', rows: 2 },
      { id: "success12m", label: "What does success look like in 12 months?", type: "textarea", placeholder: "Think bigger — where do you want to be?", rows: 2 },
      { id: "postingFreq", label: "How often do you want to post per week?", type: "text", placeholder: "e.g. Daily, 3x/week, 5x/week per platform" },
      { id: "whoManages", label: "Do you have someone to manage posting?", type: "text", placeholder: "e.g. Me, a team member, an agency" },
      { id: "followingVsSales", label: "Priority: Growing your following vs driving sales?", type: "scale", leftLabel: "Growing Following", rightLabel: "Driving Sales" },
      { id: "upcomingCampaigns", label: "Are there any upcoming campaigns, launches, or events to plan around?", type: "textarea", placeholder: "Product launches, seasonal campaigns, events, collaborations, anniversaries.", rows: 3 },
    ],
  },
  {
    id: "content",
    title: "Content & Brand Voice",
    icon: "✍️",
    color: "#A770EF",
    subtitle: "Let's shape what your content will look, feel, and sound like.",
    fields: [
      { id: "contentTypes", label: "What types of content do you want to create?", type: "checkbox", options: ["Educational / Tips", "Behind the scenes", "Product showcases", "Customer stories / UGC", "Motivational / Inspirational", "Promotions / Offers", "Staff / Team content", "Trending / Meme content"] },
      { id: "contentPillars", label: "What topics could you talk about endlessly?", type: "textarea", placeholder: "List 5–10 topics your brand can speak on with authority or passion. These become your content pillars.", rows: 4 },
      { id: "threeWords", label: "Pick 3 words that describe how your brand should sound.", type: "text", placeholder: "e.g. Bold, Warm, Witty  —  or  —  Luxurious, Calm, Expert" },
      { id: "tone", label: "What tone feels most natural for your brand?", type: "checkbox", options: ["Playful & fun", "Professional & authoritative", "Warm & friendly", "Bold & confident", "Inspirational", "Educational & informative", "Luxury & aspirational", "Raw & honest"] },
      { id: "signaturePhrases", label: "Are there phrases or sayings your brand always uses?", type: "textarea", placeholder: "Signature lines, taglines, terms your audience knows you by.", rows: 2 },
      { id: "avoidTopics", label: "Are there topics, words, or themes your brand should NEVER touch?", type: "textarea", placeholder: "Sensitive topics, competitor names, political views, anything off-limits.", rows: 2 },
      { id: "inspoAccounts", label: "Share 1–3 accounts whose content style you love.", type: "textarea", placeholder: "Why do you like them? What do they do that you want to replicate or get inspired by?", rows: 3 },
    ],
  },
];

const C = {
  bg: "#0D0D1A",
  card: "#14142A",
  cardHover: "#1A1A35",
  border: "#26264A",
  text: "#EEEEFF",
  muted: "#7070A0",
  soft: "#404070",
};

function FormField({ field, value, onChange, onToggle, color }) {
  const baseInput = {
    width: "100%", background: C.card,
    border: `1.5px solid ${value ? color + "90" : C.border}`,
    borderRadius: 10, padding: "12px 16px", fontSize: 13.5, color: C.text,
    outline: "none", boxSizing: "border-box", fontFamily: "inherit",
    transition: "border-color 0.2s, background 0.2s",
  };

  if (field.type === "text" || field.type === "email" || field.type === "date") {
    return (
      <input
        type={field.type} value={value || ""} placeholder={field.placeholder || ""}
        onChange={e => onChange(e.target.value)} style={baseInput}
        onFocus={e => { e.target.style.borderColor = color; e.target.style.background = C.cardHover; }}
        onBlur={e => { e.target.style.borderColor = value ? color + "90" : C.border; e.target.style.background = C.card; }}
      />
    );
  }
  if (field.type === "textarea") {
    return (
      <textarea
        value={value || ""} placeholder={field.placeholder || ""} rows={field.rows || 3}
        onChange={e => onChange(e.target.value)}
        style={{ ...baseInput, resize: "vertical", lineHeight: 1.7 }}
        onFocus={e => { e.target.style.borderColor = color; e.target.style.background = C.cardHover; }}
        onBlur={e => { e.target.style.borderColor = value ? color + "90" : C.border; e.target.style.background = C.card; }}
      />
    );
  }
  if (field.type === "checkbox") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {field.options.map(opt => {
          const checked = (value || []).includes(opt);
          return (
            <div key={opt} onClick={() => onToggle(opt)}
              style={{ display: "flex", alignItems: "center", gap: 10, background: checked ? color + "15" : C.card, border: `1.5px solid ${checked ? color : C.border}`, borderRadius: 10, padding: "10px 14px", cursor: "pointer", transition: "all 0.15s", userSelect: "none" }}>
              <div style={{ width: 18, height: 18, borderRadius: 5, border: `2px solid ${checked ? color : C.soft}`, background: checked ? color : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.15s" }}>
                {checked && <span style={{ color: "white", fontSize: 11, fontWeight: "bold", lineHeight: 1 }}>✓</span>}
              </div>
              <span style={{ fontSize: 12.5, color: checked ? C.text : C.muted, lineHeight: 1.3 }}>{opt}</span>
            </div>
          );
        })}
      </div>
    );
  }
  if (field.type === "scale") {
    const val = parseInt(value) || 0;
    return (
      <div>
        <div style={{ display: "flex", gap: 5, marginBottom: 8 }}>
          {[1,2,3,4,5,6,7,8,9,10].map(n => (
            <div key={n} onClick={() => onChange(n)}
              style={{ flex: 1, height: 42, borderRadius: 8, background: n <= val ? color : C.card, border: `1.5px solid ${n <= val ? color : C.border}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 12, fontWeight: "bold", color: n <= val ? "white" : C.muted, transition: "all 0.15s", userSelect: "none" }}>
              {n}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 11, color: C.muted }}>← {field.leftLabel}</span>
          <span style={{ fontSize: 11, color: C.muted }}>{field.rightLabel} →</span>
        </div>
      </div>
    );
  }
  return null;
}

export default function App() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);

  const section = SECTIONS[step];
  const isLast = step === SECTIONS.length - 1;

  function update(id, val) { setAnswers(p => ({ ...p, [id]: val })); }
  function toggle(id, opt) {
    setAnswers(p => {
      const cur = p[id] || [];
      return { ...p, [id]: cur.includes(opt) ? cur.filter(o => o !== opt) : [...cur, opt] };
    });
  }

  function handleComplete() {
    const lines = [];
    lines.push("╔══════════════════════════════════════════════════╗");
    lines.push("║       BRAND DISCOVERY & CONTENT BRIEF           ║");
    lines.push("╚══════════════════════════════════════════════════╝");
    lines.push(`\nCompleted: ${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`);
    lines.push(`Brand: ${answers.brandName || "—"}\n`);

    SECTIONS.forEach(sec => {
      lines.push(`\n${"━".repeat(52)}`);
      lines.push(`  ${sec.icon}  ${sec.title.toUpperCase()}`);
      lines.push("━".repeat(52));
      sec.fields.forEach(f => {
        const v = answers[f.id];
        if (!v || (Array.isArray(v) && !v.length)) return;
        lines.push(`\n▸ ${f.label}`);
        if (Array.isArray(v)) v.forEach(i => lines.push(`    ✓ ${i}`));
        else if (f.type === "scale") lines.push(`    Score: ${v}/10  (${f.leftLabel} ← → ${f.rightLabel})`);
        else lines.push(`    ${v}`);
      });
    });

    lines.push(`\n${"━".repeat(52)}`);
    lines.push("  Share this file with your content creator or Claude");
    lines.push("  to begin building your social media strategy.");
    lines.push("━".repeat(52));

    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `brand-brief-${(answers.brandName || "client").toLowerCase().replace(/\s+/g, "-")}.txt`;
    a.click();
    setDone(true);
  }

  if (done) return (
    <div style={{ minHeight: "100vh", background: C.bg, display: "flex", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "Georgia, serif" }}>
      <div style={{ textAlign: "center", maxWidth: 460 }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>✅</div>
        <h1 style={{ color: C.text, fontSize: 26, marginBottom: 12 }}>Brief Complete!</h1>
        <p style={{ color: C.muted, fontSize: 14, lineHeight: 1.8, marginBottom: 28 }}>
          Your brand discovery brief has been downloaded. Share the file with your content creator or agency to get your strategy started.
        </p>
        <button onClick={() => { setDone(false); setStep(0); setAnswers({}); }}
          style={{ background: "#A770EF", color: "white", border: "none", borderRadius: 10, padding: "12px 28px", fontSize: 14, cursor: "pointer", fontWeight: "bold", fontFamily: "inherit" }}>
          Start Again
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "Georgia, serif", color: C.text }}>
      {/* Top bar */}
      <div style={{ background: C.card, borderBottom: `1px solid ${C.border}`, padding: "14px 24px", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 660, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontSize: 13, color: C.muted, fontStyle: "italic" }}>Brand Discovery Brief</span>
            <span style={{ fontSize: 12, color: C.muted }}>{step + 1} / {SECTIONS.length}</span>
          </div>
          <div style={{ height: 3, background: C.border, borderRadius: 4 }}>
            <div style={{ height: "100%", width: `${((step + 1) / SECTIONS.length) * 100}%`, background: `linear-gradient(90deg, ${section.color}, ${section.color}88)`, borderRadius: 4, transition: "width 0.4s" }} />
          </div>
          <div style={{ display: "flex", gap: 5, marginTop: 10, overflowX: "auto" }}>
            {SECTIONS.map((s, i) => (
              <button key={s.id} onClick={() => setStep(i)}
                style={{ background: i === step ? s.color + "20" : "transparent", border: `1px solid ${i === step ? s.color : C.border}`, borderRadius: 20, padding: "3px 12px", fontSize: 11, color: i < step ? s.color : i === step ? s.color : C.muted, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0, transition: "all 0.2s", fontFamily: "inherit" }}>
                {i < step ? "✓ " : ""}{s.icon} {s.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ maxWidth: 660, margin: "0 auto", padding: "32px 24px 110px" }}>
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: section.color + "15", border: `1px solid ${section.color}40`, borderRadius: 20, padding: "5px 14px", marginBottom: 14 }}>
            <span style={{ fontSize: 16 }}>{section.icon}</span>
            <span style={{ fontSize: 10, fontWeight: "bold", color: section.color, letterSpacing: 2, textTransform: "uppercase" }}>Step {step + 1} of {SECTIONS.length}</span>
          </div>
          <h2 style={{ fontSize: 22, fontWeight: "bold", margin: "0 0 6px", color: C.text }}>{section.title}</h2>
          <p style={{ fontSize: 13, color: C.muted, margin: 0, fontStyle: "italic", lineHeight: 1.5 }}>{section.subtitle}</p>
        </div>

        {section.fields.map(field => (
          <div key={field.id} style={{ marginBottom: 22 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: "bold", color: C.text, marginBottom: 7, lineHeight: 1.4 }}>
              {field.label}
            </label>
            <FormField field={field} value={answers[field.id]} color={section.color}
              onChange={val => update(field.id, val)}
              onToggle={opt => toggle(field.id, opt)} />
          </div>
        ))}
      </div>

      {/* Bottom nav */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: C.card, borderTop: `1px solid ${C.border}`, padding: "14px 24px" }}>
        <div style={{ maxWidth: 660, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={() => setStep(s => s - 1)} disabled={step === 0}
            style={{ background: "transparent", border: `1.5px solid ${step === 0 ? C.border : C.soft}`, borderRadius: 10, padding: "10px 20px", fontSize: 13, color: step === 0 ? C.border : C.muted, cursor: step === 0 ? "not-allowed" : "pointer", fontFamily: "inherit" }}>
            ← Back
          </button>
          <span style={{ fontSize: 11, color: C.muted }}>{Math.round(((step + 1) / SECTIONS.length) * 100)}% complete</span>
          <button onClick={isLast ? handleComplete : () => setStep(s => s + 1)}
            style={{ background: isLast ? `linear-gradient(135deg, ${section.color}, #FF6584)` : section.color, border: "none", borderRadius: 10, padding: "10px 24px", fontSize: 13, color: "white", cursor: "pointer", fontWeight: "bold", fontFamily: "inherit", boxShadow: `0 4px 16px ${section.color}44` }}
            onMouseOver={e => e.currentTarget.style.opacity = "0.88"}
            onMouseOut={e => e.currentTarget.style.opacity = "1"}>
            {isLast ? "✓ Complete & Download" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}
