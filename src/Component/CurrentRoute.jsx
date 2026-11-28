
import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const Breadcrumb = ({
  title,
  subtitle = "",
  items = [],
  backgroundImage = "",
  showHome = true,
  showDecoration = true,
  align = "left",
  height = "normal",
  className = "",
}) => {
  const location = useLocation();

  //  const location = useLocation();

  // Hide Breadcrumb on Home Page
  if (location.pathname === "/") {
    return null;
  }

  // Automatically generate title from URL
  const formatTitle = (path) => {
    const lastSegment = path.split("/").filter(Boolean).pop();

    if (!lastSegment) return "Home";

    return lastSegment
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  const currentTitle = title || formatTitle(location.pathname);

  // Automatically generate parent breadcrumbs if items are not supplied
  const getAutoItems = () => {
    const segments = location.pathname.split("/").filter(Boolean);

    return segments.slice(0, -1).map((segment, index) => ({
      label: formatTitle(segment),
      path: "/" + segments.slice(0, index + 1).join("/"),
    }));
  };

  const breadcrumbItems = items.length ? items : getAutoItems();

  const heightClasses = {
    compact: "py-9 sm:py-11",
    normal: "py-12 sm:py-16 lg:py-20",
    large: "py-16 sm:py-20 lg:py-24",
  };

  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
  };

  const isCenter = align === "center";

  return (
    <section
      className={`relative isolate overflow-hidden bg-gradient-to-br from-[#881337] via-rose-900 to-[#500724] ${className}`}
    >
      {/* Background Image */}
      {backgroundImage && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#500724]/95 via-[#881337]/90 to-[#881337]/75" />
        </>
      )}

      {/* Decorative Background */}
      {showDecoration && (
        <>
          <div className="pointer-events-none absolute -right-24 -top-36 h-[420px] w-[420px] rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -right-10 -top-20 h-[290px] w-[290px] rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -bottom-44 -left-24 h-[400px] w-[400px] rounded-full bg-pink-400/10 blur-3xl" />

          <div className="pointer-events-none absolute right-[22%] top-10 h-2 w-2 rounded-full bg-rose-200/60" />

          <div className="pointer-events-none absolute right-[12%] bottom-16 h-3 w-3 rounded-full bg-white/20" />
        </>
      )}

      <div
        className={`relative mx-auto flex max-w-7xl flex-col px-5 sm:px-8 lg:px-10 ${
          heightClasses[height] || heightClasses.normal
        } ${alignmentClasses[align] || alignmentClasses.left}`}
      >
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className={`mb-6 flex flex-wrap items-center gap-y-2 rounded-full border border-white/15 bg-white/[0.09] px-4 py-2.5 backdrop-blur-md ${
            isCenter ? "justify-center" : "justify-start"
          }`}
        >
          {showHome && (
            <>
              <Link
                to="/"
                aria-label="Home"
                className="inline-flex items-center gap-2 text-rose-100 transition-colors duration-300 hover:text-white"
              >
                <Home size={15} />
                <span className="text-xs font-medium sm:text-sm">
                  Home
                </span>
              </Link>

              {(breadcrumbItems.length > 0 || currentTitle !== "Home") && (
                <ChevronRight
                  size={14}
                  className="mx-2 shrink-0 text-rose-200/60"
                />
              )}
            </>
          )}

          {breadcrumbItems.map((item, index) => (
            <React.Fragment key={`${item.path || item.label}-${index}`}>
              {item.path ? (
                <Link
                  to={item.path}
                  className="text-xs font-medium text-rose-100/80 transition-colors duration-300 hover:text-white sm:text-sm"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-xs font-medium text-rose-100/80 sm:text-sm">
                  {item.label}
                </span>
              )}

              <ChevronRight
                size={14}
                className="mx-2 shrink-0 text-rose-200/60"
              />
            </React.Fragment>
          ))}

          <span
            aria-current="page"
            className="text-xs font-semibold text-white sm:text-sm"
          >
            {currentTitle}
          </span>
        </nav>

        {/* Heading */}
        <div
          className={`flex w-full flex-col ${
            isCenter ? "items-center" : "items-start"
          }`}
        >
          <div className="mb-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[3px] text-rose-200 sm:text-xs">
            <Sparkles size={14} />
            <span>Jeevan Jyoti Hospital</span>
          </div>

          <h1 className="max-w-4xl font-serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[58px]">
            {currentTitle}
          </h1>

          {subtitle && (
            <p className="mt-5 max-w-2xl text-sm leading-7 text-rose-100/85 sm:text-base sm:leading-8">
              {subtitle}
            </p>
          )}

          {/* Decorative Bottom Line */}
          <div className="mt-7 flex items-center gap-2">
            <span className="h-[3px] w-12 rounded-full bg-rose-200" />
            <span className="h-[3px] w-3 rounded-full bg-white/50" />
            <span className="h-[3px] w-2 rounded-full bg-white/30" />
          </div>
        </div>

        {/* Bottom Right Decorative Element */}
        {!isCenter && showDecoration && (
          <div className="pointer-events-none absolute bottom-8 right-10 hidden items-center gap-2 text-white/30 lg:flex">
            <span className="text-xs font-semibold uppercase tracking-[3px]">
              Healthcare With Compassion
            </span>
            <ArrowUpRight size={17} />
          </div>
        )}
      </div>
    </section>
  );
};

export default Breadcrumb;
