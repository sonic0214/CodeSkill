# PPT Generator

A Next.js service that converts article content into a PPTX deck. It generates an outline with LLMs, builds image prompts, runs image jobs, and assembles a downloadable presentation.

## Features
- Article to outline via ModelScope text model (DeepSeek-V3.2)
- Outline adjustment via ModelScope text model (DeepSeek-V3.2)
- Prompt generation from style templates
- Async image generation with job polling
- PPTX export with cover + content slides

## Requirements
- Bun (preferred)
- ModelScope token for text and image models

## Quick Start
```bash
bun install
cp .env.example .env.local
# set MODELSCOPE_TOKEN in .env.local
bun run dev
```

Open http://localhost:3000

## Tests
```bash
bun run test
```

## API Endpoints
- POST /api/outline/parse
- POST /api/outline/adjust
- POST /api/prompts/generate
- POST /api/images/generate
- GET /api/jobs/:jobId
- POST /api/pptx/generate
- GET /api/pptx/:jobId

## Project Structure
- app/ - Next.js App Router pages and API routes
- components/ - UI components
- lib/ - domain logic (outline, prompts, modelscope, pptx, jobstore)
- tests/ - unit, integration, e2e
- public/ - static assets

## Notes
- Image generation runs sequentially to avoid rate limits.
- PPTX files are stored under data/pptx when generated locally.
