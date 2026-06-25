import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X, CheckCircle2, Loader2, Calendar, Clock, User, Phone, Mail,
  FileText, Stethoscope, MessageCircle, ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const SERVICES = [
  "General Dentistry",
  "Cosmetic Dentistry",
  "Orthodontics",
  "Oral Surgery",
  "Children's Dentistry",
  "Dental Implants",
];

const TIME_SLOTS = [
  "08:00 AM", "08:30 AM", "09:00 AM", "09:30 AM",
  "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM",
  "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
  "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM",
];

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  notes: string;
}

const EMPTY: FormState = {
  name: "", phone: "", email: "", service: "", date: "", time: "", notes: "",
};

function buildWhatsAppLink(form: FormState): string {
  const date = form.date
    ? new Date(form.date + "T12:00:00").toLocaleDateString("en-ET", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
    : form.date;
  const msg = [
    "Hello Hawassa Specialty Dental Clinic,",
    "",
    `I have just submitted an appointment request via your website:`,
    `• Name: ${form.name}`,
    `• Phone: ${form.phone}`,
    `• Service: ${form.service}`,
    `• Preferred Date: ${date}`,
    `• Preferred Time: ${form.time}`,
    form.notes ? `• Notes: ${form.notes}` : null,
    "",
    "Please confirm my appointment. Thank you!",
  ]
    .filter((l) => l !== null)
    .join("\n");

  return `https://wa.me/251904959697?text=${encodeURIComponent(msg)}`;
}

export default function AppointmentModal() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [submittedForm, setSubmittedForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormState & { general: string }>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("appointment:open", handler);

    const clickHandler = (e: MouseEvent) => {
      const target = (e.target as Element).closest('a[href="#book"], a[href="/#book"]');
      if (target) {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener("click", clickHandler);

    return () => {
      window.removeEventListener("appointment:open", handler);
      document.removeEventListener("click", clickHandler);
    };
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function validate(): boolean {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    if (!form.service) e.service = "Please select a service";
    if (!form.date) e.date = "Please choose a date";
    if (!form.time) e.time = "Please choose a time";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const snapshot = { ...form };
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setSubmittedForm(snapshot);
      setSuccess(true);
      setForm(EMPTY);
    } catch {
      setErrors({ general: "Something went wrong. Please call us directly at 0904959697." } as Partial<FormState & { general: string }>);
    } finally {
      setSubmitting(false);
    }
  }

  function handleClose() {
    setOpen(false);
    setTimeout(() => { setSuccess(false); setErrors({}); }, 300);
  }

  function field(
    id: keyof FormState,
    label: string,
    icon: React.ReactNode,
    props: React.InputHTMLAttributes<HTMLInputElement>
  ) {
    return (
      <div>
        <label htmlFor={id} className="block text-sm font-semibold text-primary mb-1.5">
          {label} {props.required && <span className="text-accent">*</span>}
        </label>
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4">
            {icon}
          </div>
          <input
            id={id}
            value={form[id]}
            onChange={(ev) => setForm((f) => ({ ...f, [id]: ev.target.value }))}
            className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border bg-white outline-none transition-all focus:ring-2 focus:ring-primary/20 ${
              errors[id] ? "border-red-400 focus:ring-red-200" : "border-border/60 focus:border-primary/50"
            }`}
            {...props}
          />
        </div>
        {errors[id] && <p className="text-xs text-red-500 mt-1">{errors[id] as string}</p>}
      </div>
    );
  }

  const today = new Date().toISOString().split("T")[0];
  const waLink = buildWhatsAppLink(submittedForm);

  const formattedDate = submittedForm.date
    ? new Date(submittedForm.date + "T12:00:00").toLocaleDateString("en-ET", {
        weekday: "long", year: "numeric", month: "long", day: "numeric",
      })
    : "";

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="fixed inset-x-4 top-[50%] -translate-y-1/2 z-50 mx-auto max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-primary px-6 py-5 flex items-center justify-between shrink-0">
              <div>
                <h2 className="text-xl font-bold text-white">Book an Appointment</h2>
                <p className="text-white/70 text-sm mt-0.5">Hawassa Specialty Dental Clinic</p>
              </div>
              <button
                onClick={handleClose}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Body */}
            <div className="overflow-y-auto flex-1">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-10 px-7 text-center"
                >
                  {/* Success icon */}
                  <div className="w-20 h-20 rounded-full bg-accent/15 flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-10 h-10 text-accent" />
                  </div>

                  <h3 className="text-2xl font-bold text-primary mb-2">Request Confirmed!</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6 text-sm max-w-sm">
                    Your appointment request has been received. Our team will call you to confirm within a few hours.
                  </p>

                  {/* Appointment summary */}
                  <div className="w-full bg-primary/5 rounded-2xl p-4 mb-6 text-left space-y-2">
                    <p className="text-xs font-bold text-primary uppercase tracking-wider mb-3">Appointment Summary</p>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground">Name</p>
                        <p className="font-semibold text-primary">{submittedForm.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Service</p>
                        <p className="font-semibold text-primary">{submittedForm.service}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Date</p>
                        <p className="font-semibold text-primary">{formattedDate}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Time</p>
                        <p className="font-semibold text-primary">{submittedForm.time}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="w-full space-y-3">
                    {/* WhatsApp confirmation */}
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2.5 w-full h-12 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-sm transition-colors shadow-md"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Confirm via WhatsApp
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </a>

                    {/* Call to confirm */}
                    <a
                      href="tel:0904959697"
                      className="flex items-center justify-center gap-2.5 w-full h-12 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold text-sm transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      Call to Confirm · 0904959697
                    </a>

                    <button
                      onClick={handleClose}
                      className="w-full text-sm text-muted-foreground hover:text-primary transition-colors py-2 underline underline-offset-4"
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="px-6 py-6 space-y-4">
                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {field("name", "Full Name", <User className="w-4 h-4" />, {
                      placeholder: "Abebe Kebede",
                      required: true,
                    })}
                    {field("phone", "Phone Number", <Phone className="w-4 h-4" />, {
                      placeholder: "09 1234 5678",
                      type: "tel",
                      required: true,
                    })}
                  </div>

                  {/* Email */}
                  {field("email", "Email Address", <Mail className="w-4 h-4" />, {
                    placeholder: "you@example.com",
                    type: "email",
                  })}

                  {/* Service */}
                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold text-primary mb-1.5">
                      Service <span className="text-accent">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                        <Stethoscope className="w-4 h-4" />
                      </div>
                      <select
                        id="service"
                        value={form.service}
                        onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                        className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border bg-white outline-none transition-all focus:ring-2 focus:ring-primary/20 appearance-none ${
                          errors.service ? "border-red-400" : "border-border/60 focus:border-primary/50"
                        }`}
                      >
                        <option value="">Select a service…</option>
                        {SERVICES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    {errors.service && <p className="text-xs text-red-500 mt-1">{errors.service}</p>}
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="date" className="block text-sm font-semibold text-primary mb-1.5">
                        Preferred Date <span className="text-accent">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <input
                          id="date"
                          type="date"
                          min={today}
                          value={form.date}
                          onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                          className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border bg-white outline-none transition-all focus:ring-2 focus:ring-primary/20 ${
                            errors.date ? "border-red-400" : "border-border/60 focus:border-primary/50"
                          }`}
                        />
                      </div>
                      {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date}</p>}
                    </div>

                    <div>
                      <label htmlFor="time" className="block text-sm font-semibold text-primary mb-1.5">
                        Preferred Time <span className="text-accent">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                        </div>
                        <select
                          id="time"
                          value={form.time}
                          onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
                          className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border bg-white outline-none transition-all focus:ring-2 focus:ring-primary/20 appearance-none ${
                            errors.time ? "border-red-400" : "border-border/60 focus:border-primary/50"
                          }`}
                        >
                          <option value="">Select a time…</option>
                          {TIME_SLOTS.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                      {errors.time && <p className="text-xs text-red-500 mt-1">{errors.time}</p>}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label htmlFor="notes" className="block text-sm font-semibold text-primary mb-1.5">
                      Additional Notes
                    </label>
                    <div className="relative">
                      <div className="absolute left-3 top-3 text-muted-foreground">
                        <FileText className="w-4 h-4" />
                      </div>
                      <textarea
                        id="notes"
                        value={form.notes}
                        onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                        placeholder="Any specific concerns, dental history, or questions for the team…"
                        rows={3}
                        className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-border/60 bg-white outline-none transition-all focus:ring-2 focus:ring-primary/20 focus:border-primary/50 resize-none"
                      />
                    </div>
                  </div>

                  {(errors as { general?: string }).general && (
                    <p className="text-sm text-red-500 bg-red-50 rounded-xl px-4 py-3">
                      {(errors as { general?: string }).general}
                    </p>
                  )}

                  <div className="pt-2">
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="w-full rounded-full h-12 text-base font-semibold shadow-lg"
                    >
                      {submitting ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="w-4 h-4 animate-spin" /> Sending Request…
                        </span>
                      ) : (
                        "Confirm Appointment Request"
                      )}
                    </Button>
                    <p className="text-xs text-muted-foreground text-center mt-3">
                      Open Mon–Sat, 8 AM – 6 PM · We'll call you to confirm
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
