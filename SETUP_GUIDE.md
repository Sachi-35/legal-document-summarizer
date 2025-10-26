# Complete Setup Guide for VS Code

Follow these steps to run the AI Legal Document Summarizer locally on your machine.

## Step 1: Prerequisites

Make sure you have the following installed:
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **VS Code** - [Download here](https://code.visualstudio.com/)
- **Git** (optional, for version control)

## Step 2: Get an Anthropic API Key

1. Go to [https://console.anthropic.com/](https://console.anthropic.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (you'll need it in Step 4)

## Step 3: Download and Extract the Project

If you downloaded a ZIP file:
1. Extract the ZIP to a folder on your computer
2. Open VS Code
3. Go to File → Open Folder
4. Select the extracted project folder

## Step 4: Create Environment File

1. In VS Code, create a new file in the root directory called `.env.local`
2. Add the following content:

\`\`\`
GOOGLE_API_KEY=AIzaSyCaWb79NB3vfJ2Aeg8zP6bd6gCPhVJA51Q
\`\`\`

3. Replace `sk-ant-your-actual-key-here` with your actual Anthropic API key from Step 2
4. Save the file

**Important**: Never commit this file to Git or share it publicly!

## Step 5: Install Dependencies

1. Open the integrated terminal in VS Code (View → Terminal or Ctrl+`)
2. Run the following command:

\`\`\`bash
npm install
\`\`\`

This will install all required packages. It may take 2-5 minutes.

## Step 6: Run the Development Server

In the terminal, run:

\`\`\`bash
npm run dev
\`\`\`

You should see output like:
\`\`\`
▲ Next.js 15.5.4
- Local:        http://localhost:3000
\`\`\`

## Step 7: Open in Browser

1. Open your web browser
2. Go to [http://localhost:3000](http://localhost:3000)
3. You should see the AI Legal Document Summarizer interface

## Step 8: Test the Application

1. Click the upload area or drag a legal document (PDF, DOC, DOCX, or TXT)
2. Click "Generate Summary"
3. Wait for the AI to process (10-30 seconds)
4. Review the summary

## Troubleshooting

### "Module not found" errors
- Run `npm install` again
- Delete `node_modules` folder and `.next` folder, then run `npm install`

### "API key not found" error
- Make sure `.env.local` exists in the root directory
- Check that the API key is correct and starts with `sk-ant-`
- Restart the development server after creating `.env.local`

### Port 3000 already in use
- Stop other applications using port 3000
- Or run `npm run dev -- -p 3001` to use port 3001 instead

### Document upload fails
- Check file size (must be under 10MB)
- Ensure file format is PDF, DOC, DOCX, or TXT
- Check browser console for errors (F12 → Console tab)

### AI summarization fails
- Verify your Anthropic API key is valid
- Check you have credits in your Anthropic account
- Look at the terminal for error messages

## Stopping the Server

Press `Ctrl+C` in the terminal to stop the development server.

## Building for Production

To create a production build:

\`\`\`bash
npm run build
npm start
\`\`\`

This will optimize the app for production use.

## Next Steps

- Customize the color scheme in `app/globals.css`
- Modify the AI prompt in `app/api/summarize/route.ts`
- Add more features like document history or export options
- Deploy to Vercel for free hosting

## Getting Help

If you encounter issues:
1. Check the terminal for error messages
2. Check the browser console (F12)
3. Review the README.md file
4. Search for the error message online

Happy coding!