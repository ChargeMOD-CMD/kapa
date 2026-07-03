// =====================================================
// KAPA Contact Service
// Isolated submission service — connect your real
// API / EmailJS / backend endpoint here.
// =====================================================

export interface ContactFormData {
  firstName: string;
  lastName: string;
  telephone: string;
  email: string;
  city: string;
  website?: string;
  courseInterest: string;
  message: string;
  // Honeypot — must be empty
  _honey?: string;
}

export interface ContactSubmissionResult {
  success: boolean;
  message: string;
}

/**
 * Submit contact form data.
 * Replace the body of this function with your real API call.
 *
 * Example integrations:
 *   - EmailJS: emailjs.send(serviceId, templateId, formData)
 *   - FormSubmit: fetch('https://formsubmit.co/your@email.com', ...)
 *   - Custom API: fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })
 */
export async function submitContactForm(
  data: ContactFormData
): Promise<ContactSubmissionResult> {
  // Honeypot check
  if (data._honey) {
    return { success: false, message: 'Submission rejected.' };
  }

  // ─── Replace below with your real integration ───
  // Simulating network delay for UI demonstration
  await new Promise((resolve) => setTimeout(resolve, 1200));

  console.log('[KAPA Contact] Form submission (connect API):', {
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    courseInterest: data.courseInterest,
  });

  // Return success stub — update when API is connected
  return {
    success: true,
    message:
      "Thank you. Your enquiry has been received. We'll be in touch shortly.",
  };
  // ────────────────────────────────────────────────
}
