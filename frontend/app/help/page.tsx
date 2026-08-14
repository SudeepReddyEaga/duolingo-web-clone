"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function HelpPage() {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenItem(openItem === id ? null : id);
  };

  const sections = [
    {
      title: "Using Duolingo",
      color: "text-[#1cb0f6]",
      items: [
        { id: "u1", q: "Why did my course change?", a: "Duolingo frequently updates course paths to provide standard-aligned learning paths with refreshed lessons." },
        { id: "u2", q: "What is a streak?", a: "Your streak measures how many days in a row you have completed a lesson on Duolingo." },
        { id: "u3", q: "What are leaderboards and leagues?", a: "Leaderboards let you compete against other learners weekly based on total XP earned." },
        { id: "u4", q: "Does Duolingo use open source software?", a: "Yes, Duolingo open-sources key libraries and relies on open-source community technology." },
      ],
    },
    {
      title: "Account Management",
      color: "text-[#1cb0f6]",
      items: [
        { id: "a1", q: "How do I change my username or email address?", a: "Navigate to Settings > Account to update your display name, username, or email." },
        { id: "a2", q: "How do I find, follow, and block users on Duolingo?", a: "Visit your Profile or Leaderboard page to search for friends by username or email." },
        { id: "a3", q: "How do I remove or reset a course?", a: "You can remove or reset language courses under Settings > Courses." },
        { id: "a4", q: "I'm having trouble accessing my account.", a: "Use the password reset link on the login page or contact support for help." },
        { id: "a5", q: "How do I delete my account and access my data?", a: "Under Settings > Privacy settings, you can export your data or delete your account." },
        { id: "a6", q: "What to do if your data was compromised", a: "Change your password immediately and revoke any unauthorized active sessions." },
      ],
    },
    {
      title: "Subscription & Payments",
      color: "text-[#1cb0f6]",
      items: [
        { id: "s1", q: "What is Super Duolingo and how do I subscribe?", a: "Super Duolingo is a premium subscription providing unlimited hearts and no ads." },
        { id: "s2", q: "Family Plan", a: "The Family Plan allows up to 6 members to share Super Duolingo benefits under one subscription." },
        { id: "s3", q: "How do I cancel my Super Duolingo subscription?", a: "Subscriptions can be managed directly under Settings > Subscription or your app store settings." },
        { id: "s4", q: "How do I request a refund?", a: "Refund requests are processed according to the store platform guidelines where you subscribed." },
        { id: "s5", q: "How do I use a promo code?", a: "Redeem promo codes on the Shop page or at duolingo.com/redeem." },
        { id: "s6", q: "What is Duolingo Max?", a: "Duolingo Max includes AI-powered features like Explain My Answer and Roleplay." },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#131f24] text-white flex flex-col">
      {/* Top Header Bar - matching Screenshot 3 */}
      <header className="py-3 px-6 flex items-center justify-between border-b border-[#37464f] text-[11px] font-black text-[#8097a2] uppercase tracking-wider">
        <Link href="/" className="text-[#58cc02] font-black text-xl tracking-tight">
          duolingo
        </Link>
        <div className="flex items-center gap-3">
          <span>HELP CENTER</span>
          <span>|</span>
          <Link href="/" className="hover:text-white transition">HOME</Link>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto p-6 space-y-8 my-6">
        <h1 className="text-center text-lg font-black text-white">Frequently Asked Questions</h1>

        <div className="space-y-6">
          {sections.map((section, sIdx) => (
            <div key={sIdx} className="space-y-3">
              <h2 className="text-xs font-black text-[#1cb0f6] uppercase tracking-wider">{section.title}</h2>

              <div className="bg-[#182730] border-2 border-[#37464f] rounded-2xl divide-y divide-[#37464f] shadow-lg overflow-hidden">
                {section.items.map((item) => {
                  const isOpen = openItem === item.id;
                  return (
                    <div key={item.id} className="p-3.5 space-y-2">
                      <button
                        onClick={() => toggleItem(item.id)}
                        className="w-full flex items-center justify-between text-left text-xs font-extrabold text-white hover:text-[#1cb0f6] transition"
                      >
                        <span>{item.q}</span>
                        <ChevronDown className={`w-4 h-4 text-[#8097a2] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                      {isOpen && (
                        <p className="text-xs font-semibold text-[#8097a2] pt-1 leading-relaxed border-t border-[#37464f]/50">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Feedback Action */}
        <div className="text-center pt-8 space-y-3">
          <p className="text-xs font-black text-white">Still unsure about something?</p>
          <button
            onClick={() => alert("Feedback sent to Duolingo support team!")}
            className="px-6 py-2.5 bg-[#1cb0f6] hover:bg-[#1899d6] text-white font-black text-xs rounded-xl uppercase tracking-wider shadow-md transition"
          >
            SEND FEEDBACK
          </button>
        </div>
      </main>
    </div>
  );
}
