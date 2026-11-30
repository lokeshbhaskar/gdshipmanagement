import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, Shield, Award } from "lucide-react";

const images = [
  "/shiphome1.jpg",
  "/shiphome2.jpg",
  "/shiphome3.jpg",
  "/shiphome4.jpg",
  "/shiphome5.jpg",
];

// Animation variants
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut", delay },
  },
});

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease: "easeOut", delay },
  },
});

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const heroRef = useRef(null);
  const isInView = useInView(heroRef, { once: true });

  // Auto-advance slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
        setIsTransitioning(false);
      }, 400);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (idx) => {
    if (idx === currentIndex) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(idx);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-screen overflow-hidden flex items-center"
      style={{ backgroundColor: "#021628" }}
    >
      {/* ── Background slideshow ── */}
      <div className="absolute inset-0 z-0">
        {images.map((img, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === currentIndex && !isTransitioning ? 1 : 0 }}
          >
            <img
              src={img}
              alt=""
              className="w-full h-full object-cover"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
        {/* Multi-layer overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(2,22,40,0.93) 0%, rgba(2,22,40,0.80) 45%, rgba(2,22,40,0.55) 100%)",
          }}
        />
        {/* Bottom vignette */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{
            background:
              "linear-gradient(to top, rgba(2,22,40,1) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 min-h-screen flex flex-col lg:flex-row items-center gap-12 lg:gap-16"
        style={{ paddingTop: "clamp(100px, 16vw, 120px)", paddingBottom: "3rem" }}
      >

        {/* Left column — text */}
        <div className="w-full lg:w-[52%] flex flex-col gap-5">

          {/* Top credential pills */}
          <motion.div
            variants={fadeUp(0.1)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex flex-wrap gap-3"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={{
                background: "rgba(201,146,42,0.15)",
                border: "1px solid rgba(201,146,42,0.4)",
                color: "#E8B84B",
              }}
            >
              <Shield size={11} />
              ISO 9001:2015 Certified
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={{
                background: "rgba(26,77,122,0.25)",
                border: "1px solid rgba(26,77,122,0.5)",
                color: "#8FAAC5",
              }}
            >
              <Award size={11} />
              RSPL NO. MUM 162254
            </span>
          </motion.div>

          {/* Company name */}
          <motion.h1
            variants={fadeUp(0.2)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="font-display leading-[1.1] tracking-tight"
            style={{
              fontSize: "clamp(2rem, 4vw, 3.25rem)",
              color: "#F0F6FC",
              fontWeight: 700,
            }}
          >
            GD Ship Management
            <span className="block" style={{ color: "#E8B84B" }}>
              Private Limited
            </span>
          </motion.h1>

          {/* DGMA Issuer line */}
          <motion.p
            variants={fadeUp(0.28)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-sm font-semibold tracking-wide font-body"
            style={{ color: "#E8B84B", marginTop: "-4px" }}
          >
            Issued by DGMA (Government of India)
          </motion.p>

          {/* Subtitle */}
          <motion.p
            variants={fadeUp(0.35)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-base sm:text-lg leading-relaxed font-body"
            style={{ color: "#8FAAC5", maxWidth: "480px" }}
          >
            Government-approved maritime management delivering safe, efficient,
            and commercially optimised vessel operations across global routes.
          </motion.p>

          {/* Divider */}
          <motion.div
            variants={fadeIn(0.45)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="w-16 h-px"
            style={{ background: "rgba(201,146,42,0.6)" }}
          />

          {/* RSPL validity */}
          <motion.p
            variants={fadeUp(0.45)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-sm font-body"
            style={{ color: "#6988A8" }}
          >
            Recruitment Services Provider · Valid: 16/07/2024 – 16/07/2029
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp(0.55)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex flex-wrap gap-4 mt-2"
          >
            <Link
              to="/contact"
              id="hero-cta-contact"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:shadow-lg"
              style={{
                background: "linear-gradient(135deg, #C9922A 0%, #E8B84B 100%)",
                color: "#021628",
                boxShadow: "0 4px 20px rgba(201,146,42,0.35)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 6px 28px rgba(201,146,42,0.55)";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow =
                  "0 4px 20px rgba(201,146,42,0.35)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Get in Touch
              <ArrowRight size={16} />
            </Link>

            <a
              href="tel:+919467842122"
              id="hero-cta-phone"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300"
              style={{
                background: "rgba(26,77,122,0.20)",
                border: "1px solid rgba(26,77,122,0.55)",
                color: "#C8DCF0",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(201,146,42,0.6)";
                e.currentTarget.style.color = "#E8B84B";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(26,77,122,0.55)";
                e.currentTarget.style.color = "#C8DCF0";
              }}
            >
              <Phone size={15} />
              +91 9467842122
            </a>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            variants={fadeIn(0.7)}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex items-center gap-6 mt-4 flex-wrap"
          >
            {[
              { value: "15+", label: "Years Experience" },
              { value: "24/7", label: "Operations" },
              { value: "Global", label: "Reach" },
            ].map((s, i) => (
              <div key={i} className="flex flex-col">
                <span
                  className="text-xl font-bold font-display stat-glow"
                  style={{ color: "#E8B84B" }}
                >
                  {s.value}
                </span>
                <span className="text-xs font-body" style={{ color: "#6988A8" }}>
                  {s.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right column — slideshow card */}
        <motion.div
          variants={fadeIn(0.3)}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="w-full lg:w-[48%] flex-shrink-0"
        >
          <div
            className="relative overflow-hidden rounded-2xl shadow-2xl"
            style={{
              aspectRatio: "16/10",
              border: "1px solid rgba(30,58,92,0.8)",
              boxShadow: "0 32px 80px rgba(0,0,0,0.65)",
            }}
          >
            {/* Images */}
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Maritime vessel ${i + 1}`}
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
                style={{ opacity: i === currentIndex && !isTransitioning ? 1 : 0 }}
                loading={i === 0 ? "eager" : "lazy"}
              />
            ))}

            {/* Bottom gradient on card */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(2,22,40,0.8) 0%, transparent 60%)",
              }}
            />

            {/* ISO badge overlay */}
            <div
              className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{
                background: "rgba(2,22,40,0.85)",
                border: "1px solid rgba(201,146,42,0.5)",
                color: "#E8B84B",
                backdropFilter: "blur(8px)",
              }}
            >
              <Shield size={11} />
              ISO 9001:2015
            </div>

            {/* Dot indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToSlide(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className="rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: i === currentIndex ? "24px" : "8px",
                    height: "8px",
                    background:
                      i === currentIndex
                        ? "#E8B84B"
                        : "rgba(255,255,255,0.35)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Card caption */}
          <p
            className="text-center text-xs mt-3 font-body"
            style={{ color: "#4A6A88" }}
          >
            Professional Vessel Management · Global Operations
          </p>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        variants={fadeIn(1.0)}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs tracking-widest uppercase font-body" style={{ color: "#4A6A88" }}>
          Scroll
        </span>
        <div
          className="w-px h-10 origin-top"
          style={{
            background:
              "linear-gradient(to bottom, rgba(201,146,42,0.6), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
