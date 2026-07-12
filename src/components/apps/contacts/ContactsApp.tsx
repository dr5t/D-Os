"use client";

import React, { useState } from "react";
import { SOCIALS } from "@/data/portfolio-data";
import { Users, Mail, Compass, ExternalLink, MessageCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/icons/BrandIcons";
import { AppID } from "@/types";
import { useWorkspaceStore } from "@/stores/workspace-store";

const TwitterIcon = (props: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={props.className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

interface ContactEntry {
  name: string;
  platform: string;
  handle: string;
  url: string;
  appId?: AppID;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  notes: string;
}

export const ContactsApp: React.FC = () => {
  const openApp = useWorkspaceStore((state) => state.openApp);
  const [selectedContact, setSelectedContact] = useState<ContactEntry | null>(null);

  const contacts: ContactEntry[] = [
    {
      name: "GitHub Profile",
      platform: "GitHub",
      handle: "@dr5t",
      url: SOCIALS.github,
      appId: "github",
      icon: GithubIcon,
      color: "bg-neutral-800",
      notes: "Shaurya's primary development space. Contains open source codes, portfolios, full stack portals, and hackathon prototypes.",
    },
    {
      name: "LinkedIn Network",
      platform: "LinkedIn",
      handle: "Shaurya Tiwari",
      url: SOCIALS.linkedin,
      appId: "linkedin",
      icon: LinkedinIcon,
      color: "bg-blue-600",
      notes: "Professional network updates, campus leadership reports, internship certifications, hackathon details, and work updates.",
    },
    {
      name: "Instagram Grid",
      platform: "Instagram",
      handle: "@dr.5_t",
      url: SOCIALS.instagram,
      appId: "instagram",
      icon: InstagramIcon,
      color: "bg-pink-600",
      notes: "Personal life highlights, esports achievements, college events snapshots, and photography archives.",
    },
    {
      name: "Discord Hub",
      platform: "Discord",
      handle: "Dr-D Community",
      url: SOCIALS.discord,
      appId: "discord",
      icon: MessageCircle,
      color: "bg-indigo-500",
      notes: "Developer circles community chat, technical workshops support, collaboration boards, and gaming channels.",
    },
    {
      name: "X / Twitter Feed",
      platform: "X / Twitter",
      handle: "@harshu53206",
      url: SOCIALS.twitter,
      appId: "twitter",
      icon: TwitterIcon,
      color: "bg-slate-900",
      notes: "Tech rants, web development tutorials, campus announcements, and AI models release updates.",
    },
    {
      name: "Mail Contact",
      platform: "Email",
      handle: SOCIALS.email,
      appId: "mail",
      url: `mailto:${SOCIALS.email}`,
      icon: Mail,
      color: "bg-rose-500",
      notes: "Direct contact inbox. Suitable for job queries, contract proposals, and campus leadership invites.",
    },
  ];

  // Set default selection
  useState(() => {
    setSelectedContact(contacts[0]);
  });

  const handleLaunch = (contact: ContactEntry) => {
    if (contact.appId && contact.appId !== "mail") {
      openApp(contact.appId);
    } else {
      window.open(contact.url, "_blank");
    }
  };

  return (
    <div className="w-full h-full flex text-neutral-800 dark:text-neutral-200 text-xs select-none bg-neutral-100 dark:bg-[#0f0f13]">
      {/* Contact Name List Left */}
      <div className="w-40 bg-white/40 dark:bg-neutral-900/10 border-r border-neutral-300/30 dark:border-neutral-800/35 flex flex-col overflow-y-auto shrink-0">
        <div className="p-3 font-bold border-b border-neutral-200 dark:border-neutral-800/40 text-[10px] uppercase text-neutral-400">
          All Contacts
        </div>
        <div className="flex flex-col">
          {contacts.map((contact) => (
            <div
              key={contact.name}
              onClick={() => setSelectedContact(contact)}
              className={`p-2.5 border-b border-neutral-200/40 dark:border-neutral-800/20 cursor-pointer flex items-center gap-2 font-semibold ${
                selectedContact?.name === contact.name
                  ? "bg-indigo-600 text-white font-bold"
                  : "hover:bg-neutral-200/40 dark:hover:bg-neutral-800/20"
              }`}
            >
              <contact.icon className="w-3.5 h-3.5" />
              <span className="truncate">{contact.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Details Card Right */}
      <div className="flex-1 bg-white dark:bg-[#0a0a0d] p-6 flex flex-col justify-between overflow-y-auto select-text">
        {selectedContact ? (
          <div className="flex flex-col gap-6">
            {/* Header info */}
            <div className="flex items-center gap-4 select-none border-b border-neutral-200 dark:border-neutral-800/45 pb-4">
              <div className={`w-12 h-12 rounded-full ${selectedContact.color} text-white flex items-center justify-center font-bold text-lg shadow-md`}>
                <selectedContact.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold tracking-tight">{selectedContact.name}</h3>
                <p className="text-[10px] font-semibold text-indigo-500 mt-1 uppercase tracking-wide">
                  {selectedContact.platform} Network
                </p>
              </div>
            </div>

            {/* Content Fields */}
            <div className="flex flex-col gap-4">
              <div>
                <h4 className="text-[10px] uppercase font-bold text-neutral-400 mb-1 select-none">Platform Handle</h4>
                <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                  {selectedContact.handle}
                </p>
              </div>
              
              <div>
                <h4 className="text-[10px] uppercase font-bold text-neutral-400 mb-1 select-none">Notes</h4>
                <p className="text-xs font-medium leading-relaxed opacity-85">
                  {selectedContact.notes}
                </p>
              </div>
            </div>
            
            {/* Action button */}
            <div className="pt-2 select-none">
              <button
                onClick={() => handleLaunch(selectedContact)}
                className="py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer max-w-xs"
              >
                <span>Connect on {selectedContact.platform}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-neutral-400 font-bold select-none">
            No Contact Selected
          </div>
        )}
      </div>
    </div>
  );
};
export default ContactsApp;
