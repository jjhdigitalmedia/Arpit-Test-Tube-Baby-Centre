
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CalendarDays,
  CheckCircle2,
  Heart,
  HeartPulse,
  Phone,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";

// Doctor Images
import DrVandanaPic from "../assets/IVFTeamPic/DrVandanaPic.jpg";
import DrArpitPic from "../assets/IVFTeamPic/DrArpitPic.png";
import DrAnjulaPic from "../assets/IVFTeamPic/DrAnjulaPic.png";
import DrHarshitPic from "../assets/IVFTeamPic/DrHarshitPic.jpg";
import DrSakshiPic from "../assets/IVFTeamPic/DrSakshiPic.jpg";
import DrShipraPic from "../assets/IVFTeamPic/DrShipraPic.jpg";
import MrsMamtaPic from "../assets/IVFTeamPic/MrsMamtaPic.jpg";

// Existing website components
// import Navbar from "../Component/Navbar";
// import Footer from "../Component/Footer";

const teamMembers = [
  {
    name: "Dr. Vandana Bansal",
    qualification: "MS, D.Phil (Gold Medalist), DGO, FCGP",
    designation: "Infertility & IVF Specialist",
    image: DrVandanaPic,
    number: "01",
  },
  {
    name: "Dr. Arpit Bansal",
    qualification: "MBBS, MS, FMAS, FCS",
    designation: "Laparoscopic Surgeon",
    image: DrArpitPic,
    number: "02",
  },
  {
    name: "Mrs. Mamta Tiwari",
    qualification: "M.Sc. (Medical Microbiology)",
    designation: "IVF Laboratory",
    image: MrsMamtaPic,
    number: "03",
  },
  {
    name: "Dr. Anjula Sahai",
    qualification: "MBBS, DGO, FCPS",
    designation: "Senior Gynaecologist",
    image: DrAnjulaPic,
    number: "04",
  },
  {
    name: "Dr. Sakshi Bansal",
    qualification: "MBBS, MD (Paediatrics)",
    designation: "Paediatrician",
    image: DrSakshiPic,
    number: "05",
  },
  {
    name: "Dr. Harshit Bansal",
    qualification: "MBBS, MD Radio Diagnosis (UCMS)",
    designation: "Radiologist",
    image: DrHarshitPic,
    number: "06",
  },
  {
    name: "Dr. Shipra Verma",
    qualification: "MD, CGO, OBS & Gynae",
    designation: "Gynaecologist",
    image: DrShipraPic,
    number: "07",
  },
];

const highlights = [
  {
    icon: Stethoscope,
    title: "Experienced Specialists",
    description:
      "A team of experienced doctors with expertise across different areas of women's healthcare.",
  },
  {
    icon: HeartPulse,
    title: "Comprehensive Care",
    description:
      "Coordinated medical care, from fertility and pregnancy to advanced surgical treatments.",
  },
  {
    icon: ShieldCheck,
    title: "Patient-Centred Approach",
    description:
      "Every patient receives personal attention, guidance and compassionate support.",
  },
];

const TeamCard = ({ member }) => {
  return (
    <article className="team-profile-card group">
      <div className="relative overflow-hidden rounded-t-[22px] bg-rose-50">
        <div className="absolute left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/90 text-sm font-semibold text-rose-800 shadow-sm">
          {member.number}
        </div>

        <img
          src={member.image}
          alt={member.name}
          loading="lazy"
          className="h-[290px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />

        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      <div className="px-5 pb-6 pt-5">
        <div className="mb-3 h-[3px] w-10 rounded-full bg-rose-700 transition-all duration-300 group-hover:w-16" />

        <h3 className="text-lg font-semibold leading-snug text-gray-900">
          {member.name}
        </h3>

        <p className="mt-2 min-h-[42px] text-xs leading-relaxed text-gray-500">
          {member.qualification}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-rose-100 pt-4">
          <span className="text-xs font-semibold text-rose-800">
            {member.designation}
          </span>
          <ArrowUpRight
            size={17}
            className="shrink-0 text-rose-700 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
      </div>
    </article>
  );
};

