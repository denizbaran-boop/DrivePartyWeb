import Link from "next/link";
import { MapPin } from "lucide-react";

export type LegalSection = {
  title: string;
  body: string;
};

type LegalPageProps = {
  title: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
};

export default function LegalPage({ title, updatedAt, intro, sections }: LegalPageProps) {
  return (
    <main className="min-h-screen bg-[#080810] text-white">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-brand-600/12 blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <Link href="/" className="inline-flex items-center gap-2.5 group mb-12">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-brand-500/30">
            <MapPin className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-white">
            Drive <span className="text-gradient">Party</span>
          </span>
        </Link>

        <article className="rounded-3xl border border-white/10 bg-white/4 backdrop-blur-sm p-6 sm:p-10">
          <p className="text-sm font-semibold text-brand-300 mb-3">Son güncelleme: {updatedAt}</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5">{title}</h1>
          <p className="text-base sm:text-lg text-white/50 leading-relaxed mb-10">{intro}</p>

          <div className="space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-xl font-bold text-white mb-3">{section.title}</h2>
                <p className="text-sm sm:text-base text-white/50 leading-relaxed whitespace-pre-line">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-white/8 bg-black/20 p-5">
            <p className="text-sm text-white/45 leading-relaxed">
              Sorular için bize{" "}
              <a href="mailto:contact@driveparty.online" className="text-brand-300 hover:text-brand-200">
                contact@driveparty.online
              </a>{" "}
              adresinden ulaşabilirsin.
            </p>
          </div>
        </article>
      </div>
    </main>
  );
}
