
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import lab0 from "../../assets/lab0.png";

const ImsiTreatment = () => {
  const steps = [
    {
      number: "01",
      title: "Semen Sample Collection",
      description:
        "A semen sample is collected and processed in the IVF laboratory to prepare sperm for detailed examination.",
    },
    {
      number: "02",
      title: "High-Magnification Examination",
      description:
        "Sperm cells are examined using specialised high-magnification microscopy to assess their morphology in greater detail.",
    },
    {
      number: "03",
      title: "Sperm Selection",
      description:
        "An embryologist selects a suitable sperm cell based on its observable morphological characteristics.",
    },
    {
      number: "04",
      title: "Intracytoplasmic Injection",
      description:
        "The selected sperm is injected directly into a mature egg using the ICSI technique.",
    },
    {
      number: "05",
      title: "Fertilisation Assessment",
      description:
        "The eggs are monitored in the laboratory to assess whether fertilisation has occurred.",
    },
    {
      number: "06",
      title: "Embryo Development",
      description:
        "Fertilised eggs are cultured and monitored. Suitable embryos may subsequently be selected for transfer.",
    },
  ];

  const benefits = [
    {
      icon: "◎",
      title: "Detailed Sperm Assessment",
      description:
        "Allows sperm morphology to be examined at higher magnification than conventional ICSI microscopy.",
    },
    {
      icon: "⌕",
      title: "Careful Sperm Selection",
      description:
        "Helps embryologists examine visible sperm characteristics before selecting a sperm cell.",
    },
    {
      icon: "✧",
      title: "Advanced Laboratory Technique",
      description:
        "Uses specialised optical equipment for detailed examination of sperm morphology.",
    },
    {
      icon: "♡",
      title: "Selected Fertility Cases",
      description:
        "May be considered as an additional sperm-selection approach in specific clinical situations.",
    },
  ];

  const faqs = [
    {
      question: "What is IMSI Treatment?",
      answer:
        "IMSI stands for Intracytoplasmic Morphologically Selected Sperm Injection. It is an advanced sperm-selection technique that uses high-magnification microscopy to examine sperm morphology before selecting a sperm for injection into an egg.",
    },
    {
      question: "How is IMSI different from ICSI?",
      answer:
        "Both techniques involve injecting a single sperm directly into a mature egg. The main difference is that IMSI uses higher magnification to examine sperm morphology in greater detail before selection.",
    },
    {
      question: "Who may benefit from IMSI?",
      answer:
        "IMSI may be considered in selected cases involving severe sperm morphology abnormalities or certain previous unsuccessful treatment cycles. Its suitability depends on individual clinical assessment.",
    },
    {
      question: "Does IMSI improve sperm quality?",
      answer:
        "IMSI does not change or improve the biological quality of sperm. It allows embryologists to examine visible morphological features in greater detail while selecting a sperm cell.",
    },
    {
      question: "Does IMSI guarantee successful fertilisation?",
      answer:
        "No. IMSI cannot guarantee fertilisation, embryo development or pregnancy. Outcomes depend on several factors, including egg quality, sperm characteristics and individual fertility conditions.",
    },
    {
      question: "Is IMSI better than conventional ICSI?",
      answer:
        "IMSI offers more detailed morphological examination, but current evidence does not establish that it consistently improves live birth or pregnancy outcomes compared with conventional ICSI for all patients.",
    },
    {
      question: "Is IMSI required in every IVF cycle?",
      answer:
        "No. IMSI is an additional laboratory technique and is not routinely required for every IVF patient. The fertility specialist and embryology team determine whether it is appropriate.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          IMSI Treatment in Prayagraj | Arpit Test Tube Baby Centre
        </title>

        <meta
          name="description"
          content="Learn about IMSI (Intracytoplasmic Morphologically Selected Sperm Injection), an advanced sperm-selection technique using high-magnification microscopy. Explore its procedure, potential benefits and suitability at Arpit Test Tube Baby Centre, Prayagraj."
        />

        <meta
          name="keywords"
          content="IMSI Treatment Prayagraj, IMSI IVF Treatment, Intracytoplasmic Morphologically Selected Sperm Injection, Male Infertility Treatment, Sperm Selection, Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:title"
          content="IMSI Treatment | Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:description"
          content="Understand IMSI treatment, its procedure, sperm selection technique and role in selected fertility cases."
        />

        <meta property="og:type" content="website" />
      </Helmet>

      <main className="overflow-hidden bg-white text-gray-800">

        {/* Hero Section */}
        <section className="relative bg-[#fdf2f6]">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-pink-200/30 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24 lg:px-12">

            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-4 py-2 text-sm font-semibold text-pink-800">
                <span className="text-lg">◎</span>
                Advanced Male Fertility Technique
              </span>

              <h1 className="mt-6 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
                IMSI{" "}
                <span className="text-pink-800">
                  Treatment
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
                Intracytoplasmic Morphologically Selected Sperm Injection
                (IMSI) is an advanced sperm-selection technique that uses
                high-magnification microscopy to examine sperm morphology
                before injection into an egg.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-full bg-pink-800 px-7 py-3.5 font-semibold text-white shadow-lg shadow-pink-800/20 transition hover:bg-pink-900"
                >
                  Book Appointment
                  <span className="text-lg">→</span>
                </Link>

                <a
                  href="tel:+916390103002"
                  className="inline-flex items-center gap-2 rounded-full border border-pink-800 px-7 py-3.5 font-semibold text-pink-800 transition hover:bg-pink-50"
                >
                  Contact Us
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-5 text-sm text-gray-600">
                <span className="flex items-center gap-2">
                  <span className="font-bold text-pink-800">✓</span>
                  High-Magnification Microscopy
                </span>

                <span className="flex items-center gap-2">
                  <span className="font-bold text-pink-800">✓</span>
                  Advanced Sperm Selection
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-pink-200/50 blur-xl" />

              <img
                src={lab0}
                alt="Advanced IVF laboratory for IMSI treatment"
                className="relative h-[320px] w-full rounded-[2rem] border-8 border-white object-cover shadow-2xl sm:h-[420px]"
              />

              <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-4 shadow-xl sm:left-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100 text-2xl text-pink-800">
                    ◎
                  </div>

                  <div>
                    <p className="font-bold text-gray-900">
                      Advanced Microscopy
                    </p>
                    <p className="text-sm text-gray-500">
                      Detailed Sperm Assessment
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Introduction */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <div className="mx-auto max-w-4xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
              Understanding the Treatment
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              What is IMSI Treatment?
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              IMSI (Intracytoplasmic Morphologically Selected Sperm
              Injection) is a specialised sperm-selection technique used
              alongside IVF and ICSI. It involves examining sperm cells
              under very high magnification to evaluate their visible
              morphological characteristics.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
              After examining the sperm, the embryologist selects a
              suitable sperm cell and injects it directly into a mature
              egg using the ICSI procedure. The purpose is to provide
              more detailed morphological assessment during sperm
              selection. IMSI does not guarantee improved fertilisation
              or pregnancy outcomes.
            </p>
          </div>
        </section>

        {/* Who Can Benefit */}
        <section className="bg-[#faf7f8] px-5 py-16 sm:px-8 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
                Patient Selection
              </span>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                Who May Benefit from IMSI?
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                IMSI may be considered in selected fertility cases after
                reviewing the male partner's semen analysis, medical
                history and previous treatment outcomes.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Selected cases involving severe sperm morphology abnormalities.",
                "Couples with certain previous unsuccessful IVF or ICSI cycles.",
                "Cases where detailed sperm morphology assessment is considered useful.",
                "Selected male infertility cases requiring specialised sperm selection.",
                "Couples whose fertility assessment supports an additional laboratory technique.",
                "Patients requiring an individualised IVF and ICSI treatment approach.",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="mt-1 shrink-0 text-xl font-bold text-pink-800">
                    ✓
                  </span>

                  <p className="leading-7 text-gray-700">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Procedure */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
              Treatment Process
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Procedure of IMSI Treatment
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              The IMSI procedure involves detailed sperm examination
              followed by sperm injection and embryo development in
              a specialised IVF laboratory.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:border-pink-200 hover:shadow-xl"
              >
                <span className="text-4xl font-bold text-pink-100 transition group-hover:text-pink-800">
                  {step.number}
                </span>

                <h3 className="mt-4 text-xl font-bold text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-[#fdf2f6] px-5 py-16 sm:px-8 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
                Treatment Advantages
              </span>

              <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
                Potential Benefits of IMSI
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                IMSI provides an additional level of morphological
                assessment during sperm selection in selected IVF cases.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-pink-100 text-3xl text-pink-800">
                    {benefit.icon}
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-gray-900">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Limitations */}
        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-20 lg:px-12">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
              Important Considerations
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              Limitations of IMSI Treatment
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              Although IMSI provides more detailed sperm morphology
              assessment, it does not guarantee better fertilisation
              or pregnancy outcomes. Its clinical usefulness should
              be evaluated on an individual basis.
            </p>
          </div>

          <div className="space-y-4">
            {[
              "It does not guarantee successful fertilisation or pregnancy.",
              "Consistent improvement in live birth outcomes has not been established for all patient groups.",
              "Requires specialised microscopy equipment and trained embryologists.",
              "The procedure may involve additional laboratory costs.",
              "It is not routinely necessary for every IVF or ICSI cycle.",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
              >
                <span className="mt-1 text-lg font-bold text-pink-800">
                  !
                </span>

                <p className="leading-7 text-gray-700">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Success Factors */}
        <section className="bg-gray-900 px-5 py-16 text-white sm:px-8 md:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-300">
                Individualised Fertility Care
              </span>

              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Understanding IVF Outcomes
              </h2>

              <p className="mt-5 leading-8 text-gray-300">
                IMSI may provide additional information during sperm
                selection, but it cannot guarantee successful
                fertilisation, embryo development or pregnancy.
                Treatment outcomes depend on several individual
                fertility factors.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Sperm Quality", "Sperm count, motility and morphology"],
                ["Egg Quality", "Oocyte quality and reproductive health"],
                ["Embryo Development", "Fertilisation and embryo growth"],
                ["Clinical History", "Previous fertility and IVF history"],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <h3 className="font-bold text-pink-300">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-300">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-20">
          <div className="mb-10 text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
              Frequently Asked Questions
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              IMSI Treatment FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group rounded-2xl border border-gray-200 bg-white p-5 open:border-pink-200 open:bg-pink-50/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900">
                  {faq.question}

                  <span className="shrink-0 text-xl text-pink-800 transition-transform group-open:rotate-180">
                    ⌄
                  </span>
                </summary>

                <p className="mt-4 border-t border-gray-100 pt-4 leading-7 text-gray-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#fdf2f6] px-5 py-16 sm:px-8 md:py-20">
          <div className="mx-auto max-w-5xl rounded-3xl bg-pink-800 px-6 py-12 text-center text-white shadow-xl sm:px-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
              ♡
            </div>

            <h2 className="mt-6 text-3xl font-bold md:text-4xl">
              Explore Your Fertility Treatment Options
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-8 text-pink-100">
              Consult the fertility care team at Arpit Test Tube Baby
              Centre, Prayagraj, to understand whether IMSI may be
              appropriate for your individual fertility treatment journey.
            </p>

            <Link
              to="/book-appointment"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-bold text-pink-800 transition hover:bg-pink-50"
            >
              Book Your Appointment
              <span className="text-lg">→</span>
            </Link>

            <p className="mt-5 text-sm text-pink-100">
              Arpit Test Tube Baby Centre, Prayagraj
            </p>
          </div>
        </section>

        {/* Disclaimer */}
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-12">
          <p className="text-center text-xs leading-6 text-gray-500">
            Disclaimer: Treatment suitability and outcomes vary between
            individuals. The information provided here is for educational
            purposes and should not replace consultation with a qualified
            fertility specialist.
          </p>
        </div>

      </main>
    </>
  );
};

export default ImsiTreatment;
