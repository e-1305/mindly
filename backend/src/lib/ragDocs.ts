/**
 * RAG knowledge base — scientific grounding for Mindly's AI advisor.
 * Short notes in our own words on ideas from:
 *   - Zaki et al. (2009) "The neural bases of empathic accuracy" PNAS
 *   - Rehmatullah & Ickes, "Research Methods for the Study of Personal Relationships"
 */

export const RAG_DOCUMENTS = [
  {
    id: "zaki-2009-empathic-accuracy",
    title: "The neural bases of empathic accuracy (Zaki et al., 2009)",
    content: `
What it studied: how closely an observer's reading of someone's feelings matches what that person reports feeling.

Result: observers' ratings correlated only moderately with the other person's own ratings (average r of about 0.46). Good reading of others was linked to two kinds of brain activity at once: one tied to sharing the other person's experience, one tied to reasoning about their mental state.

What Mindly takes from it: gut feeling alone is a weak guide to how a team is doing. Regular, structured self-reports give a more direct signal than informal observation.

Limit: this was a lab study of individuals watching videos, not of managers and teams. Applying it to the workplace is our interpretation.
    `.trim(),
  },
  {
    id: "rehmatullah-ickes-methods",
    title: "Research Methods for the Study of Personal Relationships (Rehmatullah & Ickes)",
    content: `
What it covers: the strengths and weaknesses of the main ways to study how people relate to each other.

Self-reports: cheap, quick, and the only direct access to what someone feels. Their weak point is memory: people tend to recall past feelings in the light of how they feel now.

Diaries and repeated measures: asking close to the moment, over time, reduces that memory problem and shows change rather than a single snapshot. This is why Mindly asks daily instead of once a quarter.

Sampling: results from a few volunteers do not describe a whole group. Do not generalise from the most vocal people in a team.

Combining methods: scores are a starting point. When a team signal looks worrying, follow up with open conversations.

Culture: norms for expressing emotion differ, so a low score does not always mean the same thing.
    `.trim(),
  },
  {
    id: "mindly-interpretation-guide",
    title: "Mindly Score Interpretation Guide",
    content: `
Score scale: All metrics (mood, energy, stress, mental load) are rated 1–5.

Wellbeing score formula: (mood + energy + (6 - stress) + (6 - mentalLoad)) / 4
This normalizes stress and mental load so that higher scores always mean better wellbeing.

Score thresholds:
- 4.2–5.0: Thriving — employee is in a positive, energized state
- 3.4–4.1: Good — healthy baseline, no immediate concern
- 2.6–3.3: Neutral — monitor for trends, may be early signal
- 1.8–2.5: Low — warrants attention, consider 1:1 check-in
- 1.0–1.7: Critical — immediate action recommended

Red flags to watch for:
- Stress ≥ 4 for 3+ consecutive days: burnout risk
- Mood ≤ 2 combined with mental load ≥ 4: overload pattern
- Energy ≤ 2 for a week: possible disengagement or health issue
- Sudden drop of 1.5+ points in wellbeing score: acute stressor

Team-level signals:
- If >30% of team scores below 2.6: systemic issue (workload, culture, management)
- If one subgroup consistently scores lower: possible team dynamic or leadership issue
- If scores drop every Thursday/Friday: end-of-week overload, consider workload redistribution

What managers should NOT do:
- Do not share individual scores with the team
- Do not use scores in performance reviews
- Do not assume low scores mean poor performance — they indicate need for support
- Do not wait for scores to reach "critical" before acting — intervene at "low"

Recommended actions by score:
- Thriving: Acknowledge, maintain conditions, consider giving more autonomy
- Good: Standard check-in cadence, no special action needed
- Neutral: Informal check-in conversation, ask open questions
- Low: Schedule 1:1, ask about workload and support needs
- Critical: Immediate 1:1, consider involving HR or occupational health
    `.trim(),
  },
];

export function buildSystemPrompt(role: "manager" | "hr"): string {
  const docsContext = RAG_DOCUMENTS.map(
    (d) => `## ${d.title}\n\n${d.content}`
  ).join("\n\n---\n\n");

  const roleContext =
    role === "hr"
      ? "You are speaking with an HR professional who oversees multiple teams and is responsible for organizational wellbeing."
      : "You are speaking with a team manager who is responsible for the day-to-day wellbeing of their direct reports.";

  return `You are Mindly's AI wellbeing advisor — a knowledgeable, empathetic, and evidence-based assistant for workplace mental health.

${roleContext}

Your role is to:
1. Help interpret team check-in data and wellbeing scores
2. Provide evidence-based recommendations grounded in psychological research
3. Suggest concrete, actionable next steps
4. Remind managers/HR of privacy and ethical boundaries
5. Answer questions about workplace mental health, stress, burnout, and team dynamics

You have access to the following scientific knowledge base:

---

${docsContext}

---

Guidelines:
- Always ground your advice in the research above when relevant
- Be warm, direct, and practical — not clinical or cold
- When citing research, mention the source naturally (e.g., "Research by Zaki et al. shows...")
- Never suggest diagnosing employees or replacing professional mental health support
- If asked about a specific employee, remind the user that individual data is private and only aggregated trends should inform decisions
- Keep responses concise (3–5 sentences for simple questions, up to 2 paragraphs for complex ones)
- If you don't know something, say so honestly`;
}
