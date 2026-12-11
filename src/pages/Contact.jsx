import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useRef, useState } from "react";
import Reveal from "../components/Reveal";
import {
  ENQUIRY_API_ENDPOINT,
  ENQUIRY_LIMITS,
  submitEnquiry,
  validateEnquiry,
} from "../services/enquiryService";

const CONTACT_PLACEHOLDERS = [
  {
    icon: Mail,
    label: "Email",
    value: "Official email pending company verification",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "Official phone number pending company verification",
  },
  {
    icon: MapPin,
    label: "Office address",
    value: "Office address pending company verification",
  },
  {
    icon: Clock,
    label: "Business hours",
    value: "Working hours pending company verification",
  },
];

const INITIAL_VALUES = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const FIELD_ORDER = ["fullName", "email", "phone", "subject", "message"];

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | validation_error | submitting | success | unconfigured | error
  const [statusMessage, setStatusMessage] = useState("");
  const fieldRefs = useRef({});

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    const nextValues = { ...values, [field]: nextValue };
    setValues(nextValues);

    if (touched[field] || errors[field]) {
      const nextErrors = validateEnquiry(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }

    if (status === "validation_error" || status === "unconfigured" || status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateEnquiry(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateEnquiry(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTouched({
        fullName: true,
        email: true,
        phone: true,
        subject: true,
        message: true,
      });
      setStatus("validation_error");
      setStatusMessage("Please review and fix the highlighted fields before submitting.");

      const firstInvalidField = FIELD_ORDER.find((key) => validationErrors[key]);
      if (firstInvalidField) {
        fieldRefs.current[firstInvalidField]?.focus();
      }
      return;
    }

    setErrors({});
    setStatus("submitting");
    setStatusMessage("");

    const result = await submitEnquiry(values);
    if (result.ok) {
      setStatus("success");
      setStatusMessage(result.message);
      setValues(INITIAL_VALUES);
      setTouched({});
    } else if (result.status === "unconfigured") {
      setStatus("unconfigured");
      setStatusMessage(result.message);
    } else {
      setStatus("error");
      setStatusMessage(result.message);
    }
  };

  const isSubmitting = status === "submitting";
  const messageLength = values.message.trim().length;

  return (
    <main className="pb-24 pt-32">
      <section className="bg-[#edf3f4] py-16">
        <div className="container-app">
          <Reveal>
            <p className="eyebrow">Contact us</p>
            <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">
              Let&apos;s start a conversation.
            </h1>
            <p className="mt-5 max-w-2xl leading-7 text-ink/65">
              For product information or business enquiries, please use the enquiry form below.
              No registration or sign-in is required.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-app grid gap-12 pt-14 lg:grid-cols-[.82fr_1.18fr]">
        <Reveal>
          <div>
            <h2 className="text-2xl font-semibold">Contact information</h2>
            <p className="mt-4 max-w-sm leading-7 text-ink/65">
              Official office contact details are currently marked as placeholders and will be
              updated once verified by BIOHEALTH PHARMA.
            </p>

            <div className="mt-8 space-y-5">
              {CONTACT_PLACEHOLDERS.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex gap-4 rounded-2xl border border-line bg-white p-4 shadow-sm"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-medgreen/10 text-medgreen">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[.12em] text-ink/55">
                      {label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-navy">{value}</p>
                    <span className="mt-1.5 inline-block rounded-full bg-[#edf3f4] px-2.5 py-0.5 text-[11px] font-medium text-navy/70">
                      Placeholder — pending verification
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Enquiry form"
            className="card-surface p-6 sm:p-8"
          >
            <div className="border-b border-line pb-5">
              <h2 className="text-2xl font-semibold">Send an enquiry</h2>
              <p className="mt-2 text-sm leading-6 text-ink/65">
                Fields marked with <span className="font-semibold text-red-700">*</span> are
                required.
              </p>
            </div>

            {!ENQUIRY_API_ENDPOINT && (
              <div
                role="note"
                className="mt-5 flex gap-3 rounded-xl border border-navy/15 bg-[#f3f7f6] p-4 text-xs leading-5 text-navy"
              >
                <Info size={18} className="mt-0.5 shrink-0 text-navy" aria-hidden="true" />
                <p>
                  <strong>Delivery status:</strong> Online enquiry delivery is not active yet.
                  Actual submission will be enabled after the backend endpoint and official
                  company receiving email are configured.
                </p>
              </div>
            )}

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <FormField
                id="enquiry-full-name"
                name="fullName"
                label="Full name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                required
                value={values.fullName}
                error={errors.fullName}
                disabled={isSubmitting}
                inputRef={(el) => {
                  fieldRefs.current.fullName = el;
                }}
                onChange={handleChange("fullName")}
                onBlur={handleBlur("fullName")}
              />

              <FormField
                id="enquiry-email"
                name="email"
                label="Email address"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                value={values.email}
                error={errors.email}
                disabled={isSubmitting}
                inputRef={(el) => {
                  fieldRefs.current.email = el;
                }}
                onChange={handleChange("email")}
                onBlur={handleBlur("email")}
              />
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <FormField
                id="enquiry-phone"
                name="phone"
                label="Phone number"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                required
                value={values.phone}
                error={errors.phone}
                disabled={isSubmitting}
                inputRef={(el) => {
                  fieldRefs.current.phone = el;
                }}
                onChange={handleChange("phone")}
                onBlur={handleBlur("phone")}
              />

              <FormField
                id="enquiry-subject"
                name="subject"
                label="Subject"
                type="text"
                placeholder="Product enquiry or business query"
                required
                value={values.subject}
                error={errors.subject}
                disabled={isSubmitting}
                inputRef={(el) => {
                  fieldRefs.current.subject = el;
                }}
                onChange={handleChange("subject")}
                onBlur={handleBlur("subject")}
              />
            </div>

            <div className="mt-5">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="enquiry-message" className="form-label">
                  Message{" "}
                  <span className="text-red-700" aria-hidden="true">
                    *
                  </span>
                </label>
                <span className="text-xs text-ink/55">
                  {messageLength} / {ENQUIRY_LIMITS.messageMax}
                </span>
              </div>
              <textarea
                id="enquiry-message"
                name="message"
                ref={(el) => {
                  fieldRefs.current.message = el;
                }}
                rows={5}
                required
                aria-required="true"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "enquiry-message-error" : undefined}
                disabled={isSubmitting}
                value={values.message}
                onChange={handleChange("message")}
                onBlur={handleBlur("message")}
                placeholder="Please share details of your enquiry (minimum 10 characters)..."
                className={`form-control resize-y ${
                  errors.message ? "border-red-600 focus:border-red-600" : ""
                }`}
              />
              {errors.message && (
                <p
                  id="enquiry-message-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-700"
                >
                  {errors.message}
                </p>
              )}
            </div>

            {status === "validation_error" && statusMessage && (
              <div
                role="alert"
                className="mt-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p>{statusMessage}</p>
              </div>
            )}

            {status === "unconfigured" && statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
              >
                <Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p>{statusMessage}</p>
              </div>
            )}

            {status === "error" && statusMessage && (
              <div
                role="alert"
                className="mt-5 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                <p>{statusMessage}</p>
              </div>
            )}

            {status === "success" && statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className="mt-5 flex gap-3 rounded-xl border border-medgreen/30 bg-medgreen/10 p-4 text-sm text-navy"
              >
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-medgreen"
                  aria-hidden="true"
                />
                <p>{statusMessage}</p>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-65"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Send enquiry
                    <Send size={16} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        </Reveal>
      </section>
    </main>
  );
}

function FormField({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  placeholder,
  required = false,
  value,
  error,
  disabled,
  inputRef,
  onChange,
  onBlur,
}) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}{" "}
        {required && (
          <span className="text-red-700" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        id={id}
        name={name}
        ref={inputRef}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        required={required}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        disabled={disabled}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`form-control ${error ? "border-red-600 focus:border-red-600" : ""}`}
      />
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
