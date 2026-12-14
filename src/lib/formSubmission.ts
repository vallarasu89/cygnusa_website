export interface SubmissionResult {
  status: 'submitted' | 'unconfigured' | 'error';
  message: string;
  mailtoUrl?: string;
  whatsappUrl?: string;
}

const CONTACT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || 'sales@cygnusa.in';
const CONTACT_PHONE_DIGITS = '919884081174';

/**
 * Builds a pre-filled mailto URI and WhatsApp link for direct human-verified dispatch
 * when no automated form backend (VITE_FORM_ENDPOINT) is configured.
 */
export function buildDirectDispatchLinks(
  subject: string,
  fields: Record<string, string>
): { mailtoUrl: string; whatsappUrl: string } {
  const formattedBody = Object.entries(fields)
    .filter(([, val]) => Boolean(val && val.trim()))
    .map(([key, val]) => `${key}: ${val}`)
    .join('\n');

  const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(formattedBody)}`;

  const whatsappUrl = `https://wa.me/${CONTACT_PHONE_DIGITS}?text=${encodeURIComponent(
    `${subject}\n\n${formattedBody}`
  )}`;

  return { mailtoUrl, whatsappUrl };
}

/**
 * Submits form data to VITE_FORM_ENDPOINT if configured.
 * Never returns a fake 'submitted' state when no backend endpoint is available.
 */
export async function submitInquiry(
  subject: string,
  fields: Record<string, string>,
  attachment?: File | null
): Promise<SubmissionResult> {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim();
  const { mailtoUrl, whatsappUrl } = buildDirectDispatchLinks(subject, fields);

  if (!endpoint) {
    return {
      status: 'unconfigured',
      message:
        'Direct API submission is not configured in this environment. Use the pre-filled Email or WhatsApp buttons below to send your inquiry directly to our team.',
      mailtoUrl,
      whatsappUrl,
    };
  }

  try {
    let response: Response;
    if (attachment) {
      const formData = new FormData();
      formData.append('_subject', subject);
      Object.entries(fields).forEach(([k, v]) => formData.append(k, v));
      formData.append('attachment', attachment);
      response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
    } else {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ _subject: subject, ...fields }),
      });
    }

    if (!response.ok) {
      return {
        status: 'error',
        message: `Submission failed (${response.status}). Please send directly to ${CONTACT_EMAIL} or via WhatsApp.`,
        mailtoUrl,
        whatsappUrl,
      };
    }

    return {
      status: 'submitted',
      message:
        'Your inquiry has been transmitted to CYGNUSA Technologies. A senior partner will respond within 1 business day.',
    };
  } catch {
    return {
      status: 'error',
      message: `Unable to reach the submission server. Please send directly to ${CONTACT_EMAIL} or via WhatsApp.`,
      mailtoUrl,
      whatsappUrl,
    };
  }
}
