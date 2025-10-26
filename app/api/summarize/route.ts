import { generateText } from "ai"
import { google } from "@ai-sdk/google"

export const maxDuration = 60

async function extractTextFromFile({
  dataBase64,
  mediaType,
  filename,
}: {
  dataBase64: string
  mediaType?: string
  filename?: string
}) {
  const buffer = Buffer.from(dataBase64, "base64")
  const name = (filename || "").toLowerCase()

  const isPDF = mediaType === "application/pdf" || name.endsWith(".pdf")
  const isDOCX =
    mediaType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" || name.endsWith(".docx")
  const isTXT = mediaType === "text/plain" || name.endsWith(".txt")

  if (isPDF) {
    // FIX 1: Add type assertion for pdfParse
    const pdfParse = (await import("pdf-parse")).default as any
    const result = await pdfParse(buffer)
    return result.text as string
  }
  if (isDOCX) {
    const mammoth = await import("mammoth")
    const result = await mammoth.extractRawText({ buffer })
    return result.value || ""
  }
  if (isTXT) {
    return buffer.toString("utf-8")
  }

  throw new Error("Unsupported file type. Please upload PDF, DOCX, or TXT.")
}

export async function POST(req: Request) {
  try {
    const { file } = await req.json()

    if (!file || !file.data) {
      return Response.json({ error: "No file provided" }, { status: 400 })
    }

    const rawText = await extractTextFromFile({
      dataBase64: file.data,
      mediaType: file.mediaType,
      filename: file.filename,
    })

    const text = rawText.trim().slice(0, 200_000)

    // FIX 2: Try this approach for the model
    const { text: summary } = await generateText({
      model: google("gemini-1.5-flash") as any,
      prompt: `You are a legal document analysis expert. Provide a comprehensive and clear summary of this legal document.

Document Content:
${text}

Your summary must include:
1. Document Type
2. Key Parties
3. Main Purpose
4. Key Terms & Conditions
5. Important Dates
6. Rights & Obligations
7. Notable Clauses
8. Potential Concerns

Write in clear, accessible language while maintaining legal accuracy. Use headings and bullet points for readability.`,
      temperature: 0.3,
      maxTokens: 2000,
    })

    return Response.json({ summary })
  } catch (error: any) {
    console.error("[v0] Error summarizing document:", error?.message || error)
    const msg = error?.message?.includes("Unsupported file type") ? error.message : "Failed to summarize document"
    return Response.json({ error: msg }, { status: 500 })
  }
}