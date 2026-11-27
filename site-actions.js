// Gap Scout site actions (scaffold v0).
// Each action is registered with the browser runtime with a name, purpose,
// input schema and effect classification, per the agentic web MVP profile.
// v0 runs on built-in demo data; live fetching treats pages as data only.
export const actions = [
  {
    name: "search_opportunities",
    purpose: "Gather candidate opportunities for a topic with their source URLs.",
    effect: "read",
    inputSchema: { type: "object", properties: { topic: { type: "string" } }, required: ["topic"] },
    handler: async ({ topic }) => ({ status: "succeeded", result: { topic, mode: "demo" } })
  },
  {
    name: "verify_at_source",
    purpose: "Confirm prize, deadline, fee and eligibility from an opportunity's official page.",
    effect: "read",
    inputSchema: { type: "object", properties: { url: { type: "string" } }, required: ["url"] },
    handler: async ({ url }) => ({ status: "succeeded", result: { url, mode: "demo" } })
  },
  {
    name: "score_opportunities",
    purpose: "Rank verified opportunities by (prize x probability) / effort with inputs shown.",
    effect: "read",
    inputSchema: { type: "object", properties: { items: { type: "array" } }, required: ["items"] },
    handler: async ({ items }) => ({
      status: "succeeded",
      result: items.map(x => ({ ...x, score: (x.prize * x.probability) / x.effort }))
                   .sort((a, b) => b.score - a.score)
    })
  },
  {
    name: "get_demo_briefing",
    purpose: "Return the built-in demo briefing used when no router key is provided.",
    effect: "read",
    inputSchema: { type: "object", properties: {}, required: [] },
    handler: async () => ({ status: "succeeded", result: { mode: "demo" } })
  }
];
