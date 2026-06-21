import { z } from "zod";

const phoneRegex = /^[\d\s().+-]{7,20}$/;

export const appointmentSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(60),
  lastName: z.string().trim().min(1, "Last name is required").max(60),
  phone: z.string().trim().regex(phoneRegex, "Enter a valid phone number").max(20),
  email: z.string().trim().email("Enter a valid email").max(120).optional().or(z.literal("")),
  vehicleYear: z.coerce.number().int().min(1950).max(2030).optional().or(z.literal("")),
  vehicleMake: z.string().trim().max(40).optional().or(z.literal("")),
  vehicleModel: z.string().trim().max(60).optional().or(z.literal("")),
  mileage: z.coerce.number().int().min(0).max(1_000_000).optional().or(z.literal("")),
  serviceSlug: z.string().trim().max(60).optional().or(z.literal("")),
  issueDescription: z.string().trim().max(2000).optional().or(z.literal("")),
  preferredDate: z.string().trim().max(20).optional().or(z.literal("")),
  preferredTime: z.string().trim().max(20).optional().or(z.literal("")),
  drivable: z.enum(["yes", "no"]).optional().or(z.literal("")),
  needsTowing: z.enum(["yes", "no"]).optional().or(z.literal("")),
  source: z.string().trim().max(60).optional().or(z.literal("")),
  // Honeypot — must stay empty.
  company: z.string().max(0).optional().or(z.literal("")),
  consent: z
    .union([z.literal("on"), z.literal("true"), z.boolean()])
    .refine((v) => v === "on" || v === "true" || v === true, "Please agree to be contacted"),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(80),
  phone: z.string().trim().regex(phoneRegex, "Enter a valid phone number").max(20).optional().or(z.literal("")),
  email: z.string().trim().email("Enter a valid email").max(120),
  message: z.string().trim().min(1, "Please enter a message").max(2000),
  company: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
