import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  OFFICE_LOCATIONS,
  WHATSAPP_LINK,
} from "@/lib/company-info";

const LOGO = "/images/santhi%20logo.png";
const FLOGO = "/images/logofooter.png";

const CLIENT_PORTAL_LINK = "https://portal.santhibuilders.com/";
export const SERVICES = [
  { to: "/services/residential", label: "Residential Construction", icon: "home_work" },
  { to: "/services/design-drawings", label: "Design & Drawings", icon: "architecture" },
  { to: "/services/interior-design", label: "Interior Design", icon: "chair" },
  { to: "/services/project-management", label: "Project Management", icon: "engineering" },
  { to: "/services/quantity-surveying", label: "Quantity Surveying", icon: "calculate" },
  { to: "/services/quality-control", label: "Quality Control", icon: "verified" },
  { to: "/services/site-supervision", label: "Site Supervision", icon: "visibility" },
  { to: "/services/renovation", label: "Renovation & Restoration", icon: "handyman" },
] as const;

const MAIN = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About us" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/contact-us", label: "Contact us" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [services, setServices] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-outline-variant/40 bg-surface/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 w-full max-w-container-max items-center justify-between gap-2 px-margin-mobile py-2.5 sm:gap-3 sm:py-3 md:px-gutter">
        <Link
          aria-label="Santhi Builders home"
          className="min-w-0 shrink-0"
          onClick={() => {
            setOpen(false);
            setServices(false);
          }}
          to="/"
        >
          <img
            alt="Santhi Builders Logo"
            className="h-12 w-auto max-w-[150px] object-contain sm:h-14 sm:max-w-[185px] md:h-15 md:max-w-[220px]"
            src={LOGO}
          />
        </Link>

        <div className="hidden items-center gap-5 xl:flex 2xl:gap-7">
          {MAIN.map((item) => (
            <div
              className="relative"
              key={item.to}
              onBlur={(event) => {
                if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) {
                  setServices(false);
                }
              }}
              onMouseEnter={() => setServices(item.to === "/services")}
              onMouseLeave={() => item.to === "/services" && setServices(false)}
              onFocusCapture={() => item.to === "/services" && setServices(true)}
            >
              <div className="flex items-center gap-1">
                <Link
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "font-extrabold text-primary" }}
                  className="rounded-lg py-2 text-sm font-semibold text-on-surface-variant transition-colors duration-200 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  onClick={() => {
                    setOpen(false);
                    setServices(false);
                  }}
                  to={item.to}
                >
                  {item.label}
                </Link>
                {item.to === "/services" && (
                  <button
                    aria-controls="desktop-services-menu"
                    aria-expanded={services}
                    aria-label="Toggle services submenu"
                    className="flex size-8 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    onClick={() => setServices((value) => !value)}
                    type="button"
                  >
                    <span
                      aria-hidden="true"
                      className={`material-symbols-outlined text-lg transition-transform duration-200 ${services ? "rotate-180" : ""}`}
                    >
                      expand_more
                    </span>
                  </button>
                )}
              </div>
              {item.to === "/services" && (
                <div
                  className={`absolute left-0 top-full z-50 w-80 max-w-[calc(100vw-2rem)] pt-2 transition-all duration-200 ${
                    services
                      ? "visible translate-y-0 opacity-100"
                      : "invisible pointer-events-none -translate-y-2 opacity-0"
                  }`}
                  id="desktop-services-menu"
                >
                  <div className="rounded-2xl border border-outline-variant/50 bg-surface-container-lowest/95 p-2 shadow-2xl shadow-slate-900/15 backdrop-blur-xl">
                  
                    <div className="grid gap-0.5">
                      {SERVICES.map((service) => (
                        <Link
                          className="group flex items-center gap-3 rounded-xl px-3 py-1.5 text-sm font-medium text-on-surface-variant transition-all duration-200 hover:translate-x-1 hover:bg-primary/5 hover:text-primary focus-visible:bg-primary/5 focus-visible:text-primary focus-visible:outline-none"
                          key={service.to}
                          onClick={() => setServices(false)}
                          to={service.to}
                        >
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface-container text-primary transition-colors group-hover:bg-primary/10">
                            <span aria-hidden="true" className="material-symbols-outlined text-[20px]">
                              {service.icon}
                            </span>
                          </span>
                          {service.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            className="hidden items-center justify-center rounded-full border border-outline-variant/50 bg-white/80 px-4 py-2.5 text-xs font-bold text-on-surface transition-all duration-200 hover:border-primary hover:bg-primary/5 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:inline-flex"
            href={CLIENT_PORTAL_LINK}
            rel="noreferrer"
            target="_blank"
          >
            Log In
          </a>
          <a
            aria-label={`Call us at ${CONTACT_PHONE_DISPLAY}`}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-2.5 text-sm font-bold text-white shadow-md shadow-primary/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-4"
            href={CONTACT_PHONE_HREF}
            title={`Call us at ${CONTACT_PHONE_DISPLAY}`}
          >
            <Phone aria-hidden="true" className="size-4 shrink-0" />
            <span className="hidden sm:inline">Call us</span>
          </a>
          <Link
            to="/estimate-calculator"
            className="hidden items-center justify-center rounded-full bg-secondary-container px-4 py-2.5 text-xs font-bold text-on-secondary transition-all duration-200 hover:-translate-y-0.5 hover:bg-secondary hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex md:px-5 md:text-sm"
          >
            Get a Free Quote
          </Link>
          <button
            aria-controls="site-mobile-navigation"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            className="flex size-10 items-center justify-center rounded-full text-on-surface transition-colors hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary xl:hidden"
            onClick={() => {
              setOpen((value) => !value);
              setServices(false);
            }}
            type="button"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-2xl">
              {open ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-outline-variant/30 bg-surface/98 px-margin-mobile py-4 shadow-xl backdrop-blur-xl xl:hidden sm:py-5"
          id="site-mobile-navigation"
        >
          <div className="mx-auto max-w-container-max space-y-1 md:px-gutter">
            {MAIN.map((item) => (
              <Link
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "bg-primary/5 text-primary font-extrabold" }}
                className="block rounded-xl px-4 py-3 text-sm font-semibold text-on-surface-variant transition-colors hover:bg-surface-container hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                key={item.to}
                onClick={() => {
                  setOpen(false);
                  setServices(false);
                }}
                to={item.to}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-outline-variant/30 pt-2">
              <button
                aria-controls="mobile-services-menu"
                aria-expanded={services}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-bold text-on-surface transition-colors hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                onClick={() => setServices((value) => !value)}
                type="button"
              >
                <span className="inline-flex items-center gap-3">
                  <span aria-hidden="true" className="material-symbols-outlined text-xl text-primary">
                    design_services
                  </span>
                  Our Services
                </span>
                <span
                  aria-hidden="true"
                  className={`material-symbols-outlined transition-transform duration-200 ${services ? "rotate-180" : ""}`}
                >
                  expand_more
                </span>
              </button>
              {services && (
                <div className="grid gap-1 px-2 pb-2 pt-1" id="mobile-services-menu">
                  {SERVICES.map((service) => (
                    <Link
                      className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-on-surface-variant transition-colors hover:bg-primary/5 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                      key={service.to}
                      onClick={() => {
                        setOpen(false);
                        setServices(false);
                      }}
                      to={service.to}
                    >
                      <span aria-hidden="true" className="material-symbols-outlined text-lg text-primary">
                        {service.icon}
                      </span>
                      {service.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-outline-variant/30 pt-4 sm:grid-cols-1 md:hidden">
              <a
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-outline-variant/50 bg-white px-3 text-xs font-bold text-on-surface transition-colors hover:border-primary hover:text-primary"
                href={CLIENT_PORTAL_LINK}
                rel="noreferrer"
                target="_blank"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-base">login</span>
                Log In
              </a>
              <span className="sm:hidden">
                <Link
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-secondary-container px-3 text-xs font-bold text-on-secondary transition-colors hover:bg-secondary"
                  onClick={() => setOpen(false)}
                  to="/estimate-calculator"
                >
                  Get a Quote
                </Link>
              </span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="construction-site-footer relative mt-16 overflow-hidden bg-[#111111] text-white text-sm md:mt-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(240,120,0,0.08),transparent_38%)]" />
      <div className="absolute top-0 left-0 h-px w-full bg-linear-to-r from-transparent via-[#f07800] to-transparent opacity-60" />

      <div className="relative mx-auto max-w-container-max px-margin-mobile py-10 md:px-gutter md:py-12">
        <div className="service-highlight-banner mb-8 rounded-[24px] p-5 sm:p-6 md:mb-10 md:p-8">
          <div className="service-highlight-content flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#0f1f36]/70 font-semibold mb-2">
                Start a project
              </p>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0f1f36] leading-tight mb-2">
                From the first site visit to the final finish.
              </h3>
              <p className="text-[#0f1f36]/75 text-[13px] sm:text-sm max-w-xl leading-relaxed">
                Share what you are planning and explore the right services and next steps for your
                build.
              </p>
              {/* <p className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0f1f36]/65">
                <span className="material-symbols-outlined text-base text-primary">calendar_month</span>
                Established 29 July 2019
              </p> */}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                to="/estimate-calculator"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0f1f36] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#0f1f36]/90"
              >
                Get a Free Quote
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center justify-center rounded-full border border-[#0f1f36]/20 px-5 py-3 text-sm font-semibold text-[#0f1f36] transition-all hover:bg-white/70"
              >
                View Projects
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-6 sm:gap-x-8 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 space-y-4 sm:col-span-6 lg:col-span-4">
            <img alt="Santhi Builders" className="h-auto w-auto object-cover sm:h-14" src={FLOGO} />
            <p className="max-w-md text-xs leading-relaxed text-white/70">
              Planning, design, construction and project support for residential and commercial
              spaces.
            </p>
            <address className="not-italic space-y-3 text-sm leading-relaxed text-white/70">
              {OFFICE_LOCATIONS.map((office) => (
                <p key={office.label}>
                  <span className="mb-1 block font-bold text-white">{office.label}</span>
                  {office.address.join(" ")}
                </p>
              ))}
            </address>
          </div>

          <div className="col-span-1 sm:col-span-3 lg:col-span-3">
            <h4 className="mb-4 w-fit border-b-2 border-[#f07800] pb-2 text-sm font-bold text-white">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm leading-relaxed text-white/70">
              {SERVICES.map((item) => (
                <li key={item.to}>
                  <Link className="inline-flex transition-colors hover:text-white" to={item.to}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 sm:col-span-3 lg:col-span-2">
            <h4 className="mb-4 w-fit border-b-2 border-[#f07800] pb-2 text-sm font-bold text-white">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm leading-relaxed text-white/70">
              {MAIN.map((item) => (
                <li key={item.to}>
                  <Link className="inline-flex transition-colors hover:text-white" to={item.to}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  className="transition-colors hover:text-white"
                  href={CLIENT_PORTAL_LINK}
                  rel="noreferrer"
                  target="_blank"
                >
                  Client Portal Login
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-6 lg:col-span-3">
            <h4 className="mb-4 w-fit border-b-2 border-[#f07800] pb-2 text-sm font-bold text-white">
              Get in Touch
            </h4>
            <address className="not-italic space-y-3.5 text-xs leading-relaxed text-white/75 sm:text-[13px]">
              <a
                className="flex items-center gap-3 transition-colors hover:text-white"
                href={CONTACT_PHONE_HREF}
              >
                <Phone aria-hidden="true" className="size-4 shrink-0 text-[#f07800]" />
                {CONTACT_PHONE_DISPLAY}
              </a>
              <a
                className="flex items-center gap-3 break-all transition-colors hover:text-white"
                href={`mailto:${CONTACT_EMAIL}`}
              >
                <Mail aria-hidden="true" className="size-4 shrink-0 text-[#f07800]" />
                {CONTACT_EMAIL}
              </a>
              <a
                className="flex items-center gap-3 transition-colors hover:text-white"
                href={WHATSAPP_LINK}
                rel="noreferrer"
                target="_blank"
              >
                <MessageCircle aria-hidden="true" className="size-4 shrink-0 text-[#f07800]" />
                WhatsApp Us
              </a>
            </address>
            <div className="mt-5 flex gap-2.5">
              {[
                { label: "Call", href: CONTACT_PHONE_HREF, external: false, Icon: Phone },
                { label: "Email", href: `mailto:${CONTACT_EMAIL}`, external: false, Icon: Mail },
                { label: "WhatsApp", href: WHATSAPP_LINK, external: true, Icon: MessageCircle },
              ].map(({ label, href, external, Icon }) => (
                <a
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-xl border border-white/10 text-white/80 transition-colors hover:border-[#f07800] hover:text-[#f07800]"
                  href={href}
                  key={label}
                  rel={external ? "noreferrer" : undefined}
                  target={external ? "_blank" : undefined}
                >
                  <Icon aria-hidden="true" className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-4 border-t border-white/10 pt-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Santhi Builders. All rights reserved.</p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <div className="flex flex-wrap gap-5 text-white/45">
              <Link className="transition-colors hover:text-white" to="/privacy-policy">
                Privacy Policy
              </Link>
              <Link className="transition-colors hover:text-white" to="/terms-and-conditions">
                Terms & Conditions
              </Link>
            </div>
            <a
              className="inline-flex items-center gap-2 font-semibold text-[#7dd3fc] transition-all duration-300 hover:text-white hover:translate-x-1"
              href="https://dtechgrow.com/"
              rel="noreferrer"
              target="_blank"
            >
              Powered by DTech Grow
              <span className="material-symbols-outlined text-[18px]">north_east</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
