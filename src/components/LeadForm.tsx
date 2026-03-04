"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

interface LeadFormProps {
  sourcePage: string;
}

export default function LeadForm({ sourcePage }: LeadFormProps) {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    organization: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const { error } = await supabase.from("leads").insert({
        ...form,
        source_page: sourcePage,
      });

      if (error) throw error;
      setStatus("success");
      setForm({ full_name: "", email: "", phone: "", organization: "" });
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
        <div className="text-4xl mb-3">&#10003;</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Thank You!</h3>
        <p className="text-gray-600">We&apos;ll be in touch shortly to schedule your free consultation.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 space-y-4">
      <h3 className="text-xl font-bold text-gray-900 mb-2">Book a Free Consultation</h3>

      <div>
        <input
          type="text"
          placeholder="Full Name"
          required
          value={form.full_name}
          onChange={(e) => setForm({ ...form, full_name: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C3FA5] focus:border-transparent outline-none transition text-gray-900"
        />
      </div>

      <div>
        <input
          type="email"
          placeholder="Email Address"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C3FA5] focus:border-transparent outline-none transition text-gray-900"
        />
      </div>

      <div>
        <input
          type="tel"
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C3FA5] focus:border-transparent outline-none transition text-gray-900"
        />
      </div>

      <div>
        <input
          type="text"
          placeholder="School / Organization Name"
          required
          value={form.organization}
          onChange={(e) => setForm({ ...form, organization: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#6C3FA5] focus:border-transparent outline-none transition text-gray-900"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-[#6C3FA5] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#5a3490] transition-colors disabled:opacity-50 cursor-pointer"
      >
        {status === "loading" ? "Submitting..." : "Book a Free Consultation"}
      </button>

      {status === "error" && (
        <p className="text-red-600 text-sm text-center">Something went wrong. Please try again.</p>
      )}
    </form>
  );
}
