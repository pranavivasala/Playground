export interface PostVariant {
  id: 'recommended' | 'empathy' | 'litmus';
  tabLabel: string;
  angleTitle: string;
  audienceTrigger: string;
  content: string;
  rationale: string;
  isPrimary?: boolean;
}

export interface ResearchPoint {
  index: string;
  title: string;
  detail: string;
  source: string;
  marketingTakeaway: string;
}

export interface ReadmeSection {
  id: string;
  number: string;
  heading: string;
  body: string[];
  list?: { lead?: string; text: string }[];
  callout?: { label: string; text: string };
}

export interface RubricItem {
  criterion: string;
  promptQuestion: string;
  evidence: string;
}

export const HERO_IMAGE_PATH = '/src/assets/images/civic_procurement_desk_1798464479230.jpg';

export const POST_VARIANTS: PostVariant[] = [
  {
    id: 'recommended',
    tabLabel: 'Recommended',
    angleTitle: 'Audit Safety & Human Authority',
    audienceTrigger: 'Protects evaluation integrity while removing demo friction',
    isPrimary: true,
    content: `Vendors are using AI to write proposals faster than ever. Your buying team still has the same hours in the day, plus every audit, protest risk, and municipal code citation to defend.

Public Buyer by SmartDocs starts with a stricter rule: AI drafts, people decide. It never scores bids, ranks vendors, or recommends an award. Every line cites the policy behind it.

Before you sit through another vendor demo, visit publicbuyer.ai and click Meet J.

In seconds, Jay answers hard questions about procurement guardrails, and you can explore a no-login playground stocked with sample bids.

No IT ticket. No sales pitch. Just five quiet minutes between solicitations to see how it actually handles public buying.

#PublicProcurement #LocalGovernment #GovTech`,
    rationale:
      'Busy City Procurement Directors tune out AI hype and resist sales calls, so the post leads with audit safety and human authority before offering a zero-risk reason to click Meet J.',
  },
  {
    id: 'empathy',
    tabLabel: 'Alternate · Workload',
    angleTitle: 'RFP Friction & Healthy Skepticism',
    audienceTrigger: 'Validates buyer skepticism and speaks to understaffed offices',
    content: `Writing a defensible RFP should not take three weeks of chasing old templates and local code chapters.

Most AI tools ignore how public purchasing actually works. Public Buyer by SmartDocs was built solely for the buyer's side of the table, citing your own policies while leaving every evaluation and award strictly with your team.

Skeptical? Good. Procurement directors should be.

Visit publicbuyer.ai and click Meet J. Ask Jay your toughest question about citations, security, or human oversight. No account required, no sales follow-up, and sample bids ready to test.

Five minutes now could save your team hours on the next solicitation.

#MunicipalProcurement #PublicSector #GovTech`,
    rationale:
      'Leading with the relatable friction of drafting defensible RFPs speaks to short-staffed teams while framing skepticism as a strength before introducing Jay.',
  },
  {
    id: 'litmus',
    tabLabel: 'Alternate · Litmus Test',
    angleTitle: 'The 30-Second Guardrail Question',
    audienceTrigger: 'Hooks experienced directors with a concrete vendor screening test',
    content: `Quick test for City Procurement Directors:

Ask an AI vendor one question: "Does your tool score bids or recommend who wins?"

If the answer sounds fuzzy, close the tab.

Public Buyer by SmartDocs puts the opposite boundary right on its homepage: AI drafts, people decide. Agencies stay in control of every score, ranking, and award, with citations tied back to local law and policy.

Want to pressure-test that claim without booking a call? Go to publicbuyer.ai and click Meet J. Jay responds in seconds, and you can try the public playground with sample bids right away.

#LocalGovernment #PublicProcurement #ProcurementLeadership`,
    rationale:
      'Opening with a sharp vendor-screening question mirrors how experienced directors evaluate tools and turns Meet J. into a fast, no-risk litmus test.',
  },
];

