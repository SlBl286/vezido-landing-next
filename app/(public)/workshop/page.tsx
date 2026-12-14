import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  Gift,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { WORKSHOP_CONFIG } from "./workshop-data";
import { WorkshopPosterExporter } from "./components/WorkshopPosterExporter";

export const metadata: Metadata = {
  title: WORKSHOP_CONFIG.pageTitle,
  description: WORKSHOP_CONFIG.pageDescription,
};

export default function WorkshopPage() {
  const { enrollmentPromo, contact } = WORKSHOP_CONFIG;

  return (
    <main className="min-h-screen bg-[#fefaf0] py-8 md:py-12 px-4 md:px-8 bg-[radial-gradient(circle_at_2px_2px,#bec7d1_1px,transparent_0)] bg-[size:24px_24px]">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Exportable Facebook Poster */}
        <WorkshopPosterExporter />

        {/* ENROLLMENT & SPECIAL OFFERS SECTION (Web CTA below poster) */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Recruitment Card */}
          <div className="md:col-span-7 bg-white border-4 border-black rounded-3xl p-6 sm:p-7 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 bg-[#a8e6cf] border-2 border-black rounded-full px-3.5 py-1 text-xs font-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Sparkles className="w-3.5 h-3.5" />
                🌱 TUYỂN SINH LỚP HỌC VẼ 5–15 TUỔI
              </div>
              <p className="text-base font-bold text-gray-800 leading-relaxed">
                {enrollmentPromo.intro}
              </p>
              <p className="text-sm font-extrabold text-[#3c5084]">
                📩 {contact.enrollNote}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href={contact.enrollUrl}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#ffd275] hover:bg-[#ffc342] text-black font-black text-sm border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[0.5px] hover:translate-y-[0.5px] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all"
              >
                ✏️ Đăng ký ngay
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#bae1ff] hover:bg-[#9fd4ff] text-black font-black text-sm border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[0.5px] hover:translate-y-[0.5px] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all"
              >
                📖 Xem khóa học & học phí
              </Link>
            </div>
          </div>

          {/* Offers Card */}
          <div className="md:col-span-5 bg-[#ffd275] border-4 border-black rounded-3xl p-6 sm:p-7 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <h2 className="text-xl font-black text-black flex items-center gap-2">
                <Gift className="w-6 h-6 shrink-0" />
                🌞 {enrollmentPromo.offerTitle}
              </h2>
              <ul className="space-y-3">
                {enrollmentPromo.offers.map((offer) => (
                  <li
                    key={offer}
                    className="flex items-start gap-2.5 bg-[#fefaf0] border-2 border-black rounded-xl p-3 text-sm font-extrabold text-gray-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#1e6b43] shrink-0 mt-0.5" />
                    <span>{offer}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={contact.hotlineHref}
              className="w-full text-center px-4 py-3 bg-black text-white hover:bg-gray-900 font-black text-sm rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(255,255,255,0.6)] transition-all"
            >
              📞 Gọi ngay: {contact.hotlineDisplay}
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
