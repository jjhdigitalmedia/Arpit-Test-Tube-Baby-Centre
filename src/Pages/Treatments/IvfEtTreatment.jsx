
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

import lab0 from "../../assets/lab0.png";

import {
  FaMicroscope,
  FaHeartbeat,
  FaBaby,
  FaCheckCircle,
  FaArrowRight,
  FaFlask,
  FaDna,
  FaSyringe,
  FaRegClock,
  FaUserMd,
  FaSnowflake,
  FaShieldAlt,
} from "react-icons/fa";

import {
  MdOutlineHealthAndSafety,
  MdOutlineScience,
  MdOutlineMedicalServices,
} from "react-icons/md";

const IvfEtTreatment = () => {
  const benefits = [
    {
      icon: <FaHeartbeat />,
      title: "Blocked Fallopian Tubes",
      description:
        "IVF can help couples conceive when the fallopian tubes are blocked or damaged, as fertilization takes place outside the body.",
    },
    {
      icon: <FaMicroscope />,
      title: "Male Factor Infertility",
      description:
        "IVF, sometimes combined with ICSI, may help couples facing certain sperm-related fertility challenges.",
    },
    {
      icon: <FaRegClock />,
      title: "Unexplained Infertility",
      description:
        "IVF may be considered when the cause of infertility remains unexplained after appropriate investigations.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Endometriosis",
      description:
        "For some women with endometriosis-related infertility, IVF may offer an effective treatment option.",
    },
    {
      icon: <FaDna />,
      title: "Genetic Concerns",
      description:
        "IVF combined with appropriate genetic testing may help in selected cases where there is a risk of certain inherited conditions.",
    },
    {
      icon: <FaBaby />,
      title: "Previous Treatment Failure",
      description:
        "IVF may be considered for couples who have not achieved pregnancy through other fertility treatments.",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: <FaSyringe />,
      title: "Ovarian Stimulation",
      description:
        "Fertility medications are prescribed to stimulate the ovaries to develop multiple eggs. The response is monitored through ultrasound scans and, when needed, blood tests.",
    },
    {
      number: "02",
      icon: <FaMicroscope />,
      title: "Egg Retrieval",
      description:
        "Mature eggs are collected from the ovaries through a carefully performed procedure under appropriate sedation or anaesthesia.",
    },
    {
      number: "03",
      icon: <FaFlask />,
      title: "Fertilization",
      description:
        "The collected eggs are combined with sperm in the embryology laboratory. Depending on the clinical situation, conventional IVF or ICSI may be used.",
    },
    {
      number: "04",
      icon: <MdOutlineScience />,
      title: "Embryo Culture",
      description:
        "The developing embryos are carefully monitored in the laboratory to assess their development and suitability for transfer.",
    },
    {
      number: "05",
      icon: <FaBaby />,
      title: "Embryo Transfer",
      description:
        "A selected embryo is transferred into the uterus through a thin catheter. A pregnancy test is advised at the appropriate time after transfer.",
    },
  ];

  const advantages = [
    "Provides a treatment option for several types of infertility.",
    "Can help in cases involving tubal blockage and certain male fertility problems.",
    "Allows the use of donor eggs or donor sperm in appropriate cases.",
    "Embryos can be frozen for potential future use when clinically suitable.",
    "May be combined with genetic testing in selected situations.",
  ];

  const considerations = [
    "IVF can involve significant financial costs, and more than one cycle may sometimes be needed.",
    "Hormonal medications and repeated monitoring appointments are part of the treatment process.",
    "The treatment may involve emotional and physical stress.",
    "Ovarian stimulation can carry risks such as ovarian hyperstimulation syndrome (OHSS).",
    "Pregnancy with multiple embryos can increase the risk of multiple pregnancy and related complications.",
  ];

  const faqs = [
    {
      question: "What is IVF-ET treatment?",
      answer:
        "IVF-ET stands for In Vitro Fertilization and Embryo Transfer. In this treatment, eggs are fertilized with sperm in a laboratory, and a selected embryo is transferred into the uterus.",
    },
    {
      question: "Who should consider IVF treatment?",
      answer:
        "IVF may be recommended for women with blocked fallopian tubes, couples experiencing certain male fertility problems, unexplained infertility, endometriosis-related infertility, or those who have not achieved pregnancy through other treatments. A fertility specialist evaluates each couple before recommending IVF.",
    },
    {
      question: "How long does an IVF cycle take?",
      answer:
        "An IVF cycle commonly takes around 3 to 6 weeks from the beginning of ovarian stimulation to embryo transfer, although the duration varies depending on the treatment protocol and whether a fresh or frozen embryo transfer is planned.",
    },
    {
      question: "Is IVF treatment painful?",
      answer:
        "Most stages of IVF are manageable. Egg retrieval is generally performed under sedation or anaesthesia. Some women may experience temporary discomfort, bloating or mild cramps during treatment.",
    },
    {
      question: "What is the success rate of IVF?",
      answer:
        "IVF success depends on several factors, including the woman's age, egg and embryo quality, cause of infertility, medical history and treatment approach. Your fertility specialist can explain the expected outcomes based on your individual circumstances.",
    },
    {
      question: "Can frozen embryos be used in the future?",
      answer:
        "Yes. Suitable embryos can be cryopreserved and stored for future use. Frozen embryo transfer may be planned according to the woman's medical condition and treatment requirements.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          IVF-ET Treatment in Prayagraj | Arpit Test Tube Baby Centre
        </title>

        <meta
          name="description"
          content="Learn about IVF-ET treatment at Arpit Test Tube Baby Centre, Prayagraj. Explore IVF procedures, egg retrieval, fertilization, embryo transfer and fertility care."
        />

        <meta
          name="keywords"
          content="IVF treatment Prayagraj, IVF ET, Embryo Transfer, IVF Centre Prayagraj, Test Tube Baby Centre, Infertility Treatment, IVF Specialist"
        />

        <link
          rel="canonical"
          href="https://drarpitbansal.in/treatments/ivf-et"
        />

        <meta
          property="og:title"
          content="IVF-ET Treatment | Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:description"
          content="Understand the IVF and Embryo Transfer process, treatment stages and fertility care options."
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          property="og:image"
          content="https://drarpitbansal.in/"
        />
      </Helmet>

      <main className="bg-white text-gray-700">

        {/* HERO SECTION */}

        <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-pink-50">

          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-2 lg:gap-16">

            <div className="relative z-10">

              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-rose-100 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-rose-800 shadow-sm">
                <FaMicroscope />
                Advanced Fertility Treatment
              </span>

              <h1 className="mb-6 font-serif text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
                IVF-ET
                <span className="block text-rose-800">
                  In Vitro Fertilization & Embryo Transfer
                </span>
              </h1>

              <p className="mb-7 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
                IVF is an advanced fertility treatment that helps couples
                facing difficulties in conceiving naturally. It involves
                fertilizing eggs with sperm in a specialized laboratory
                and transferring a selected embryo into the uterus.
              </p>

              <div className="flex flex-wrap gap-4">

                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-3 rounded-full bg-rose-800 px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-rose-900"
                >
                  Book an Appointment
                  <FaArrowRight />
                </Link>

                <a
                  href="tel:7705910037"
                  className="inline-flex items-center gap-2 rounded-full border border-rose-800 bg-white px-7 py-3.5 text-sm font-semibold text-rose-800 transition-all hover:bg-rose-50"
                >
                  Contact Us
                </a>

              </div>

              <div className="mt-9 flex flex-wrap gap-6 border-t border-rose-100 pt-6">

                <div>
                  <FaFlask className="mb-2 text-2xl text-rose-800" />
                  <p className="text-sm font-semibold text-gray-800">
                    Advanced Laboratory
                  </p>
                </div>

                <div>
                  <FaUserMd className="mb-2 text-2xl text-rose-800" />
                  <p className="text-sm font-semibold text-gray-800">
                    Expert Medical Care
                  </p>
                </div>

                <div>
                  <FaHeartbeat className="mb-2 text-2xl text-rose-800" />
                  <p className="text-sm font-semibold text-gray-800">
                    Personalized Treatment
                  </p>
                </div>

              </div>

            </div>

            <div className="relative">

              <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-rose-200/50 blur-3xl" />

              <div className="relative overflow-hidden rounded-[35px] border-[10px] border-white shadow-2xl">

                <img
                  src={lab0}
                  alt="IVF laboratory and fertility treatment facilities at Arpit Test Tube Baby Centre"
                  className="h-[350px] w-full object-cover sm:h-[430px] lg:h-[500px]"
                  loading="eager"
                />

              </div>

              <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-rose-100 bg-white p-5 shadow-xl sm:left-10 sm:right-10">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-100 text-2xl text-rose-800">
                    <FaBaby />
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Your Parenthood Journey
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Expert guidance at every step of fertility care.
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* WHAT IS IVF */}

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
              Understanding IVF
            </span>

            <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
              What is IVF-ET Treatment?
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-rose-800" />

            <p className="mt-7 text-base leading-8 text-gray-600">
              In Vitro Fertilization (IVF) is an assisted reproductive
              technology in which eggs are collected from a woman's ovaries
              and fertilized with sperm outside the body in a laboratory.
              The resulting embryos are monitored during development.
              A suitable embryo is then transferred into the uterus
              with the aim of achieving pregnancy.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
              IVF treatment is planned individually according to the
              couple's fertility condition, medical history and
              reproductive goals.
            </p>

          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {[
              {
                icon: <FaSyringe />,
                title: "Egg Collection",
                desc: "Mature eggs are collected from the ovaries.",
              },
              {
                icon: <FaFlask />,
                title: "Laboratory Fertilization",
                desc: "Eggs and sperm are brought together in the embryology laboratory.",
              },
              {
                icon: <FaBaby />,
                title: "Embryo Transfer",
                desc: "A selected embryo is transferred into the uterus.",
              },
            ].map((item, index) => (

              <div
                key={index}
                className="group rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-rose-200 hover:shadow-xl"
              >

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-3xl text-rose-800 transition-colors group-hover:bg-rose-800 group-hover:text-white">
                  {item.icon}
                </div>

                <h3 className="mt-6 text-lg font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {item.desc}
                </p>

              </div>

            ))}

          </div>

        </section>

        {/* WHO CAN BENEFIT */}

        <section className="bg-gray-50 py-20">

          <div className="mx-auto max-w-7xl px-5 md:px-10">

            <div className="mx-auto max-w-3xl text-center">

              <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
                Is IVF Right for You?
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
                Who Can Benefit from IVF Treatment?
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                IVF may be recommended for couples experiencing different
                fertility challenges. A detailed evaluation helps determine
                whether IVF is an appropriate treatment option.
              </p>

            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {benefits.map((item, index) => (

                <div
                  key={index}
                  className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >

                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100 text-2xl text-rose-800">
                    {item.icon}
                  </div>

                  <h3 className="mb-3 text-lg font-bold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* PROCEDURE */}

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
              The Treatment Journey
            </span>

            <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
              Step-by-Step IVF Procedure
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              IVF involves a series of carefully planned stages.
              Each stage is monitored by the fertility and embryology
              team to ensure appropriate care throughout the process.
            </p>

          </div>

          <div className="relative mt-14">

            <div className="absolute bottom-10 left-8 top-10 hidden w-[2px] bg-rose-100 md:block" />

            <div className="space-y-7">

              {steps.map((step, index) => (

                <div
                  key={step.number}
                  className="relative flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-rose-200 hover:shadow-lg md:flex-row md:items-center md:gap-8 md:p-8"
                >

                  <div className="relative z-10 flex shrink-0 items-center gap-4 md:w-52">

                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-rose-800 text-2xl text-white shadow-md">
                      {step.icon}
                    </div>

                    <span className="font-serif text-3xl font-bold text-rose-200">
                      {step.number}
                    </span>

                  </div>

                  <div className="flex-1">

                    <h3 className="text-xl font-bold text-gray-900">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {step.description}
                    </p>

                  </div>

                  {index !== steps.length - 1 && (
                    <div className="hidden text-rose-200 md:block">
                      <FaArrowRight className="text-xl" />
                    </div>
                  )}

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* ADVANTAGES AND CONSIDERATIONS */}

        <section className="bg-rose-50/60 py-20">

          <div className="mx-auto grid max-w-7xl gap-8 px-5 md:px-10 lg:grid-cols-2">

            {/* ADVANTAGES */}

            <div className="rounded-3xl border border-green-100 bg-white p-7 shadow-sm md:p-10">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-50 text-2xl text-green-700">
                  <FaCheckCircle />
                </div>

                <h2 className="font-serif text-2xl font-bold text-gray-900">
                  Advantages of IVF
                </h2>

              </div>

              <p className="mt-5 text-sm leading-7 text-gray-600">
                IVF offers several possibilities for couples experiencing
                infertility and has helped make parenthood possible in
                many different clinical situations.
              </p>

              <ul className="mt-7 space-y-5">

                {advantages.map((item, index) => (

                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm leading-7 text-gray-700"
                  >
                    <FaCheckCircle className="mt-1 shrink-0 text-green-600" />
                    {item}
                  </li>

                ))}

              </ul>

            </div>

            {/* CONSIDERATIONS */}

            <div className="rounded-3xl border border-orange-100 bg-white p-7 shadow-sm md:p-10">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-2xl text-orange-600">
                  <MdOutlineHealthAndSafety />
                </div>

                <h2 className="font-serif text-2xl font-bold text-gray-900">
                  Limitations & Considerations
                </h2>

              </div>

              <p className="mt-5 text-sm leading-7 text-gray-600">
                Although IVF is an established fertility treatment,
                it is important to understand its possible challenges
                and risks before beginning treatment.
              </p>

              <ul className="mt-7 space-y-5">

                {considerations.map((item, index) => (

                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm leading-7 text-gray-700"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                    {item}
                  </li>

                ))}

              </ul>

            </div>

          </div>

        </section>

        {/* SUCCESS RATE */}

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">

          <div className="grid items-center gap-10 lg:grid-cols-2">

            <div>

              <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
                IVF Outcomes
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
                Understanding IVF Success Rates
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600">
                IVF success rates vary from person to person. Factors
                such as the woman's age, ovarian reserve, egg quality,
                embryo development, underlying fertility condition and
                medical history can influence treatment outcomes.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                The number of embryos transferred and whether a fresh
                or frozen embryo transfer is planned may also influence
                the treatment approach.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                A personalized consultation and appropriate investigations
                can help you understand your individual chances of
                achieving pregnancy through IVF.
              </p>

              <Link
                to="/book-appointment"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-rose-800 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-rose-900"
              >
                Consult Our Fertility Team
                <FaArrowRight />
              </Link>

            </div>

            <div className="rounded-3xl bg-gradient-to-br from-rose-800 to-rose-950 p-8 text-white shadow-xl md:p-12">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                <FaHeartbeat />
              </div>

              <h3 className="mt-7 font-serif text-3xl font-bold">
                Every Journey Is Different
              </h3>

              <p className="mt-5 text-sm leading-8 text-rose-100">
                There is no single success rate that applies to every
                individual or couple. Understanding your fertility
                condition is an important first step towards choosing
                the right treatment.
              </p>

              <div className="mt-8 border-t border-white/20 pt-6">

                <div className="flex items-center gap-3">
                  <FaUserMd className="text-2xl text-rose-200" />

                  <p className="text-sm font-semibold">
                    Individualized Fertility Assessment
                  </p>
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* FAQ */}

        <section className="bg-gray-50 py-20">

          <div className="mx-auto max-w-4xl px-5 md:px-10">

            <div className="mb-12 text-center">

              <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
                Patient Information
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
                Frequently Asked Questions About IVF
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-600">
                Answers to common questions about IVF and embryo transfer.
              </p>

            </div>

            <div className="space-y-4">

              {faqs.map((faq, index) => (

                <details
                  key={index}
                  className="group rounded-xl border border-gray-200 bg-white p-5 shadow-sm open:border-rose-200 open:shadow-md"
                >

                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-gray-800">

                    {faq.question}

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-800 transition-transform group-open:rotate-45">
                      {/* <PlusIcon className="h-5 w-5" /> */}
                    </span>

                  </summary>

                  <p className="mt-4 border-t border-gray-100 pt-4 text-sm leading-8 text-gray-600">
                    {faq.answer}
                  </p>

                </details>

              ))}

            </div>

          </div>

        </section>

        {/* FINAL CTA */}

        <section className="bg-gradient-to-r from-rose-900 to-rose-800 px-5 py-16 md:px-10">

          <div className="mx-auto max-w-5xl text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-3xl text-white">
              <MdOutlineMedicalServices />
            </div>

            <h2 className="mt-6 font-serif text-3xl font-bold text-white md:text-4xl">
              Take the First Step Towards Parenthood
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-rose-100 md:text-base">
              Every fertility journey is unique. Get the right guidance,
              understand your treatment options and take an informed
              step towards your dream of parenthood.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">

              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-rose-900 transition-all hover:bg-rose-50"
              >
                Book Your Appointment
                <FaArrowRight />
              </Link>

              <a
                href="tel:7705910037"
                className="rounded-full border border-white/60 px-8 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/10"
              >
                Call +91 7705910037
              </a>

            </div>

          </div>

        </section>

        {/* MEDICAL DISCLAIMER */}

        <div className="mx-auto max-w-7xl px-5 py-6 md:px-10">

          <p className="text-center text-xs leading-6 text-gray-500">
            Disclaimer: The information provided on this page is for
            educational purposes only and should not be considered
            medical advice. IVF treatment plans and outcomes vary
            according to individual medical conditions. Please consult
            a qualified fertility specialist for personalized guidance.
          </p>

        </div>

      </main>
    </>
  );
};

export default IvfEtTreatment;
