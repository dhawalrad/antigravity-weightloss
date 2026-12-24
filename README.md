# SteadyPlate UK — Lower-Carb Indian & British Diet Companion (MVP 1)

A calm, non-judgemental weight-loss and meal-decision companion built for **UK adults without complex medical conditions**, centred on **Indian and British meals**, UK supermarkets/hospital canteens, and sustainable habit psychology.

> **Scope Notice:** General wellness and meal-planning support only—not a medical device or medical advice. GLP-1 medication users are excluded from MVP 1.

## AI Agent Knowledge Base & Rules
* **[knowledge-base/AI_AGENT_KNOWLEDGE_BASE.md](./knowledge-base/AI_AGENT_KNOWLEDGE_BASE.md)** — Canonical rules, clinical & regulatory safety guardrails (NICE NG246, MHRA, NHS, Diabetes UK, BDA, ICO), all 4 MVP 1 personas, 9 end-to-end use cases, recipe summary, and 13 UK/NHS resources.
* **[AGENTS.md](./AGENTS.md)** & **[.agents/](./.agents/)** — Project-wide AI agent instructions, clinical standards, and workflows.

## Running the Prototype Locally
No Node/npm build step is required—open `index.html` directly or serve locally with Ruby:

```bash
/usr/bin/ruby -r webrick -e "WEBrick::HTTPServer.new(Port: 8767, BindAddress: '127.0.0.1', DocumentRoot: '.').start"
```

Then open **http://127.0.0.1:8767/** in your browser.
