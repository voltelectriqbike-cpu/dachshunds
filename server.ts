import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;

// Initialize GoogleGenAI client on server side
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.warn("WARNING: GEMINI_API_KEY environment variable is not set. Gemini API calls will fail until configured.");
}

const ai = new GoogleGenAI({
  apiKey: apiKey || "dummy-key",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', hasApiKey: !!process.env.GEMINI_API_KEY });
  });

  // Text / Chat generation endpoint
  app.post('/api/gemini/chat', async (req, res) => {
    try {
      const { model = 'gemini-4-hydrogen', contents, systemInstruction, thinkingLevel, temperature } = req.body;
      
      if (!contents) {
        return res.status(400).json({ error: 'Contents are required' });
      }

      const config: any = {};
      if (systemInstruction) {
        config.systemInstruction = systemInstruction;
      }
      if (thinkingLevel) {
        const levelMap: Record<string, any> = {
          'XHIGH': 'XHIGH',
          'HIGH': ThinkingLevel.HIGH,
          'MEDIUM': ThinkingLevel.MEDIUM,
          'LOW': ThinkingLevel.LOW,
          'MINIMAL': ThinkingLevel.MINIMAL,
        };
        if (levelMap[thinkingLevel]) {
          config.thinkingConfig = { thinkingLevel: levelMap[thinkingLevel] };
        }
      }

      const response = await ai.models.generateContent({
        model: model,
        contents: contents,
        config: config
      });

      res.json({ text: response.text ?? '' });
    } catch (error: any) {
      console.error('Gemini Chat Error:', error);
      res.status(500).json({ error: error.message || 'Internal server error during Gemini API call' });
    }
  });

  // Image Generation endpoint using gemini-3.1-flash-lite-image
  app.post('/api/gemini/image', async (req, res) => {
    try {
      const { prompt, aspectRatio = '1:1', imageModel = 'gemini-3.1-flash-lite-image', sourceImage } = req.body;

      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required for image generation' });
      }

      const parts: any[] = [];
      if (sourceImage) {
        // support editing/image-to-image
        const matches = sourceImage.match(/^data:(.+);base64,(.+)$/);
        if (matches) {
          parts.push({
            inlineData: {
              mimeType: matches[1],
              data: matches[2]
            }
          });
        }
      }
      parts.push({ text: prompt });

      const response = await ai.models.generateContent({
        model: imageModel,
        contents: { parts },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio,
            imageSize: '1K'
          }
        }
      });

      let imageUrl = '';
      let textOutput = '';

      const candParts = response.candidates?.[0]?.content?.parts ?? [];
      for (const part of candParts) {
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType || 'image/png';
          imageUrl = `data:${mime};base64,${part.inlineData.data}`;
        } else if (part.text) {
          textOutput += part.text;
        }
      }

      if (!imageUrl && !textOutput) {
        textOutput = response.text || 'Image generated successfully';
      }

      res.json({ imageUrl, text: textOutput });
    } catch (error: any) {
      console.error('Gemini Image Generation Error:', error);
      res.status(500).json({ error: error.message || 'Error generating image' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
