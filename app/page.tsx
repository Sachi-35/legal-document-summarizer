"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Upload, Loader2, Scale } from "lucide-react"

export default function LegalDocumentSummarizer() {
  const [file, setFile] = useState<File | null>(null)
  const [summary, setSummary] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string>("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      // Check file type
      const validTypes = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "text/plain",
      ]

      if (!validTypes.includes(selectedFile.type)) {
        setError("Please upload a PDF, DOCX, or TXT file")
        return
      }

      setFile(selectedFile)
      setError("")
      setSummary("")
    }
  }

  const handleSummarize = async () => {
    if (!file) return

    setIsLoading(true)
    setError("")

    try {
      // Convert file to base64
      const reader = new FileReader()
      reader.readAsDataURL(file)

      reader.onload = async () => {
        const base64 = reader.result as string
        const base64Data = base64.split(",")[1]

        const response = await fetch("/api/summarize", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            file: {
              data: base64Data,
              mediaType: file.type,
              filename: file.name,
            },
          }),
        })

        if (!response.ok) {
          throw new Error("Failed to summarize document")
        }

        const data = await response.json()
        setSummary(data.summary)
      }

      reader.onerror = () => {
        setError("Failed to read file")
        setIsLoading(false)
      }
    } catch (err) {
      setError("An error occurred while summarizing the document")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Scale className="w-10 h-10 text-primary" />
            <h1 className="text-4xl font-bold text-primary">Legal Document Summarizer</h1>
          </div>
          <p className="text-lg text-foreground leading-relaxed">
            Upload your legal documents and receive comprehensive, AI-powered summaries in seconds
          </p>
        </div>

        {/* Upload Section */}
        <Card className="mb-8 border-2 border-border shadow-lg">
          <CardHeader className="bg-secondary/20">
            <CardTitle className="text-primary flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Upload Document
            </CardTitle>
            <CardDescription className="text-foreground/80">Supported formats: PDF, DOCX, TXT</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4">
              <label
                htmlFor="file-upload"
                className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-border rounded-lg cursor-pointer bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <FileText className="w-12 h-12 mb-3 text-primary" />
                  <p className="mb-2 text-sm text-foreground">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">{file ? file.name : "PDF, DOCX, or TXT (MAX. 10MB)"}</p>
                </div>
                <input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  accept=".pdf,.docx,.txt"
                  onChange={handleFileChange}
                />
              </label>

              {error && (
                <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-md">
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}

              <Button
                onClick={handleSummarize}
                disabled={!file || isLoading}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-base"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Analyzing Document...
                  </>
                ) : (
                  <>
                    <FileText className="mr-2 h-5 w-5" />
                    Generate Summary
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Summary Section */}
        {summary && (
          <Card className="border-2 border-primary/20 shadow-lg">
            <CardHeader className="bg-primary/5">
              <CardTitle className="text-primary">Document Summary</CardTitle>
              <CardDescription className="text-foreground/80">AI-generated comprehensive analysis</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="prose prose-sm max-w-none">
                <div className="whitespace-pre-wrap text-foreground leading-relaxed">{summary}</div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Info Footer */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground leading-relaxed">
            This tool uses advanced AI to analyze legal documents and provide clear, concise summaries.
            <br />
            Always review AI-generated summaries with a qualified legal professional.
          </p>
        </div>
      </div>
    </main>
  )
}
