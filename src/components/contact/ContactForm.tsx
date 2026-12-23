import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = { name: "", email: "", subject: "", message: "" };

/** Fully functional frontend form with validation + success/error toasts. No backend. */
export function ContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
    setStatus((s) => (s === "error" ? "idle" : s));
  };

  const validate = (): Errors => {
    const er: Errors = {};
    if (!form.name.trim()) er.name = "Name is required.";
    if (!form.email.trim()) er.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = "Enter a valid email address.";
    if (!form.subject.trim()) er.subject = "Subject is required.";
    if (!form.message.trim()) er.message = "Message is required.";
    else if (form.message.trim().length < 10) er.message = "Message must be at least 10 characters.";
    return er;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    // Frontend-only: simulate the submit, then reset (no backend connected).
    window.setTimeout(() => {
      setStatus("success");
      setForm(EMPTY);
      window.setTimeout(() => setStatus("idle"), 4200);
    }, 900);
  };

  return (
    <div id="contact-form" className="contact-form-wrap card">
      <form className="contact-form" onSubmit={onSubmit} noValidate>
        <div className={cn("ff-field", errors.name && "ff-error")}>
          <label htmlFor="cf-name">Name</label>
          <input id="cf-name" type="text" placeholder="[Your Name]" value={form.name} onChange={set("name")} />
          {errors.name && <span className="ff-msg">{errors.name}</span>}
        </div>
        <div className={cn("ff-field", errors.email && "ff-error")}>
          <label htmlFor="cf-email">Email</label>
          <input id="cf-email" type="email" placeholder="[your@email.com]" value={form.email} onChange={set("email")} />
          {errors.email && <span className="ff-msg">{errors.email}</span>}
        </div>
        <div className={cn("ff-field", errors.subject && "ff-error")}>
          <label htmlFor="cf-subject">Subject</label>
          <input id="cf-subject" type="text" placeholder="[Subject]" value={form.subject} onChange={set("subject")} />
          {errors.subject && <span className="ff-msg">{errors.subject}</span>}
        </div>
        <div className={cn("ff-field", errors.message && "ff-error")}>
          <label htmlFor="cf-message">Message</label>
          <textarea id="cf-message" rows={5} placeholder="[Your message…]" value={form.message} onChange={set("message")} />
          {errors.message && <span className="ff-msg">{errors.message}</span>}
        </div>
        <button type="submit" className="btn btn-primary btn-block" disabled={status === "sending"}>
          <Send size={16} />
          {status === "sending" ? "Sending…" : "Send Message"}
        </button>
      </form>

      {status === "success" && (
        <div className="toast toast-success" role="status">
          <CheckCircle2 size={18} /> [Success toast — message sent placeholder.]
        </div>
      )}
      {status === "error" && (
        <div className="toast toast-error" role="alert">
          <AlertCircle size={18} /> [Error toast — please fix the highlighted fields.]
        </div>
      )}
    </div>
  );
}
