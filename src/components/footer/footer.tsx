import Link from "next/link";
import { AtSign, Globe, Send } from "lucide-react";
import { socialItems } from "@/data/site-data";

const iconMap = {
  AtSign,
  Globe,
  Send,
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200/70 px-6 py-10 dark:border-slate-800 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div>
          <p className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            NovaForge
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Designing digital experiences for ambitious teams.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socialItems.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <Link
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/70 text-slate-600 transition hover:-translate-y-0.5 hover:text-indigo-500 dark:border-slate-700 dark:text-slate-300"
              >
                <Icon className="h-4 w-4" />
              </Link>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
