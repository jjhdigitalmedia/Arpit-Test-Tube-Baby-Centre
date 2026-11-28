
import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiActivity,
} from "react-icons/fi";

import IVFet from "../assets/icons/Treatment/IVFet.jpg";
import iui from "../assets/icons/Treatment/iui.png";
import icsi from "../assets/icons/Treatment/icsi.png";
import IMSI from "../assets/icons/Treatment/IMSI.png";
import embryo from "../assets/icons/Treatment/embryo.png";
import lasehatching from "../assets/icons/Treatment/lasehatching.png";
import Sonography from "../assets/icons/Treatment/Sonography.png";
import MoreIcon from "../assets/icons/Treatment/MoreIcon.png";

import "../Style/Style.css";

const TreatmentData = [
  {
    img: iui,
    link: "/treatments/iui",
    heading: "IUI Treatment",
    description:
      "A fertility treatment that helps sperm reach the egg more effectively.",
  },
  {
    img: IVFet,
    link: "/treatments/ivf-et",
    heading: "IVF-ET",
    description:
      "An advanced fertility procedure involving fertilisation outside the body.",
  },
  {
    img: icsi,
    link: "/treatments/icsi",
    heading: "ICSI Treatment",
    description:
      "A specialised technique where a single sperm is injected into an egg.",
  },
  {
    img: IMSI,
    link: "/treatments/imsi",
    heading: "IMSI Treatment",
    description:
      "Advanced sperm selection using high-magnification imaging.",
  },
  {
    img: embryo,
    link: "/treatments/embryo-donation",
    heading: "Embryo Monitoring",
    description:
      "Careful observation of embryo development during IVF treatment.",
  },
  {
    img: lasehatching,
    link: "/treatments/laser-assisted",
    heading: "Laser Assisted Hatching",
    description:
      "A specialised laboratory technique used in selected IVF cases.",
  },
  {
    img: Sonography,
    link: "/treatments/sonography",
    heading: "Sonography",
    description:
      "Ultrasound imaging to support reproductive and pregnancy assessment.",
  },
];

const Treatements = () => {
  return (
    <section className="treatment-section relative overflow-hidden bg-[#faf8f9] py-16 md:py-24">
      {/* Decorative Background */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-rose-100/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-32 w-80 h-80 rounded-full bg-pink-100/50 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-white border border-rose-100 rounded-full px-4 py-2 mb-5">
            <FiActivity className="text-rose-800" size={16} />
            <span className="text-rose-800 text-xs md:text-sm font-semibold tracking-wider uppercase">
              Our Expertise
            </span>
          </div>

          <h2 className="font-asap text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Specialized{" "}
            <span className="text-rose-800">Fertility Services</span>
          </h2>

          <div className="w-16 h-1 bg-rose-800 rounded-full mx-auto my-5" />

          <p className="text-gray-600 text-sm md:text-base leading-7 md:leading-8">
            Every fertility journey is unique. We offer a range of
            specialised fertility treatments and advanced reproductive
            procedures, supported by modern technology and personalised
            medical care.
          </p>
        </div>

        {/* Treatment Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {TreatmentData.map((treat, index) => (
            <Link
              to={treat.link}
              key={treat.link}
              className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-rose-900/10 hover:border-rose-200 transition-all duration-300"
            >
              {/* Image Area */}
              <div className="relative h-36 sm:h-44 md:h-48 bg-gradient-to-br from-[#fff8fa] to-[#f8edf1] flex items-center justify-center p-5 md:p-7 overflow-hidden">
                <div className="absolute w-32 h-32 bg-white/70 rounded-full group-hover:scale-125 transition-transform duration-500" />

                <img
                  src={treat.img}
                  alt={treat.heading}
                  loading="lazy"
                  className="relative z-10 w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                />

                <span className="absolute top-3 left-3 text-[10px] md:text-xs font-semibold tracking-wider text-rose-800/60">
                  0{index + 1}
                </span>

                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white text-rose-800 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2 transition-all duration-300 shadow-sm">
                  <FiArrowUpRight size={17} />
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-4 md:p-5">
                <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 group-hover:text-rose-800 transition-colors leading-snug">
                  {treat.heading}
                </h3>

                <p className="text-gray-500 text-xs md:text-sm leading-6 mt-2 flex-1">
                  {treat.description}
                </p>

                <div className="flex items-center gap-2 text-rose-800 text-xs md:text-sm font-semibold mt-4 pt-3 border-t border-gray-100">
                  Explore Treatment
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}

          {/* View All Card */}
          <Link
            to="/treatments"
            className="group relative flex flex-col justify-between min-h-[245px] md:min-h-[290px] bg-rose-900 rounded-2xl overflow-hidden p-5 md:p-6 text-white hover:bg-rose-900 transition-colors duration-300"
          >
            <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full border border-white/10" />
            <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full border border-white/10" />

            <div className="relative z-10">
              <span className="text-rose-200 text-xs font-semibold uppercase tracking-widest">
                Discover More
              </span>

              <h3 className="text-xl md:text-2xl font-bold mt-4 leading-snug">
                Explore All
                <br />
                Treatments
              </h3>

              <p className="text-rose-100 text-xs md:text-sm leading-6 mt-3">
                Discover our complete range of fertility and reproductive
                healthcare services.
              </p>
            </div>

            <div className="relative z-10 flex items-center justify-between mt-6">
              <img
                src={MoreIcon}
                alt="All treatments"
                loading="lazy"
                className="w-16 h-16 md:w-20 md:h-20 object-contain brightness-0 invert opacity-90 group-hover:scale-110 transition-transform duration-300"
              />

              <div className="w-11 h-11 rounded-full bg-white text-rose-800 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                <FiArrowUpRight size={22} />
              </div>
            </div>
          </Link>
        </div>

        {/* Bottom Message */}
        <div className="mt-12 md:mt-16 text-center">
          <p className="text-gray-600 text-sm md:text-base">
            Personalised care. Advanced fertility solutions. A journey
            guided by expertise.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Treatements;
