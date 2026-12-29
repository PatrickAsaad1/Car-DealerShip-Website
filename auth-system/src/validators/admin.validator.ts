import { z } from "zod";

function isSafeUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  // Block dangerous URI schemes (javascript:, data:, vbscript:, file:, etc.)
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  }
  // Reject protocol-relative URLs (//evil.com)
  if (trimmed.startsWith("//")) return false;
  return true;
}

const safeUrlSchema = (label: string, max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .refine(isSafeUrl, `${label} must be a relative path or http/https URL`);

export const carSchema = z.object({
  name: z.string().trim().min(2, "Car name is required").max(120),
  subtitle: z.string().trim().min(2, "Short description is required").max(220),
  price: z.coerce
    .number()
    .int("Price must be a whole number")
    .min(1, "Price must be greater than 0")
    .max(50000000),
  year: z.coerce
    .number()
    .int("Year must be a whole number")
    .min(1900, "Invalid year")
    .max(2030, "Invalid year"),
  engine: z.string().trim().min(1, "Engine is required").max(100),
  transmission: z.string().trim().min(1, "Transmission is required").max(100),
  horsepower: z.string().trim().min(1, "Horsepower is required").max(50),
  driveType: z.string().trim().min(1, "Drive type is required").max(50),
  acceleration: z.string().trim().min(1, "0-100 km/h is required").max(50),
  description: z.string().trim().min(5, "Description is required").max(2000),
  imageUrl: safeUrlSchema("Image URL", 500).refine(
    (v) => v.length >= 1,
    "Image URL is required",
  ),
  detailUrl: safeUrlSchema("Detail URL", 300).optional().default(""),
});

export const carUpdateSchema = carSchema.partial();

export const inquirySchema = z.object({
  carName: z.string().trim().min(1, "Car name is required").max(150),
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().toLowerCase().email("Invalid email address"),
  phone: z.string().trim().min(5, "Phone number is required").max(40),
  message: z.string().trim().max(2000).optional().default(""),
});

export const inquiryStatusSchema = z.object({
  status: z.enum(["new", "contacted", "closed"]),
});

export const inquiryMessageSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, "Message cannot be empty")
    .max(2000, "Message is too long"),
});
