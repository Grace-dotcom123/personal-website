import { useState, type ChangeEvent, type FormEvent } from "react";
import type { PersonalInfo } from "../data/portfolioData";

type ContactProps = {
  personalInfo: PersonalInfo;
};

type FormData = {
  fullName: string;
  email: string;
  message: string;
};

export default function Contact({ personalInfo }: ContactProps) {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors: Partial<FormData> = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSending(true);
    setStatusMessage("");

    await new Promise((resolve) => setTimeout(resolve, 1400));

    setFormData({
      fullName: "",
      email: "",
      message: "",
    });

    setIsSending(false);
    setStatusMessage("Message sent successfully.");
  };

  return (
    <section
      id="contact"
      className="bg-surface-container-low px-4 py-20 sm:px-6 md:px-8 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-on-tertiary-container">
            Contact
          </p>
          <h2 className="font-display text-4xl leading-[0.9] tracking-[-0.04em] text-primary sm:text-5xl lg:text-6xl">
            Start a
            <br />
            <span className="text-on-tertiary-container">Conversation.</span>
          </h2>

          <p className="mt-8 max-w-md text-lg leading-9 text-on-surface-variant">
            I am currently open to freelance opportunities, full-stack roles,
            and collaborative web development projects.
          </p>
        </div>

        <div className="rounded-[32px] border border-outline-variant/10 bg-surface-container-lowest p-6 shadow-[0_22px_60px_rgba(36,26,6,0.08)] sm:p-8 md:p-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-on-surface-variant">
                  Full name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-[18px] border border-transparent bg-surface-container-low px-5 py-4 outline-none focus:border-primary-container"
                />
                {errors.fullName && (
                  <p className="mt-2 text-sm text-red-600">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-on-surface-variant">
                  Email address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@mail.com"
                  className="w-full rounded-[18px] border border-transparent bg-surface-container-low px-5 py-4 outline-none focus:border-primary-container"
                />
                {errors.email && (
                  <p className="mt-2 text-sm text-red-600">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.22em] text-on-surface-variant">
                How can I help?
              </label>
              <textarea
                rows={6}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className="w-full rounded-[22px] border border-transparent bg-surface-container-low px-5 py-4 outline-none focus:border-primary-container"
              />
              {errors.message && (
                <p className="mt-2 text-sm text-red-600">{errors.message}</p>
              )}
            </div>

            {statusMessage && (
              <div className="rounded-[18px] bg-green-100 px-4 py-3 text-sm font-medium text-green-700">
                {statusMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={isSending}
              className="w-full rounded-full bg-primary-container py-4 text-lg font-semibold text-on-primary shadow-[0_16px_34px_rgba(94,0,6,0.22)] transition-transform hover:-translate-y-0.5 disabled:opacity-70"
            >
              {isSending ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}