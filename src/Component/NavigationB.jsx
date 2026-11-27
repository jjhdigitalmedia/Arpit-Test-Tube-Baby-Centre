
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "aos/dist/aos.css";
import "../Style/Style.css";
import "../Style/neonStyle.css";

import { IoLocationOutline, IoCallOutline } from "react-icons/io5";
import { MdOutlineMail } from "react-icons/md";

import LogoAB from "../assets/LogoAB.png";

import {
  ChevronDownIcon,
  ChevronRightIcon,
  PlusIcon,
  MinusIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/solid";

// --------------------------------------------------
// TREATMENTS & TEST EVALUATION DATA
// --------------------------------------------------

const serviceCategories = [
  {
    id: "self-fertility",
    title: "Self Fertility Treatments (IVF/ICSI)",
    items: [
      { label: "IVF", to: "treatments/ivf-et" },
      { label: "ICSI", to: "treatments/icsi" },
      { label: "IUI Treatment", to: "treatments/iui" },
      {
        label: "Ovulation Induction",
        to: "test-evaluation/ovulation-induction",
      },
      {
        label: "Blastocyst Transfer",
        to: "treatments/blastocyst-transfer",
      },
      {
        label: "Laser Assisted Hatching",
        to: "treatments/laser-assisted",
      },
      { label: "IMSI", to: "treatments/imsi" },
    ],
  },
  {
    id: "donor",
    title: "Donor Treatments",
    items: [
      {
        label: "Embryo Donation (ED)",
        to: "treatments/embryo-donation",
      },
      {
        label: "Oocyte Donation (OD)",
        to: "treatments/oocyte-donation",
      },
    ],
  },
  {
    id: "preservation",
    title: "Fertility Preservation & Freezing",
    items: [
      {
        label: "Semen Cryopreservation",
        to: "treatments/semen-cryopreservation",
      },
      {
        label: "Oocyte Cryopreservation",
        to: "treatments/oocyte-cryopreservation",
      },
      {
        label: "Embryo Banking (Cryopreservation)",
        to: "treatments/embryo-bank",
      },
    ],
  },
  {
    id: "female-diagnostics",
    title: "Female Fertility Diagnostic Tests",
    items: [
      {
        label: "Hormonal Analysis",
        to: "test-evaluation/hormonal-analysis",
      },
      {
        label: "3D & 4D Ultrasound & Colour Doppler",
        to: "test-evaluation/3d-4d-ultrasound-colour-doppler",
      },
      {
        label: "HSG & Sono Salpinography (SSG)",
        to: "test-evaluation/hsg-ssg",
      },
      {
        label: "Diagnostic Video Laparoscopy / Hysteroscopy",
        to: "test-evaluation/diagnostic-video-laparoscopic-hysteroscopic",
      },
    ],
  },
  {
    id: "male-fertility",
    title: "Male Fertility Test",
    items: [
      {
        label: "AI Assisted Semen Analysis",
        to: "test-evaluation/ai-semen-analysis",
      },
      {
        label: "MESA (Microepididymal Sperm Aspiration)",
        to: "treatments/mesa-microepididymal-sperm-aspiration",
      },
      {
        label: "TESA (Testicular Sperm Aspiration)",
        to: "treatments/tesa-testicular-sperm-aspiration-cryopreservation",
      },
    ],
  },
  {
    id: "advanced",
    title: "Advanced Tests And Treatments",
    items: [
      {
        label: "Fertility Enhancing Laparoscopic & Hysteroscopic Surgeries",
        to: "test-evaluation/fertility-enhancing-laparoscopic-hysteroscopic-surgeries",
      },
      {
        label: "PRP Treatment for Endometrium & Ovary",
        to: "test-evaluation/prp-treatment",
      },
      {
        label: "Stem Cell Therapy",
        to: "test-evaluation/stemcell-therapy",
      },
    ],
  },
  {
    id: "specialized",
    title: "Specialized Care",
    items: [
      {
        label: "Explore Our Treatments",
        to: "treatments",
      },
      {
        label: "Contact Our Fertility Team",
        to: "book-appointment",
      },
    ],
  },
  {
    id: "test-evaluation",
    title: "Test & Evaluation",
    items: [
      {
        label: "Hormonal Analysis",
        to: "test-evaluation/hormonal-analysis",
      },
      {
        label: "3D & 4D Ultrasound & Colour Doppler",
        to: "test-evaluation/3d-4d-ultrasound-colour-doppler",
      },
      {
        label: "HSG & Sono Salpinography",
        to: "test-evaluation/hsg-ssg",
      },
      {
        label: "Ovulation Induction with Follicle Monitoring",
        to: "test-evaluation/ovulation-induction",
      },
      {
        label: "AI Assisted Semen Analysis",
        to: "test-evaluation/ai-semen-analysis",
      },
      {
        label: "Fertility Enhancing Laparoscopic & Hysteroscopic Surgeries",
        to: "test-evaluation/fertility-enhancing-laparoscopic-hysteroscopic-surgeries",
      },
      {
        label: "Diagnostic Video Laparoscopy / Hysteroscopy",
        to: "test-evaluation/diagnostic-video-laparoscopic-hysteroscopic",
      },
      {
        label: "Surgery for Male Infertility",
        to: "test-evaluation/surgery-for-male-infertility",
      },
      {
        label: "PRP Treatment for Endometrium & Ovary",
        to: "test-evaluation/prp-treatment",
      },
      {
        label: "Stem Cell Therapy",
        to: "test-evaluation/stemcell-therapy",
      },
    ],
  },
];

// --------------------------------------------------
// ABOUT US LINKS
// --------------------------------------------------

const aboutLinks = [
  { label: "Our Founder", to: "our-founder" },
  { label: "Our Profile", to: "our-profile" },
  { label: "Our Vision & Mission", to: "our-vision-mission" },
  { label: "Spiritual Journey", to: "spiritual-journey" },
];

// --------------------------------------------------
// NAVIGATION COMPONENT
// --------------------------------------------------

function NavigationB() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);

  const [activeCategory, setActiveCategory] = useState("self-fertility");

  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileCategories, setMobileCategories] = useState({});

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setMobileAboutOpen(false);
    setMobileServicesOpen(false);
    setMobileCategories({});
  };

  const toggleMobileCategory = (id) => {
    setMobileCategories((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const navLinkClass =
    "relative flex items-center gap-1 whitespace-nowrap text-[15px] font-semibold text-gray-700 transition-colors duration-200 hover:text-rose-800";

  const dropdownLinkClass =
    "flex items-center justify-between gap-3 px-5 py-3 text-[14px] text-gray-700 transition-all duration-200 hover:bg-rose-50 hover:text-rose-800";

  return (
    <>
      {/* TOP CONTACT BAR */}

      <div className="hidden lg:flex items-center justify-between gap-4 bg-rose-800 px-6 xl:px-10 py-2">
        <div className="flex items-center gap-7">
          <span className="flex items-center text-sm text-white">
            <IoCallOutline className="mr-2 text-lg" />

            <a
              href="tel:7705910037"
              title="Contact Jeevan Jyoti Hospital"
              className="mr-4 hover:text-rose-200"
            >
              +91 7705910037
            </a>

            <a
              href="tel:9151037784"
              className="hover:text-rose-200"
            >
              +91 9151037784
            </a>
          </span>

          <a
            href="mailto:arpitivf@gmail.com"
            className="flex items-center text-sm text-white hover:text-rose-200"
          >
            <MdOutlineMail className="mr-2 text-lg" />
            arpitivf@gmail.com
          </a>
        </div>

        <a
          href="https://www.google.com/maps/place/Arpit+Test+Tube+Baby+Centre/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center text-sm text-white hover:text-rose-200"
        >
          <IoLocationOutline className="mr-2 text-lg" />
          162 Bai Ka Bagh, Prayagraj - 211003
        </a>
      </div>

      {/* MAIN NAVBAR */}

      <nav className="sticky top-0 z-[100] w-full border-b border-gray-100 bg-white shadow-sm">

        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-4 py-3 md:px-6 lg:px-8 xl:px-10">

          {/* LOGO */}

          <Link
            to="/"
            onClick={closeMobileMenu}
            aria-label="Home - Arpit Test Tube Baby Centre"
            className="flex shrink-0 items-center"
          >
            <img
              src={LogoAB}
              alt="Arpit Test Tube Baby Centre"
              className="w-40 object-contain sm:w-44 lg:w-48 xl:w-52"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}

          <div className="hidden items-center gap-5 xl:gap-7 lg:flex">

            <Link to="/" className={navLinkClass}>
              Home
            </Link>

            {/* ABOUT US */}

            <div
              className="relative py-3"
              onMouseEnter={() => setIsAboutDropdownOpen(true)}
              onMouseLeave={() => setIsAboutDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => {
                  setIsAboutDropdownOpen((prev) => !prev);
                  setIsServicesDropdownOpen(false);
                }}
                className={navLinkClass}
                aria-expanded={isAboutDropdownOpen}
              >
                About Us

                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isAboutDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isAboutDropdownOpen && (
                <div className="absolute left-0 top-full z-[110] w-60 overflow-hidden rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                  {aboutLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setIsAboutDropdownOpen(false)}
                      className={dropdownLinkClass}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* SERVICES / MEGA MENU */}

            <div
              className="relative py-3"
              onMouseEnter={() => {
                setIsServicesDropdownOpen(true);
                setIsAboutDropdownOpen(false);
              }}
              onMouseLeave={() => setIsServicesDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => {
                  setIsServicesDropdownOpen((prev) => !prev);
                  setIsAboutDropdownOpen(false);
                }}
                className={navLinkClass}
                aria-expanded={isServicesDropdownOpen}
              >
                Services

                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isServicesDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isServicesDropdownOpen && (
                <div className="absolute left-1/2 top-full z-[110] flex w-[650px] -translate-x-1/2 overflow-visible rounded-2xl border border-gray-100 bg-white shadow-2xl">

                  {/* LEFT CATEGORY MENU */}

                  <div className="w-[320px] shrink-0 rounded-l-2xl bg-gray-50/90 py-3">

                    {serviceCategories.map((category) => (
                      <button
                        type="button"
                        key={category.id}
                        onMouseEnter={() => setActiveCategory(category.id)}
                        onFocus={() => setActiveCategory(category.id)}
                        onClick={() => setActiveCategory(category.id)}
                        className={`flex w-full items-center justify-between gap-3 px-5 py-3 text-left text-[13px] font-medium transition-all duration-200 ${
                          activeCategory === category.id
                            ? "bg-white text-red-800 shadow-sm"
                            : "text-gray-700 hover:bg-white hover:text-red-800"
                        }`}
                      >
                        <span>{category.title}</span>

                        <ChevronRightIcon
                          className={`h-4 w-4 shrink-0 transition-transform ${
                            activeCategory === category.id
                              ? "translate-x-1 text-red-600"
                              : "text-gray-400"
                          }`}
                        />
                      </button>
                    ))}

                  </div>

                  {/* RIGHT SUBMENU */}

                  <div className="min-h-full w-[330px] flex-1 rounded-r-2xl bg-white/10 py-3">

                    {serviceCategories
                      .filter((category) => category.id === activeCategory)
                      .map((category) => (
                        <div key={category.id}>

                          <div className="border-b border-gray-100 px-5 pb-3">
                            <h3 className="text-[13px] font-bold uppercase tracking-wide text-red-800">
                              {category.title}
                            </h3>
                          </div>

                          <div className="max-h-[430px] overflow-y-auto py-2">
                            {category.items.map((item) => (
                              <Link
                                key={item.to + item.label}
                                to={item.to}
                                onClick={() => setIsServicesDropdownOpen(false)}
                                className="block px-5 py-3 text-[13px] text-gray-600 transition-all duration-200 hover:bg-red-50 hover:pl-7 hover:text-red-800"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>

                        </div>
                      ))}

                  </div>

                </div>
              )}
            </div>

            {/* OTHER NAVIGATION LINKS */}

            <Link to="news-paper-images" className={navLinkClass}>
              In News
            </Link>

            <Link to="patients-guide" className={navLinkClass}>
              Patients Guide
            </Link>

            <Link to="achievements" className={navLinkClass}>
              Success Rate
            </Link>

            <Link to="ivf-team" className={navLinkClass}>
              Our IVF Team
            </Link>

            <Link to="gallery" className={navLinkClass}>
              Gallery
            </Link>

            <Link
              to="book-appointment"
              className="whitespace-nowrap rounded-full bg-rose-800 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-rose-900 hover:shadow-md"
            >
              Contact Us
            </Link>

          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            className="rounded-lg p-2 text-gray-800 transition-colors hover:bg-rose-50 lg:hidden"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={
              isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <XMarkIcon className="h-7 w-7" />
            ) : (
              <Bars3Icon className="h-7 w-7" />
            )}
          </button>

        </div>

        {/* MOBILE MENU */}

        <div
          className={`absolute left-0 top-full z-[105] w-full border-t border-gray-100 bg-white shadow-xl transition-all duration-300 lg:hidden ${
            isMobileMenuOpen
              ? "visible max-h-[calc(100dvh-75px)] overflow-y-auto opacity-100"
              : "invisible max-h-0 overflow-hidden opacity-0"
          }`}
        >
          <div className="flex flex-col px-5 py-3">

            {/* HOME */}

            <Link
              to="/"
              onClick={closeMobileMenu}
              className="border-b border-gray-100 py-4 text-sm font-semibold text-gray-800"
            >
              Home
            </Link>

            {/* MOBILE ABOUT */}

            <div className="border-b border-gray-100">

              <button
                type="button"
                onClick={() => setMobileAboutOpen((prev) => !prev)}
                className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold text-gray-800"
              >
                About Us

                <ChevronDownIcon
                  className={`h-5 w-5 transition-transform duration-200 ${
                    mobileAboutOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileAboutOpen && (
                <div className="mb-3 ml-3 border-l-2 border-rose-200 pl-3">

                  {aboutLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeMobileMenu}
                      className="block py-3 text-sm text-gray-600 hover:text-rose-800"
                    >
                      {item.label}
                    </Link>
                  ))}

                </div>
              )}

            </div>

            {/* MOBILE SERVICES */}

            <div className="border-b border-gray-100">

              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between py-4 text-left text-sm font-semibold text-gray-800"
              >
                Services

                <ChevronDownIcon
                  className={`h-5 w-5 transition-transform duration-200 ${
                    mobileServicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileServicesOpen && (

                <div className="mb-3">

                  {serviceCategories.map((category) => (

                    <div
                      key={category.id}
                      className="border-b border-gray-100 last:border-0"
                    >

                      {/* CATEGORY */}

                      <button
                        type="button"
                        onClick={() => toggleMobileCategory(category.id)}
                        className={`flex w-full items-center justify-between gap-3 px-3 py-3 text-left text-[13px] font-medium transition-colors ${
                          mobileCategories[category.id]
                            ? "text-rose-800"
                            : "text-gray-700"
                        }`}
                      >
                        <span>{category.title}</span>

                        {mobileCategories[category.id] ? (
                          <MinusIcon className="h-4 w-4 shrink-0" />
                        ) : (
                          <PlusIcon className="h-4 w-4 shrink-0" />
                        )}
                      </button>

                      {/* CATEGORY SUBMENU */}

                      {mobileCategories[category.id] && (

                        <div className="mb-2 ml-4 border-l-2 border-rose-200 bg-gray-50 pl-3">

                          {category.items.map((item) => (

                            <Link
                              key={item.to + item.label}
                              to={item.to}
                              onClick={closeMobileMenu}
                              className="block py-3 pr-3 text-[13px] text-gray-600 transition-colors hover:text-rose-800"
                            >
                              {item.label}
                            </Link>

                          ))}

                        </div>

                      )}

                    </div>

                  ))}

                </div>

              )}

            </div>

            {/* OTHER MOBILE LINKS */}

            {[
              { label: "In News", to: "news-paper-images" },
              { label: "Patients Guide", to: "patients-guide" },
              { label: "Success Rate", to: "achievements" },
              { label: "Our IVF Team", to: "ivf-team" },
              { label: "Gallery", to: "gallery" },
              { label: "Facilities", to: "facilities" },
            ].map((item) => (

              <Link
                key={item.to}
                to={item.to}
                onClick={closeMobileMenu}
                className="border-b border-gray-100 py-4 text-sm font-semibold text-gray-800 transition-colors hover:text-rose-800"
              >
                {item.label}
              </Link>

            ))}

            {/* CONTACT BUTTON */}

            <Link
              to="book-appointment"
              onClick={closeMobileMenu}
              className="mt-4 mb-2 rounded-full bg-rose-800 px-5 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-rose-900"
            >
              Contact Us
            </Link>

            {/* MOBILE CONTACT DETAILS */}

            <div className="mt-3 space-y-3 border-t border-gray-100 pt-4">

              <a
                href="tel:7705910037"
                className="flex items-center gap-3 text-sm text-gray-600"
              >
                <IoCallOutline className="text-lg text-rose-800" />
                +91 7705910037
              </a>

              <a
                href="tel:9151037784"
                className="flex items-center gap-3 text-sm text-gray-600"
              >
                <IoCallOutline className="text-lg text-rose-800" />
                +91 9151037784
              </a>

              <a
                href="mailto:arpitivf@gmail.com"
                className="flex items-center gap-3 text-sm text-gray-600"
              >
                <MdOutlineMail className="text-lg text-rose-800" />
                arpitivf@gmail.com
              </a>

            </div>

          </div>
        </div>

      </nav>
    </>
  );
}

export default NavigationB;
