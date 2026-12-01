import { useEffect, useState } from "react";
import { X } from "lucide-react";

const DisclaimerModal = () => {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#022346] text-[#F4EDE8] shadow-[0_20px_50px_rgba(0,0,0,0.55)] border border-white/20 overflow-hidden">
        {/* Top corporate accent */}
        <div className="h-1.5 w-full bg-[#E8B84B]" />

        <div className="relative p-5 sm:p-7 md:p-8">
          {/* Close button (top-right) */}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close disclaimer"
            className="absolute right-4 top-4 sm:right-5 sm:top-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-orange-500 text-white shadow-sm transition hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-3 mb-4 pr-8">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/95 p-1 shadow-sm">
              <img
                src="/GD LOGO.png"
                alt="GD Ship Management"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#E8B84B]">
                Official Notice
              </p>
              <h2
                id="disclaimer-modal-title"
                className="text-lg sm:text-xl font-bold text-[#F4EDE8] leading-snug"
              >
                Recruitment Disclaimer
              </h2>
            </div>
          </div>

          {/* Exact disclaimer text */}
          <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed font-bold text-[#F9F7F4]">
            <p>
              We do not appoint or operate through any agents or sub-agents. We
              do not charge or collect any fees, commissions, or service charges
              for providing employment to seafarers, and no costs or charges are
              borne, directly or indirectly, in whole or in part, by the
              seafarers.
            </p>
            <p>
              If you come across any employee involved in such practices, please
              report the matter by emailing{" "}
              <a
                href="mailto:info@gdshipmanagement.in"
                className="font-bold text-[#E8B84B] underline decoration-[#E8B84B]/50 underline-offset-2 hover:text-[#F6BD62]"
              >
                info@gdshipmanagement.in
              </a>{" "}
              or{" "}
              <a
                href="mailto:gdshipmanagement2022@gmail.com"
                className="font-bold text-[#E8B84B] underline decoration-[#E8B84B]/50 underline-offset-2 hover:text-[#F6BD62]"
              >
                gdshipmanagement2022@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisclaimerModal;
