import { profile } from '../data/profile'

export type ChatMessage = {
  id: string
  role: 'user' | 'bot'
  text: string
}

export const quickPrompts = [
  'What do you do?',
  'Show me your impact',
  'Are you available?',
]

type Intent = {
  keywords: string[]
  answer: () => string
}

const intents: Intent[] = [
  {
    keywords: ['hi', 'hello', 'hey', 'yo', 'good morning', 'good evening'],
    answer: () =>
      `Hey — good to meet you. I can tell you about ${profile.name}'s impact, experience, or availability. What are you curious about?`,
  },
  {
    keywords: [
      'who',
      'about you',
      'yourself',
      'background',
      'bio',
      'what do you do',
      'what does he do',
      'what does she do',
      'introduce',
    ],
    answer: () =>
      `${profile.name} is an Operations Program Manager and Digital Transformation Leader with ${profile.years} years of experience at Amazon across 15+ global marketplaces. He combines Lean Six Sigma rigour with Agile delivery and human-centred change management.`,
  },
  {
    keywords: ['skill', 'stack', 'tech', 'technolog', 'tools', 'framework', 'capabilit', 'expertise'],
    answer: () => `Core capabilities: ${profile.skills.join(' · ')}.`,
  },
  {
    keywords: ['project', 'work', 'portfolio', 'case study', 'examples', 'delivered'],
    answer: () => {
      const highlights = profile.projects
        .slice(0, 4)
        .map((project) => `${project.title} — ${project.kpis[0].value} ${project.kpis[0].label.toLowerCase()}`)
        .join('\n')
      return `${highlights}\n\nAll ${profile.projects.length} case studies are in the Work section, with the full metrics for each.`
    },
  },
  {
    keywords: ['experience', 'career', 'role', 'roles', 'journey', 'amazon', 'history'],
    answer: () =>
      profile.roles
        .map((role) => `${role.period} — ${role.title} · ${role.company}`)
        .join('\n'),
  },
  {
    keywords: ['impact', 'result', 'metric', 'revenue', 'saving', 'value', 'number'],
    answer: () =>
      `${profile.stats.map((stat) => `${stat.value} ${stat.label}`).join(' · ')}.\n\nSignature results include ${profile.impactHighlights.join(', ')}.`,
  },
  {
    keywords: ['education', 'degree', 'msc', 'mba', 'bca', 'university', 'college', 'study'],
    answer: () =>
      profile.education
        .map((item) => `${item.name} — ${item.org} (${item.year})`)
        .join('\n'),
  },
  {
    keywords: ['certif', 'scrum', 'psm', 'lean six sigma', 'green belt', 'ga4', 'google analytics', 'alteryx', 'claude', 'generative ai'],
    answer: () =>
      profile.certifications
        .map((item) => `${item.name} — ${item.org}${item.detail ? ` · ${item.detail}` : ''}`)
        .join('\n'),
  },
  {
    keywords: ['contact', 'email', 'hire', 'reach', 'talk', 'call', 'meeting', 'connect'],
    answer: () =>
      `The fastest route is email: ${profile.email}. ${profile.availability}`,
  },
  {
    keywords: ['available', 'availability', 'open to work', 'freelance', 'notice', 'start', 'hiring'],
    answer: () =>
      `${profile.availability} Email ${profile.email} with the role and a short brief.`,
  },
  {
    keywords: ['location', 'where', 'based', 'remote', 'relocat', 'dublin', 'ireland', 'europe'],
    answer: () =>
      `Based in ${profile.location}. Open to hybrid or on-site roles across Ireland and Europe.`,
  },
  {
    keywords: ['resume', 'cv', 'pdf', 'download'],
    answer: () => `The current resume is at ${profile.resume} — or email ${profile.email} and I'll send it directly.`,
  },
  {
    keywords: ['philosophy', 'approach', 'principle', 'belief', 'why'],
    answer: () => `"${profile.philosophy}" ${profile.bio[2]}`,
  },
  {
    keywords: ['ai', 'automation', 'rpa', 'n8n', 'apify', 'copilot', 'chatgpt'],
    answer: () =>
      `AI and automation are used to remove low-value effort, not judgement. That approach delivered ${profile.stats[1].value} hours per year in efficiency gains and ${profile.impactHighlights[3]}, alongside an open-source AI + Lean Six Sigma DMAIC playbook.`,
  },
  {
    keywords: ['award', 'recognition', 'achiever', 'einstein', 'extra mile'],
    answer: () =>
      `Recognition includes ${profile.awards.join(', ')}.`,
  },
  {
    keywords: ['market', 'global', 'country', 'countries', 'international'],
    answer: () =>
      `Transformation work spans ${profile.stats[3].value} marketplaces — including ${profile.markets.join(', ')}.`,
  },
  {
    keywords: ['chatbot', 'bot', 'llm', 'scripted', 'how does this work'],
    answer: () =>
      'This widget is deliberately scripted: keyword matching over a small knowledge base, zero API calls, zero cost. The production version can swap the matcher for an LLM endpoint without changing the UI.',
  },
  {
    keywords: ['site', 'website', 'built', 'lenis', 'gsap', 'react', 'design', 'motion'],
    answer: () =>
      'This site is React, TypeScript, and Tailwind, with Lenis driving smooth scroll and GSAP handling the reveals and hero split. The content and chatbot answers both read from a single profile file.',
  },
]

const fallback = () =>
  `I only know what's in ${profile.name}'s portfolio. Try asking about impact, experience, skills, education, availability, or contact — or email ${profile.email} directly.`

function matches(query: string, keyword: string): boolean {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  // Phrases match on word boundaries, so "about you" does not swallow
  // "about your awards". Prefix matching lets "project" hit "projects".
  if (keyword.includes(' ')) return new RegExp(`\\b${escaped}\\b`).test(query)

  // Very short keywords stay exact to avoid false positives.
  const pattern = keyword.length <= 3 ? `\\b${escaped}\\b` : `\\b${escaped}`
  return new RegExp(pattern).test(query)
}

export function getAnswer(input: string): string {
  const query = input.toLowerCase().trim()
  let bestScore = 0
  let bestAnswer = fallback()

  for (const intent of intents) {
    let score = 0
    for (const keyword of intent.keywords) {
      if (matches(query, keyword)) score += keyword.includes(' ') ? 4 : keyword.length
    }
    if (score > bestScore) {
      bestScore = score
      bestAnswer = intent.answer()
    }
  }

  return bestAnswer
}
