
import { useState } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import {
  GiVideoConference,
  GiPodiumWinner,
} from "react-icons/gi";
import { GrWorkshop } from "react-icons/gr";
import { FaLocationArrow } from "react-icons/fa";
import { MdCardMembership } from "react-icons/md";
import { LiaAwardSolid } from "react-icons/lia";
import {
  AiOutlineGlobal,
  AiOutlineProfile,
} from "react-icons/ai";
import {
  FaUserDoctor,
  FaBullseye,
  FaFlask,
  FaChevronRight,
} from "react-icons/fa6";
import { Helmet } from "react-helmet";
import AboutDrVandanaBansal from "./AboutDrVandanaBansal";
import PhotoDrVandana from '../../assets/PhotoDrVandana.jpeg'

const OurFounders = () => {
  const [data, setData] = useState("introduction");

  const navigation = [
    {
      title: "Introduction",
      value: "introduction",
      icon: FaUserDoctor,
    },
    {
      title: "Profile",
      value: "profile",
      icon: AiOutlineProfile,
    },
    {
      title: "Objectives",
      value: "objectives",
      icon: FaBullseye,
    },
    {
      title: "Researches",
      value: "research",
      icon: AiOutlineGlobal,
    },
    {
      title: "Major Achievements",
      value: "achievements",
      icon: GiPodiumWinner,
    },
    {
      title: "Awards",
      value: "awards",
      icon: LiaAwardSolid,
    },
    {
      title: "Membership",
      value: "membership",
      icon: MdCardMembership,
    },
    {
      title: "National Conference",
      value: "nationalconference",
      icon: GiVideoConference,
    },
    {
      title: "International Conference",
      value: "internationalconference",
      icon: GiVideoConference,
    },
    {
      title: "Workshops",
      value: "workshop",
      icon: GrWorkshop,
    },
    {
      title: "Other Achievements",
      value: "otherachievements",
      icon: GiPodiumWinner,
    },
    {
      title: "International Visits",
      value: "visits",
      icon: FaLocationArrow,
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          About Dr. Vandana Bansal | Arpit Test Tube Baby Centre Prayagraj
        </title>
        <meta
          name="description"
          content="Know more about Dr. Vandana Bansal, Senior Gynaecologist and IVF specialist at Arpit Test Tube Baby Centre, Prayagraj."
        />
        <meta
          name="keywords"
          content="Dr Vandana Bansal, Gynecologist Prayagraj, IVF Specialist, Arpit Test Tube Baby Centre"
        />
        <meta
          property="og:title"
          content="About Dr. Vandana Bansal"
        />
        <meta
          property="og:description"
          content="Learn about Dr. Vandana Bansal's professional profile, achievements, awards and experience."
        />
      </Helmet>

      <main className="bg-[#f8f7f8] min-h-screen pb-16">

        {/* Profile Section */}
        <section className="pt-8 md:pt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">

            <div className="relative overflow-hidden bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-100">

              <div className="h-2 bg-rose-800 w-full" />

              <div className="grid md:grid-cols-[300px_1fr] lg:grid-cols-[340px_1fr] items-center">

                {/* Profile Image */}
                <div className="p-6 md:p-8 flex justify-center">
                  <div className="relative w-full max-w-[260px]">
                    <div className="absolute -inset-2 rounded-2xl bg-rose-800 rotate-3" />

                    <img
                      src={PhotoDrVandana}
                      alt="Dr. Vandana Bansal - Senior Gynaecologist and IVF Specialist"
                      className="relative w-full aspect-[4/5] object-cover object-top rounded-2xl shadow-lg"
                    />

                    <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 text-center shadow-sm">
                      <p className="text-rose-800 font-semibold text-sm">
                        Senior Gynaecologist
                      </p>
                      <p className="text-gray-500 text-xs mt-0.5">
                        IVF & Infertility Specialist
                      </p>
                    </div>
                  </div>
                </div>

                {/* Profile Information */}
                <div className="px-6 pb-7 md:py-9 md:pl-4 md:pr-10 text-cente md:text-left">

                  <span className="inline-flex items-center gap-2 text-rose-800 bg-rose-50 border border-rose-100 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                    <FaUserDoctor />
                    Meet Our Founder
                  </span>

                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-3 font-serif">
                    Dr. Vandana Bansal
                  </h1>

                  <p className="text-rose-800 font-medium text-sm md:text-base mb-5">
                    MBBS, DGO, MS, D.Phil (Gold Medalist), FCGP
                  </p>

                  <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-5">
                    {[
                      "Senior Gynaecologist",
                      "Infertility & IVF Expert",
                      "Laparoscopic Surgeon",
                    ].map((item) => (
                      <span
                        key={item}
                        className="text-xs md:text-sm bg-gray-50 border border-gray-200 text-gray-700 rounded-full px-3 py-2"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <p className="text-gray-600 text-sm md:text-[15px] leading-7 text-justify mb-6">
                    Dr. Vandana Bansal is a renowned Senior Gynaecologist
                    and Obstetrician of Uttar Pradesh, with extensive
                    experience in women's healthcare, infertility and
                    advanced laparoscopic and hysteroscopic surgery.
                    She is the Director of Jeevan Jyoti Hospital and
                    Arpit Test Tube Baby Centre, Prayagraj.
                  </p>

                  {/* Social Links */}
                  <div className="flex items-center justify-center md:justify-start gap-3">

                    {[
                      {
                        icon: FaInstagram,
                        link: "https://www.instagram.com/drvandanabansal_gynaecologist/",
                        label: "Instagram",
                      },
                      {
                        icon: FaFacebook,
                        link: "https://www.facebook.com/vandana.bansal.33",
                        label: "Facebook",
                      },
                      {
                        icon: FaYoutube,
                        link: "https://www.youtube.com/@DrVandanaBansal",
                        label: "YouTube",
                      },
                      {
                        icon: FaLinkedinIn,
                        link: "https://www.linkedin.com/in/dr-vandana-bansal-5916279b/",
                        label: "LinkedIn",
                      },
                    ].map((social) => (
                      <a
                        key={social.label}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-rose-50 text-rose-800 hover:bg-rose-800 hover:text-white transition-all duration-300"
                      >
                        <social.icon size={17} />
                      </a>
                    ))}

                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Profile Details Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 md:mt-12">

          <div className="mb-7">
            <span className="text-rose-800 text-xs font-semibold uppercase tracking-[3px]">
              Explore Her Journey
            </span>

            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mt-2 font-serif">
              Professional Profile & Achievements
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Explore professional experience, accomplishments,
              recognitions and contributions.
            </p>
          </div>

          <div className="grid lg:grid-cols-[280px_1fr] gap-6 lg:gap-8 items-start">

            {/* Sidebar Navigation */}
            <aside className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden lg:sticky lg:top-24">

              <div className="px-5 py-4 bg-rose-800 text-white">
                <h3 className="font-semibold text-base">
                  Explore Profile
                </h3>
                <p className="text-rose-100 text-xs mt-1">
                  Select a section to learn more
                </p>
              </div>

              <nav className="flex lg:flex-col overflow-x-auto lg:overflow-visible p-2 gap-1 scrollbar-hide">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const isActive = data === item.value;

                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setData(item.value)}
                      aria-current={isActive ? "page" : undefined}
                      className={`group flex-shrink-0 lg:flex-shrink w-auto lg:w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? "bg-rose-50 text-rose-800 border border-rose-100"
                          : "text-gray-600 hover:bg-gray-50 hover:text-rose-800 border border-transparent"
                      }`}
                    >
                      <span className="flex items-center gap-3 whitespace-nowrap">
                        <Icon
                          className={`text-lg flex-shrink-0 ${
                            isActive
                              ? "text-rose-800"
                              : "text-gray-400 group-hover:text-rose-700"
                          }`}
                        />
                        {item.title}
                      </span>

                      <FaChevronRight
                        className={`hidden lg:block text-xs transition-transform ${
                          isActive
                            ? "text-rose-800"
                            : "text-gray-300"
                        }`}
                      />
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Dynamic Content */}
            <div className="min-w-0 bg-white border border-gray-100 rounded-2xl shadow-sm p-4 sm:p-6 md:p-8 min-h-[400px]">

              <div className="flex items-center gap-3 mb-6 pb-5 border-b border-gray-100">
                <div className="w-11 h-11 rounded-xl bg-rose-50 flex items-center justify-center text-rose-800">
                  {(() => {
                    const activeItem = navigation.find(
                      (item) => item.value === data
                    );
                    const ActiveIcon = activeItem?.icon || FaUserDoctor;
                    return <ActiveIcon size={21} />;
                  })()}
                </div>

                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900">
                    {navigation.find(
                      (item) => item.value === data
                    )?.title || "Introduction"}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    Dr. Vandana Bansal
                  </p>
                </div>
              </div>

              <div className="w-full">
                <AboutDrVandanaBansal data={data} />
              </div>

            </div>
          </div>
        </section>

      </main>
    </>
  );
};

export default OurFounders;
