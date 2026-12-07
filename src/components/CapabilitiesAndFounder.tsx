"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const CAPABILITIES = [
  {
    num: "01",
    title: "Web Applications",
    desc: "Custom websites, customer portals, and business dashboards built with Next.js, React, and PostgreSQL so your team can run everything in one place.",
    deliverables: ["Next.js & React Frontends", "Role-Based Portals & Auth", "Admin & Client Dashboards"],
  },
  {
    num: "02",
    title: "Mobile Apps (iOS & Android)",
    desc: "Cross-platform mobile apps built in Flutter that work smoothly offline, feel native on phones, and ship cleanly to Google Play and the App Store.",
    deliverables: ["Flutter iOS & Android Builds", "Offline Local Storage", "Store Submission & Updates"],
  },
  {
    num: "03",
    title: "Payments & Backend APIs",
    desc: "Paystack checkouts, automated split payouts to vendors or branches, webhook handling, and WhatsApp notifications wired straight into your database.",
    deliverables: ["Paystack Checkout & Splits", "Supabase & Node/NestJS APIs", "WhatsApp & Email Automation"],
  },
];

export default function CapabilitiesAndFounder() {
  return (
    <section
      id="studio"
      className="bg-bone text-obsidian border-y border-black/10 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 space-y-24">
        {/* Services */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/15 pb-10 mb-14">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-signal font-semibold mb-3">
                Services
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95]">
                What I Build.
              </h2>
            </div>
            <p className="max-w-md text-sm text-black/70 leading-relaxed">
              From early product design to backend APIs and mobile store launches,
              everything is built cleanly in-house.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="flex flex-col justify-between border-t-2 border-obsidian pt-6 space-y-6"
              >
                <div className="space-y-4">
                  <div className="font-mono text-xs font-semibold text-signal">
                    {cap.num}
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-black/70 leading-relaxed">
                    {cap.desc}
                  </p>
                </div>

                <ul className="space-y-1.5 border-t border-black/10 pt-4 font-mono text-xs text-black/75">
                  {cap.deliverables.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Founder Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center border-t border-black/15 pt-20">
          <div className="lg:col-span-4">
            <div className="relative aspect-[4/5] max-w-sm overflow-hidden rounded-2xl border border-black/15 bg-black/5">
              <img
                src="/work/founder.jpg"
                alt="Olamide Stephen"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="text-xs font-mono uppercase tracking-widest text-signal font-semibold">
              About
            </div>
            <h3 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.04]">
              Hi, I&apos;m Olamide Stephen.
            </h3>
            <p className="text-base text-black/75 leading-relaxed max-w-2xl">
              I&apos;m a software developer building web platforms, mobile apps, and
              custom tools for growing businesses. When we work together, you talk
              directly to the developer designing, coding, and launching your
              product—and you keep full ownership of your source code.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-bone hover:bg-signal hover:text-obsidian transition-colors"
              >
                <span>Packages &amp; Shop</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/2349067914511?text=Hello%20Olamide,%20I'd%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-obsidian px-6 py-3.5 text-xs font-mono font-semibold uppercase tracking-wider text-obsidian hover:bg-obsidian hover:text-bone transition-colors"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
