
import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaArrowRight,
} from "react-icons/fa";
import {
  IoLocationOutline,
  IoCallOutline,
} from "react-icons/io5";
import { Link } from "react-router-dom";

const Footer = () => {
  const treatments = [
    ["IUI", "/treatments/iui"],
    ["IVF-ET", "/treatments/ivf-et"],
    ["ICSI", "/treatments/icsi"],
    ["Laser Assisted Hatching", "/treatments/laser-assisted"],
    ["IMSI", "/treatments/imsi"],
    ["Embryo Donation (ED)", "/treatments/embryo-donation"],
    ["Oocyte Donation (OD)", "/treatments/oocyte-donation"],
    ["Blastocyst Transfer", "/treatments/blastocyst-transfer"],
    ["Semen Cryopreservation", "/treatments/semen-cryopreservation"],
    ["Oocyte Cryopreservation", "/treatments/oocyte-cryopreservation"],
    ["Embryo Banking", "/treatments/embryo-bank"],
  ];

  const evaluations = [
    ["Hormonal Analysis", "/test-evaluation/hormonal-analysis"],
    ["AI Assisted Semen Analysis", "/test-evaluation/ai-semen-analysis"],
    ["Surgery for Male Infertility", "/test-evaluation/surgery-for-male-infertility"],
    ["PRP Treatment of Endometrium & Ovary", "/test-evaluation/prp-treatment"],
    ["Stem Cell Therapy", "/test-evaluation/stemcell-therapy"],
  ];

  const importantLinks = [
    ["Home", "/"],
    ["Patients Guide", "/patients-guide"],
    ["Our IVF Team", "/ivf-team"],
    ["Our Success Rates", "/achievements"],
    ["Gallery", "/gallery"],
  ];

  const socialLinks = [
    {
      icon: FaInstagram,
      url: "https://www.instagram.com/dr.vandanabansal",
      label: "Instagram",
    },
    {
      icon: FaFacebook,
      url: "https://www.facebook.com/vandana.bansal.33",
      label: "Facebook",
    },
    {
      icon: FaYoutube,
      url: "https://www.youtube.com/@DrVandanaBansal",
      label: "YouTube",
    },
    {
      icon: FaLinkedinIn,
      url: "https://www.linkedin.com/in/dr-vandana-bansal-5916279b/",
      label: "LinkedIn",
    },
  ];

  const FooterHeading = ({ children }) => (
    <h2 className="text-white font-asap font-bold text-xl md:text-2xl mb-6 relative inline-block
      after:absolute after:left-0 after:-bottom-2 after:w-10 after:h-[2px]
      after:bg-white after:transition-all after:duration-300
      hover:after:w-full">
      {children}
    </h2>
  );

  const FooterLinks = ({ items }) => (
    <ul className="space-y-3">
      {items.map(([label, path]) => (
        <li key={path}>
          <Link
            to={path}
            className="group flex items-start gap-2 text-gray-200
            text-sm md:text-[15px] hover:text-white transition-all duration-300"
          >
            <FaArrowRight className="text-[11px] mt-1.5 shrink-0
              transition-transform duration-300 group-hover:translate-x-1" />
            <span className="group-hover:translate-x-1 transition-transform duration-300">
              {label}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <footer className="bg-rose-900 text-gray-200 overflow-hidden">

      {/* Main Footer */}
      <div className="container mx-auto px-5 lg:px-8 pt-14 pb-10">

        {/* Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-12 gap-x-8">

          {/* Treatment */}
          <div className="lg:col-span-3">
            <FooterHeading>Treatment</FooterHeading>
            <FooterLinks items={treatments} />
          </div>

          {/* Test & Evaluation */}
          <div className="lg:col-span-2">
            <FooterHeading>Test & Evaluation</FooterHeading>
            <FooterLinks items={evaluations} />
          </div>

          {/* Important Links */}
          <div className="lg:col-span-2">
            <FooterHeading>Important Links</FooterHeading>
            <FooterLinks items={importantLinks} />
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-5">
            <FooterHeading>Contact Info</FooterHeading>

            {/* Address */}
            <a
              href="https://www.google.com/maps/place/%F0%9D%97%94%F0%9D%97%BF%F0%9D%97%BD%F0%9D%97%B6%F0%9D%98%81+%F0%9D%97%A7%F0%9D%97%B2%F0%9D%98%80%F0%9D%98%81+%F0%9D%97%A7%F0%9D%98%82%F0%9D%97%AF%F0%9D%97%B2+%F0%9D%97%95%F0%9D%97%AE%F0%9D%97%AF%F0%9D%98%86+%F0%9D%97%96%F0%9D%97%B2%F0%9D%97%BB%F0%9D%98%81%F0%9D%97%BF%F0%9D%97%B2+-+Best+IVF+Centre+Allahabad%2F+Best+Test+Tube+Baby+Centre%2F+IVF+Centre+And+Hospital%2F+IVF+Specialist/@25.4362706,81.844079,612m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3985354ad3d262eb:0xab072cc57813c85!8m2!3d25.4362706!4d81.8466593!16s%2Fg%2F1tf9lnwq?entry=ttu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 mb-5 group"
            >
              <span className="w-10 h-10 shrink-0 flex items-center justify-center
                rounded-lg bg-white/10 group-hover:bg-white/20 transition-all">
                <IoLocationOutline className="text-2xl text-white" />
              </span>

              <span className="text-sm md:text-[15px] leading-7 text-gray-200 group-hover:text-white transition-colors">
                162 Bai Ka Bagh, Lowther Road, Pincode - 211003, Prayagraj
                (Allahabad) UTTAR PRADESH, INDIA
              </span>
            </a>

            {/* Phone Numbers */}
            <div className="space-y-3 mb-6">

              <a
                href="tel:6390103002"
                className="flex items-center gap-3 group"
              >
                <span className="w-10 h-10 shrink-0 flex items-center justify-center
                  rounded-lg bg-white/10 group-hover:bg-white/20 transition-all">
                  <IoCallOutline className="text-xl text-white" />
                </span>
                <span className="text-sm md:text-base group-hover:text-white transition-colors">
                  +91 7705910037
                </span>
              </a>

              <a
                href="tel:9151037784"
                className="flex items-center gap-3 group"
              >
                <span className="w-10 h-10 shrink-0 flex items-center justify-center
                  rounded-lg bg-white/10 group-hover:bg-white/20 transition-all">
                  <IoCallOutline className="text-xl text-white" />
                </span>
                <span className="text-sm md:text-base group-hover:text-white transition-colors">
                  +91 9151037784
                </span>
              </a>

            </div>

            {/* Google Map */}
            <div className="w-full overflow-hidden rounded-xl border border-white/20 shadow-lg">
              <iframe
                title="Google Map showing location of Jeevan Jyoti Hospital, Allahabad"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3603.0597529168485!2d81.84401430943906!3d25.43626577746421!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399acb4375248d9b%3A0x385a6afccbc59834!2sDr.%20Vandana%20Bansal%20-%20Best%7CGynaecologist%20Doctors%7CHigh%20Risk%20Pregnancy%20Doctor%7CLaproscopy%20Doctor%7CInfertility%20Doctor%20in%20Allahabad!5e0!3m2!1sen!2sin!4v1720863709269!5m2!1sen!2sin"
                className="w-full h-52 md:h-60 border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 mt-6">

              <Link
                to="/book-appointment"
                title="Book Appointment Button of Arpit Test Tube Baby Centre"
                className="inline-flex items-center justify-center gap-2
                bg-white text-rose-900 font-semibold text-sm
                px-6 py-3 rounded-lg hover:bg-rose-100
                transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Book Appointment
                <FaArrowRight className="text-xs" />
              </Link>

              <a
                href="tel:6390103002"
                title="Call Now"
                className="inline-flex items-center justify-center gap-2
                border border-white text-white font-semibold text-sm
                px-6 py-3 rounded-lg hover:bg-white hover:text-rose-900
                transition-all duration-300"
              >
                <IoCallOutline className="text-lg" />
                Call Now
              </a>

            </div>
          </div>
        </div>

        {/* Centre Description */}
        <div className="mt-16 pt-10 border-t border-white/20">

          <div className="max-w-5xl">
            <h2 className="text-white font-asap font-bold text-2xl md:text-3xl mb-5">
              Arpit Test Tube Baby Centre
            </h2>

            <p className="text-gray-200 text-sm md:text-[15px] leading-8 text-justify">
              Arpit Test Tube Baby Centre, Best IVF centre in Prayagraj and is a
              trusted name in fertility and reproductive healthcare, known for
              delivering hope to countless couples through advanced fertility
              treatments and personalized care. With a strong focus on ethical
              practices, high success rates, and patient well-being, we offer a
              full range of services including IVF, ICSI, IUI, and fertility
              preservation. Backed by a dedicated team of fertility specialists
              and a state-of-the-art embryology lab, our center ensures the
              highest standards of care and comfort. Having completed 25
              successful years in the field of fertility treatment, we take
              pride in being a part of thousands of beautiful parenthood
              journeys. At Arpit IVF, we believe every couple deserves a chance
              to build a family—and we are here to make that journey possible
              with compassion, expertise, and unwavering support.
            </p>
          </div>

          {/* Social Media */}
          <div className="flex items-center gap-3 mt-7">

            {socialLinks.map(({ icon: Icon, url, label }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} profile of Dr. Vandana Bansal`}
                className="w-11 h-11 flex items-center justify-center
                rounded-full bg-white/10 text-white
                hover:bg-white hover:text-rose-900
                hover:-translate-y-1 transition-all duration-300"
              >
                <Icon className="text-xl" />
              </a>
            ))}

          </div>
        </div>

      </div>

      {/* Copyright Section */}
      <div className="bg-zinc-50 text-gray-700">

        <div className="container mx-auto px-5 lg:px-8 py-5
          flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-center md:text-left">
            © 2025 Arpit Test Tube Baby Centre | All rights reserved
          </p>

          <div className="flex items-center gap-3 text-sm">
            <Link
              to="/terms-and-conditions"
              className="hover:text-rose-900 transition-colors"
            >
              Term & Condition
            </Link>

            <span className="text-gray-400">|</span>

            <Link
              to="/privacy-policy"
              className="hover:text-rose-900 transition-colors"
            >
              Privacy Policy
            </Link>
          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
