import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Static allowlist of verified public international news RSS feeds (never user-supplied URLs)
const VERIFIED_RSS_FEEDS: {
  source: string;
  region: string;
  defaultCategory: string;
  url: string;
}[] = [
  {
    source: 'BBC World News',
    region: 'Europe',
    defaultCategory: 'World',
    url: 'https://feeds.bbci.co.uk/news/world/rss.xml',
  },
  {
    source: 'Al Jazeera English',
    region: 'Middle East',
    defaultCategory: 'International Relations',
    url: 'https://www.aljazeera.com/xml/rss/all.xml',
  },
  {
    source: 'UN News Global',
    region: 'North America',
    defaultCategory: 'Diplomacy',
    url: 'https://news.un.org/feed/subscribe/en/news/all/rss.xml',
  },
];

function decodeXmlEntities(raw: string): string {
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block: string, tag: string): string {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const match = block.match(regex);
  return match ? decodeXmlEntities(match[1]) : '';
}

function isSafeHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

interface ParsedRssItem {
  id: string;
  headline: string;
  summary: string;
  source: string;
  region: string;
  category: string;
  publishedAt: string;
  sourceUrl: string;
}

async function fetchRssFeed(feed: (typeof VERIFIED_RSS_FEEDS)[number]): Promise<ParsedRssItem[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4500);
  try {
    const res = await fetch(feed.url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'InsightWorldExplained/1.0' },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const itemMatches = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
    const results: ParsedRssItem[] = [];

    for (let i = 0; i < Math.min(6, itemMatches.length); i++) {
      const block = itemMatches[i];
      const headline = extractTag(block, 'title');
      const rawDesc = extractTag(block, 'description');
      const link = extractTag(block, 'link');
      const pubDate = extractTag(block, 'pubDate');
      if (!headline || !isSafeHttpUrl(link)) continue;

      const parsedDate = pubDate ? new Date(pubDate) : null;
      const isoDate =
        parsedDate && !Number.isNaN(parsedDate.getTime())
          ? parsedDate.toISOString()
          : new Date().toISOString();

      results.push({
        id: `live_${feed.source.toLowerCase().replace(/[^a-z0-9]/g, '')}_${i}`,
        headline: headline.slice(0, 220),
        summary: (rawDesc || headline).slice(0, 360),
        source: feed.source,
        region: feed.region,
        category: feed.defaultCategory,
        publishedAt: isoDate,
        sourceUrl: link,
      });
    }
    return results;
  } catch {
    return [];
  } finally {
    clearTimeout(timeout);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'insight-world-explained' });
  });

  // Live international RSS aggregator (verified feeds only; returns empty gracefully if unreachable)
  app.get('/api/news', async (_req, res) => {
    try {
      const settled = await Promise.all(VERIFIED_RSS_FEEDS.map(fetchRssFeed));
      const merged = settled
        .flat()
        .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
        .slice(0, 18);

      res.json({
        liveAvailable: merged.length > 0,
        fetchedAt: new Date().toISOString(),
        items: merged,
      });
    } catch {
      res.json({
        liveAvailable: false,
        fetchedAt: new Date().toISOString(),
        items: [],
      });
    }
  });

  // Secure server-side INSIGHT AI Research Assistant endpoint
  app.post('/api/ai/research', async (req, res) => {
    const rawQuestion = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
    const focusContext = typeof req.body?.context === 'string' ? req.body.context.trim().slice(0, 300) : '';

    if (!rawQuestion || rawQuestion.length < 3 || rawQuestion.length > 1000) {
      res.status(400).json({ error: 'Please provide a clear research question between 3 and 1000 characters.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server. Add it in Settings > Secrets to activate INSIGHT AI.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const prompt = focusContext
        ? `Context: ${focusContext}\n\nResearch Question: ${rawQuestion}`
        : rawQuestion;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'You are "INSIGHT AI — Understand the World", an objective international relations, history, and economics research assistant modeled after Britannica, Foreign Affairs, and The Economist. ' +
            'Write clear, accessible explanations in plain academic prose. Always distinguish verified historical/factual foundations from analytical interpretation, acknowledge uncertainty or competing schools of thought, and NEVER invent fake citations, fake URLs, or fabricated statistics.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: {
                type: Type.STRING,
                description: 'Clear 2-3 sentence direct answer in accessible language.',
              },
              historicalContext: {
                type: Type.STRING,
                description: 'Key historical origins and milestones leading to this issue.',
              },
              keyFacts: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 to 5 established, verifiable factual points.',
              },
              analyticalPerspectives: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2 to 4 competing interpretations, geopolitical interests, or analytical viewpoints.',
              },
              caveatsAndUncertainty: {
                type: Type.STRING,
                description: 'Honest note on limits, evolving events, or areas of scholarly debate.',
              },
            },
            required: [
              'summary',
              'historicalContext',
              'keyFacts',
              'analyticalPerspectives',
              'caveatsAndUncertainty',
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json({
        question: rawQuestion,
        structured: parsed,
        generatedAt: new Date().toISOString(),
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to reach Gemini AI service.';
      res.status(502).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`INSIGHT server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
