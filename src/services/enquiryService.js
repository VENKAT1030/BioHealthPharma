/**
 * Enquiry service and validation helpers.
 *
 * Future backend integration:
 * Configure `VITE_ENQUIRY_API_URL` in your deployment/environment settings
 * (e.g. `.env.local` or hosting environment variables) to point to the
 * server endpoint that handles enquiry delivery. Do NOT store email provider
 * credentials, SMTP passwords, or API keys in frontend code.
 */

export const ENQUIRY_API_ENDPOINT =
  import.meta.env.VITE_ENQUIRY_API_URL?.trim() || "";

export const ENQUIRY_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 100,
  emailMax: 254,
  phoneMinDigits: 7,
  phoneMaxDigits: 15,
  subjectMin: 3,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 2000,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_CHARS_REGEX = /^[+\d\s().-]+$/;

/**
 * Validate enquiry form fields.
 * Returns an object keyed by field name with human-readable error strings.
 */
export function validateEnquiry(values) {
  const errors = {};
  const fullName = (values.fullName || "").trim();
  const email = (values.email || "").trim();
  const phone = (values.phone || "").trim();
  const subject = (values.subject || "").trim();
  const message = (values.message || "").trim();

  if (!fullName) {
    errors.fullName = "Full name is required.";
  } else if (fullName.length < ENQUIRY_LIMITS.fullNameMin) {
    errors.fullName = `Full name must be at least ${ENQUIRY_LIMITS.fullNameMin} characters.`;
  } else if (fullName.length > ENQUIRY_LIMITS.fullNameMax) {
    errors.fullName = `Full name must be ${ENQUIRY_LIMITS.fullNameMax} characters or fewer.`;
  }

  if (!email) {
    errors.email = "Email address is required.";
  } else if (email.length > ENQUIRY_LIMITS.emailMax || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!phone) {
    errors.phone = "Phone number is required.";
  } else if (!PHONE_ALLOWED_CHARS_REGEX.test(phone)) {
    errors.phone = "Phone number may contain only digits, spaces, +, -, and parentheses.";
  } else {
    const digits = phone.replace(/\D/g, "");
    if (
      digits.length < ENQUIRY_LIMITS.phoneMinDigits ||
      digits.length > ENQUIRY_LIMITS.phoneMaxDigits
    ) {
      errors.phone = `Phone number must contain between ${ENQUIRY_LIMITS.phoneMinDigits} and ${ENQUIRY_LIMITS.phoneMaxDigits} digits.`;
    }
  }

  if (!subject) {
    errors.subject = "Subject is required.";
  } else if (subject.length < ENQUIRY_LIMITS.subjectMin) {
    errors.subject = `Subject must be at least ${ENQUIRY_LIMITS.subjectMin} characters.`;
  } else if (subject.length > ENQUIRY_LIMITS.subjectMax) {
    errors.subject = `Subject must be ${ENQUIRY_LIMITS.subjectMax} characters or fewer.`;
  }

  if (!message) {
    errors.message = "Message is required.";
  } else if (message.length < ENQUIRY_LIMITS.messageMin) {
    errors.message = `Message must be at least ${ENQUIRY_LIMITS.messageMin} characters.`;
  } else if (message.length > ENQUIRY_LIMITS.messageMax) {
    errors.message = `Message must be ${ENQUIRY_LIMITS.messageMax} characters or fewer.`;
  }

  return errors;
}

/**
 * Normalize validated form values into a consistent API payload.
 */
export function buildEnquiryPayload(values) {
  return {
    fullName: values.fullName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
    submittedAt: new Date().toISOString(),
    source: "biohealth-pharma-web",
  };
}

/**
 * Submit an enquiry to the configured backend endpoint.
 * When `VITE_ENQUIRY_API_URL` is not configured, returns an explicit
 * `unconfigured` status without pretending the enquiry was delivered.
 */
export async function submitEnquiry(values, { signal } = {}) {
  const errors = validateEnquiry(values);
  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      status: "validation_error",
      errors,
      message: "Please correct the highlighted fields before submitting.",
    };
  }

  const payload = buildEnquiryPayload(values);

  if (!ENQUIRY_API_ENDPOINT) {
    return {
      ok: false,
      status: "unconfigured",
      payload,
      message:
        "Enquiry delivery is not active yet. Your details were validated, but no enquiry was sent because the backend endpoint and official receiving email have not been configured yet.",
    };
  }

  try {
    const response = await fetch(ENQUIRY_API_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      signal,
    });

    const contentType = response.headers.get("content-type") || "";
    const data = contentType.includes("application/json")
      ? await response.json().catch(() => null)
      : null;

    if (!response.ok) {
      return {
        ok: false,
        status: "error",
        message:
          data?.message ||
          `Unable to submit your enquiry right now (HTTP ${response.status}). Please try again later.`,
      };
    }

    return {
      ok: true,
      status: "success",
      data,
      message:
        data?.message ||
        "Thank you. Your enquiry has been submitted and our team will review it shortly.",
    };
  } catch (error) {
    if (error?.name === "AbortError") {
      return {
        ok: false,
        status: "error",
        message: "Enquiry submission was cancelled.",
      };
    }
    return {
      ok: false,
      status: "error",
      message:
        "A network error occurred while submitting your enquiry. Please check your connection and try again.",
    };
  }
}
