# AI Legal Document Summarizer

An AI-powered legal document summarizer built with Next.js, TypeScript, and Claude AI. Upload legal documents and receive comprehensive, clear summaries in seconds.

## Features

- Upload PDF, DOC, DOCX, or TXT legal documents
- AI-powered analysis using Claude Sonnet 4
- Comprehensive summaries including:
  - Document type identification
  - Key parties involved
  - Main purpose and intent
  - Important terms and conditions
  - Critical dates and deadlines
  - Rights and obligations
  - Notable clauses
  - Potential concerns
- Beautiful, professional UI with earthy color scheme
- Fully responsive design

## Prerequisites

- Node.js 18+ installed
- An Anthropic API key (get one at https://console.anthropic.com/)

## Setup Instructions

### 1. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 2. Set Up Environment Variables

Create a `.env.local` file in the root directory:

\`\`\`env
ANTHROPIC_API_KEY=your_anthropic_api_key_here
\`\`\`

Replace `your_anthropic_api_key_here` with your actual Anthropic API key.

### 3. Run the Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Use

1. Click the upload area or drag and drop a legal document (PDF, DOC, DOCX, or TXT)
2. Click "Generate Summary" button
3. Wait for the AI to analyze the document (usually 10-30 seconds)
4. Review the comprehensive summary

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui + Radix UI
- **AI**: Anthropic Claude Sonnet 4 via @anthropic-ai/sdk
- **Icons**: Lucide React

## Project Structure

\`\`\`
├── app/
│   ├── api/
│   │   └── summarize/
│   │       └── route.ts          # API endpoint for document summarization
│   ├── globals.css               # Global styles with custom color theme
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page with upload UI
├── components/
│   └── ui/                       # shadcn/ui components
├── .env.local                    # Environment variables (create this)
└── package.json                  # Dependencies
\`\`\`

## Color Theme

The app uses an earthy, professional color scheme:
- **Background**: Warm beige/off-white (#F5F0E8)
- **Primary**: Deep olive/sage green (#4D6246)
- **Accent**: Lighter sage green (#9BAE92)
- **Text**: Soft gray-black (#333333)

## API Usage

The app uses the Anthropic API. Pricing:
- Claude Sonnet 4: ~$3 per million input tokens, ~$15 per million output tokens
- Average document summary costs: $0.01-0.10 depending on document size

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Add your `ANTHROPIC_API_KEY` environment variable in Vercel project settings
4. Deploy

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Important Notes

- Always review AI-generated summaries with a qualified legal professional
- The app supports documents up to 10MB
- Processing time varies based on document length and complexity
- Ensure your Anthropic API key has sufficient credits

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
