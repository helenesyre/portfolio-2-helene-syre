import * as z from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name is required")
    .max(50, "Name is too long"),
  email: z
    .email({ message: "Invalid email address" })
    .trim()
    .min(5, "Email is required")
    .max(150, "Email is too long"),
  message: z
    .string()
    .trim()
    .min(8, "Message is required")
    .max(500, "Message is too long"),
});
