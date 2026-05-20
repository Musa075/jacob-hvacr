"use client";

import { useState } from "react";
import { Send, CheckCircle2, User, Phone, Mail, MapPin, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface EstimateFormProps {
  compact?: boolean;
}

export default function EstimateForm({ compact = false }: EstimateFormProps) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    service: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = "Full name is required";
    if (!formState.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(formState.phone.trim())) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }
    if (!formState.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formState.service) newErrors.service = "Please select a service";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl p-8 text-center shadow-xl border border-gray-100 flex flex-col items-center justify-center min-h-[400px]"
      >
        <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="font-heading font-bold text-2xl text-brand-dark mb-2">Estimate Requested!</h3>
        <p className="text-brand-slate text-sm max-w-md mx-auto mb-6">
          Thank you, <strong className="text-brand-dark">{formState.name}</strong>. We have received your request for <strong className="text-brand-dark">{SERVICES.find(s => s.id === formState.service)?.title}</strong>. One of our Wenatchee experts will call you shortly to confirm your service window.
        </p>
        <button
          onClick={() => {
            setIsSubmitted(false);
            setFormState({
              name: "",
              email: "",
              phone: "",
              address: "",
              service: "",
              message: "",
            });
          }}
          className="text-brand-cooling font-heading font-semibold text-sm hover:underline"
        >
          Submit another request
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "bg-white rounded-2xl shadow-xl border border-gray-100",
        compact ? "p-6" : "p-8 md:p-10"
      )}
    >
      {!compact && (
        <div className="mb-8">
          <h3 className="font-heading font-bold text-2xl text-brand-dark mb-2">Request a Free Estimate</h3>
          <p className="text-brand-slate text-sm">
            Fill out the form below and we will contact you within 15 minutes during business hours to schedule your diagnostic or install estimate.
          </p>
        </div>
      )}

      <div className="space-y-5">
        {/* Name input */}
        <div className="relative">
          <label htmlFor="name" className="block text-xs font-semibold uppercase text-brand-slate mb-1">
            Full Name
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
              <User className="w-4 h-4" />
            </span>
            <input
              type="text"
              id="name"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              className={cn(
                "w-full pl-10 pr-4 py-3 rounded-xl border bg-gray-50/50 text-sm focus:outline-none transition-all text-brand-dark",
                errors.name 
                  ? "border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500/20" 
                  : "border-gray-200 focus:border-brand-cooling focus:ring-1 focus:ring-brand-cooling/20"
              )}
              placeholder="Jacob Gillaspie"
            />
          </div>
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Phone input */}
          <div>
            <label htmlFor="phone" className="block text-xs font-semibold uppercase text-brand-slate mb-1">
              Phone Number
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                <Phone className="w-4 h-4" />
              </span>
              <input
                type="tel"
                id="phone"
                value={formState.phone}
                onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                className={cn(
                  "w-full pl-10 pr-4 py-3 rounded-xl border bg-gray-50/50 text-sm focus:outline-none transition-all text-brand-dark",
                  errors.phone 
                    ? "border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500/20" 
                    : "border-gray-200 focus:border-brand-cooling focus:ring-1 focus:ring-brand-cooling/20"
                )}
                placeholder="(509) 293-1441"
              />
            </div>
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>

          {/* Email input */}
          <div>
            <label htmlFor="email" className="block text-xs font-semibold uppercase text-brand-slate mb-1">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                id="email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className={cn(
                  "w-full pl-10 pr-4 py-3 rounded-xl border bg-gray-50/50 text-sm focus:outline-none transition-all text-brand-dark",
                  errors.email 
                    ? "border-red-300 focus:border-red-500 focus:ring-1 focus:ring-red-500/20" 
                    : "border-gray-200 focus:border-brand-cooling focus:ring-1 focus:ring-brand-cooling/20"
                )}
                placeholder="service@jacobshvacr.com"
              />
            </div>
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>
        </div>

        {/* Address input */}
        <div>
          <label htmlFor="address" className="block text-xs font-semibold uppercase text-brand-slate mb-1">
            Service Address
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
              <MapPin className="w-4 h-4" />
            </span>
            <input
              type="text"
              id="address"
              value={formState.address}
              onChange={(e) => setFormState({ ...formState, address: e.target.value })}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 text-sm focus:outline-none focus:border-brand-cooling focus:ring-1 focus:ring-brand-cooling/20 transition-all text-brand-dark"
              placeholder="313 N Mission St, Wenatchee, WA"
            />
          </div>
        </div>

        {/* Service Type select */}
        <div>
          <label htmlFor="service" className="block text-xs font-semibold uppercase text-brand-slate mb-1">
            Service Needed
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400 pointer-events-none">
              <Wrench className="w-4 h-4" />
            </span>
            <select
              id="service"
              value={formState.service}
              onChange={(e) => setFormState({ ...formState, service: e.target.value })}
              className={cn(
                "w-full pl-10 pr-4 py-3 rounded-xl border bg-gray-50/50 text-sm focus:outline-none transition-all text-brand-dark appearance-none",
                errors.service 
                  ? "border-red-300 focus:border-red-500" 
                  : "border-gray-200 focus:border-brand-cooling"
              )}
            >
              <option value="">Select a service category...</option>
              {SERVICES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
            <span className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-400">
              ▼
            </span>
          </div>
          {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
        </div>

        {/* Message input */}
        <div>
          <label htmlFor="message" className="block text-xs font-semibold uppercase text-brand-slate mb-1">
            Additional Details (Optional)
          </label>
          <textarea
            id="message"
            rows={3}
            value={formState.message}
            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50/50 text-sm focus:outline-none focus:border-brand-cooling focus:ring-1 focus:ring-brand-cooling/20 transition-all text-brand-dark"
            placeholder="Tell us about the issue or specify preferred contact times..."
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-brand-cta hover:bg-brand-cta/90 text-white font-heading font-bold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 text-sm select-none cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Processing Request...
            </>
          ) : (
            <>
              Submit Estimate Request
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
