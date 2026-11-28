
import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiHeart,
  FiActivity,
  FiUsers,
  // FiMicroscope,
  FiTrendingUp,
  FiShield,
} from "react-icons/fi";

const SuccessRate = () => {
  const successes = [
    {
      number: "01",
      title: "Age",
      icon: <FiCalendar />,
      data: "Age is one of the most significant factors affecting IVF outcomes. Generally, younger women have better chances of success, as egg quality and quantity tend to decline with increasing age.",
    },
    {
      number: "02",
      title: "Cause of Infertility",
      icon: <FiActivity />,
      data: "The underlying cause of infertility, whether related to the woman's reproductive system, the man's reproductive system, or both partners, can influence IVF outcomes.",
    },
    {
      number: "03",
      title: "Ovarian Reserve",
      icon: <FiHeart />,
      data: "The quality and quantity of a woman's eggs, commonly assessed through ovarian reserve tests, can influence the response to treatment and the chances of success.",
    },
    {
      number: "04",
      title: "Response to Ovarian Stimulation",
      icon: <FiTrendingUp />,
      data: "A woman's response to ovarian stimulation medications can influence the number of eggs retrieved. The treatment protocol is adjusted according to individual response.",
    },
    {
      number: "05",
      title: "Semen Quality",
      icon: <FiUsers />,
      data: "Sperm count, motility and morphology play an important role in fertilisation and embryo development. Male fertility factors are evaluated as part of the treatment plan.",
    },
    {
      number: "06",
      title: "Embryo Quality",
      icon: <FiActivity />,
      data: "Embryo development, morphology and developmental stage are important factors considered during IVF. Embryo quality can influence implantation and pregnancy outcomes.",
    },
    {
      number: "07",
      title: "Previous IVF Attempts",
      icon: <FiActivity />,
      data: "Previous IVF treatment history, including ovarian response, fertilisation, embryo development and implantation, can help specialists plan and individualise future treatment.",
    },
    {
      number: "08",
      title: "Lifestyle Factors",
      icon: <FiHeart />,
      data: "Smoking, alcohol consumption, obesity, nutrition, sleep and other lifestyle factors may influence reproductive health. Healthy lifestyle habits can support overall fertility care.",
    },
    {
      number: "09",
      title: "Reproductive Health Conditions",
      icon: <FiShield />,
      data: "Conditions such as endometriosis, polycystic ovary syndrome (PCOS), uterine abnormalities and other reproductive health concerns may affect treatment planning and outcomes.",
    },
    {
      number: "10",
      title: "Clinic and Laboratory Factors",
      icon: <FiShield/>,
      data: "The experience of the medical team, laboratory standards, embryology expertise, equipment and treatment protocols all contribute to the quality of IVF care.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          IVF Success Rate & Factors Affecting IVF | Arpit Test Tube Baby Centre
        </title>
        <meta
          name="description"
          content="Understand the factors that influence IVF success, including age, ovarian reserve, embryo quality, sperm health and individual fertility conditions at Arpit Test Tube Baby Centre, Prayagraj."
        />
        <meta
          name="keywords"
          content="IVF success rate, factors affecting IVF success, IVF treatment Prayagraj, fertility treatment, Arpit Test Tube Baby Centre"
        />
        <meta
          property="og:title"
          content="Understanding IVF Success Rates"
        />
        <meta
          property="og:description"
          content="Learn about the important factors that influence IVF treatment outcomes."
        />
      </Helmet>

      <main className="ivf-success-page overflow-hidden bg-white text-gray-700">

        {/* Hero Section */}
        <section className="relative bg-[#fff6f8] py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

              <div>
                <span className="inline-flex items-center gap-2 text-rose-800 text-xs md:text-sm uppercase tracking-widest font-semibold mb-5">
                  <span className="w-8 h-[2px] bg-rose-900"></span>
                  Understanding IVF Outcomes
                </span>

                <h1 className="font-asap text-4xl md:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight mb-6">
                  Understanding
                  <span className="block text-rose-800">
                    IVF Success Rates
                  </span>
                </h1>

                <p className="text-gray-600 text-base md:text-lg leading-8 mb-5">
                  Every fertility journey is different. IVF outcomes depend
                  on several medical, biological and individual factors.
                  Understanding these factors can help couples make informed
                  decisions about their treatment.
                </p>

                <p className="text-gray-600 text-sm md:text-base leading-7">
                  At Arpit Test Tube Baby Centre, we focus on individualised
                  fertility care, evidence-based treatment planning and
                  continuous improvement in reproductive technologies.
                </p>

                <div className="flex flex-wrap gap-3 mt-8">
                  <Link
                    to="/book-appointment"
                    className="inline-flex items-center gap-3 bg-rose-900 hover:bg-rose-900 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Book an Appointment
                    <FiArrowRight />
                  </Link>
                </div>
              </div>

              {/* Visual Panel */}
              <div className="relative">
                <div className="absolute -inset-3 bg-rose-200/50 rounded-[2rem] rotate-2"></div>

                <div className="relative min-h-[340px] md:min-h-[430px] bg-rose-800 rounded-[1.5rem] overflow-hidden flex flex-col justify-between p-7 md:p-10 text-white">
                  <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full border border-white/10"></div>
                  <div className="absolute -right-10 -top-10 w-52 h-52 rounded-full border border-white/10"></div>
                  <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-white/5"></div>

                  <div className="relative z-10">
                    <span className="text-rose-200 text-xs tracking-[0.2em] uppercase font-semibold">
                      Arpit Test Tube Baby Centre
                    </span>

                    <h2 className="font-asap text-3xl md:text-4xl font-bold mt-5 leading-tight">
                      27 Years of Experience in Fertility Care
                    </h2>

                    <p className="text-rose-100 mt-4 text-sm md:text-base leading-7 max-w-sm">
                      Supporting couples through their fertility journey
                      with experience, personalised care and advanced
                      reproductive technologies.
                    </p>
                  </div>

                  <div className="relative z-10 grid grid-cols-2 gap-3 mt-10">
                    <div className="bg-white/10 border border-white/15 rounded-xl p-4">
                      <FiHeart size={24} className="text-rose-200 mb-3" />
                      <p className="font-semibold text-sm">Personalised Care</p>
                      <p className="text-rose-100 text-xs mt-1">
                        Individual treatment planning
                      </p>
                    </div>

                    <div className="bg-white/10 border border-white/15 rounded-xl p-4">
                      <FiHeart size={24} className="text-rose-200 mb-3" />
                      <p className="font-semibold text-sm">Advanced Technology</p>
                      <p className="text-rose-100 text-xs mt-1">
                        Modern fertility procedures
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="max-w-5xl mx-auto px-5 md:px-8 py-14 md:py-16 text-center">
          <span className="text-rose-800 text-xs md:text-sm font-semibold uppercase tracking-[0.2em]">
            Know What Matters
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-5">
            Factors That Influence IVF Success
          </h2>

          <p className="text-gray-600 leading-8 text-sm md:text-base max-w-3xl mx-auto">
            IVF success is not determined by a single factor. A combination
            of age, reproductive health, egg and sperm quality, embryo
            development and clinical care can influence treatment outcomes.
          </p>
        </section>

        {/* Factors Grid */}
        <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16 md:pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {successes.map((item) => (
              <article
                key={item.number}
                className="group bg-white border border-gray-100 rounded-2xl p-6 md:p-7 shadow-[0_5px_25px_rgba(0,0,0,0.04)] hover:border-rose-200 hover:shadow-[0_12px_35px_rgba(157,23,77,0.09)] transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-rose-50 text-rose-800 flex items-center justify-center text-xl group-hover:bg-rose-800 group-hover:text-white transition-colors">
                    {item.icon}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-bold text-rose-800 tracking-widest">
                        {item.number}
                      </span>
                      <div className="h-px flex-1 bg-gray-100"></div>
                    </div>

                    <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-rose-800 transition-colors mb-3">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 text-sm md:text-base leading-7">
                      {item.data}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Important Information */}
        <section className="bg-[#fff6f8] py-14 md:py-16">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6 md:gap-8 items-start">
              <div className="w-14 h-14 rounded-2xl bg-rose-800 text-white flex items-center justify-center text-2xl">
                <FiCheckCircle />
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Is IVF Success the Same for Everyone?
                </h2>

                <p className="text-gray-600 leading-8 mb-4">
                  No. IVF success rates vary from one individual and couple
                  to another. Age, diagnosis, treatment history, embryo
                  development and other clinical factors all play a role.
                </p>

                <p className="text-gray-600 leading-8">
                  A fertility specialist can assess your medical history
                  and investigations to discuss realistic expectations
                  and the most suitable treatment approach for you.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gray-100 py-14 md:py-16">
          <div className="max-w-4xl mx-auto px-5 text-center">
            <span className="text-rose-800 text-xs md:text-sm uppercase tracking-[0.2em] font-semibold">
              Your Journey Matters
            </span>

            <h2 className="text-whi text-3xl md:text-4xl font-bold mt-4 mb-5">
              Every Fertility Journey Deserves Individual Attention
            </h2>

            <p className="text-rose100 text-sm md:text-base leading-8 max-w-2xl mx-auto">
              Understanding your fertility health is the first step
              towards making informed decisions. Consult a fertility
              specialist to understand your options and treatment plan.
            </p>

            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-3 mt-8 bg-white text-rose-800 hover:bg-rose-50 px-7 py-3 rounded-lg font-bold transition-colors"
            >
              Book an Appointment
              <FiArrowRight />
            </Link>
          </div>
        </section>

      </main>
    </>
  );
};

export default SuccessRate;