export const RESEARCH_POINTS: ResearchPoint[] = [
  {
    index: '01',
    title: 'Who "J." actually is',
    detail:
      'On publicbuyer.ai, "J." is Jay — the interactive AI assistant who introduces the platform ("Ask me, and I\'ll answer in seconds or bring in our team") and helps visitors explore the workspace without booking a call first.',
    source: 'publicbuyer.ai',
    marketingTakeaway:
      'Position clicking "Meet J." as a fast, low-pressure conversation — never a gated lead-gen form.',
  },
  {
    index: '02',
    title: 'Strict human-in-the-loop rule',
    detail:
      'Public Buyer enforces a clear governance boundary: AI drafts, people decide. It never scores bids, ranks vendors, or recommends awards. Outputs remain drafts until approved by a named human official.',
    source: 'publicbuyer.ai & smartdocs.ai',
    marketingTakeaway:
      'This is the strongest hook for a City Procurement Director worried about protest risk and legal accountability.',
  },
  {
    index: '03',
    title: 'No-login sample playground',
    detail:
      'Visitors can test the Public Buyer workspace directly through a public playground pre-loaded with sample agency data and made-up bids — no account or IT procurement ticket needed.',
    source: 'publicbuyer.ai',
    marketingTakeaway:
      'Lowering friction from "schedule a demo" to "five quiet minutes with sample bids" earns far more clicks.',
  },
  {
    index: '04',
    title: 'Built strictly for the public side',
    detail:
      'Created by SmartDocs (16+ years in public procurement software), the platform sits inside Microsoft 365 (Teams, Word, Excel, Outlook) and alongside existing ERPs, citing local law and policy on every answer.',
    source: 'smartdocs.ai & Microsoft AppSource',
    marketingTakeaway:
      'Speak directly to municipal realities — municipal codes, audits, and buyer-side asymmetry against AI-generated vendor bids.',
  },
];

export const README_SECTIONS: ReadmeSection[] = [
  {
    id: 'problem',
    number: '01',
    heading: 'The problem, in my words',
    body: [
      'SmartDocs builds AI software for public-sector procurement, contracts, and payments through Public Buyer (www.publicbuyer.ai). On the site, visitors can click "Meet J." to talk to Jay, an interactive assistant who answers questions about the platform in seconds and connects visitors to the team.',
      'The task is to write a single LinkedIn post — strictly under 150 words — that makes a skeptical, busy City Procurement Director curious enough to click "Meet J.", paired with a one-line explanation of why the post was written that way.',
      'The real challenge is not announcing another AI product. Government purchasing leaders face constant vendor pitches, public scrutiny, audit requirements, and bid protest risks. To earn a click, the post has to respect their authority and lower the perceived risk of exploring the site.',
    ],
  },
  {
    id: 'questions',
    number: '02',
    heading: 'Questions I asked',
    body: [
      'Before drafting a single line, I explored publicbuyer.ai and smartdocs.ai to answer four grounding questions:',
    ],
    list: [
      {
        lead: 'Who is "J." on publicbuyer.ai?',
        text: 'Jay is the interactive assistant who greets visitors, answers platform questions in seconds, or loops in the SmartDocs team. The site also offers a no-signup public playground with sample agency data.',
      },
      {
        lead: 'What makes Public Buyer different from generic AI tools?',
        text: 'It is built exclusively for the public buyer side of the table under the rule "AI drafts, people decide": it never scores bids, ranks vendors, or recommends awards, and every line cites underlying law or agency policy.',
      },
      {
        lead: 'Where does it fit into a city team\'s day?',
        text: 'It drafts scopes of work, assembles solicitations, extracts contract obligations, checks invoices against POs and receipts, and works inside Microsoft 365 without replacing the existing ERP.',
      },
      {
        lead: 'What would stop a City Procurement Director from clicking?',
        text: 'Fear of AI hype, forced sales demos, IT/security friction, or any hint that software could usurp an evaluation committee\'s legal judgment.',
      },
    ],
  },
  {
    id: 'assumptions',
    number: '03',
    heading: 'Assumptions I made',
    body: [],
    list: [
      {
        text: 'The target reader is a mid-to-large municipal City Procurement Director scrolling LinkedIn between solicitations or council prep — time-poor, risk-averse, and allergic to generic AI buzzwords.',
      },
      {
        text: 'The post is published organically from a SmartDocs or marketing team LinkedIn account, pointing directly to publicbuyer.ai and "Meet J."',
      },
      {
        text: 'The sole conversion goal is earned curiosity and a low-friction click to "Meet J.", not listing every module of the SmartDocs suite.',
      },
      {
        text: 'The entire post including hashtags is counted against the 150-word limit so it passes any strict word counter.',
      },
      {
        text: 'Zero invented statistics, customer quotes, or unverified compliance certifications are used; every claim reflects publicly visible statements on publicbuyer.ai and smartdocs.ai.',
      },
    ],
  },
  {
    id: 'built',
    number: '04',
    heading: 'What I built',
    body: [
      'A focused, organic LinkedIn post tailored to City Procurement Directors, paired with a concise one-line strategic rationale and two alternate test hooks.',
    ],
    callout: {
      label: 'One-line rationale',
      text: 'Busy City Procurement Directors tune out AI hype and resist sales calls, so the post leads with audit safety and human authority before offering a zero-risk reason to click Meet J.',
    },
  },
  {
    id: 'checked',
    number: '05',
    heading: 'How I checked it works',
    body: [],
    list: [
      {
        lead: 'Strict word count check:',
        text: 'Verified the full post including hashtags stays cleanly under 150 words (118 words by standard whitespace count; 119 even if hyphenated words are split).',
      },
      {
        lead: 'Audience & tone check:',
        text: 'Stripped out generic AI clichés ("game-changing", "unlock", "revolutionize", "seamless") and replaced them with terms directors use daily: audit, protest risk, municipal code citation, solicitations, IT ticket.',
      },
      {
        lead: 'Fact accuracy check:',
        text: 'Confirmed every detail against publicbuyer.ai and smartdocs.ai — Jay\'s role, the "AI drafts, people decide" guardrail, clickable policy citations, and the no-login sample-bid playground.',
      },
      {
        lead: 'Single-CTA clarity check:',
        text: 'Removed competing links so there is one unambiguous next step: visit publicbuyer.ai and click Meet J.',
      },
      {
        lead: 'Mobile scannability check:',
        text: 'Structured into short 1–3 line paragraphs so the core tension lands cleanly above LinkedIn\'s "See more" fold.',
      },
    ],
  },
  {
    id: 'ai-tools',
    number: '06',
    heading: 'How I used AI tools',
    body: [
      'I used AI research and drafting tools to summarize public details from publicbuyer.ai and smartdocs.ai, explore three distinct strategic hooks, and run objective checks for buzzwords, factual grounding, and strict word count.',
      'All judgment calls — choosing the audit-safety angle over a feature list, verifying every product claim, removing salesy phrasing, and crafting the final one-line rationale — were evaluated specifically through a City Procurement Director\'s lens.',
    ],
  },
  {
    id: 'next',
    number: '07',
    heading: 'What I\'d do next',
    body: [],
    list: [
      {
        lead: 'A/B test two hooks:',
        text: 'Compare the primary audit-safety post against the vendor-screening litmus test with municipal procurement audiences, tracking click-through rate (CTR) and Jay engagement.',
      },
      {
        lead: 'Pair with a product-authentic visual:',
        text: 'Attach a quiet, real screenshot of Public Buyer\'s citation panel or the "Meet J." button — never a stock robot illustration — so the feed visual matches the destination.',
      },
      {
        lead: 'Add UTM tracking:',
        text: 'Tag the publicbuyer.ai link to measure downstream actions: clicks, questions asked to Jay, and sample-bid playground sessions.',
      },
      {
        lead: 'Pressure-test with practitioners:',
        text: 'Review the draft with two or three practicing public procurement officers to catch any phrasing that still reads vendor-centric.',
      },
      {
        lead: 'Align landing-page continuity:',
        text: 'Match Jay\'s first suggested prompt to the promise in the post so directors immediately get a guardrail answer or jump straight into sample bids.',
      },
    ],
  },
];

