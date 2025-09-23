import type { NextRequest } from "next/server"

// Generate a simple PDF resume dynamically
export async function GET(_req: NextRequest) {
  // Lazy import so the route only loads this in the server context
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib")

  const pdfDoc = await PDFDocument.create()
  const page = pdfDoc.addPage([612, 792]) // Letter size
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica)

  const title = "Aisha Raj — Brand Marketing Expert"
  const summary =
    "Experienced in brand strategy, campaign management, content marketing, and analytics. \n" +
    "Skilled at crafting data-driven creative campaigns that drive growth and deepen brand affinity."

  const contact =
    "Email: aisharajhcs1592@gmail.com \n" +
    "LinkedIn: linkedin.com/in/aisha-raj-110177136 \n" +
    "Instagram: instagram.com/aishawty._"

  const experienceHeader = "Selected Experience"
  const experiences = [
    "• Brand Marketing Executive — Revolt Motors (2025–Present)",
    "• Marketing Intern — College Dekho (2023–2024)",
    "• Social Media Manager — India Khelo Football (2022)",
  ].join("\n")

  const margin = 56
  let y = 720

  page.drawText(title, { x: margin, y, size: 20, font, color: rgb(0.2, 0.2, 0.2) })
  y -= 30
  page.drawText(summary, { x: margin, y, size: 12, font, color: rgb(0.1, 0.1, 0.1), lineHeight: 16 })
  y -= 60
  page.drawText(contact, { x: margin, y, size: 11, font, color: rgb(0.1, 0.1, 0.1), lineHeight: 15 })
  y -= 70
  page.drawText(experienceHeader, { x: margin, y, size: 14, font, color: rgb(0.15, 0.15, 0.15) })
  y -= 22
  page.drawText(experiences, { x: margin, y, size: 11.5, font, color: rgb(0.1, 0.1, 0.1), lineHeight: 16 })

  const pdfBytes = await pdfDoc.save()

  return new Response(pdfBytes, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Aisha-Raj-Resume.pdf"',
      "Cache-Control": "no-store",
    },
  })
}
