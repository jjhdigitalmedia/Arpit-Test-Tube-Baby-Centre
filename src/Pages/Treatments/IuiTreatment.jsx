
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import lab0 from "../../assets/lab0.png";

const IuiTreatment = () => {
  const benefits = [
    {
      icon: "♡",
      title: "Unexplained Infertility",
      description:
        "IUI may be considered for couples experiencing unexplained infertility when initial fertility investigations are reassuring and the fallopian tubes are open.",
    },
    {
      icon: "◉",
      title: "Mild Male Factor Infertility",
      description:
        "Couples with mildly reduced sperm count or motility may benefit from IUI after appropriate sperm evaluation and processing.",
    },
    {
      icon: "✧",
      title: "Cervical Factor Infertility",
      description:
        "IUI bypasses the cervix by placing prepared sperm directly into the uterus, which may help in selected cases involving cervical mucus-related difficulties.",
    },
    {
      icon: "◌",
      title: "Ovulation Disorders",
      description:
        "For women with ovulation difficulties, IUI may be combined with carefully monitored ovulation induction treatment.",
    },
    {
      icon: "♡",
      title: "Donor Sperm Treatment",
      description:
        "IUI can be performed using appropriately screened and prepared donor sperm when recommended by the fertility specialist.",
    },
    {
      icon: "✚",
      title: "Selected Fertility Cases",
      description:
        "IUI may be an option for couples with suitable fertility findings who are looking for a less invasive assisted conception treatment.",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: "◉",
      title: "Initial Fertility Evaluation",
      description:
        "Both partners undergo an appropriate fertility assessment. This may include medical history, hormonal tests, ultrasound examination and semen analysis to determine whether IUI is suitable.",
    },
    {
      number: "02",
      icon: "✧",
      title: "Ovulation Monitoring",
      description:
        "Ultrasound scans and, when required, hormonal blood tests are used to monitor follicular development and identify the appropriate time for insemination.",
    },
    {
      number: "03",
      icon: "♡",
      title: "Ovulation Induction",
      description:
        "Fertility medications may be prescribed when needed to support follicular development and ovulation. The treatment is individualized and monitored to reduce the risk of multiple pregnancy.",
    },
    {
      number: "04",
      icon: "◌",
      title: "Sperm Preparation",
      description:
        "A semen sample is processed in the laboratory using sperm washing techniques to separate suitable, motile sperm from seminal fluid and other components.",
    },
    {
      number: "05",
      icon: "✚",
      title: "Insemination Procedure",
      description:
        "The prepared sperm sample is gently placed inside the uterus using a thin, flexible catheter. The procedure generally takes only a few minutes and does not require surgery.",
    },
    {
      number: "06",
      icon: "♡",
      title: "Pregnancy Testing & Follow-up",
      description:
        "After insemination, the patient follows the specialist's advice regarding medications and follow-up. A pregnancy test is generally advised around two weeks after the procedure.",
    },
  ];

  const advantages = [
    "A simple and minimally invasive fertility treatment.",
    "Does not generally require surgery or anaesthesia.",
    "Places prepared sperm directly inside the uterus.",
    "Can be combined with monitored ovulation induction when appropriate.",
    "Usually more affordable than IVF treatment.",
    "Can be performed as an outpatient procedure.",
    "Offers an additional treatment option for selected infertility conditions.",
  ];

  const limitations = [
    "Success rates are generally lower than those of IVF, although outcomes vary by individual circumstances.",
    "May require more than one treatment cycle.",
    "Not suitable for women with both fallopian tubes blocked.",
    "May not be effective in severe male factor infertility.",
    "Ovarian stimulation can increase the risk of multiple pregnancy.",
    "There is a small risk of infection or mild discomfort following insemination.",
    "Age and underlying fertility conditions can significantly influence outcomes.",
  ];

  const faqs = [
    {
      question: "What is IUI treatment?",
      answer:
        "IUI stands for Intrauterine Insemination. It is a fertility treatment in which specially processed sperm is placed directly into the uterus around the time of ovulation to bring sperm closer to the egg.",
    },
    {
      question: "Who is suitable for IUI treatment?",
      answer:
        "IUI may be recommended for couples with unexplained infertility, mild male factor infertility, certain cervical factors or selected ovulation-related problems. At least one functioning fallopian tube is generally necessary.",
    },
    {
      question: "Is IUI a painful procedure?",
      answer:
        "IUI is generally a simple and well-tolerated procedure. Most women experience little or no discomfort, although some may notice mild cramping during or shortly after insemination.",
    },
    {
      question: "How long does the IUI procedure take?",
      answer:
        "The actual insemination generally takes only a few minutes. However, the complete treatment cycle involves ovulation monitoring, sperm preparation and follow-up appointments.",
    },
    {
      question: "What is the success rate of IUI?",
      answer:
        "IUI success varies depending on the woman's age, fertility diagnosis, sperm quality, ovarian response and other individual factors. Your fertility specialist can discuss a realistic estimate after evaluating both partners.",
    },
    {
      question: "How many IUI cycles may be needed?",
      answer:
        "Some couples may conceive in the first cycle, while others may require multiple attempts. The number of cycles recommended depends on age, diagnosis, previous treatment response and other fertility factors.",
    },
    {
      question: "What is the difference between IUI and IVF?",
      answer:
        "In IUI, prepared sperm is placed inside the uterus and fertilization takes place naturally inside the body. In IVF, eggs are collected and fertilized with sperm in a laboratory before an embryo is transferred into the uterus.",
    },
    {
      question: "When can I take a pregnancy test after IUI?",
      answer:
        "A pregnancy test is generally recommended around 14 days after insemination. Testing too early may produce misleading results, particularly if an ovulation trigger injection has been used.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          IUI Treatment in Prayagraj | Intrauterine Insemination | Arpit Test Tube Baby Centre
        </title>

        <meta
          name="description"
          content="Get personalized IUI treatment at Arpit Test Tube Baby Centre, Prayagraj. Learn about Intrauterine Insemination, ovulation monitoring, sperm washing, procedure, benefits and fertility treatment options."
        />

        <meta
          name="keywords"
          content="IUI Treatment Prayagraj, Intrauterine Insemination, IUI Centre Prayagraj, Fertility Treatment, Infertility Treatment, Sperm Washing, Ovulation Induction, Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:title"
          content="IUI Treatment in Prayagraj | Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:description"
          content="Explore IUI fertility treatment, ovulation monitoring and intrauterine insemination at Arpit Test Tube Baby Centre, Prayagraj."
        />

        <meta property="og:type" content="website" />
      </Helmet>

      <main className="overflow-hidden bg-white text-gray-700">

        {/* HERO SECTION */}

        <section className="relative bg-gradient-to-br from-rose-50 via-white to-pink-50">

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 md:px-10 md:py-20 lg:grid-cols-2">

            <div className="relative z-10">

              <span className="inline-flex items-center gap-2 rounded-full border border-rose-100 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-rose-800 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-rose-700" />
                Fertility & Assisted Reproduction
              </span>

              <h1 className="mt-6 font-serif text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
                IUI Treatment
                <span className="mt-2 block text-rose-800">
                  Intrauterine Insemination
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
                Intrauterine Insemination (IUI) is a minimally
                invasive fertility treatment in which specially
                processed sperm is placed directly into the uterus
                around the time of ovulation to improve the
                opportunity for fertilization.
              </p>

              <p className="mt-4 max-w-xl text-base leading-8 text-gray-600">
                At Arpit Test Tube Baby Centre, Prayagraj,
                fertility evaluation and individualized treatment
                planning help determine whether IUI is an
                appropriate option for your parenthood journey.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-3 rounded-full bg-rose-800 px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-rose-900"
                >
                  Book an Appointment
                  <span>→</span>
                </Link>

              </div>

              <div className="mt-10 flex flex-wrap gap-7 border-t border-rose-100 pt-7">

                {[
                  ["01", "Fertility Assessment"],
                  ["02", "Ovulation Monitoring"],
                  ["03", "Sperm Preparation"],
                ].map(([number, label]) => (
                  <div key={number}>
                    <span className="text-2xl font-bold text-rose-800">
                      {number}
                    </span>
                    <p className="mt-1 text-xs font-semibold text-gray-700">
                      {label}
                    </p>
                  </div>
                ))}

              </div>

            </div>

            <div className="relative">

              <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-rose-200/50 blur-3xl" />

              <div className="relative overflow-hidden rounded-[35px] border-[10px] border-white shadow-2xl">

                <img
                  src={lab0}
                  alt="Fertility treatment and IUI laboratory at Arpit Test Tube Baby Centre"
                  className="h-[350px] w-full object-cover sm:h-[430px] lg:h-[500px]"
                  loading="eager"
                />

              </div>

              <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-rose-100 bg-white p-5 shadow-xl sm:left-10 sm:right-10">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-100 text-2xl text-rose-800">
                    ♡
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900">
                      A Simpler Approach to Fertility Care
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Personalized treatment for your fertility needs.
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* WHAT IS IUI */}

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
              Understanding IUI
            </span>

            <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
              What is Intrauterine Insemination?
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-rose-800" />

            <p className="mt-7 text-base leading-8 text-gray-600">
              Intrauterine Insemination (IUI) is a fertility
              treatment that involves collecting and processing
              a semen sample to select suitable motile sperm.
              These prepared sperm are then gently introduced
              directly into the uterus using a thin, flexible
              catheter around the time of ovulation.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
              By placing prepared sperm closer to the fallopian
              tubes, IUI helps reduce the distance sperm must
              travel to reach the egg. Fertilization still takes
              place naturally inside the body.
            </p>

          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {[
              {
                icon: "01",
                title: "Ovulation Monitoring",
                description:
                  "Monitoring follicular development helps identify the appropriate timing for insemination.",
              },
              {
                icon: "02",
                title: "Sperm Washing",
                description:
                  "Laboratory processing separates suitable motile sperm from seminal fluid and other components.",
              },
              {
                icon: "03",
                title: "Intrauterine Insemination",
                description:
                  "Prepared sperm is gently placed inside the uterus through a thin, flexible catheter.",
              },
            ].map((item) => (

              <div
                key={item.icon}
                className="group rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-rose-200 hover:shadow-xl"
              >

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 font-serif text-2xl font-bold text-rose-800 transition-colors group-hover:bg-rose-800 group-hover:text-white">
                  {item.icon}
                </div>

                <h3 className="mt-6 text-lg font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {item.description}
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
                Is IUI Right for You?
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
                Who Can Benefit from IUI Treatment?
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                IUI may be recommended for couples experiencing
                certain fertility challenges. Suitability depends
                on the findings of an individual fertility
                evaluation.
              </p>

            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {benefits.map((item, index) => (

                <div
                  key={index}
                  className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >

                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-100 text-2xl font-bold text-rose-800">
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
              Step-by-Step IUI Procedure
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              IUI treatment involves carefully planned stages
              to identify the appropriate time for insemination
              and prepare sperm for the procedure.
            </p>

          </div>

          <div className="relative mt-14">

            <div className="absolute bottom-10 left-8 top-10 hidden w-[2px] bg-rose-100 md:block" />

            <div className="space-y-7">

              {steps.map((step) => (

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

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* ADVANTAGES & LIMITATIONS */}

        <section className="bg-rose-50/60 py-20">

          <div className="mx-auto grid max-w-7xl gap-8 px-5 md:px-10 lg:grid-cols-2">

            <div className="rounded-3xl border border-green-100 bg-white p-7 shadow-sm md:p-10">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-50 text-2xl text-green-700">
                  ✓
                </div>

                <h2 className="font-serif text-2xl font-bold text-gray-900">
                  Advantages of IUI
                </h2>

              </div>

              <p className="mt-5 text-sm leading-7 text-gray-600">
                IUI is often considered an initial assisted
                fertility treatment because it is comparatively
                simple and less invasive than IVF.
              </p>

              <ul className="mt-7 space-y-5">

                {advantages.map((item, index) => (

                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm leading-7 text-gray-700"
                  >
                    <span className="mt-1 shrink-0 font-bold text-green-600">
                      ✓
                    </span>
                    {item}
                  </li>

                ))}

              </ul>

            </div>

            <div className="rounded-3xl border border-orange-100 bg-white p-7 shadow-sm md:p-10">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-2xl text-orange-600">
                  !
                </div>

                <h2 className="font-serif text-2xl font-bold text-gray-900">
                  Limitations & Considerations
                </h2>

              </div>

              <p className="mt-5 text-sm leading-7 text-gray-600">
                Although IUI is a useful treatment option for
                selected couples, it may not be suitable for
                every type of infertility.
              </p>

              <ul className="mt-7 space-y-5">

                {limitations.map((item, index) => (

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

        {/* OVULATION AND SPERM PREPARATION */}

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>

              <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
                Important Treatment Stages
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
                The Importance of Ovulation Monitoring & Sperm Preparation
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600">
                Appropriate timing is an important part of IUI
                treatment. Ultrasound monitoring helps assess
                follicular growth and determine when ovulation
                is likely to occur.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                Along with ovulation monitoring, sperm washing
                is performed in the laboratory to separate
                suitable motile sperm from seminal fluid and
                other unwanted components.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                These steps help the fertility team plan the
                insemination procedure at an appropriate time
                based on the patient's treatment cycle.
              </p>

            </div>

            <div className="rounded-3xl bg-gradient-to-br from-rose-800 to-rose-950 p-8 text-white shadow-xl md:p-12">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                ♡
              </div>

              <h3 className="mt-7 font-serif text-3xl font-bold">
                Carefully Timed Fertility Treatment
              </h3>

              <p className="mt-5 text-sm leading-8 text-rose-100">
                Successful IUI treatment planning involves
                assessing ovulation, sperm parameters and
                individual reproductive health factors.
              </p>

              <div className="mt-8 space-y-5 border-t border-white/20 pt-6">

                <div className="flex items-center gap-3">
                  <span className="text-xl text-rose-200">✓</span>
                  <span className="text-sm font-medium">
                    Ultrasound-Based Follicular Monitoring
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xl text-rose-200">✓</span>
                  <span className="text-sm font-medium">
                    Appropriate Ovulation Timing
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xl text-rose-200">✓</span>
                  <span className="text-sm font-medium">
                    Laboratory Sperm Preparation
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xl text-rose-200">✓</span>
                  <span className="text-sm font-medium">
                    Individualized Treatment Planning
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
                IUI Outcomes
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
                Understanding IUI Success Rates
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600">
                The success of IUI treatment varies from one
                couple to another. Factors such as the woman's
                age, ovarian reserve, sperm quality, tubal health
                and the underlying cause of infertility play
                an important role.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                The number of mature follicles, response to
                ovulation medications and the quality of
                processed sperm may also influence treatment
                outcomes.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                Your fertility specialist can provide a more
                realistic estimate of the chances of success
                after evaluating both partners and reviewing
                previous treatment history.
              </p>

            </div>

            <div className="rounded-3xl bg-gradient-to-br from-rose-800 to-rose-950 p-8 text-white shadow-xl md:p-12">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                ♡
              </div>

              <h3 className="mt-7 font-serif text-3xl font-bold">
                Every Fertility Journey Is Different
              </h3>

              <p className="mt-5 text-sm leading-8 text-rose-100">
                An individualized fertility assessment helps
                determine whether IUI is the right approach
                and what outcomes may reasonably be expected.
              </p>

              <div className="mt-8 border-t border-white/20 pt-6">

                <p className="text-sm font-semibold">
                  Personalized Fertility Evaluation
                </p>

                <p className="mt-2 text-xs leading-6 text-rose-200">
                  Treatment recommendations are based on
                  individual medical findings.
                </p>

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
              Frequently Asked Questions About IUI
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              Find answers to common questions about
              intrauterine insemination and fertility treatment.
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

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-50 text-xl text-rose-800 transition-transform group-open:rotate-45">
                    +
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
              ♡
            </div>

            <h2 className="mt-6 font-serif text-3xl font-bold text-white md:text-4xl">
              Take the First Step Towards Parenthood
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-rose-100 md:text-base">
              Every couple's fertility journey is unique.
              Get an appropriate fertility evaluation and
              explore whether IUI treatment is suitable for
              your individual needs.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">

              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-rose-900 transition-all hover:bg-rose-50"
              >
                Book Your Appointment
                <span>→</span>
              </Link>

            </div>

          </div>

        </section>

        {/* DISCLAIMER */}

        <div className="mx-auto max-w-7xl px-5 py-6 md:px-10">

          <p className="text-center text-xs leading-6 text-gray-500">
            Disclaimer: The information provided on this page
            is for educational purposes only and should not be
            considered medical advice. IUI treatment and its
            outcomes vary according to individual medical
            conditions. Please consult a qualified fertility
            specialist for personalized guidance.
          </p>

        </div>

      </main>
    </>
  );
};

export default IuiTreatment;
