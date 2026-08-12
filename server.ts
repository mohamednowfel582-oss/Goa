import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// In-memory store for generated cards for OG image sharing
interface StoredCard {
  id: string;
  imageBuffer: Buffer;
  profile: any;
  createdAt: number;
}

const cardsStore = new Map<string, StoredCard>();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Support up to 15MB payloads for base64 PNG exports
  app.use(express.json({ limit: '15mb' }));

  // API endpoint: Save generated card PNG for sharing
  app.post('/api/cards', (req, res) => {
    try {
      const { imageDataUrl, profile } = req.body;
      if (!imageDataUrl) {
        return res.status(400).json({ error: 'Missing imageDataUrl' });
      }

      const id = `card-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`;
      const base64Data = imageDataUrl.replace(/^data:image\/\w+;base64,/, '');
      const imageBuffer = Buffer.from(base64Data, 'base64');

      cardsStore.set(id, {
        id,
        imageBuffer,
        profile: profile || {},
        createdAt: Date.now()
      });

      // Cleanup cards older than 7 days if map grows large
      if (cardsStore.size > 500) {
        const now = Date.now();
        for (const [key, value] of cardsStore.entries()) {
          if (now - value.createdAt > 7 * 24 * 60 * 60 * 1000) {
            cardsStore.delete(key);
          }
        }
      }

      const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
      const shareUrl = `${baseUrl}/share/${id}`;
      const imageUrl = `${baseUrl}/api/cards/${id}/image.png`;

      return res.json({ id, shareUrl, imageUrl });
    } catch (error) {
      console.error('Error saving card:', error);
      return res.status(500).json({ error: 'Failed to save card image' });
    }
  });

  // API endpoint: Serve card raw PNG image for OG crawler & direct links
  app.get('/api/cards/:id/image.png', (req, res) => {
    const { id } = req.params;
    const card = cardsStore.get(id);

    if (!card) {
      return res.status(404).send('Card image not found');
    }

    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(card.imageBuffer);
  });

  // API endpoint: Fetch card metadata by ID
  app.get('/api/cards/:id', (req, res) => {
    const { id } = req.params;
    const card = cardsStore.get(id);

    if (!card) {
      return res.status(404).json({ error: 'Card not found' });
    }

    return res.json({
      id: card.id,
      profile: card.profile,
      imageDataUrl: `data:image/png;base64,${card.imageBuffer.toString('base64')}`
    });
  });

  // PUBLIC SHARE PAGE WITH DYNAMIC OPEN GRAPH (OG) METADATA FOR X / TWITTER CRAWLER
  app.get('/share/:id', (req, res) => {
    const { id } = req.params;
    const card = cardsStore.get(id);
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;

    const imageUrl = card
      ? `${baseUrl}/api/cards/${id}/image.png`
      : `${baseUrl}/assets/images/hh_goa_bg_1786537971638.jpg`;

    const shareUrl = `${baseUrl}/share/${id}`;
    const name = card?.profile?.name || 'HH Goa Builder';
    const builderTitle = card?.profile?.builderTitle || 'The Code Architect';
    const roleOrStack = card?.profile?.roleOrStack || 'Web3 & AI';

    const pageTitle = `${name} - HH Goa 2026 Builder ID Card`;
    const description = `Official HH Goa 2026 Builder Pass for ${name} (${builderTitle} - ${roleOrStack}) #FrameInGoa`;

    const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(pageTitle)}</title>

    <!-- Open Graph / Facebook / X Metadata -->
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escapeHtml(pageTitle)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${imageUrl}" />
    <meta property="og:image:secure_url" content="${imageUrl}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:url" content="${shareUrl}" />

    <!-- Twitter Card Metadata -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(pageTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${imageUrl}" />

    <style>
      body {
        margin: 0;
        padding: 24px;
        background-color: #050505;
        background-image: radial-gradient(circle at 0% 0%, #312e81 0%, transparent 40%), radial-gradient(circle at 100% 100%, #be123c 0%, transparent 40%);
        color: #ffffff;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        text-align: center;
      }
      .card-preview {
        max-width: 380px;
        width: 100%;
        border-radius: 24px;
        box-shadow: 0 20px 50px rgba(244, 63, 94, 0.3);
        border: 2px solid rgba(244, 63, 94, 0.4);
        margin: 20px 0;
      }
      .title {
        font-size: 24px;
        font-weight: 900;
        background: linear-gradient(to right, #f97316, #f43f5e);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .btn {
        display: inline-block;
        background: linear-gradient(to right, #ea580c, #e11d48);
        color: white;
        font-weight: 800;
        padding: 14px 28px;
        border-radius: 16px;
        text-decoration: none;
        margin-top: 12px;
        box-shadow: 0 10px 25px rgba(234, 88, 12, 0.4);
      }
    </style>
  </head>
  <body>
    <div class="title">HH GOA 2026 BUILDER PASS</div>
    <p style="color: #94a3b8; font-size: 14px;">${escapeHtml(name)} • ${escapeHtml(builderTitle)}</p>
    <img src="${imageUrl}" alt="HH Goa Builder Card" class="card-preview" />
    <br />
    <a href="/?card=${id}" class="btn">Create Your HH Goa 2026 Card</a>

    <script>
      // Redirect browser visitors to interactive SPA while letting social crawlers read OG metadata
      if (!/bot|facebookexternalhit|twitterbot|slackbot|whatsapp|telegram|discordbot|bingbot|googlebot/i.test(navigator.userAgent)) {
        window.location.href = '/?card=${id}';
      }
    </script>
  </body>
</html>`;

    return res.setHeader('Content-Type', 'text/html').send(html);
  });

  // Helper escape HTML function
  function escapeHtml(str: string) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // API endpoint: AI Builder Title & Tagline generation
  app.post('/api/ai-builder-title', async (req, res) => {
    try {
      const { name, roleOrStack, track } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        // Fallback title generation if API key is not configured
        return res.json({
          title: `Master ${roleOrStack || 'Builder'} Architect`,
          motto: `Shipping high-impact code at HH Goa 2026 🌴⚡`,
          stats: {
            speed: '10x Dev',
            vibe: '100% Goa Wave',
            power: 'High Focus'
          }
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are the chief copywriter for HH Goa 2026 (Hacker House Goa 2026).
A builder named "${name || 'Anish'}" with tech stack / role "${roleOrStack || 'Fullstack & AI'}" on track "${track || 'Web3 & AI'}" is generating their official Builder ID Card.

Provide a JSON object with:
1. "title": A fun, catchy, cool builder title (2-4 words, e.g., "AI Prompt Sorcerer", "Solana Kernel Architect", "DeFi Liquidity Alchemist", "Zero Knowledge Sentinel").
2. "motto": An energetic 1-sentence slogan incorporating Goa vibes, code, and 2 emojis.
3. "stats": An object with "speed", "vibe", and "power" tags (e.g. speed: "10x Velocity", vibe: "Palolem Chill", power: "Agentic AI").

Return ONLY valid JSON.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error('Empty response from AI');
      }

      const data = JSON.parse(text);
      return res.json(data);
    } catch (error) {
      console.error('Gemini API error:', error);
      return res.status(500).json({
        error: 'Failed to generate AI builder title',
        fallback: true
      });
    }
  });

  // Health check route
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', event: 'HH Goa 2026 Builder Card' });
  });

  // Vite development middleware vs production static files
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: '0.0.0.0', port: 3000 },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`HH Goa 2026 Builder App running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
