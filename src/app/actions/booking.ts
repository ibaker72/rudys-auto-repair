"use server";

interface BookingFormState {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

export async function submitBooking(
  _prevState: BookingFormState,
  formData: FormData
): Promise<BookingFormState> {
  // Honeypot check — if filled, silently succeed to fool bots
  const honeypot = formData.get("website") as string;
  if (honeypot) {
    return { success: true, message: "Thank you! We'll be in touch shortly." };
  }

  const name = (formData.get("name") as string)?.trim();
  const phone = (formData.get("phone") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const vehicle = (formData.get("vehicle") as string)?.trim();
  const service = (formData.get("service") as string)?.trim();
  const preferredDate = (formData.get("preferredDate") as string)?.trim();
  const message = (formData.get("message") as string)?.trim();

  const errors: Record<string, string> = {};

  // Validate required fields
  if (!name) errors.name = "Name is required.";
  if (!phone) errors.phone = "Phone number is required.";
  if (!email) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please fix the errors below.",
      errors,
    };
  }

  // TODO: Integrate Resend email API
  console.log("Booking submission:", {
    name,
    phone,
    email,
    vehicle,
    service,
    preferredDate,
    message,
  });

  return {
    success: true,
    message:
      "Thank you! We've received your request and will contact you within 1 business hour to confirm your appointment.",
  };
}
