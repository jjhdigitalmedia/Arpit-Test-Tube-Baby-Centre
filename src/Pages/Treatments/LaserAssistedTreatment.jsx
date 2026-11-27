
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import lab0 from "../../assets/lab0.png";

const LaserAssistedTreatment = () => {
  const steps = [
    {
      number: "01",
      title: "Embryo Development",
      description:
        "Following fertilisation, embryos are cultured in a specialised IVF laboratory under controlled conditions.",
    },
    {
      number: "02",
      title: "Embryo Assessment",
      description:
        "The embryologist evaluates embryo development and determines whether assisted hatching may be appropriate.",
    },
    {
      number: "03",
      title: "Laser Application",
      description:
        "A precisely controlled laser creates a small opening or thinning in the embryo's outer protective layer, known as the zona pellucida.",
    },
    {
      number: "04",
      title: "Embryo Transfer",
      description:
        "The embryo is carefully transferred into the uterus as part of the planned IVF treatment cycle.",
    },
  ];

  const benefits = [
    {
      title: "Precise Technique",
      description:
        "Laser technology allows controlled thinning or opening of the embryo's outer shell.",
      icon: "◎",
    },
    {
      title: "Assists Hatching",
      description:
        "The technique is designed to help the embryo hatch from its zona pellucida.",
      icon: "✧",
    },
    {
      title: "Laboratory Controlled",
      description:
        "The procedure is performed by trained embryologists using specialised laboratory equipment.",
      icon: "⌘",
    },
    {
      title: "Selected IVF Cases",
      description:
        "May be considered in specific clinical situations after individual assessment.",
      icon: "♡",
    },
  ];

  const faqs = [
    {
      question: "What is Laser-Assisted Hatching?",
      answer:
        "Laser-Assisted Hatching (LAH) is an IVF laboratory technique in which a specialised laser is used to create a small opening or thin a portion of the zona pellucida, the protective outer covering of an embryo.",
    },
    {
      question: "Why is Laser-Assisted Hatching performed?",
      answer:
        "The technique is intended to assist the embryo in hatching from its outer covering before implantation. It may be considered in selected IVF cases based on clinical and embryological assessment.",
    },
    {
      question: "Who may be considered for Laser-Assisted Hatching?",
      answer:
        "It may be discussed in selected cases, such as certain patients with previous unsuccessful IVF cycles or embryos with specific characteristics. Age alone does not determine whether this technique is appropriate.",
    },
    {
      question: "Is Laser-Assisted Hatching painful?",
      answer:
        "No. The laser procedure is performed on the embryo in the IVF laboratory. It is not a procedure performed directly on the patient.",
    },
    {
      question: "Does Laser-Assisted Hatching guarantee pregnancy?",
      answer:
        "No. Laser-Assisted Hatching does not guarantee implantation or pregnancy. Its benefits are not established for every patient, and outcomes depend on several fertility-related factors.",
    },
    {
      question: "Are there any risks associated with this procedure?",
      answer:
        "There is a potential risk of embryo damage if the procedure is not performed carefully. The technique should only be considered when clinically appropriate and performed by trained embryologists.",
    },
    {
      question: "Is Laser-Assisted Hatching required in every IVF cycle?",
      answer:
        "No. It is an additional laboratory technique and is not routinely recommended for every IVF patient. The fertility specialist and embryology team decide its suitability on an individual basis.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Laser-Assisted Hatching in Prayagraj | Arpit Test Tube Baby Centre
        </title>

        <meta
          name="description"
          content="Learn about Laser-Assisted Hatching (LAH), an advanced IVF laboratory technique designed to assist embryo hatching. Explore its procedure, benefits and suitability at Arpit Test Tube Baby Centre, Prayagraj."
        />

        <meta
          name="keywords"
          content="Laser Assisted Hatching Prayagraj, Laser Assisted Hatching IVF, LAH Treatment, IVF Treatment Prayagraj, Embryo Hatching, Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:title"
          content="Laser-Assisted Hatching | Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:description"
          content="Understand Laser-Assisted Hatching, its procedure, potential benefits and role in selected IVF treatment cycles."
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
                <span className="text-lg">✧</span>
                Advanced IVF Laboratory Technique
              </span>

              <h1 className="mt-6 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
                Laser-Assisted{" "}
                <span className="text-pink-800">Hatching</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
                A specialised IVF laboratory technique that uses precise
                laser technology to create a small opening or thin the
                embryo's outer protective layer, known as the zona pellucida.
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
                  Advanced Laser Technology
                </span>

                <span className="flex items-center gap-2">
                  <span className="font-bold text-pink-800">✓</span>
                  Specialised Embryology Technique
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-pink-200/50 blur-xl" />

              <img
                src={lab0}
                alt="Advanced IVF laboratory for Laser-Assisted Hatching"
                className="relative h-[320px] w-full rounded-[2rem] border-8 border-white object-cover shadow-2xl sm:h-[420px]"
              />

              <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-4 shadow-xl sm:left-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100 text-2xl text-pink-800">
                    ✧
                  </div>

                  <div>
                    <p className="font-bold text-gray-900">
                      Laser Technology
                    </p>
                    <p className="text-sm text-gray-500">
                      Precise Embryo Handling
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
              What is Laser-Assisted Hatching?
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              Laser-Assisted Hatching (LAH) is an advanced technique used
              during IVF treatment. Every embryo is surrounded by a
              protective outer covering called the zona pellucida. Before
              implantation, the developing embryo needs to hatch from this
              covering.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
              In this technique, a specialised laser is used by an
              embryologist to create a small opening or thin a specific
              portion of the zona pellucida. This is intended to assist the
              natural hatching process. Its use is individualised and is
              not necessary in every IVF cycle.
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
                Who May Benefit from Laser-Assisted Hatching?
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Laser-Assisted Hatching may be considered in selected
                circumstances after reviewing the patient's IVF history
                and embryo characteristics.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Selected patients with previous unsuccessful IVF cycles.",
                "Cases where embryo characteristics suggest that assisted hatching may be considered.",
                "Certain cases involving specific zona pellucida characteristics.",
                "Patients whose clinical and embryological assessment supports the procedure.",
                "Selected cases where the fertility specialist recommends an additional laboratory technique.",
                "Patients requiring an individualised IVF laboratory approach.",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="mt-1 shrink-0 text-xl font-bold text-pink-800">
                    ✓
                  </span>

                  <p className="leading-7 text-gray-700">{item}</p>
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
              Procedure of Laser-Assisted Hatching
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              The procedure is performed in a specialised IVF laboratory
              by trained embryologists as part of the planned fertility
              treatment.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
                Potential Benefits of Laser-Assisted Hatching
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                The technique offers a controlled approach to modifying
                the embryo's outer covering in selected IVF cases.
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
              Limitations and Possible Risks
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              Although Laser-Assisted Hatching is a specialised laboratory
              technique, it does not guarantee successful implantation.
              Its clinical benefit remains uncertain for many patient
              groups, so careful patient selection is important.
            </p>
          </div>

          <div className="space-y-4">
            {[
              "It may not improve pregnancy outcomes for every IVF patient.",
              "There is a potential risk of embryo damage during the procedure.",
              "It requires specialised laboratory equipment and trained embryologists.",
              "It may involve additional treatment costs.",
              "It is not routinely necessary in every IVF cycle.",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
              >
                <span className="mt-1 text-lg font-bold text-pink-800">
                  !
                </span>

                <p className="leading-7 text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Success Factors */}
        <section className="bg-gray-900 px-5 py-16 text-white sm:px-8 md:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-300">
                Individualised IVF Care
              </span>

              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Understanding IVF Outcomes
              </h2>

              <p className="mt-5 leading-8 text-gray-300">
                Laser-Assisted Hatching is intended to assist the embryo
                during the hatching process. However, current evidence does
                not establish a consistent improvement in pregnancy rates
                for all patients. IVF outcomes depend on several
                individual factors.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Maternal Age", "Age and reproductive health"],
                ["Embryo Quality", "Embryo development and characteristics"],
                ["Uterine Health", "Endometrial and uterine factors"],
                ["Clinical History", "Previous fertility and IVF history"],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <h3 className="font-bold text-pink-300">{title}</h3>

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
              Laser-Assisted Hatching FAQs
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
              Explore Your IVF Treatment Options
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-8 text-pink-100">
              Consult the fertility care team at Arpit Test Tube Baby
              Centre, Prayagraj, to understand whether Laser-Assisted
              Hatching may be appropriate for your IVF treatment journey.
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

export default LaserAssistedTreatment;
