
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import lab0 from "../../assets/lab0.png";

const OvulationInduction = () => {
  const benefits = [
    {
      icon: "♡",
      title: "Irregular Ovulation",
      description:
        "Women who experience irregular or infrequent ovulation may benefit from medications that help stimulate the development and release of an egg.",
    },
    {
      icon: "✧",
      title: "Polycystic Ovary Syndrome (PCOS)",
      description:
        "Women with PCOS who experience difficulty ovulating may benefit from individualized ovulation induction treatment under medical supervision.",
    },
    {
      icon: "◉",
      title: "Anovulation",
      description:
        "Women who do not regularly release an egg during their menstrual cycle may be evaluated for ovulation induction.",
    },
    {
      icon: "♡",
      title: "Unexplained Infertility",
      description:
        "In selected couples, ovarian stimulation may be combined with timed intercourse or IUI depending on the fertility assessment.",
    },
    {
      icon: "✚",
      title: "IUI Treatment Cycles",
      description:
        "Ovulation induction can help develop one or more mature follicles to coordinate insemination with the appropriate ovulation timing.",
    },
    {
      icon: "◌",
      title: "Ovulation-Related Fertility Problems",
      description:
        "Women with certain hormonal or ovulatory conditions may benefit from a carefully monitored treatment plan.",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: "♡",
      title: "Initial Fertility Evaluation",
      description:
        "The fertility specialist reviews menstrual history, medical conditions and previous treatment. Depending on individual needs, hormonal blood tests, ultrasound examination and other fertility investigations may be recommended.",
    },
    {
      number: "02",
      icon: "✧",
      title: "Ovulation Induction Medication",
      description:
        "Oral medications or injectable gonadotropins may be prescribed to stimulate follicular development. The choice of medication and dosage depends on the patient's diagnosis and ovarian response.",
    },
    {
      number: "03",
      icon: "◉",
      title: "Follicle Monitoring",
      description:
        "Serial ultrasound examinations are performed to assess the number and growth of ovarian follicles and monitor the endometrial lining. Hormonal blood tests may also be used when indicated.",
    },
    {
      number: "04",
      icon: "✚",
      title: "Ovulation Trigger Injection",
      description:
        "When the follicle development is appropriate, a trigger injection may be recommended to help complete the final maturation of the egg and coordinate ovulation timing.",
    },
    {
      number: "05",
      icon: "♡",
      title: "Timed Intercourse or IUI",
      description:
        "Based on the treatment plan, couples may be advised to have intercourse during the fertile window or undergo IUI at the appropriate time.",
    },
    {
      number: "06",
      icon: "◌",
      title: "Follow-up and Pregnancy Testing",
      description:
        "After the treatment cycle, follow-up is planned according to the specialist's advice. A pregnancy test is generally recommended at the appropriate time to assess the outcome.",
    },
  ];

  const advantages = [
    "Helps stimulate ovulation in women who do not ovulate regularly.",
    "May improve the opportunity for conception in selected fertility conditions.",
    "Can be combined with timed intercourse or IUI.",
    "Allows doctors to monitor follicular development through ultrasound.",
    "Treatment can be individualized according to ovarian response.",
    "May help women with PCOS-related ovulatory infertility.",
    "Provides a less invasive treatment option before considering more advanced fertility procedures in suitable cases.",
  ];

  const limitations = [
    "Medications may cause side effects such as bloating, headaches, breast tenderness or mood changes.",
    "There is a risk of multiple pregnancy, particularly when multiple follicles develop.",
    "Ovarian hyperstimulation syndrome (OHSS) can occur, especially with injectable medications.",
    "Treatment may require repeated ultrasound scans and follow-up visits.",
    "Some women may not respond adequately to the prescribed medication.",
    "The treatment does not guarantee fertilization or pregnancy.",
    "The risk of complications depends on the medication, dosage and individual ovarian response.",
  ];

  const faqs = [
    {
      question: "What is ovulation induction?",
      answer:
        "Ovulation induction is a fertility treatment that uses medications to stimulate the ovaries to develop and release an egg. It is commonly recommended for women who experience irregular ovulation or do not ovulate regularly.",
    },
    {
      question: "Who needs ovulation induction treatment?",
      answer:
        "It may be recommended for women with PCOS-related ovulation problems, irregular menstrual cycles, anovulation or selected infertility conditions. A fertility evaluation is necessary before starting treatment.",
    },
    {
      question: "What is follicle monitoring?",
      answer:
        "Follicle monitoring involves ultrasound examinations to assess the growth and development of ovarian follicles. It helps the fertility specialist determine the appropriate timing for ovulation and plan further treatment.",
    },
    {
      question: "What is the purpose of a trigger injection?",
      answer:
        "A trigger injection is sometimes used when a follicle has reached an appropriate stage of development. It helps complete the final maturation process and allows the specialist to plan the timing of intercourse or IUI.",
    },
    {
      question: "Can ovulation induction help women with PCOS?",
      answer:
        "Yes. Ovulation induction is commonly used for women with PCOS who experience anovulation or irregular ovulation and are trying to conceive. The treatment and medication are selected according to individual medical findings.",
    },
    {
      question: "Can ovulation induction be combined with IUI?",
      answer:
        "Yes. Ovulation induction may be combined with IUI in selected cases. Follicular development is monitored and insemination is planned around the expected time of ovulation.",
    },
    {
      question: "How many days does follicle monitoring take?",
      answer:
        "The duration varies according to the menstrual cycle, medication used and ovarian response. Several ultrasound examinations may be required to monitor follicular growth and determine the appropriate timing.",
    },
    {
      question: "Does ovulation induction guarantee pregnancy?",
      answer:
        "No. Ovulation induction helps support egg development and ovulation, but pregnancy also depends on factors such as age, egg quality, sperm health, fallopian tube function and other reproductive conditions.",
    },
    {
      question: "What are the risks of ovulation induction?",
      answer:
        "Possible risks include multiple pregnancy, ovarian hyperstimulation syndrome and medication-related side effects. Regular monitoring helps the specialist assess ovarian response and manage potential risks.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Ovulation Induction & Follicle Monitoring in Prayagraj | Arpit Test Tube Baby Centre
        </title>

        <meta
          name="description"
          content="Explore ovulation induction with follicle monitoring at Arpit Test Tube Baby Centre, Prayagraj. Personalized fertility treatment for PCOS, irregular ovulation and ovulation-related infertility with ultrasound monitoring."
        />

        <meta
          name="keywords"
          content="Ovulation Induction Prayagraj, Follicle Monitoring, PCOS Fertility Treatment, Ovulation Treatment, Irregular Periods and Infertility, Fertility Specialist Prayagraj, IUI Treatment, Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:title"
          content="Ovulation Induction with Follicle Monitoring | Prayagraj"
        />

        <meta
          property="og:description"
          content="Learn about ovulation induction, follicle tracking and personalized fertility treatment at Arpit Test Tube Baby Centre, Prayagraj."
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
                Fertility & Ovulation Care
              </span>

              <h1 className="mt-6 font-serif text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
                Ovulation Induction
                <span className="mt-3 block text-rose-800">
                  With Follicle Monitoring
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
                Ovulation induction is a fertility treatment
                that uses medications to stimulate egg
                development and support ovulation in women
                experiencing irregular or absent ovulation.
              </p>

              <p className="mt-4 max-w-xl text-base leading-8 text-gray-600">
                At Arpit Test Tube Baby Centre, Prayagraj,
                individualized treatment planning and
                ultrasound-guided follicle monitoring help
                determine the appropriate timing for
                conception through timed intercourse or IUI.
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
                  ["01", "Ovulation Support"],
                  ["02", "Follicle Tracking"],
                  ["03", "Timed Conception"],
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
                  alt="Fertility treatment and follicle monitoring at Arpit Test Tube Baby Centre"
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
                      Personalized Ovulation Care
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Monitored fertility treatment based on individual needs.
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* WHAT IS OVULATION INDUCTION */}

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">

          <div className="mx-auto max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
              Understanding The Treatment
            </span>

            <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
              What is Ovulation Induction?
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-rose-800" />

            <p className="mt-7 text-base leading-8 text-gray-600">
              Ovulation induction is a medical treatment
              designed to stimulate the ovaries to develop
              and release an egg. It is particularly useful
              for women who experience irregular ovulation
              or do not ovulate regularly.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
              Fertility medications help support follicular
              development, while ultrasound-based follicle
              monitoring allows the specialist to observe
              ovarian response and determine the appropriate
              timing for ovulation.
            </p>

          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {[
              {
                number: "01",
                title: "Ovarian Stimulation",
                description:
                  "Medications help stimulate ovarian follicles and support egg development.",
              },
              {
                number: "02",
                title: "Follicle Monitoring",
                description:
                  "Ultrasound examinations track follicular growth and assess the ovarian response.",
              },
              {
                number: "03",
                title: "Ovulation Timing",
                description:
                  "The specialist plans timed intercourse or IUI according to follicular development.",
              },
            ].map((item) => (

              <div
                key={item.number}
                className="group rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-rose-200 hover:shadow-xl"
              >

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 font-serif text-2xl font-bold text-rose-800 transition-colors group-hover:bg-rose-800 group-hover:text-white">
                  {item.number}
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
                Treatment Eligibility
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
                Who Can Benefit from Ovulation Induction?
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                Ovulation induction may be recommended for
                women experiencing different types of
                ovulation-related fertility challenges.
                Treatment suitability depends on individual
                medical evaluation.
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
              Step-by-Step Ovulation Induction Procedure
            </h2>

            <p className="mt-5 leading-8 text-gray-600">
              Each treatment cycle is planned according to
              the patient's ovarian response, medical history
              and fertility requirements.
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

        {/* IMPORTANCE OF FOLLICLE MONITORING */}

        <section className="bg-rose-50/60 py-20">

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-10 lg:grid-cols-2">

            <div>

              <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
                Ultrasound-Guided Monitoring
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
                Why is Follicle Monitoring Important?
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600">
                Follicle monitoring is an important part of
                ovulation induction. It involves regular
                ultrasound examinations to assess the size,
                number and development of ovarian follicles.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                The specialist also evaluates the endometrial
                lining, which plays an important role in
                preparing the uterus for possible implantation.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                Monitoring helps assess the response to
                fertility medications, identify excessive
                follicular development and plan the next
                stage of treatment.
              </p>

            </div>

            <div className="rounded-3xl bg-gradient-to-br from-rose-800 to-rose-950 p-8 text-white shadow-xl md:p-12">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                ◉
              </div>

              <h3 className="mt-7 font-serif text-3xl font-bold">
                Monitoring Every Stage of Follicular Development
              </h3>

              <p className="mt-5 text-sm leading-8 text-rose-100">
                Ultrasound monitoring provides valuable
                information about ovarian response and helps
                guide decisions throughout the treatment cycle.
              </p>

              <div className="mt-8 space-y-5 border-t border-white/20 pt-6">

                {[
                  "Follicular Growth Assessment",
                  "Endometrial Thickness Evaluation",
                  "Ovarian Response Monitoring",
                  "Appropriate Ovulation Timing",
                ].map((item) => (

                  <div key={item} className="flex items-center gap-3">
                    <span className="text-xl text-rose-200">✓</span>
                    <span className="text-sm font-medium">{item}</span>
                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>

        {/* ADVANTAGES & LIMITATIONS */}

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">

          <div className="grid gap-8 lg:grid-cols-2">

            <div className="rounded-3xl border border-green-100 bg-white p-7 shadow-sm md:p-10">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-50 text-2xl text-green-700">
                  ✓
                </div>

                <h2 className="font-serif text-2xl font-bold text-gray-900">
                  Advantages of Ovulation Induction
                </h2>

              </div>

              <p className="mt-5 text-sm leading-7 text-gray-600">
                Ovulation induction can be an effective
                treatment option for women with ovulation
                difficulties when appropriately selected
                and monitored.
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
                  Risks & Considerations
                </h2>

              </div>

              <p className="mt-5 text-sm leading-7 text-gray-600">
                Like other fertility treatments, ovulation
                induction has certain risks that should be
                discussed with the treating specialist.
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

        {/* MEDICATION AND TIMED INTERCOURSE */}

        <section className="bg-gray-50 py-20">

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-10 lg:grid-cols-2">

            <div>

              <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
                Individualized Fertility Treatment
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
                Medication, Timed Intercourse & IUI
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600">
                Ovulation induction medications may be given
                in different forms depending on the patient's
                diagnosis and treatment requirements. Oral
                medications and injectable gonadotropins
                are commonly used options.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                Once follicular development is appropriate,
                the specialist may recommend timed intercourse
                during the fertile window or combine ovulation
                induction with IUI.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                The choice of treatment depends on factors
                such as age, ovarian reserve, sperm parameters,
                fallopian tube health and previous fertility
                treatment outcomes.
              </p>

            </div>

            <div className="rounded-3xl bg-gradient-to-br from-rose-800 to-rose-950 p-8 text-white shadow-xl md:p-12">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                ♡
              </div>

              <h3 className="mt-7 font-serif text-3xl font-bold">
                Treatment Designed Around Your Fertility Needs
              </h3>

              <p className="mt-5 text-sm leading-8 text-rose-100">
                A personalized approach helps determine
                the most appropriate medication, monitoring
                schedule and conception strategy.
              </p>

              <div className="mt-8 space-y-5 border-t border-white/20 pt-6">

                {[
                  "Personalized Medication Protocols",
                  "Ultrasound-Based Follicle Tracking",
                  "Timed Intercourse Planning",
                  "IUI When Clinically Appropriate",
                ].map((item) => (

                  <div key={item} className="flex items-center gap-3">
                    <span className="text-xl text-rose-200">✓</span>
                    <span className="text-sm font-medium">{item}</span>
                  </div>

                ))}

              </div>

            </div>

          </div>

        </section>

        {/* SUCCESS FACTORS */}

        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>

              <span className="text-sm font-bold uppercase tracking-[3px] text-rose-800">
                Treatment Outcomes
              </span>

              <h2 className="mt-4 font-serif text-3xl font-bold text-gray-900 md:text-4xl">
                Understanding the Success of Ovulation Induction
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600">
                The outcome of ovulation induction depends
                on several individual factors. These include
                the woman's age, underlying fertility
                condition, ovarian reserve and response
                to medication.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                Sperm health, fallopian tube function,
                endometrial development and the timing
                of intercourse or IUI can also influence
                the chances of conception.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                A fertility specialist can assess these
                factors and discuss realistic expectations
                and appropriate next steps after reviewing
                the patient's medical history.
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
                Treatment outcomes vary from one individual
                to another. Regular monitoring and
                individualized treatment planning help
                guide fertility care.
              </p>

              <div className="mt-8 border-t border-white/20 pt-6">

                <p className="text-sm font-semibold">
                  Individual Fertility Assessment
                </p>

                <p className="mt-2 text-xs leading-6 text-rose-200">
                  No treatment can guarantee pregnancy.
                  Your specialist can discuss expected
                  outcomes based on your medical findings.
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
              Frequently Asked Questions
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              Common questions about ovulation induction,
              follicle monitoring and fertility treatment.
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
              If you are experiencing irregular ovulation
              or difficulty conceiving, an appropriate
              fertility evaluation can help identify
              suitable treatment options.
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
            Disclaimer: The information provided on this
            page is for educational purposes only and
            should not be considered medical advice.
            Ovulation induction medications, monitoring
            requirements and treatment outcomes vary
            according to individual medical conditions.
            Consult a qualified fertility specialist
            before starting treatment.
          </p>

        </div>

      </main>
    </>
  );
};

export default OvulationInduction;
