
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import lab0 from "../../assets/lab0.png";

const SemenCryopreservation = () => {
  const benefits = [
    {
      title: "Preserves Male Fertility",
      description:
        "Allows men to store sperm before medical treatments or procedures that may affect future fertility.",
    },
    {
      title: "Future Family Planning",
      description:
        "Provides the option to use stored sperm for future fertility treatments when the individual is ready.",
    },
    {
      title: "Flexible Treatment Options",
      description:
        "Stored sperm may be used in suitable cases for IUI, IVF or ICSI, depending on sperm quality and clinical assessment.",
    },
    {
      title: "Long-Term Storage",
      description:
        "Sperm can be stored in specialised cryogenic facilities at extremely low temperatures under controlled conditions.",
    },
  ];

  const candidates = [
    "Men diagnosed with cancer before chemotherapy or radiotherapy.",
    "Individuals planning treatments or surgeries that may affect reproductive function.",
    "Men who are planning a vasectomy and wish to preserve future reproductive options.",
    "Individuals with certain medical conditions that may affect sperm production over time.",
    "Men who may face difficulty providing a semen sample in the future.",
    "Individuals considering fertility preservation before gender-affirming medical treatment.",
  ];

  const steps = [
    {
      number: "01",
      title: "Initial Consultation",
      description:
        "A fertility specialist reviews medical history, treatment plans and the reasons for sperm preservation.",
    },
    {
      number: "02",
      title: "Semen Sample Collection",
      description:
        "A semen sample is collected in a designated private collection facility following the laboratory's instructions.",
    },
    {
      number: "03",
      title: "Semen Analysis",
      description:
        "The sample is evaluated for parameters such as sperm count, motility and other relevant characteristics.",
    },
    {
      number: "04",
      title: "Sample Processing",
      description:
        "The semen sample is prepared with a suitable cryoprotectant to help protect sperm cells during freezing.",
    },
    {
      number: "05",
      title: "Freezing Process",
      description:
        "The prepared sample is frozen using an appropriate cryopreservation protocol and stored at extremely low temperatures.",
    },
    {
      number: "06",
      title: "Secure Storage",
      description:
        "The frozen samples are stored in specialised cryogenic tanks with identification, monitoring and storage records.",
    },
  ];

  const considerations = [
    {
      title: "Not Every Sperm Survives Freezing",
      description:
        "Some sperm cells may lose motility or viability during freezing and thawing.",
    },
    {
      title: "Storage Costs",
      description:
        "Initial processing and ongoing storage may involve additional expenses.",
    },
    {
      title: "Pregnancy Is Not Guaranteed",
      description:
        "Preserving sperm does not guarantee a future pregnancy. Outcomes depend on several fertility factors.",
    },
    {
      title: "Medical and Documentation Requirements",
      description:
        "Testing, consent, identification and storage documentation are important parts of the process.",
    },
  ];

  const successFactors = [
    "Sperm count, motility and overall quality before freezing.",
    "The number of samples collected and stored.",
    "The proportion of sperm that remain viable after thawing.",
    "The fertility status and age of the female partner.",
    "The fertility treatment selected, such as IUI, IVF or ICSI.",
    "Proper laboratory handling and storage conditions.",
  ];

  const faqs = [
    {
      question: "What is semen cryopreservation?",
      answer:
        "Semen cryopreservation, commonly known as sperm freezing, is a fertility preservation technique in which a semen sample is processed, frozen and stored at extremely low temperatures for possible future use.",
    },
    {
      question: "Who should consider sperm freezing?",
      answer:
        "It may be considered by men undergoing cancer treatment, individuals planning medical procedures that could affect fertility, men planning vasectomy, and those who want to preserve their reproductive options for the future.",
    },
    {
      question: "How long can frozen sperm be stored?",
      answer:
        "Frozen sperm can remain stored for many years under appropriate cryogenic conditions. The duration of storage and permitted use depend on applicable regulations, consent and storage arrangements.",
    },
    {
      question: "Does sperm quality decrease after freezing?",
      answer:
        "Freezing and thawing can affect sperm motility and viability. Not all sperm cells survive the process, which is why semen analysis and post-thaw assessment may be important.",
    },
    {
      question: "Can frozen sperm be used for IVF or IUI?",
      answer:
        "Yes. Depending on the sperm parameters and the couple's fertility assessment, frozen sperm may be used for IUI, IVF or ICSI.",
    },
    {
      question: "Is sperm freezing painful?",
      answer:
        "No. Sperm collection is generally a non-invasive process and does not involve surgery or injections.",
    },
    {
      question: "Should sperm be frozen before chemotherapy?",
      answer:
        "Men who may undergo chemotherapy or radiotherapy should discuss fertility preservation with their treating doctor as early as possible, ideally before treatment begins.",
    },
    {
      question: "Does freezing sperm guarantee a future pregnancy?",
      answer:
        "No. Sperm freezing preserves a reproductive option, but it cannot guarantee pregnancy. The outcome depends on sperm quality, the female partner's fertility and the treatment method used.",
    },
    {
      question: "How many semen samples should be frozen?",
      answer:
        "The number of samples depends on the initial semen analysis, the anticipated future treatment and the individual's reproductive goals. A fertility specialist can advise whether additional samples are recommended.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Semen Cryopreservation in Prayagraj | Sperm Freezing
        </title>
        <meta
          name="description"
          content="Explore semen cryopreservation and sperm freezing at Arpit Test Tube Baby Centre, Prayagraj. Learn about sperm preservation, procedure, benefits and fertility options."
        />
        <meta
          name="keywords"
          content="Semen Cryopreservation Prayagraj, Sperm Freezing Prayagraj, Sperm Banking, Male Fertility Preservation, IVF Centre Prayagraj, Arpit Test Tube Baby Centre"
        />
        <meta
          property="og:title"
          content="Semen Cryopreservation in Prayagraj | Arpit Test Tube Baby Centre"
        />
        <meta
          property="og:description"
          content="Learn about sperm freezing, fertility preservation and future reproductive options."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="bg-white text-gray-800">
        {/* Hero Section */}
        <section className="bg-[#fdf2f6]">
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-16 md:py-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block bg-pink-100 text-pink-800 px-4 py-2 rounded-full text-sm font-semibold mb-5">
                  Male Fertility Preservation
                </span>

                <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900 mb-6">
                  Semen Cryopreservation
                  <span className="block text-pink-800">
                    Preserve Fertility for the Future
                  </span>
                </h1>

                <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-7">
                  Semen cryopreservation, commonly known as sperm freezing,
                  is a method of preserving sperm for possible future use.
                  It can help men protect their reproductive options before
                  certain medical treatments, surgeries or other circumstances
                  that may affect fertility.
                </p>

                <div className="flex flex-wrap gap-4 mb-8">
                  <Link
                    to="/book-appointment"
                    className="bg-pink-800 hover:bg-pink-900 text-white px-7 py-3 rounded-lg font-semibold transition"
                  >
                    Book a Consultation
                  </Link>

                  <a
                    href="tel:+916390103002"
                    className="border border-pink-800 text-pink-800 hover:bg-pink-50 px-7 py-3 rounded-lg font-semibold transition"
                  >
                    Call Now
                  </a>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-700">
                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    Fertility Preservation
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    Advanced Cryopreservation
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    Future Treatment Options
                  </span>
                </div>
              </div>

              <div className="relative">
                <img
                  src={lab0}
                  alt="Laboratory facilities for fertility preservation"
                  className="w-full h-[320px] md:h-[460px] object-cover rounded-2xl shadow-xl"
                />
                <div className="absolute -bottom-5 left-5 md:left-8 bg-white shadow-lg rounded-xl p-5 max-w-xs">
                  <p className="text-pink-800 font-bold text-lg">
                    Preserve Today
                  </p>
                  <p className="text-gray-600 text-sm">
                    Keep future reproductive possibilities open.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-16 md:py-20">
          <div className="max-w-5xl mx-auto px-5 text-center">
            <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
              Understanding the Treatment
            </span>

            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-6">
              What Is Semen Cryopreservation?
            </h2>

            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Semen cryopreservation is a laboratory technique in which sperm
              cells are collected, assessed, prepared and stored at extremely
              low temperatures. The process helps preserve sperm for possible
              use in future fertility treatments. It is particularly relevant
              when a medical condition or planned treatment may affect a man's
              ability to produce healthy sperm later.
            </p>
          </div>
        </section>

        {/* Who Can Benefit */}
        <section className="bg-[#faf7f8] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Is It Right for You?
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                Who Can Benefit from Sperm Freezing?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                Sperm freezing may be recommended in different medical and
                personal circumstances where preserving fertility is important.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {candidates.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition"
                >
                  <div className="w-11 h-11 rounded-full bg-pink-100 text-pink-800 flex items-center justify-center font-bold mb-4">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <p className="text-gray-700 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Procedure */}
        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Step-by-Step Process
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                How Is Sperm Freezing Performed?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                The process involves sample collection, laboratory assessment,
                preparation, freezing and secure storage.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="border border-gray-200 rounded-xl p-7 hover:border-pink-300 hover:shadow-md transition"
                >
                  <span className="text-4xl font-bold text-pink-200">
                    {step.number}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mt-4 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-[#fdf2f6] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Key Advantages
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3">
                Benefits of Semen Cryopreservation
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-sm"
                >
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center text-pink-800 text-xl font-bold mb-5">
                    ✓
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Limitations */}
        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Important Considerations
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3">
                Limitations of Sperm Freezing
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto mt-4">
                Sperm freezing is a useful fertility preservation option,
                but it is important to understand its limitations.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {considerations.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 bg-[#faf7f8] rounded-xl p-6"
                >
                  <div className="w-10 h-10 shrink-0 rounded-full bg-pink-100 text-pink-800 flex items-center justify-center font-bold">
                    !
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Success Factors */}
        <section className="bg-gray-900 py-16 md:py-20 text-white">
          <div className="max-w-6xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-300 font-semibold uppercase tracking-wider text-sm">
                Understanding Outcomes
              </span>

              <h2 className="text-2xl md:text-4xl font-bold mt-3 mb-4">
                Factors That Influence Future Pregnancy Outcomes
              </h2>

              <p className="text-gray-300 max-w-3xl mx-auto">
                Freezing sperm preserves reproductive options, but the chances
                of pregnancy depend on several factors.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {successFactors.map((factor, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-white/10 rounded-lg p-5"
                >
                  <span className="text-pink-300 font-bold text-lg">✓</span>
                  <p className="text-gray-200 leading-relaxed">{factor}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 md:py-20 bg-[#faf7f8]">
          <div className="max-w-4xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Common Questions
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group bg-white rounded-xl border border-gray-200 p-5"
                >
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-gray-900">
                    {faq.question}
                    <span className="text-pink-800 text-xl group-open:rotate-45 transition-transform">
                      +
                    </span>
                  </summary>

                  <p className="text-gray-600 leading-relaxed mt-4 text-sm md:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-pink-800 py-16 md:py-20">
          <div className="max-w-5xl mx-auto px-5 text-center text-white">
            <h2 className="text-2xl md:text-4xl font-bold mb-5">
              Thinking About Preserving Your Fertility?
            </h2>

            <p className="text-pink-100 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-8">
              Speak with a fertility specialist to understand whether semen
              cryopreservation is suitable for your medical history and
              future family-planning goals.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/book-appointment"
                className="bg-white text-pink-800 hover:bg-pink-50 px-8 py-3 rounded-lg font-bold transition"
              >
                Book an Appointment
              </Link>

              <a
                href="tel:+916390103002"
                className="border border-white text-white hover:bg-pink-900 px-8 py-3 rounded-lg font-bold transition"
              >
                Call +91 6390103002
              </a>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="py-6 bg-[#faf7f8]">
          <div className="max-w-6xl mx-auto px-5 md:px-10">
            <p className="text-xs md:text-sm text-gray-500 text-center leading-relaxed">
              Disclaimer: This information is intended for general
              educational purposes and should not be considered a substitute
              for individual medical advice. The suitability of semen
              cryopreservation and future treatment options should be
              determined after consultation with a qualified fertility
              specialist.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default SemenCryopreservation;
