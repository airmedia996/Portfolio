import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // Initialize Gemini API securely from system env
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // Keep track of the active connection state
  console.log('Gemini API Integration initialized and ready.');

  // Full-stack creative Brief Generation endpoint
  app.post('/api/generate-brief', async (req, res) => {
    try {
      const { serviceType, projectDesc, brandName, targetAudience } = req.body;
      if (!serviceType || !projectDesc) {
        return res.status(400).json({ error: 'Service type and project description are required.' });
      }

      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        // Return a mock fallback if no API key is set yet, alerting client gracefully
        return res.status(200).json({
          fallback: true,
          conceptTitle: `${brandName ? brandName : 'Unbounded'} - Neon Genesis Campaign`,
          creativeConcept: `A vibrant visual blueprint integrating high-contrast purple holographic displays with minimalist typography. Based on your prompt: "${projectDesc}"`,
          suggestedColors: [
            { name: "Neon Violet", hex: "#8B5CF6", reason: "Evokes elite technological sophistication" },
            { name: "Cosmic Indigo", hex: "#030013", reason: "Guarantees elegant dark canvas contrast" },
            { name: "Cyber Pink", hex: "#E049e0", reason: "Adds high-energy futuristic spark" }
          ],
          scopeOfWork: [
            "Bespoke wireframe concepts focusing on cosmic grid spacing",
            "High-contrast custom vector illustrations and icons",
            "Interactive floating UI components styled with glassmorphic layers"
          ],
          aestheticStyle: "Futuristic Cyberpunk Minimalist",
          implementationTimeline: [
            { phase: "Moodboarding & Brand Discovery", duration: "2-3 Days" },
            { phase: "Interactive High-Fidelity UI Creation", duration: "5-7 Days" },
            { phase: "Asset Deliveries & Custom Animation Kits", duration: "3-4 Days" }
          ],
          estimatedTimeline: "Estimated time: 10 - 14 Days",
          magicDirectorQuote: "Your concept demands premium visual disruption. Together we'll build something impossible to ignore."
        });
      }

      const prompt = `You are the Lead Creative Director of MAGIC Creative Studio. A high-profile client of our elite studio wants us to design a campaign.
Client details:
- Project/Company Name: ${brandName || "Not specified"}
- Selected Service Category: ${serviceType}
- Desired Target Demographic: ${targetAudience || "Tech-savvy modern consumers"}
- Core Project Vision/Details: ${projectDesc}

Generate a premium, granular structural Creative Concept and execution plan. Your output MUST be in valid JSON format only, matching the schema exactly.
JSON schema structure:
{
  "conceptTitle": "Concise elite title representing the concept",
  "creativeConcept": "A short, brilliant 2-3 sentence concept synthesis outlining the artistic paradigm.",
  "suggestedColors": [
    {"name": "Visual Highlight Color", "hex": "#HEX_COLOR", "reason": "Aesthetic explanation"},
    {"name": "Secondary Contrast Color", "hex": "#HEX_COLOR", "reason": "Aesthetic explanation"},
    {"name": "Canvas Grounding Color", "hex": "#HEX_COLOR", "reason": "Aesthetic explanation"}
  ],
  "scopeOfWork": [
    "Specific high-quality design deliverable 1",
    "Specific high-quality design deliverable 2",
    "Specific high-quality design deliverable 3"
  ],
  "aestheticStyle": "A unique style name (e.g., Cyberpunk Elite, Organic Glassmorphism, Brutalist Acid)",
  "implementationTimeline": [
    {"phase": "Phase 1: Research", "duration": "Duration (days/weeks)"},
    {"phase": "Phase 2: Design drafts", "duration": "Duration (days/weeks)"},
    {"phase": "Phase 3: Production delivery", "duration": "Duration (days/weeks)"}
  ],
  "estimatedTimeline": "Overall total time description",
  "magicDirectorQuote": "An inspiring, highly creative summary closing statement from the Creative Director."
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.82
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Empirical API returned an empty output stream.');
      }

      res.status(200).json(JSON.parse(responseText.trim()));
    } catch (err: any) {
      console.error('Gemini processing error:', err);
      res.status(500).json({ error: 'Failed to synchronize with backend model. ' + err.message });
    }
  });

  // Serve the local images folder statically so they are available in both dev and prod environments
  app.use('/src/assets/images', express.static(path.resolve(__dirname, 'src/assets/images')));

  // Handle Static files and Vite integration
  const isProduction = process.env.NODE_ENV === 'production' || process.env.VITE_PROD === 'true';

  if (isProduction) {
    // Serve production static assets compiled to dist
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  } else {
    // Development mode with Vite asset forwarding middlewares
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`[MAGIC SERVER ACCELERATED] Operating smoothly on port 3000`);
    console.log(`Environment mode: ${isProduction ? 'PRODUCTION' : 'DEVELOPMENT'}`);
  });
}

startServer().catch((error) => {
  console.error('[CRITICAL FAILURE ON EXECUTOR ENGINE]:', error);
});