const OurTeam = () => {
  // Duplicate cards for seamless infinite scrolling
  const scrollingMembers = [...teamMembers, ...teamMembers];

  return (
    <>
      {/* <Navbar /> */}

      <main className="overflow-hidden bg-white text-gray-800">
        {/* ================= HERO SECTION ================= */}
        <section className="relative isolate overflow-hidden bg-[#fff7f8]">
          <div className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full bg-rose-200/40 blur-[90px]" />
          <div className="absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-pink-200/40 blur-[100px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-24">
            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-4 py-2 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-rose-700" />
                <span className="text-[11px] font-bold uppercase tracking-[2px] text-rose-800">
                  The People Behind Your Care
                </span>
              </div>

              <h1 className="max-w-2xl font-serif text-4xl font-bold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl lg:text-[60px]">
                Meet Our
                <span className="block text-rose-800">
                  Expert Medical Team
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-sm leading-8 text-gray-600 sm:text-base">
                Behind every successful journey is a team that cares. Meet
                our experienced doctors and dedicated healthcare professionals
                committed to providing compassionate, personalised and
                comprehensive medical care.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#our-team"
                  className="group inline-flex items-center gap-3 rounded-full bg-rose-800 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-rose-900/20 transition-all duration-300 hover:-translate-y-1 hover:bg-rose-900"
                >
                  Meet Our Team
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>

                <Link
                  to="/book-your-appointment"
                  className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-7 py-4 text-sm font-semibold text-rose-800 transition-all duration-300 hover:border-rose-800 hover:bg-rose-50"
                >
                  <CalendarDays size={17} />
                  Book Appointment
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-rose-200/70 pt-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-800">
                    <Users size={19} />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">Expert</p>
                    <p className="text-[11px] text-gray-500">Medical Team</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-800">
                    <Heart size={19} />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">Personal</p>
                    <p className="text-[11px] text-gray-500">Patient Care</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-800">
                    <Award size={19} />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">Trusted</p>
                    <p className="text-[11px] text-gray-500">Medical Expertise</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Image Composition */}
            <div className="relative mx-auto w-full max-w-[500px]">
              <div className="absolute -inset-5 rotate-3 rounded-[40px] bg-rose-200/50" />

              <div className="relative overflow-hidden rounded-[32px] border-[8px] border-white bg-rose-100 shadow-2xl shadow-rose-900/10">
                <img
                  src={DrVandanaPic}
                  alt="Dr. Vandana Bansal"
                  className="h-[430px] w-full object-cover object-top sm:h-[500px]"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-rose-950/90 via-rose-950/40 to-transparent px-7 pb-7 pt-24">
                  <p className="text-xs font-semibold uppercase tracking-[2px] text-rose-200">
                    Leadership & Expertise
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">
                    Dr. Vandana Bansal
                  </h2>
                  <p className="mt-2 text-sm text-white/85">
                    Senior Gynaecologist & Infertility Specialist
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-rose-100 bg-white p-4 shadow-xl sm:flex">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-rose-800">
                  <HeartPulse size={23} />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">
                    Care With Compassion
                  </p>
                  <p className="mt-1 text-[11px] text-gray-500">
                    Every Step of Your Journey
                  </p>
                </div>
              </div>

              <div className="absolute -right-4 top-10 hidden h-20 w-20 items-center justify-center rounded-full border-[6px] border-white bg-rose-800 text-white shadow-xl sm:flex">
                <Heart size={28} />
              </div>
            </div>
          </div>
        </section>

        {/* ================= TEAM INTRO ================= */}
        <section className="px-5 pb-10 pt-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-bold uppercase tracking-[3px] text-rose-800">
                OUR PEOPLE, OUR STRENGTH
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                The Experts Behind
                <span className="text-rose-800"> Your Care</span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-500 sm:text-base">
                Our multidisciplinary team brings together medical knowledge,
                clinical experience and a shared commitment to making every
                patient feel supported and cared for.
              </p>

              <div className="mx-auto mt-7 h-[3px] w-20 rounded-full bg-rose-700" />
            </div>
          </div>
        </section>

        {/* ================= TEAM CAROUSEL ================= */}
        <section
          id="our-team"
          className="relative overflow-hidden bg-[#881337] py-16 sm:py-20"
        >
          <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-40 -bottom-40 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative mx-auto mb-12 max-w-7xl px-5 text-center sm:px-8">
            <span className="text-xs font-bold uppercase tracking-[3px] text-rose-200">
              OUR SPECIALISTS
            </span>

            <h2 className="mt-4 font-serif text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Meet the People Who Care
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-rose-100/80 sm:text-base">
              A dedicated team of specialists and healthcare professionals
              working together for your health and well-being.
            </p>
          </div>

          <div className="team-marquee relative">
            <div className="team-marquee-track">
              {scrollingMembers.map((member, index) => (
                <div
                  key={`${member.number}-${index}`}
                  className="team-marquee-item"
                >
                  <TeamCard member={member} />
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-9 flex items-center justify-center gap-3 px-5 text-center">
            <span className="h-px w-10 bg-rose-300/40" />
            <p className="text-xs font-medium tracking-wide text-rose-100/80">
              Move your cursor over a profile to pause the carousel
            </p>
            <span className="h-px w-10 bg-rose-300/40" />
          </div>
        </section>

        {/* ================= WHY OUR TEAM ================= */}
        <section className="bg-white px-5 py-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <span className="text-xs font-bold uppercase tracking-[3px] text-rose-800">
                  THE DIFFERENCE WE MAKE
                </span>

                <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
                  More Than Medical Care,
                  <span className="block text-rose-800">
                    A Commitment to You.
                  </span>
                </h2>

                <p className="mt-6 text-sm leading-8 text-gray-500 sm:text-base">
                  We believe that good healthcare goes beyond treatment.
                  It is about listening, understanding and supporting every
                  individual through every stage of their healthcare journey.
                </p>

                <div className="mt-7 flex items-center gap-3 text-sm font-semibold text-rose-800">
                  <CheckCircle2 size={19} />
                  Compassion in every consultation
                </div>
                <div className="mt-4 flex items-center gap-3 text-sm font-semibold text-rose-800">
                  <CheckCircle2 size={19} />
                  Expertise across medical specialities
                </div>
                <div className="mt-4 flex items-center gap-3 text-sm font-semibold text-rose-800">
                  <CheckCircle2 size={19} />
                  Dedicated support at every step
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {highlights.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className={`rounded-3xl border border-rose-100 bg-[#fff8f9] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-xl hover:shadow-rose-900/5 ${
                        index === 2 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-800 text-white shadow-lg shadow-rose-900/15">
                        <Icon size={25} />
                      </div>

                      <h3 className="mt-6 text-lg font-bold text-gray-900">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-gray-500">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ================= CTA SECTION ================= */}
        <section className="relative overflow-hidden bg-[#fff3f5] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-rose-200/50 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-pink-200/40 blur-3xl" />

          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-gradient-to-br from-[#9f1239] via-[#881337] to-[#4c0519] px-7 py-12 shadow-2xl shadow-rose-900/15 sm:px-12 sm:py-16 lg:px-16">
            <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -right-8 -top-12 h-56 w-56 rounded-full border border-white/10" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[2px] text-rose-100">
                  <Heart size={13} />
                  We Are Here For You
                </span>

                <h2 className="mt-6 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                  Your Health Deserves
                  <span className="block text-rose-200">
                    The Right Care.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-8 text-rose-100/80 sm:text-base">
                  Take the first step towards better healthcare. Connect
                  with our experienced team and let us guide you with
                  personalised medical care.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    to="/book-your-appointment"
                    className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-rose-900 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-rose-50"
                  >
                    Book an Appointment
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                  <a
                    href="tel:+916390103002"
                    className="inline-flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10"
                  >
                    <Phone size={17} />
                    Call Us
                  </a>
                </div>
              </div>

              <div className="hidden h-40 w-40 items-center justify-center rounded-full border border-white/20 bg-white/10 lg:flex">
                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/20 bg-white/10">
                  <HeartPulse size={54} className="text-rose-100" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* <Footer /> */}

      {/* ================= CAROUSEL ANIMATION ================= */}
      <style>{`
        .team-marquee {
          width: 100%;
          overflow: hidden;
        }

        .team-marquee-track {
          display: flex;
          width: max-content;
          gap: 24px;
          animation: teamScroll 42s linear infinite;
          will-change: transform;
        }

        .team-marquee:hover .team-marquee-track {
          animation-play-state: paused;
        }

        .team-marquee-item {
          width: 290px;
          flex: 0 0 290px;
        }

        .team-profile-card {
          height: 100%;
          overflow: hidden;
          border: 1px solid rgba(136, 19, 55, 0.08);
          border-radius: 22px;
          background: #ffffff;
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.10);
          transition: box-shadow 300ms ease, border-color 300ms ease;
        }

        .team-profile-card:hover {
          border-color: rgba(190, 24, 93, 0.25);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.16);
        }

        @keyframes teamScroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(calc(-50% - 12px));
          }
        }

        @media (max-width: 640px) {
          .team-marquee-track {
            gap: 16px;
            animation-duration: 32s;
          }

          .team-marquee-item {
            width: 260px;
            flex-basis: 260px;
          }

          .team-profile-card img {
            height: 260px;
          }

          @keyframes teamScroll {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(calc(-50% - 8px));
            }
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .team-marquee-track {
            animation: none;
          }

          .team-profile-card,
          .team-profile-card img {
            transition: none;
          }
        }
      `}</style>
    </>
  );
};

export default OurTeam;
