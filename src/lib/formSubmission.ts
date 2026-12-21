export interface SubmissionResult {
  status: 'submitted' | 'unconfigured' | 'error';
  message: string;
  mailtoUrl?: string;
  whatsappUrl?: string;
}

const CONTACT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || 'sales@cygnusa.in';
const CONTACT_PHONE_DIGITS = '919884081174';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const REQUEST_TIMEOUT_MS = 12000;

/**
 * Builds a pre-filled mailto URI and WhatsApp link for direct fallback dispatch
 * if network or endpoint delivery is unavailable.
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
 * Submits form data via Web3Forms (VITE_WEB3FORMS_KEY) or an optional custom
 * backend POST endpoint (VITE_FORM_ENDPOINT). Falls back cleanly to mailto/WhatsApp links.
 */
export async function submitInquiry(
  subject: string,
  fields: Record<string, string>,
  attachment?: File | null
): Promise<SubmissionResult> {
  const web3formsKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim();
  const customEndpoint = import.meta.env.VITE_FORM_ENDPOINT?.trim();
  const useCustomEndpoint = Boolean(customEndpoint);
  const endpoint = customEndpoint || WEB3FORMS_ENDPOINT;
  const replyEmail = (
    fields['Business Email'] ||
    fields.email ||
    fields.Email ||
    ''
  ).trim();
  const { mailtoUrl, whatsappUrl } = buildDirectDispatchLinks(subject, fields);

  if (!useCustomEndpoint && !web3formsKey) {
    return {
      status: 'unconfigured',
      message:
        'Add your Web3Forms key (VITE_WEB3FORMS_KEY) in .env to enable instant direct email sending, or use the Email / WhatsApp buttons below.',
      mailtoUrl,
      whatsappUrl,
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT_MS
  );

  try {
    let response: Response;
    if (useCustomEndpoint && attachment) {
      const formData = new FormData();
      formData.append('_subject', subject);
      Object.entries(fields).forEach(([k, v]) => {
        if (v !== undefined && v !== null) {
          formData.append(k, v);
        }
      });
      formData.append('attachment', attachment);
      response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
        signal: controller.signal,
      });
    } else {
      const payload: Record<string, string> = useCustomEndpoint
        ? {
            _subject: subject,
            ...fields,
          }
        : {
            access_key: web3formsKey!,
            subject,
            from_name:
              fields['Full Name'] || fields.Name || 'CYGNUSA Website Visitor',
            ...(replyEmail ? { replyto: replyEmail } : {}),
            ...fields,
          };

      response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
    }

    const rawText = await response.text().catch(() => '');
    let data: Record<string, unknown> | null = null;
    if (rawText) {
      try {
        data = JSON.parse(rawText) as Record<string, unknown>;
      } catch {
        data = null;
      }
    }

    const isExplicitFailure =
      data !== null &&
      typeof data === 'object' &&
      'success' in data &&
      (data.success === false || String(data.success).toLowerCase() === 'false');

    if (!response.ok || isExplicitFailure) {
      const serverMessage =
        data && typeof data.message === 'string' ? data.message.trim() : '';

      return {
        status: 'error',
        message: serverMessage
          ? `${serverMessage} You can also reach ${CONTACT_EMAIL} directly below.`
          : `Submission failed (${response.status}). Please send directly to ${CONTACT_EMAIL} or via WhatsApp.`,
        mailtoUrl,
        whatsappUrl,
      };
    }

    return {
      status: 'submitted',
      message:
        'Your inquiry has been transmitted to CYGNUSA Technologies. A senior partner will respond within 1 business day.',
    };
  } catch (err) {
    const isTimeout = err instanceof DOMException && err.name === 'AbortError';
    return {
      status: 'error',
      message: isTimeout
        ? `Submission request timed out. Please send directly to ${CONTACT_EMAIL} or via WhatsApp below.`
        : `Unable to reach the submission server. Please send directly to ${CONTACT_EMAIL} or via WhatsApp.`,
      mailtoUrl,
      whatsappUrl,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
