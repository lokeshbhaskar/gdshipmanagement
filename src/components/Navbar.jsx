import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, ChevronDown, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  { label: "Commercial Management", to: "/commercial-management" },
  { label: "Technical Management",  to: "/technical-management" },
  { label: "Crew Management",       to: "/crew-management" },
  { label: "Consultancy Services",  to: "/consultancy-services" },
];

const Navbar = () => {
  const [scrolled, setScrolled]         = useState(false);
  const [menuOpen, setMenuOpen]         = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [location]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (to) => location.pathname === to;

  // Heights
  const TOPBAR_H = 36; // px
  const NAV_H    = 64; // px

  return (
    <>
      {/* ═══════════════════════════════════════
          DESKTOP: stacked topbar + navbar
          On scroll → topbar slides up, navbar stays
      ════════════════════════════════════════ */}
      <div
        className="fixed left-0 w-full z-50 hidden md:block"
        style={{
          top: 0,
          transform: scrolled ? `translateY(-${TOPBAR_H}px)` : "translateY(0)",
          transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        {/* Top info bar */}
        <div
          className="w-full flex items-center justify-between px-8 lg:px-14 text-xs"
          style={{
            height: `${TOPBAR_H}px`,
            background: "rgba(2,18,36,0.95)",
            borderBottom: "1px solid rgba(30,58,92,0.35)",
          }}
        >
          <span style={{ color: "#ffffff", fontWeight: 500, whiteSpace: "nowrap" }}>
            Plot No. 3, Ground Floor, Radhika Vihar Phase 2, NH-2, Krishna Nagar, Near City Center Mall, Mathura, U.P. - 281001
          </span>
          <div className="flex items-center gap-5">
            <a
              href="mailto:info@gdshipmanagement.in"
              className="flex items-center gap-1.5 transition-colors duration-200"
              style={{ color: "#D0DFF0", fontWeight: 500 }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#E8B84B")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#D0DFF0")}
            >
              <Mail size={12} />
              info@gdshipmanagement.in
            </a>
            {/* Social icons */}
            <div className="flex items-center gap-3" style={{ borderLeft: "1px solid rgba(30,58,92,0.5)", paddingLeft: "16px" }}>
              {[
                { icon: <Facebook size={13} />, href: "#" },
                { icon: <Instagram size={13} />, href: "#" },
                { icon: <Linkedin size={13} />, href: "#" },
                { icon: <Twitter size={13} />, href: "#" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="transition-colors duration-200"
                  style={{ color: "#8FAAC5" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#E8B84B")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#8FAAC5")}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Main nav */}
        <nav
          className="w-full"
          style={{
            height: `${NAV_H}px`,
            background: scrolled ? "rgba(2,18,36,0.98)" : "rgba(2,22,40,0.80)",
            borderBottom: "1px solid rgba(30,58,92,0.5)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.4)" : "none",
            transition: "background 0.3s ease, box-shadow 0.3s ease",
          }}
        >
          <div className="max-w-7xl mx-auto h-full px-8 lg:px-14 flex items-center justify-between">

            {/* Logo */}
            <Link to="/" className="flex items-center flex-shrink-0">
              <img
                src="/GD LOGO.png"
                alt="GD Ship Management"
                className="h-12 w-auto object-contain"
                style={{ filter: "brightness(0) invert(1)", opacity: 0.92 }}
              />
            </Link>

            {/* Nav links (center) */}
            <div className="hidden lg:flex items-center gap-7">
              <Link
                to="/"
                className="relative text-sm font-medium transition-colors duration-200"
                style={{ color: isActive("/") ? "#E8B84B" : "#C8DCF0" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#E8B84B")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = isActive("/") ? "#E8B84B" : "#C8DCF0")
                }
              >
                Home
                {isActive("/") && (
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-px rounded-full"
                    style={{ background: "#E8B84B" }}
                  />
                )}
              </Link>

              {/* Services dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  className="flex items-center gap-1 text-sm font-medium transition-colors duration-200 cursor-pointer"
                  style={{ color: "#C8DCF0" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#E8B84B")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#C8DCF0")}
                >
                  Services
                  <ChevronDown
                    size={14}
                    className="transition-transform duration-200"
                    style={{ transform: servicesOpen ? "rotate(180deg)" : "rotate(0deg)" }}
                  />
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-0 mt-2 w-56 rounded-xl overflow-hidden shadow-2xl"
                      style={{
                        background: "rgba(3,20,38,0.98)",
                        border: "1px solid rgba(30,58,92,0.9)",
                        backdropFilter: "blur(20px)",
                      }}
                    >
                      {services.map((s) => (
                        <Link
                          key={s.to}
                          to={s.to}
                          className="block px-4 py-3 text-sm transition-all duration-150"
                          style={{ color: "#8FAAC5", borderBottom: "1px solid rgba(30,58,92,0.4)" }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = "#F0F6FC";
                            e.currentTarget.style.background = "rgba(26,77,122,0.3)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = "#8FAAC5";
                            e.currentTarget.style.background = "transparent";
                          }}
                        >
                          {s.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                to="/about"
                className="relative text-sm font-medium transition-colors duration-200"
                style={{ color: isActive("/about") ? "#E8B84B" : "#C8DCF0" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#E8B84B")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = isActive("/about") ? "#E8B84B" : "#C8DCF0")
                }
              >
                About Us
                {isActive("/about") && (
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-px rounded-full"
                    style={{ background: "#E8B84B" }}
                  />
                )}
              </Link>

              <Link
                to="/contact"
                className="relative text-sm font-medium transition-colors duration-200"
                style={{ color: isActive("/contact") ? "#E8B84B" : "#C8DCF0" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#E8B84B")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = isActive("/contact") ? "#E8B84B" : "#C8DCF0")
                }
              >
                Contact Us
              </Link>
            </div>

            {/* Right: phone + CTA */}
            <div className="hidden lg:flex items-center gap-5">
              <span
                className="flex items-center gap-1.5 text-sm font-medium"
                style={{ color: "#C8DCF0" }}
              >
                <Phone size={14} style={{ color: "#E8B84B" }} />
                +91 9467842122
              </span>
              <Link
                to="/contact"
                id="nav-cta"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg, #C9922A, #E8B84B)",
                  color: "#021628",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                Contact Us
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl transition-colors duration-200"
              style={{
                color: "#C8DCF0",
                background: menuOpen ? "rgba(201,146,42,0.15)" : "rgba(26,77,122,0.2)",
                border: "1px solid rgba(26,77,122,0.4)",
              }}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      {/* ═══════════════════════════════════════
          MOBILE: single compact navbar
      ════════════════════════════════════════ */}
      <div
        className="fixed top-0 left-0 w-full z-50 md:hidden transition-all duration-300"
        style={{
          background: scrolled ? "rgba(2,18,36,0.98)" : "rgba(2,22,40,0.85)",
          borderBottom: "1px solid rgba(30,58,92,0.5)",
          backdropFilter: "blur(18px)",
        }}
      >
        <div className="flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center flex-shrink-0">
            <img
              src="/GD LOGO.png"
              alt="GD Ship Management"
              className="h-10 w-auto object-contain"
              style={{ filter: "brightness(0) invert(1)", opacity: 0.92 }}
            />
          </Link>

          {/* Hamburger */}
          <button
            className="flex items-center justify-center w-10 h-10 rounded-xl transition-colors duration-200"
            style={{
              color: "#C8DCF0",
              background: menuOpen ? "rgba(201,146,42,0.15)" : "rgba(26,77,122,0.2)",
              border: "1px solid rgba(26,77,122,0.4)",
            }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* ═══════════════════════════════════════
          MOBILE FULL-SCREEN MENU
      ════════════════════════════════════════ */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed inset-0 z-[60] lg:hidden flex flex-col"
            style={{
              background: "rgba(2,18,36,0.99)",
              backdropFilter: "blur(24px)",
            }}
          >
            {/* Menu header */}
            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ borderBottom: "1px solid rgba(30,58,92,0.5)" }}
            >
              <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center">
                <img
                  src="/GD LOGO.png"
                  alt="GD Ship Management"
                  className="h-10 w-auto object-contain"
                  style={{ filter: "brightness(0) invert(1)", opacity: 0.92 }}
                />
              </Link>
              <button
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center w-10 h-10 rounded-xl"
                style={{
                  color: "#C8DCF0",
                  background: "rgba(201,146,42,0.15)",
                  border: "1px solid rgba(201,146,42,0.3)",
                }}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Menu links */}
            <div className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-2">
              {[
                { label: "Home",       to: "/" },
                { label: "About Us",   to: "/about" },
                { label: "Contact Us", to: "/contact" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-4 rounded-xl text-base font-medium transition-all duration-150"
                  style={{
                    color: isActive(link.to) ? "#E8B84B" : "#C8DCF0",
                    background: isActive(link.to)
                      ? "rgba(201,146,42,0.1)"
                      : "rgba(26,77,122,0.08)",
                    border: isActive(link.to)
                      ? "1px solid rgba(201,146,42,0.25)"
                      : "1px solid rgba(30,58,92,0.4)",
                  }}
                >
                  {link.label}
                </Link>
              ))}

              {/* Services accordion */}
              <div
                className="rounded-xl overflow-hidden"
                style={{ border: "1px solid rgba(30,58,92,0.4)" }}
              >
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="w-full flex items-center justify-between px-4 py-4 text-base font-medium"
                  style={{
                    color: "#C8DCF0",
                    background: "rgba(26,77,122,0.08)",
                  }}
                >
                  Services
                  <ChevronDown
                    size={18}
                    style={{
                      color: "#6988A8",
                      transition: "transform 0.2s",
                      transform: servicesOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  />
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                      style={{ background: "rgba(3,14,28,0.6)" }}
                    >
                      {services.map((s, i) => (
                        <Link
                          key={s.to}
                          to={s.to}
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center px-6 py-3.5 text-sm transition-colors duration-150"
                          style={{
                            color: "#8FAAC5",
                            borderTop: i > 0 ? "1px solid rgba(30,58,92,0.3)" : "none",
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#F0F6FC")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#8FAAC5")}
                        >
                          {s.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Contact info */}
              <div className="mt-2 flex flex-col gap-2">
                <a
                  href="mailto:info@gdshipmanagement.in"
                  className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm"
                  style={{
                    color: "#6988A8",
                    background: "rgba(26,77,122,0.08)",
                    border: "1px solid rgba(30,58,92,0.4)",
                  }}
                >
                  <Mail size={15} style={{ color: "#C9922A" }} />
                  info@gdshipmanagement.in
                </a>
                <a
                  href="tel:+919467842122"
                  className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm"
                  style={{
                    color: "#6988A8",
                    background: "rgba(26,77,122,0.08)",
                    border: "1px solid rgba(30,58,92,0.4)",
                  }}
                >
                  <Phone size={15} style={{ color: "#C9922A" }} />
                  +91 9467842122
                </a>
              </div>
            </div>

            {/* Bottom CTA */}
            <div
              className="px-5 py-5"
              style={{ borderTop: "1px solid rgba(30,58,92,0.5)" }}
            >
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center rounded-full py-3.5 text-sm font-semibold w-full"
                style={{
                  background: "linear-gradient(135deg, #C9922A, #E8B84B)",
                  color: "#021628",
                }}
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
