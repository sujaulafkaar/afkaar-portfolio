import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Copy,
  Check,
  Send,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../assets/SocialIcons';
import SectionHeading from '../components/SectionHeading';
import { PERSONAL_INFO } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }
  return errors;
}

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [preparedSubmission, setPreparedSubmission] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const handleChange = (field) => (e) => {
    const nextValues = { ...formData, [field]: e.target.value };
    setFormData(nextValues);
    if (touched[field]) {
      setErrors(validateForm(nextValues));
    }
    if (preparedSubmission) {
      setPreparedSubmission(null);
    }
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateForm(formData));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const bodyText = `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`;
    const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      formData.subject.trim()
    )}&body=${encodeURIComponent(bodyText)}`;

    setPreparedSubmission({
      name: formData.name.trim(),
      subject: formData.subject.trim(),
      bodyText,
      mailtoHref,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  const handleCopyPreparedMessage = async () => {
    if (!preparedSubmission) return;
    try {
      const formatted = `To: ${PERSONAL_INFO.email}\nSubject: ${preparedSubmission.subject}\n\n${preparedSubmission.bodyText}`;
      await navigator.clipboard.writeText(formatted);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2400);
    } catch {
      // Fallback ignored
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setTouched({});
    setPreparedSubmission(null);
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Let&rsquo;s start a"
          italicAccent="conversation."
          subtitle="Reach out directly via email, connect on LinkedIn or GitHub, or compose a validated inquiry below."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="rounded-3xl border border-[#7137A8]/18 bg-white/90 p-6 dark:border-[#D8B4FE]/15 dark:bg-[#1B1126]/95 sm:p-7">
              <h3 className="text-lg font-bold text-[#21102F] dark:text-[#FAF7FC]">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4E3B63] dark:text-[#D7C7E8]">
                Open to software engineering discussions, project collaborations, and full-stack development opportunities.
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Email Card */}
                <div className="rounded-2xl border border-[#7137A8]/15 bg-[#FAF7FC] p-4 dark:border-[#D8B4FE]/15 dark:bg-[#130C1B]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#7137A8] dark:text-[#F5DF91]">
                      Email
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded-full border border-[#7137A8]/20 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#21102F] transition-colors hover:border-[#7137A8] dark:border-[#D8B4FE]/20 dark:bg-[#21102F] dark:text-[#F5DF91]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="mt-2 flex items-center gap-2.5 break-all text-sm font-semibold text-[#21102F] hover:text-[#7137A8] dark:text-[#FAF7FC] dark:hover:text-[#F5DF91]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#7137A8] dark:text-[#F5DF91]" aria-hidden="true" />
                    <span>{PERSONAL_INFO.email}</span>
                  </a>
                </div>

                {/* LinkedIn */}
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#7137A8]/15 bg-[#FAF7FC] p-4 transition-all hover:border-[#7137A8] dark:border-[#D8B4FE]/15 dark:bg-[#130C1B] dark:hover:border-[#F5DF91]/45"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3ECFA] text-[#7137A8] dark:bg-[#21102F] dark:text-[#F5DF91]">
                      <LinkedInIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#21102F] dark:text-[#FAF7FC]">
                        LinkedIn
                      </p>
                      <p className="text-xs text-[#6F5B84] dark:text-[#A690BE]">
                        afkaar-kifayathulla-43b36832b
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-[#6F5B84] transition-transform group-hover:translate-x-0.5 group-hover:text-[#7137A8] dark:text-[#A690BE] dark:group-hover:text-[#F5DF91]"
                    aria-hidden="true"
                  />
                </a>

                {/* GitHub */}
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#7137A8]/15 bg-[#FAF7FC] p-4 transition-all hover:border-[#7137A8] dark:border-[#D8B4FE]/15 dark:bg-[#130C1B] dark:hover:border-[#F5DF91]/45"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3ECFA] text-[#7137A8] dark:bg-[#21102F] dark:text-[#F5DF91]">
                      <GitHubIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#21102F] dark:text-[#FAF7FC]">
                        GitHub
                      </p>
                      <p className="text-xs text-[#6F5B84] dark:text-[#A690BE]">
                        github.com/sujaulafkaar
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-[#6F5B84] transition-transform group-hover:translate-x-0.5 group-hover:text-[#7137A8] dark:text-[#A690BE] dark:group-hover:text-[#F5DF91]"
                    aria-hidden="true"
                  />
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl border border-[#7137A8]/12 bg-[#FAF7FC] p-4 dark:border-[#D8B4FE]/12 dark:bg-[#130C1B]">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3ECFA] text-[#7137A8] dark:bg-[#21102F] dark:text-[#F5DF91]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#21102F] dark:text-[#FAF7FC]">
                      {PERSONAL_INFO.location}
                    </p>
                    <p className="text-xs text-[#6F5B84] dark:text-[#A690BE]">
                      Available for remote &amp; on-site collaboration
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-[#7137A8]/18 bg-white/95 p-6 shadow-sm dark:border-[#D8B4FE]/16 dark:bg-[#1B1126]/95 sm:p-8">
              <h3 className="text-lg font-bold text-[#21102F] dark:text-[#FAF7FC]">
                Compose a Message
              </h3>
              <p className="mt-1 text-xs text-[#6F5B84] dark:text-[#A690BE]">
                Client-side validation prepares your message to open in your email client or copy cleanly.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#21102F] dark:text-[#D8B4FE]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange('name')}
                      onBlur={handleBlur('name')}
                      placeholder="Enter your full name"
                      aria-invalid={Boolean(touched.name && errors.name)}
                      aria-describedby={touched.name && errors.name ? 'contact-name-error' : undefined}
                      className={`w-full rounded-xl border bg-[#FAF7FC] px-4 py-3 text-sm text-[#21102F] placeholder-[#6F5B84]/60 transition-colors focus:outline-none dark:bg-[#130C1B] dark:text-[#FAF7FC] dark:placeholder-[#A690BE]/50 ${
                        touched.name && errors.name
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-[#7137A8]/20 focus:border-[#7137A8] dark:border-[#D8B4FE]/20 dark:focus:border-[#F5DF91]'
                      }`}
                    />
                    {touched.name && errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#21102F] dark:text-[#D8B4FE]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange('email')}
                      onBlur={handleBlur('email')}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(touched.email && errors.email)}
                      aria-describedby={touched.email && errors.email ? 'contact-email-error' : undefined}
                      className={`w-full rounded-xl border bg-[#FAF7FC] px-4 py-3 text-sm text-[#21102F] placeholder-[#6F5B84]/60 transition-colors focus:outline-none dark:bg-[#130C1B] dark:text-[#FAF7FC] dark:placeholder-[#A690BE]/50 ${
                        touched.email && errors.email
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-[#7137A8]/20 focus:border-[#7137A8] dark:border-[#D8B4FE]/20 dark:focus:border-[#F5DF91]'
                      }`}
                    />
                    {touched.email && errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#21102F] dark:text-[#D8B4FE]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange('subject')}
                    onBlur={handleBlur('subject')}
                    placeholder="Project inquiry or collaboration"
                    aria-invalid={Boolean(touched.subject && errors.subject)}
                    aria-describedby={touched.subject && errors.subject ? 'contact-subject-error' : undefined}
                    className={`w-full rounded-xl border bg-[#FAF7FC] px-4 py-3 text-sm text-[#21102F] placeholder-[#6F5B84]/60 transition-colors focus:outline-none dark:bg-[#130C1B] dark:text-[#FAF7FC] dark:placeholder-[#A690BE]/50 ${
                      touched.subject && errors.subject
                        ? 'border-rose-500 focus:border-rose-500'
                        : 'border-[#7137A8]/20 focus:border-[#7137A8] dark:border-[#D8B4FE]/20 dark:focus:border-[#F5DF91]'
                    }`}
                  />
                  {touched.subject && errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#21102F] dark:text-[#D8B4FE]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange('message')}
                    onBlur={handleBlur('message')}
                    placeholder="Share a brief overview of what you'd like to discuss..."
                    aria-invalid={Boolean(touched.message && errors.message)}
                    aria-describedby={touched.message && errors.message ? 'contact-message-error' : undefined}
                    className={`w-full resize-y rounded-xl border bg-[#FAF7FC] px-4 py-3 text-sm text-[#21102F] placeholder-[#6F5B84]/60 transition-colors focus:outline-none dark:bg-[#130C1B] dark:text-[#FAF7FC] dark:placeholder-[#A690BE]/50 ${
                      touched.message && errors.message
                        ? 'border-rose-500 focus:border-rose-500'
                        : 'border-[#7137A8]/20 focus:border-[#7137A8] dark:border-[#D8B4FE]/20 dark:focus:border-[#F5DF91]'
                    }`}
                  />
                  {touched.message && errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#21102F] px-6 py-3 text-sm font-bold text-[#F5DF91] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#7137A8] hover:text-white dark:bg-[#F5DF91] dark:text-[#21102F] dark:hover:bg-[#FAF7FC] dark:hover:text-[#21102F]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Validate &amp; Prepare Email</span>
                  </button>

                  {(formData.name || formData.email || formData.subject || formData.message) && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-xs font-semibold text-[#6F5B84] underline-offset-4 hover:text-[#21102F] hover:underline dark:text-[#A690BE] dark:hover:text-[#F5DF91]"
                    >
                      Clear Form
                    </button>
                  )}
                </div>
              </form>

              {/* Honest Validated Output Panel */}
              {preparedSubmission && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-2xl border border-[#7137A8]/25 bg-[#F3ECFA] p-5 dark:border-[#F5DF91]/35 dark:bg-[#21102F]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#7137A8] dark:text-[#F5DF91]"
                      aria-hidden="true"
                    />
                    <div className="space-y-2">
                      <p className="text-sm font-bold text-[#21102F] dark:text-[#FAF7FC]">
                        Form Validated — Ready to Send via Your Email Client
                      </p>
                      <p className="text-xs leading-relaxed text-[#4E3B63] dark:text-[#D7C7E8]">
                        This static portfolio does not run a backend mail server, so your message has not been sent automatically yet. Use the button below to open your email app pre-filled, or copy the formatted message.
                      </p>

                      <div className="flex flex-wrap items-center gap-2.5 pt-2">
                        <a
                          href={preparedSubmission.mailtoHref}
                          className="inline-flex items-center gap-2 rounded-full bg-[#21102F] px-4 py-2 text-xs font-bold text-[#F5DF91] transition-colors hover:bg-[#7137A8] hover:text-white dark:bg-[#F5DF91] dark:text-[#21102F] dark:hover:bg-[#FAF7FC] dark:hover:text-[#21102F]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open in Email Client</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyPreparedMessage}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#7137A8]/25 bg-white px-4 py-2 text-xs font-semibold text-[#21102F] transition-colors hover:border-[#7137A8] dark:border-[#D8B4FE]/25 dark:bg-[#130C1B] dark:text-[#FAF7FC]"
                        >
                          {copiedMessage ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#7137A8] dark:text-[#F5DF91]" aria-hidden="true" />
                              <span>Message Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
