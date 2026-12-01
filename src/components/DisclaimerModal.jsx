import { useEffect, useState } from "react";
import { ShieldAlert, X } from "lucide-react";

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
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-white text-slate-800 shadow-[0_20px_50px_rgba(2,35,70,0.28)] border border-slate-200 overflow-hidden">
        {/* Top corporate accent */}
        <div className="h-1.5 w-full bg-[#022346]" />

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
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#022346]/10 text-[#022346]">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                Official Notice
              </p>
              <h2
                id="disclaimer-modal-title"
                className="text-lg sm:text-xl font-bold text-[#022346] leading-snug"
              >
                Recruitment Disclaimer
              </h2>
            </div>
          </div>

          {/* Exact disclaimer text */}
          <div className="space-y-3 text-sm sm:text-[15px] leading-relaxed font-bold text-[#5C3A21]">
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
                href="mailto:info@adshipmanagement.com"
                className="font-bold text-[#3F2410] underline decoration-[#5C3A21]/50 underline-offset-2 hover:text-[#7A4B2A]"
              >
                info@adshipmanagement.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisclaimerModal;
