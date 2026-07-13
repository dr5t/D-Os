"use client";

import React, { useState } from "react";
import { Mail, Send, Inbox, Star, Trash, Plus, Check } from "lucide-react";
import { submitContactForm } from "@/app/actions/contact";

interface MockEmail {
  id: string;
  sender: string;
  subject: string;
  snippet: string;
  body: string;
  time: string;
  unread: boolean;
}

export const MailApp: React.FC = () => {
  const [activeMail, setActiveMail] = useState<MockEmail | null>(null);
  const [isComposing, setIsComposing] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", body: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const mockInbox: MockEmail[] = [
    {
      id: "m1",
      sender: "Google Gemini Team",
      subject: "Ambassador Launch Instructions",
      snippet: "Welcome Shaurya! Your onboarding kit for the Gemini Campus Lead program...",
      body: "Hi Shaurya Tiwari,\n\nWe are excited to welcome you to the Google Gemini Campus Ambassador team! As a student lead, you will represent Google's latest AI initiatives on campus, organize student developer workshops, and help peers explore multimodal models.\n\nKeep pushing the boundaries of AI!\n\nBest,\nGoogle Student Developers India",
      time: "10:30 AM",
      unread: true,
    },
    {
      id: "m2",
      sender: "AWS Builder Developer Lead",
      subject: "AWS Group Leadership Confirmed",
      snippet: "Congratulations, you are officially confirmed as the AWS Builder Group Lead...",
      body: "Hello Shaurya,\n\nYour appointment as the AWS Builder Group Lead is finalized. You now have access to credits and platform resources to host cloud learning circles, AWS Academy training, and server deployments for students.\n\nWelcome aboard,\nAmazon Web Services Developer Relations",
      time: "Yesterday",
      unread: false,
    },
    {
      id: "m3",
      sender: "Oasis Infobyte HR",
      subject: "Web Development Internship Completion",
      snippet: "We are pleased to attach your formal internship completion letter...",
      body: "Dear Shaurya Tiwari,\n\nThis is to certify that you have successfully completed your remote Web Developer internship. During this period, you developed frontend screens, debugged React widgets, and worked on database configurations.\n\nWe wish you all the best in your future career.\n\nSincerely,\nOasis Infobyte Teams",
      time: "Last week",
      unread: false,
    },
  ];

  // Set default active mail to the first unread email
  useState(() => {
    setActiveMail(mockInbox[0]);
  });

  const handleSelectMail = (mail: MockEmail) => {
    setActiveMail(mail);
    setIsComposing(false);
    // eslint-disable-next-line react-hooks/immutability
    mail.unread = false;
  };

  const handleComposeClick = () => {
    setIsComposing(true);
    setActiveMail(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    
    const formDataPayload = new FormData();
    formDataPayload.append("name", formData.name);
    formDataPayload.append("email", formData.email);
    formDataPayload.append("subject", formData.subject);
    formDataPayload.append("body", formData.body);

    try {
      const result = await submitContactForm(formDataPayload);
      if (result.success) {
        setSending(false);
        setSent(true);
        setFormData({ name: "", email: "", subject: "", body: "" });
        setTimeout(() => {
          setSent(false);
          setIsComposing(false);
          setActiveMail(mockInbox[0]); // return to inbox view
        }, 2000);
      } else {
        alert("Error sending email: " + result.message);
        setSending(false);
      }
    } catch (error) {
      alert("Error sending email.");
      setSending(false);
    }
  };

  return (
    <div className="w-full h-full flex text-neutral-800 dark:text-neutral-200 text-xs select-none bg-neutral-100 dark:bg-[#0f0f13]">
      {/* Sidebar folders */}
      <div className="w-36 bg-neutral-200/30 dark:bg-neutral-950/20 border-r border-neutral-300/30 dark:border-neutral-800/35 p-3 flex flex-col justify-between shrink-0">
        <div className="flex flex-col gap-4">
          <button
            onClick={handleComposeClick}
            className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center justify-center gap-1.5 font-bold cursor-pointer transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Compose</span>
          </button>

          <div className="flex flex-col gap-0.5">
            <button
              onClick={() => {
                setIsComposing(false);
                setActiveMail(mockInbox[0]);
              }}
              className="w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer hover:bg-neutral-200/50 dark:hover:bg-neutral-800/30 font-bold"
            >
              <Inbox className="w-3.5 h-3.5 text-indigo-500" />
              <span>Inbox ({mockInbox.filter(m => m.unread).length})</span>
            </button>
            <button className="w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 opacity-50 cursor-default">
              <Star className="w-3.5 h-3.5" />
              <span>Starred</span>
            </button>
            <button className="w-full text-left px-2.5 py-1.5 rounded-lg flex items-center gap-2 opacity-50 cursor-default">
              <Trash className="w-3.5 h-3.5" />
              <span>Archive</span>
            </button>
          </div>
        </div>
      </div>

      {/* Inbox List Pane */}
      <div className="w-60 border-r border-neutral-300/30 dark:border-neutral-800/35 flex flex-col bg-white/40 dark:bg-neutral-900/10 shrink-0 overflow-y-auto">
        <div className="p-3 font-bold border-b border-neutral-200 dark:border-neutral-800/40 text-[10px] uppercase text-neutral-400">
          Recent Correspondence
        </div>
        <div className="flex flex-col">
          {mockInbox.map((mail) => (
            <div
              key={mail.id}
              onClick={() => handleSelectMail(mail)}
              className={`p-3 border-b border-neutral-200/40 dark:border-neutral-800/20 cursor-pointer flex flex-col gap-1 transition-colors ${
                activeMail?.id === mail.id
                  ? "bg-indigo-600/10 border-l-2 border-l-indigo-600"
                  : "hover:bg-neutral-200/40 dark:hover:bg-neutral-800/20"
              }`}
            >
              <div className="flex justify-between items-center">
                <span className={`truncate ${mail.unread ? "font-bold" : "font-semibold"}`}>
                  {mail.sender}
                </span>
                <span className="text-[9px] opacity-60 shrink-0">{mail.time}</span>
              </div>
              <span className={`truncate text-[10px] ${mail.unread ? "font-bold text-neutral-950 dark:text-white" : "opacity-80"}`}>
                {mail.subject}
              </span>
              <span className="text-[10px] opacity-60 line-clamp-1">{mail.snippet}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Message view / Compose Pane */}
      <div className="flex-1 overflow-auto bg-white dark:bg-[#0a0a0d] p-5 select-text">
        {isComposing ? (
          /* Compose mail form */
          <form onSubmit={handleSend} className="flex flex-col gap-3 max-w-md">
            <h3 className="text-sm font-bold border-b border-neutral-200 dark:border-neutral-800/40 pb-2 mb-2 flex items-center gap-1.5 select-none">
              <Mail className="w-4 h-4 text-indigo-500" />
              <span>Compose Email Message to Shaurya</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1 select-none">
                <label className="text-[10px] font-bold uppercase text-neutral-500">Your Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="px-3 py-2 border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-lg text-xs outline-none focus:border-indigo-500"
                />
              </div>
              <div className="flex flex-col gap-1 select-none">
                <label className="text-[10px] font-bold uppercase text-neutral-500">Your Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com"
                  className="px-3 py-2 border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-lg text-xs outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1 select-none">
              <label className="text-[10px] font-bold uppercase text-neutral-500">Subject</label>
              <input
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Collaboration Proposal"
                className="px-3 py-2 border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-lg text-xs outline-none focus:border-indigo-500"
              />
            </div>

            <div className="flex flex-col gap-1 select-none">
              <label className="text-[10px] font-bold uppercase text-neutral-500">Message</label>
              <textarea
                name="body"
                required
                rows={6}
                value={formData.body}
                onChange={handleInputChange}
                placeholder="Write your email here..."
                className="px-3 py-2 border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 rounded-lg text-xs outline-none focus:border-indigo-500 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="mt-2 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-neutral-500 text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer select-none"
            >
              {sending ? (
                <span>Transmitting...</span>
              ) : sent ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Email Sent Successfully!</span>
                </>
              ) : (
                <>
                  <Send className="w-3 h-3" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        ) : activeMail ? (
          /* View Selected Email details */
          <div className="flex flex-col gap-4">
            <div className="border-b border-neutral-200 dark:border-neutral-800/40 pb-4">
              <div className="flex justify-between items-start gap-4 select-none">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-bold text-sm">
                    {activeMail.sender[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm leading-tight">{activeMail.sender}</h3>
                    <p className="text-[10px] text-neutral-500 mt-0.5">To: Shaurya Tiwari &lt;tiwarishaurya395@gmail.com&gt;</p>
                  </div>
                </div>
                <span className="text-[10px] text-neutral-400 font-semibold">{activeMail.time}</span>
              </div>
              <h2 className="text-base font-bold tracking-tight mt-4">{activeMail.subject}</h2>
            </div>
            
            <p className="text-xs font-medium leading-relaxed whitespace-pre-wrap opacity-90">
              {activeMail.body}
            </p>
          </div>
        ) : (
          /* Empty state */
          <div className="h-full flex items-center justify-center text-neutral-400 font-bold select-none">
            No Message Selected
          </div>
        )}
      </div>
    </div>
  );
};
export default MailApp;