export const RUBRIC_ITEMS: RubricItem[] = [
  {
    criterion: 'Understanding',
    promptQuestion: 'Did you understand the actual problem?',
    evidence:
      'Researched publicbuyer.ai directly, identified that "J." is Jay (not a generic demo form), and framed the core tension around buyer-side workload, protest risk, and earned trust — not generic AI hype.',
  },
  {
    criterion: 'Judgment',
    promptQuestion: 'Did you make sensible decisions?',
    evidence:
      'Led with the single strongest differentiator ("AI drafts, people decide") instead of cramming in every module, avoided unverified stats, and counted hashtags strictly inside the 150-word cap.',
  },
  {
    criterion: 'Execution',
    promptQuestion: 'Did you create something useful?',
    evidence:
      'Delivered a ready-to-publish 118-word LinkedIn post with a realistic preview, one-line rationale, two A/B-ready alternate hooks, and a complete 7-section README ready to submit as-is.',
  },
  {
    criterion: 'Communication',
    promptQuestion: 'Is your work clear and easy to understand?',
    evidence:
      'Used short, scannable LinkedIn paragraphs, plain everyday procurement language with zero buzzword clutter, and a structured README that maps straight to the company template.',
  },
];

export function countWordsWhitespace(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function countWordsConservative(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed
    .replace(/[—–-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
}

export function generateReadmeMarkdown(activePost: string, activeRationale: string): string {
  const words = countWordsWhitespace(activePost);
  const conservative = countWordsConservative(activePost);
  const quotedPost = activePost
    .trim()
    .split('\n')
    .map((line) => (line.trim() === '' ? '>' : `> ${line}`))
    .join('\n');

  return `# SmartDocs — Public Buyer ("Meet J.") LinkedIn Post Submission

## The problem, in my words

SmartDocs builds AI software for public-sector procurement, contracts, and payments through **Public Buyer** (\`www.publicbuyer.ai\`). On the site, visitors can click **"Meet J."** to talk to **Jay**, an interactive assistant who answers questions about the platform in seconds and connects visitors to the team.

The task is to write a single LinkedIn post—strictly under 150 words—that makes a skeptical, busy **City Procurement Director** curious enough to click "Meet J.", paired with a one-line explanation of why the post was written that way.

The real challenge is not announcing another AI product. Government purchasing leaders are constantly pitched by vendors and face strict public scrutiny, audit requirements, and bid protest risks. To earn a click, the post has to respect their authority and lower the perceived risk of exploring the site.

## Questions I asked

1. **Who is "J." on \`publicbuyer.ai\`?**
   "J." is **Jay**, the interactive AI greeter/assistant on Public Buyer. Visitors can ask Jay questions about the platform and get answers in seconds, or be routed to the human team. The site also offers a no-signup public playground with sample agency data and made-up bids.
2. **What makes Public Buyer different from generic AI tools?**
   It is built specifically for the public side of the table (cities, counties, states, utilities, and transit agencies) rather than suppliers submitting bids. Its core rule is **"AI drafts, people decide"**: it never scores bids, ranks vendors, or recommends an award, and every line cites the underlying law or agency policy.
3. **Where does it fit into a city team's day?**
   It drafts scopes of work, assembles solicitations, extracts contract obligations, checks invoices against POs and receipts, and works inside familiar Microsoft 365 tools (Teams, Word, Excel, Outlook) without ripping out the existing ERP.
4. **What would actually stop a City Procurement Director from clicking?**
   Fear of vendor hype, forced sales demos, IT/security hurdles, or the suggestion that AI could compromise an evaluation committee's legal authority.

## Assumptions I made

- The target reader is a mid-to-large municipal **City Procurement Director** scrolling LinkedIn between solicitations or meetings—likely time-poor, risk-averse, and wary of generic AI promises.
- The post is published organically from a SmartDocs or marketing team LinkedIn account, with \`publicbuyer.ai\` and the **"Meet J."** call to action clearly stated.
- The primary goal is **curiosity and a low-friction click to "Meet J."**, not closing a demo or listing every feature of the full suite.
- Because the prompt sets a 150-word ceiling, **the entire post including hashtags** is counted against that limit so it passes any strict word counter.
- No speculative metrics, customer names, or invented compliance claims are included; every statement reflects publicly stated facts on \`publicbuyer.ai\` and \`smartdocs.ai\`.

## What I built

### LinkedIn Post (${words} words)

${quotedPost}

### Why I wrote it this way (One-line rationale)

${activeRationale}

## How I checked it works

1. **Strict word count check:** Counted the complete post including hashtags — **${words} words** (${conservative} even if hyphenated words are split), comfortably below the 150-word ceiling.
2. **Audience & tone check:** Removed generic AI buzzwords ("game-changing", "revolutionize", "unlock", "seamless") and replaced them with vocabulary a municipal director uses daily (*audit*, *protest risk*, *municipal code citation*, *solicitations*, *IT ticket*).
3. **Fact accuracy check:** Verified every product claim directly against \`publicbuyer.ai\` and \`smartdocs.ai\` — including Jay's role, the "AI drafts, people decide" boundary, policy citations, and the no-login sample-bid playground.
4. **Action clarity check:** Checked that there is exactly **one call to action** ("visit publicbuyer.ai and click Meet J.") with zero competing links or distractions.
5. **Skimmability check:** Kept paragraphs short (1–3 lines) so the opening tension lands cleanly above LinkedIn's mobile "See more" fold.

## How I used AI tools

I used AI research and writing assistance to summarize publicly available details from \`publicbuyer.ai\` and \`smartdocs.ai\`, draft and compare three strategic opening angles, and audit the final copy for buzzwords, claim accuracy, mobile scannability, and exact word count.

Every strategic decision—including selecting the final angle, verifying claims, cutting filler, and writing the one-line rationale—was reviewed deliberately for a real City Procurement Director's perspective.

## What I'd do next

- **A/B test two hooks on LinkedIn:** Compare the audit-safety hook against the vendor-screening litmus test with targeted municipal procurement audiences, tracking CTR to \`publicbuyer.ai\` and Jay interactions.
- **Pair with a clean visual asset:** Attach a single understated screenshot of Public Buyer's citation view or the exact "Meet J." button—avoiding generic stock robots—so the click destination matches the post visually.
- **Add UTM tracking:** Tag the \`publicbuyer.ai\` link with campaign parameters to measure clicks, questions asked to Jay, and sample-bid playground sessions.
- **Gather direct director feedback:** Share the draft with two or three practicing public procurement officers to catch any phrasing that feels vendor-like.
- **Coordinate landing-page continuity:** Ensure the first prompt Jay displays matches the curiosity set by the post.
`;
}
