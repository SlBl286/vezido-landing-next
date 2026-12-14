"use client";

import React, { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Download, Loader2, MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";
import { WORKSHOP_CONFIG } from "../workshop-data";
import {
  ChristmasTreeIllustration,
  SnowflakeSvg,
  StarSvg,
} from "./ChristmasDecorations";
import { DateTimeLocationStrip } from "./DateTimeLocationStrip";

export function WorkshopPosterExporter() {
  const posterRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const {
    badgeTop,
    heroHeadingTop,
    heroHeadingMain,
    intro,
    workshops,
    scheduleColumns,
    registrationInfo,
    enrollmentPromo,
    contact,
  } = WORKSHOP_CONFIG;

  const handleExportPng = async () => {
    if (!posterRef.current) return;
    setExporting(true);
    setExportError(null);

    try {
      const dataUrl = await toPng(posterRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#3c5084",
      });

      const link = document.createElement("a");
      link.download = "workshop-noel-vezido.png";
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to export workshop poster:", err);
      setExportError("Không thể xuất ảnh, vui lòng thử lại.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Export Toolbar (outside exported image) */}
      <div className="bg-white border-4 border-black rounded-2xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-sm font-black text-gray-900 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#f25c2a]" />
            Poster Workshop Noel – Sẵn sàng đăng Facebook
          </p>
          <p className="text-xs font-semibold text-gray-500">
            Bấm nút bên cạnh để tải file ảnh PNG độ phân giải cao (2x).
          </p>
          {exportError && (
            <p className="text-xs font-bold text-red-600">{exportError}</p>
          )}
        </div>

        <button
          type="button"
          onClick={handleExportPng}
          disabled={exporting}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ffd275] hover:bg-[#ffc342] disabled:opacity-60 text-black font-black text-sm border-3 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[0.5px] hover:translate-y-[0.5px] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all cursor-pointer shrink-0"
        >
          {exporting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Đang xuất ảnh...
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              Xuất ảnh PNG đăng Facebook
            </>
          )}
        </button>
      </div>

      {/* Scrollable wrapper on small screens so the poster keeps its true proportions */}
      <div className="overflow-x-auto pb-2">
        {/* EXPORTABLE POSTER CANVAS */}
        <div
          ref={posterRef}
          className="relative w-[820px] min-h-[1080px] mx-auto bg-[#3c5084] text-white border-4 border-black rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] overflow-hidden p-8 flex flex-col justify-between"
        >
          {/* Subtle inner poster border */}
          <div className="absolute inset-3 border-2 border-[#a8c5d9]/35 rounded-2xl pointer-events-none z-20" />

          {/* Decorative Snowflakes & Stars */}
          <SnowflakeSvg className="w-24 h-24 text-[#b8d4e8]/55 absolute -top-3 left-6 pointer-events-none" />
          <SnowflakeSvg className="w-16 h-16 text-[#b8d4e8]/50 absolute top-14 -right-2 pointer-events-none" />
          <SnowflakeSvg className="w-14 h-14 text-[#b8d4e8]/45 absolute top-[44%] -left-3 pointer-events-none" />
          <SnowflakeSvg className="w-20 h-20 text-[#b8d4e8]/55 absolute top-[40%] right-[36%] pointer-events-none" />
          <SnowflakeSvg className="w-20 h-20 text-[#b8d4e8]/50 absolute bottom-24 left-[42%] pointer-events-none" />
          <StarSvg className="w-7 h-7 text-[#a9c8dd]/80 absolute top-10 right-1/4 pointer-events-none" />
          <StarSvg className="w-6 h-6 text-[#a9c8dd]/80 absolute bottom-44 left-8 pointer-events-none" />

          {/* Large Christmas Tree Illustration anchored bottom-right (like blue poster) */}
          <div className="absolute -bottom-3 -right-8 w-[470px] pointer-events-none z-10">
            <ChristmasTreeIllustration className="w-full h-auto drop-shadow-[4px_4px_0px_rgba(0,0,0,0.35)]" />
          </div>

          {/* TOP SECTION: Centered Header + Intro + Yellow Date/Time/Location Strip */}
          <div className="relative z-20 space-y-5">
            <header className="text-center max-w-2xl mx-auto space-y-2.5">
              <p className="text-3xl font-black tracking-wide text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,0.45)]">
                🎄 {heroHeadingTop}
              </p>
              <h1 className="text-3xl font-black tracking-tight text-[#d2e5f5] leading-tight drop-shadow-[2px_2px_0px_rgba(0,0,0,0.4)]">
                {heroHeadingMain}
              </h1>
              <div className="pt-1">
                <span className="inline-block bg-white text-[#2e3f6e] border-2 border-black rounded-full px-5 py-1 text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                  {badgeTop} • HỌC TRỰC TIẾP
                </span>
              </div>
              <p className="text-[13px] font-semibold text-[#e6eff8] leading-relaxed pt-1">
                {intro}
              </p>
            </header>

            {/* Centered Yellow Date / Time / Location Strip (from Yellow Reference Image) */}
            <div className="max-w-[700px] mx-auto">
              <DateTimeLocationStrip columns={scheduleColumns} />
            </div>
          </div>

          {/* LOWER SECTION: Left Info (Mint Box + Callout + Contacts) beside the Giant Tree */}
          <div className="relative z-20 w-[58%] space-y-5 pt-6 pb-2">
            {/* Light Mint Box for Workshop Activities */}
            <div className="bg-[#d6e6e7] text-gray-900 border-3 border-black rounded-2xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-3.5">
              {workshops.map((ws, index) => (
                <div
                  key={ws.id}
                  className={
                    index > 0 ? "pt-3 border-t-2 border-dashed border-black/25" : ""
                  }
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`${ws.badgeColor} border-2 border-black rounded-md px-2 py-0.5 text-[11px] font-black text-black shrink-0`}
                    >
                      {ws.emoji} WS {index + 1}
                    </span>
                    <h2 className="text-sm font-black text-[#1d2d50]">
                      {ws.title.replace(/^WORKSHOP \d:\s*/, "")}
                    </h2>
                  </div>
                  <p className="text-xs font-semibold text-gray-800 leading-snug">
                    {ws.description}
                  </p>
                  <p className="text-xs font-bold text-[#1d2d50] mt-1.5">
                    <span className="font-black text-[#f25c2a]">Thành phẩm:</span>{" "}
                    {ws.outcome}
                  </p>
                </div>
              ))}
            </div>

            {/* Bold Callout + Promo Note */}
            <div className="space-y-1.5">
              <p className="text-base font-black uppercase tracking-wide text-[#ffd275] leading-snug">
                SỐ LƯỢNG CHỖ CÓ HẠN • ĐĂNG KÝ NGAY!
              </p>
              <p className="text-xs font-bold text-white/95 leading-relaxed">
                {registrationInfo.limitedNote}
              </p>
              <p className="text-xs font-extrabold text-[#a8e6cf] leading-relaxed">
                🌞 ƯU ĐÃI: {enrollmentPromo.offers[0]} {enrollmentPromo.offers[1]}
              </p>
            </div>

            {/* Bottom-left Contact Rows (matching Blue Poster) */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2.5 text-xs font-extrabold text-white">
                <span className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </span>
                <span>Hotline: {contact.hotlineDisplay}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-extrabold text-white">
                <span className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-3.5 h-3.5" />
                </span>
                <span>{contact.fanpageLabel}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-extrabold text-white">
                <span className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <span>108C Vương Thừa Vũ, Khương Đình, Hà Nội</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
