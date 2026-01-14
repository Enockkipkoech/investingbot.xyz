"use server"

import { prisma } from "@/lib/prisma"

export async function submitContactForm(formData: FormData) {
  try {
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const phone = formData.get("phone") as string
    const message = formData.get("message") as string

    if (!name || !email || !message) {
      return { success: false, error: "Please fill in all required fields" }
    }

    await prisma.contactSubmission.create({
      data: {
        name,
        email,
        phone: phone || null,
        message,
      },
    })

    return { success: true }
  } catch (error) {
    console.error("[v0] Contact form submission error:", error)
    return { success: false, error: "Failed to submit form" }
  }
}
