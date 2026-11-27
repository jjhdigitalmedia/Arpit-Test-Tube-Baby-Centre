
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
  FaShieldAlt,
  FaSearch,
  FaVial,
} from "react-icons/fa";

import {
  MdOutlineHealthAndSafety,
  MdOutlineScience,
  MdOutlineMedicalServices,
} from "react-icons/md";

const IcsiTreatment = () => {

  const benefits = [
    {
      icon: <FaMicroscope />,
      title: "Severe Male Infertility",
      description:
        "ICSI may be recommended when sperm count, motility or morphology is significantly reduced and conventional IVF may not be suitable.",
    },
    {
      icon: <FaVial />,
      title: "Low Sperm Count",
      description:
        "ICSI allows an embryologist to inject a single selected sperm into an egg, making it useful in certain cases involving very low sperm numbers.",
    },
    {
      icon: <FaSearch />,
      title: "Poor Sperm Motility",
      description:
        "ICSI may help couples when sperm movement is significantly reduced and natural fertilization in the laboratory is challenging.",
    },
    {
      icon: <FaHeartbeat />,
      title: "Previous Fertilization Failure",
      description:
        "ICSI may be considered when fertilization has failed or been unexpectedly low during a previous conventional IVF cycle.",
    },
    {
      icon: <FaDna />,
      title: "Surgically Retrieved Sperm",
      description:
        "ICSI can be used with sperm retrieved through procedures such as TESA or MESA in selected cases of male infertility.",
    },
    {
      icon: <FaFlask />,
      title: "Selected IVF Cases",
      description:
        "ICSI may be recommended based on the couple's fertility history, sperm parameters and laboratory findings.",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: <FaSyringe />,
      title: "Ovarian Stimulation",
      description:
        "The female partner receives prescribed fertility medications to stimulate the ovaries to develop multiple eggs. Ultrasound scans and, when necessary, blood tests are used to monitor the response.",
    },
    {
      number: "02",
      icon: <FaMicroscope />,
      title: "Egg Retrieval",
      description:
        "Mature eggs are collected from the ovaries through a carefully performed procedure, generally under sedation or anaesthesia.",
    },
    {
      number: "03",
      icon: <FaVial />,
      title: "Sperm Preparation",
      description:
        "A semen sample is collected and processed in the laboratory to identify suitable sperm. Surgically retrieved sperm may be used when clinically indicated.",
    },
    {
      number: "04",
      icon: <FaSearch />,
      title: "Spindle View Technology",
      description:
        "When available and clinically appropriate, polarized light imaging can help visualize the egg's meiotic spindle. This allows the embryologist to assess its position and orientation before injection.",
    },
    {
      number: "05",
      icon: <FaSyringe />,
      title: "Intracytoplasmic Sperm Injection",
      description:
        "Using specialized micromanipulation equipment, a single selected sperm is carefully injected into the cytoplasm of a mature egg.",
    },
    {
      number: "06",
      icon: <FaBaby />,
      title: "Embryo Culture & Transfer",
      description:
        "The injected eggs are assessed for fertilization. Resulting embryos are monitored during development, and a suitable embryo may be transferred into the uterus or cryopreserved.",
    },
  ];

  const advantages = [
    "Helps overcome certain sperm-related fertilization difficulties.",
    "Allows fertilization using a single selected sperm for each mature egg.",
    "Can be useful when sperm numbers are very low.",
    "May be used with surgically retrieved sperm in selected cases.",
    "Can be considered after previous failed or low fertilization with conventional IVF.",
    "Spindle visualization can assist the embryologist in assessing egg spindle position during micromanipulation.",
  ];

  const considerations = [
    "Requires specialized laboratory equipment and trained embryologists.",
    "The injection process carries a small risk of damaging the egg.",
    "Not every injected egg will fertilize or develop into a suitable embryo.",
    "ICSI does not guarantee embryo implantation or pregnancy.",
    "Treatment costs may be higher than conventional IVF.",
    "The procedure does not eliminate all genetic or chromosomal risks.",
  ];

  const faqs = [
    {
      question: "What is ICSI treatment?",
      answer:
        "ICSI stands for Intracytoplasmic Sperm Injection. It is an advanced laboratory technique used as part of IVF in which a single selected sperm is injected directly into the cytoplasm of a mature egg using specialized micromanipulation equipment.",
    },
    {
      question: "What is the difference between IVF and ICSI?",
      answer:
        "In conventional IVF, eggs and sperm are placed together in a laboratory dish and fertilization occurs without direct sperm injection. In ICSI, a single sperm is injected directly into each selected mature egg. Both techniques are used as part of assisted reproduction.",
    },
    {
      question: "What is Spindle View Technology in ICSI?",
      answer:
        "Spindle View uses polarized light imaging to visualize the meiotic spindle inside a mature egg. This helps the embryologist assess its position and orientation before performing the sperm injection. It is an additional laboratory assessment and does not guarantee improved pregnancy outcomes.",
    },
    {
      question: "Who may need ICSI treatment?",
      answer:
        "ICSI may be recommended for couples with severe male factor infertility, very low sperm count, poor sperm motility, surgically retrieved sperm or previous failed fertilization during conventional IVF. The fertility specialist decides based on individual findings.",
    },
    {
      question: "Is ICSI painful?",
      answer:
        "ICSI itself is performed in the embryology laboratory and is not a procedure performed inside the woman's body. The egg retrieval stage is generally performed under sedation or anaesthesia. Some temporary discomfort may occur during ovarian stimulation and after egg retrieval.",
    },
    {
      question: "Does ICSI guarantee pregnancy?",
      answer:
        "No. ICSI helps with the fertilization process in selected cases, but successful fertilization does not always result in embryo development, implantation or pregnancy. Outcomes depend on several individual fertility factors.",
    },
    {
      question: "Can ICSI be performed using TESA or MESA sperm?",
      answer:
        "Yes. In selected cases of male infertility, sperm retrieved through procedures such as TESA or MESA may be used for ICSI, depending on sperm availability and clinical assessment.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          ICSI Treatment in Prayagraj | Spindle View | Arpit Test Tube Baby Centre
        </title>

        <meta
          name="description"
          content="Explore advanced ICSI treatment with Spindle View technology at Arpit Test Tube Baby Centre, Prayagraj. Learn about sperm injection, fertility assessment and the ICSI procedure."
        />

        <meta
          name="keywords"
          content="ICSI treatment Prayagraj, ICSI with Spindle View, Intracytoplasmic Sperm Injection, Male Infertility Treatment, IVF ICSI Centre Prayagraj, Fertility Treatment"
        />

        <link
          rel="canonical"
          href="https://drarpitbansal.in/treatments/icsi"
        />

        <meta
          property="og:title"
          content="ICSI Treatment with Spindle View | Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:description"
          content="Understand ICSI treatment, advanced micromanipulation and Spindle View technology for selected fertility cases."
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
                ICSI Treatment
                <span className="mt-2 block text-rose-800">
                  Intracytoplasmic Sperm Injection
                </span>
              </h1>

              <p className="mb-7 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
                ICSI is an advanced assisted reproductive technique
                used as part of IVF treatment. It involves injecting
                a single selected sperm directly into a mature egg
                using specialized micromanipulation technology.
              </p>

              <p className="mb-7 max-w-xl text-base leading-8 text-gray-600">
                With Spindle View technology, embryologists can
                visualize the egg's meiotic spindle to assess its
                position before performing the injection.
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
                  <FaMicroscope className="mb-2 text-2xl text-rose-800" />
                  <p className="text-sm font-semibold text-gray-800">
                    Micromanipulation
                  </p>
                </div>

                <div>
                  <FaFlask className="mb-2 text-2xl text-rose-800" />
                  <p className="text-sm font-semibold text-gray-800">
                    Embryology Laboratory
                  </p>
                </div>

                <div>
                  <FaDna className="mb-2 text-2xl text-rose-800" />
                  <p className="text-sm font-semibold text-gray-800">
                    Advanced Fertility Care
                  </p>
                </div>

              </div>

            </div>

            <div className="relative">

              <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-rose-200/50 blur-3xl" />

              <div className="relative overflow-hidden rounded-[35px] border-[10px] border-white shadow-2xl">

                <img
                  src={lab0}
                  alt="Advanced IVF and ICSI embryology laboratory at Arpit Test Tube Baby Centre"
                  className="h-[350px] w-full object-cover sm:h-[430px] lg:h-[500px]"
                  loading="eager"
                />

              </div>

              <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-rose-100 bg-white p-5 shadow-xl sm:left-10 sm:right-10">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-100 text-2xl text-rose-800">
                    <FaMicroscope />
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Precision in Every Step
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Specialized laboratory-based fertility treatment.
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* WHAT IS ICSI */}

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
              Understanding ICSI
            </span>

            <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
              What is ICSI with Spindle View?
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-rose-800" />

            <p className="mt-7 text-base leading-8 text-gray-600">
              Intracytoplasmic Sperm Injection (ICSI) is a specialized
              laboratory technique used during IVF treatment. Instead
              of allowing sperm to fertilize an egg naturally in a
              laboratory dish, an embryologist carefully injects
              one selected sperm directly into the egg.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
              Spindle View technology uses polarized light imaging
              to visualize the meiotic spindle inside the mature egg.
              This helps the embryologist understand the spindle's
              position and orientation before performing the injection.
            </p>

          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {[
              {
                icon: <FaSearch />,
                title: "Spindle Visualization",
                desc: "Helps visualize the meiotic spindle in a mature egg using specialized imaging technology.",
              },
              {
                icon: <FaMicroscope />,
                title: "Precise Injection",
                desc: "A single selected sperm is injected directly into the egg using micromanipulation equipment.",
              },
              {
                icon: <FaFlask />,
                title: "Embryo Development",
                desc: "Fertilization and subsequent embryo development are monitored in the laboratory.",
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
                Is ICSI Right for You?
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
                Who Can Benefit from ICSI Treatment?
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                ICSI may be recommended for couples experiencing
                certain sperm-related fertility difficulties or
                previous fertilization problems during IVF.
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
              Step-by-Step ICSI Procedure
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              ICSI is performed through a series of carefully
              coordinated medical and laboratory procedures.
              Each stage is monitored by the fertility and
              embryology team.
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

        {/* ADVANTAGES & CONSIDERATIONS */}

        <section className="bg-rose-50/60 py-20">

          <div className="mx-auto grid max-w-7xl gap-8 px-5 md:px-10 lg:grid-cols-2">

            {/* ADVANTAGES */}

            <div className="rounded-3xl border border-green-100 bg-white p-7 shadow-sm md:p-10">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-50 text-2xl text-green-700">
                  <FaCheckCircle />
                </div>

                <h2 className="font-serif text-2xl font-bold text-gray-900">
                  Advantages of ICSI
                </h2>

              </div>

              <p className="mt-5 text-sm leading-7 text-gray-600">
                ICSI offers an important treatment option for couples
                facing certain fertilization challenges, particularly
                those associated with male factor infertility.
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
                While ICSI can help with certain fertilization
                challenges, it is important to understand its
                limitations and possible risks.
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

        {/* SPINDLE VIEW TECHNOLOGY */}

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">

          <div className="grid items-center gap-10 lg:grid-cols-2">

            <div>

              <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
                Advanced Micromanipulation
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
                Understanding Spindle View Technology
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600">
                The meiotic spindle is a specialized structure
                inside a mature egg that plays an important role
                in chromosome separation during cell division.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                Spindle View technology uses polarized light
                microscopy to visualize the spindle without
                physically staining or removing it.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                By observing its position, the embryologist can
                assess the egg's orientation before performing
                the ICSI procedure. This is an additional
                assessment tool and does not guarantee
                fertilization or pregnancy.
              </p>

            </div>

            <div className="rounded-3xl bg-gradient-to-br from-rose-800 to-rose-950 p-8 text-white shadow-xl md:p-12">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                <FaMicroscope />
              </div>

              <h3 className="mt-7 font-serif text-3xl font-bold">
                Precision-Based Laboratory Assessment
              </h3>

              <p className="mt-5 text-sm leading-8 text-rose-100">
                Combining specialized micromanipulation with
                appropriate imaging techniques helps the
                embryology team assess the egg before sperm
                injection.
              </p>

              <div className="mt-8 space-y-5 border-t border-white/20 pt-6">

                <div className="flex items-center gap-3">
                  <FaSearch className="text-xl text-rose-200" />
                  <span className="text-sm font-medium">
                    Meiotic Spindle Visualization
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <FaMicroscope className="text-xl text-rose-200" />
                  <span className="text-sm font-medium">
                    Specialized Micromanipulation
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <FaFlask className="text-xl text-rose-200" />
                  <span className="text-sm font-medium">
                    Embryology Laboratory Assessment
                  </span>
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* SUCCESS RATE */}

        <section className="bg-gray-50 py-20">

          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:px-10 lg:grid-cols-2">

            <div>

              <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
                ICSI Outcomes
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
                Understanding ICSI Success Rates
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600">
                ICSI success depends on several factors, including
                the woman's age, egg quality, sperm quality,
                embryo development and the underlying cause
                of infertility.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                Fertilization rates and pregnancy rates are
                different measures. Successful sperm injection
                does not necessarily mean that an embryo will
                develop normally or result in pregnancy.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                Spindle View is an additional laboratory
                visualization technique. Its use should not
                be interpreted as a guarantee of higher
                pregnancy success.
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
                Every Fertility Journey Is Unique
              </h3>

              <p className="mt-5 text-sm leading-8 text-rose-100">
                An individualized fertility evaluation helps
                determine whether ICSI is appropriate and
                what treatment outcomes may reasonably
                be expected in each case.
              </p>

              <div className="mt-8 border-t border-white/20 pt-6">

                <div className="flex items-center gap-3">
                  <FaUserMd className="text-2xl text-rose-200" />

                  <p className="text-sm font-semibold">
                    Personalized Fertility Consultation
                  </p>
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* FAQ */}

        <section className="mx-auto max-w-4xl px-5 py-20 md:px-10">

          <div className="mb-12 text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
              Patient Information
            </span>

            <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
              Frequently Asked Questions About ICSI
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              Find answers to common questions about ICSI,
              Spindle View and advanced fertility treatment.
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

        </section>

        {/* FINAL CTA */}

        <section className="bg-gradient-to-r from-rose-900 to-rose-800 px-5 py-16 md:px-10">

          <div className="mx-auto max-w-5xl text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15 text-3xl text-white">
              <MdOutlineMedicalServices />
            </div>

            <h2 className="mt-6 font-serif text-3xl font-bold text-white md:text-4xl">
              Explore Advanced Fertility Treatment Options
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-rose-100 md:text-base">
              Understanding your fertility condition is the first
              step towards choosing the right treatment. Consult
              our fertility team to learn whether ICSI is suitable
              for your individual needs.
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

        {/* DISCLAIMER */}

        <div className="mx-auto max-w-7xl px-5 py-6 md:px-10">

          <p className="text-center text-xs leading-6 text-gray-500">
            Disclaimer: The information provided on this page is
            for educational purposes only and should not be
            considered medical advice. ICSI treatment and its
            outcomes vary according to individual medical
            conditions. Please consult a qualified fertility
            specialist for personalized guidance.
          </p>

        </div>

      </main>
    </>
  );
};

export default IcsiTreatment;
