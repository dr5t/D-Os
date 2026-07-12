"use client";

import React, { useState } from "react";
import { SOCIALS } from "@/data/portfolio-data";
import { Mail, Send, Check, Copy, MessageSquare } from "lucide-react";

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(SOCIALS.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate sending email
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 3000);
    }, 1500);
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 p-2 max-w-3xl text-sm leading-relaxed">
      {/* Left side: details */}
      <div className="flex-1 flex flex-col gap-4">
        <h3 className="font-bold text-xs uppercase tracking-wider text-neutral-500">
          Get In Touch
        </h3>
        <p className="text-xs opacity-75">
          Have an opportunity, a project proposal, or just want to connect? Drop a message directly or reach out on socials.
        </p>

        {/* Copy email widget */}
        <div className="flex items-center justify-between p-3 bg-neutral-200/40 dark:bg-neutral-800/30 border border-neutral-200/50 dark:border-neutral-800/50 rounded-xl gap-4">
          <div className="flex items-center gap-2 overflow-hidden">
            <Mail className="w-4 h-4 text-indigo-500 shrink-0" />
            <span className="text-xs font-semibold truncate select-all">{SOCIALS.email}</span>
          </div>
          <button
            onClick={copyEmail}
            className="p-1.5 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded transition-colors text-neutral-600 dark:text-neutral-300 cursor-pointer shrink-0"
            title="Copy Email"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Quick Social Links */}
        <div className="flex flex-col gap-2 mt-2">
          <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">
            Connected Channels
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-neutral-200/20 dark:bg-neutral-800/10 border border-neutral-200/30 dark:border-neutral-800/20 flex items-center gap-2 hover:bg-indigo-600/10 hover:border-indigo-500/20"
            >
              <span>LinkedIn</span>
            </a>
            <a
              href={SOCIALS.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-lg bg-neutral-200/20 dark:bg-neutral-800/10 border border-neutral-200/30 dark:border-neutral-800/20 flex items-center gap-2 hover:bg-indigo-600/10 hover:border-indigo-500/20"
            >
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>

      {/* Right side: form */}
      <div className="flex-1 bg-neutral-200/20 dark:bg-neutral-800/10 border border-neutral-200/30 dark:border-neutral-800/25 p-4 rounded-xl shadow-sm">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold uppercase text-neutral-500">Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Your Name"
              className="px-3 py-2 border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-lg text-xs outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold uppercase text-neutral-500">Email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              placeholder="you@example.com"
              className="px-3 py-2 border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-lg text-xs outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold uppercase text-neutral-500">Message</label>
            <textarea
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Write your note here..."
              className="px-3 py-2 border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-lg text-xs outline-none focus:border-indigo-500 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="mt-2 w-full py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-neutral-500 text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {sending ? (
              <span>Sending...</span>
            ) : sent ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Message Dispatched!</span>
              </>
            ) : (
              <>
                <Send className="w-3 h-3" />
                <span>Transmit Message</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
export default ContactSection;
