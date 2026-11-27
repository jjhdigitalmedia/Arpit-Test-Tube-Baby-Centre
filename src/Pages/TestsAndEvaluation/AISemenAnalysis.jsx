
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import lab0 from "../../assets/lab0.png";

const AISemenAnalysis = () => {
  const parameters = [
    {
      title: "Sperm Concentration",
      description:
        "Measures the number of sperm present per millilitre of semen. It helps assess whether sperm concentration falls within the laboratory's reference range.",
    },
    {
      title: "Sperm Motility",
      description:
        "Evaluates how sperm move, including the proportion of sperm showing progressive movement that may help them travel towards the egg.",
    },
    {
      title: "Sperm Morphology",
      description:
        "Examines sperm shape and structure, including the head, midpiece and tail, to assess the proportion of sperm with normal morphology.",
    },
    {
      title: "Semen Volume",
      description:
        "Measures the amount of semen in the collected sample. Volume is interpreted along with other semen parameters.",
    },
    {
      title: "Other Semen Characteristics",
      description:
        "Depending on the laboratory protocol, assessment may also include pH, liquefaction time, viscosity and other relevant characteristics.",
    },
    {
      title: "Additional Testing",
      description:
        "Tests such as sperm DNA fragmentation are separate investigations and may be advised in selected clinical situations.",
    },
  ];

  const candidates = [
    "Couples experiencing difficulty conceiving.",
    "Men with previously reported low sperm count.",
    "Individuals with reduced sperm motility or abnormal morphology.",
    "Men with a history of reproductive or testicular health concerns.",
    "Couples preparing for IUI, IVF or ICSI treatment.",
    "Men undergoing evaluation after previous abnormal semen reports.",
  ];

  const steps = [
    {
      number: "01",
      title: "Pre-Test Instructions",
      description:
        "The laboratory provides instructions regarding abstinence duration, sample collection and other preparation requirements. A common recommendation is 2–7 days of sexual abstinence, as advised by the laboratory.",
    },
    {
      number: "02",
      title: "Sample Collection",
      description:
        "A semen sample is collected in a sterile, laboratory-approved container, usually through masturbation in a designated collection area.",
    },
    {
      number: "03",
      title: "Sample Handling",
      description:
        "The sample is labelled and handled according to laboratory protocols. Collection time and any sample loss should be communicated to the laboratory staff.",
    },
    {
      number: "04",
      title: "Computer-Assisted Analysis",
      description:
        "Where validated computer-assisted or AI-enabled technology is available, image-analysis software may help assess sperm movement and other measurable characteristics.",
    },
    {
      number: "05",
      title: "Parameter Evaluation",
      description:
        "Sperm concentration, motility and morphology are assessed using the laboratory's validated methods and quality-control procedures.",
    },
    {
      number: "06",
      title: "Report and Interpretation",
      description:
        "The findings are compiled into a report and interpreted in the context of medical history, examination findings and other fertility investigations.",
    },
  ];

  const benefits = [
    {
      title: "Structured Assessment",
      description:
        "Computer-assisted methods can help standardise the evaluation of measurable sperm parameters when supported by validated laboratory protocols.",
    },
    {
      title: "Movement Analysis",
      description:
        "Computer-assisted sperm analysis can help evaluate sperm movement patterns and motility characteristics.",
    },
    {
      title: "Objective Measurements",
      description:
        "Image-analysis systems can support consistent measurement of selected parameters, although laboratory quality control remains essential.",
    },
    {
      title: "Treatment Planning Support",
      description:
        "The results can help fertility specialists understand male reproductive factors and decide whether further evaluation or treatment is needed.",
    },
  ];

  const considerations = [
    {
      title: "Results Can Vary",
      description:
        "Semen parameters can fluctuate between samples. A repeat test may be recommended when the first report is abnormal or does not match the clinical picture.",
    },
    {
      title: "Technology Has Limitations",
      description:
        "AI and computer-assisted systems assess specific measurable features. They cannot independently evaluate every aspect of sperm function or predict pregnancy.",
    },
    {
      title: "Sample Quality Matters",
      description:
        "Incomplete collection, incorrect handling, temperature changes or delays in analysis may affect the reliability of results.",
    },
    {
      title: "Not a Complete Fertility Assessment",
      description:
        "A semen analysis is one part of male fertility evaluation. Medical history, physical examination and additional tests may also be required.",
    },
    {
      title: "Additional Tests May Be Needed",
      description:
        "Hormonal evaluation, ultrasound, genetic testing or sperm DNA fragmentation testing may be advised in selected cases.",
    },
    {
      title: "Does Not Guarantee Pregnancy",
      description:
        "Even normal semen parameters cannot guarantee natural conception or treatment success. Fertility depends on several factors involving both partners.",
    },
  ];

  const factors = [
    "Sperm concentration and total sperm number.",
    "Progressive and total sperm motility.",
    "Sperm morphology and structural appearance.",
    "Semen volume and other sample characteristics.",
    "Medical history and previous semen reports.",
    "Female partner's age, reproductive health and fertility assessment.",
  ];

  const faqs = [
    {
      question: "What is AI-assisted semen analysis?",
      answer:
        "AI-assisted semen analysis uses computer-based image analysis or automated systems to support the evaluation of selected sperm parameters. Depending on the technology used, it may help assess sperm concentration, movement and other measurable characteristics.",
    },
    {
      question: "What parameters are checked in semen analysis?",
      answer:
        "A standard semen analysis generally evaluates semen volume, sperm concentration, total sperm number, motility and morphology. Other characteristics, such as pH and liquefaction, may also be assessed.",
    },
    {
      question: "How should I prepare for a semen analysis?",
      answer:
        "Follow the laboratory's instructions. A common recommendation is to maintain 2–7 days of sexual abstinence before sample collection. Inform the laboratory about any recent fever, illness, medication or difficulty collecting the complete sample.",
    },
    {
      question: "How is the semen sample collected?",
      answer:
        "The sample is generally collected through masturbation into a sterile, laboratory-approved container in a designated collection area. Ordinary lubricants and regular condoms should not be used unless the laboratory specifically provides an approved collection method.",
    },
    {
      question: "Does AI-assisted analysis improve sperm quality?",
      answer:
        "No. AI-assisted analysis is a diagnostic support method. It helps evaluate selected sperm characteristics but does not improve sperm quality or directly treat male infertility.",
    },
    {
      question: "Can semen analysis detect DNA fragmentation?",
      answer:
        "Routine semen analysis does not directly measure sperm DNA fragmentation. DNA fragmentation requires a separate specialised test and is recommended only in selected clinical situations.",
    },
    {
      question: "If the semen analysis report is abnormal, does it mean infertility?",
      answer:
        "Not necessarily. An abnormal result does not automatically mean that natural conception is impossible. Semen parameters can vary, and the report should be interpreted by a specialist. Repeat testing may be recommended.",
    },
    {
      question: "Why may a repeat semen analysis be needed?",
      answer:
        "Semen parameters can change due to illness, fever, lifestyle factors and natural biological variation. A repeat sample may help confirm whether an abnormal finding is persistent.",
    },
    {
      question: "Can semen analysis help decide between IUI, IVF and ICSI?",
      answer:
        "Yes. Semen analysis provides important information for treatment planning. Depending on sperm parameters and other fertility factors, a specialist may discuss natural conception, IUI, IVF or ICSI.",
    },
    {
      question: "Does a normal semen analysis guarantee pregnancy?",
      answer:
        "No. A normal semen report is reassuring but cannot guarantee pregnancy. Female reproductive health, ovulation, fallopian tube function, age and several other factors also influence fertility.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          AI-Assisted Semen Analysis in Prayagraj | Arpit Test Tube Baby Centre
        </title>

        <meta
          name="description"
          content="Learn about AI-assisted semen analysis at Arpit Test Tube Baby Centre, Prayagraj. Understand sperm count, motility, morphology, sample collection and the role of semen testing in male infertility evaluation."
        />

        <meta
          name="keywords"
          content="AI Assisted Semen Analysis Prayagraj, Semen Analysis, Male Infertility Test, Sperm Count Test, Sperm Motility Test, Sperm Morphology, Male Fertility Testing, IVF Centre Prayagraj"
        />

        <meta
          property="og:title"
          content="AI-Assisted Semen Analysis | Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:description"
          content="Advanced laboratory-based assessment of sperm parameters to support male infertility evaluation and fertility treatment planning."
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
                  Male Fertility Evaluation
                </span>

                <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900 mb-6">
                  AI-Assisted
                  <span className="block text-pink-800">
                    Semen Analysis
                  </span>
                </h1>

                <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-7">
                  Semen analysis is an important investigation in male
                  fertility evaluation. AI-enabled and computer-assisted
                  laboratory systems can support the assessment of sperm
                  concentration, motility and other measurable parameters,
                  helping specialists understand male reproductive health.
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
                    Sperm Parameter Assessment
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    Male Fertility Evaluation
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    Treatment Planning Support
                  </span>
                </div>
              </div>

              <div className="relative">
                <img
                  src={lab0}
                  alt="Laboratory semen analysis"
                  className="w-full h-[320px] md:h-[460px] object-cover rounded-2xl shadow-xl"
                />

                <div className="absolute -bottom-5 left-5 md:left-8 bg-white shadow-lg rounded-xl p-5 max-w-xs">
                  <p className="text-pink-800 font-bold text-lg">
                    Advanced Male Fertility Testing
                  </p>

                  <p className="text-gray-600 text-sm">
                    Detailed evaluation of important sperm parameters.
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
              Understanding the Test
            </span>

            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-6">
              What Is AI-Assisted Semen Analysis?
            </h2>

            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Semen analysis is a laboratory test used to evaluate the
              quantity and quality of sperm in a semen sample. It is one
              of the first investigations recommended when assessing
              male fertility. In laboratories using validated AI-enabled
              or computer-assisted systems, image analysis may support
              the measurement of selected sperm characteristics. The
              final interpretation should always consider laboratory
              quality standards and the patient's clinical history.
            </p>
          </div>
        </section>

        {/* Parameters */}
        <section className="bg-[#faf7f8] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                What Is Evaluated?
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                Key Parameters in Semen Analysis
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                Different semen characteristics are evaluated to build
                a clearer picture of male reproductive health.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {parameters.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-7 shadow-sm border border-gray-100 hover:shadow-md transition"
                >
                  <div className="w-12 h-12 rounded-full bg-pink-100 text-pink-800 flex items-center justify-center font-bold mb-5">
                    0{index + 1}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Who Can Benefit */}
        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Patient Selection
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                Who Should Consider Semen Analysis?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                Semen analysis may be recommended as part of the fertility
                evaluation for men in different clinical situations.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {candidates.map((item, index) => (
                <div
                  key={index}
                  className="bg-[#faf7f8] rounded-xl p-6 border border-gray-100"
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
        <section className="bg-[#fdf2f6] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Testing Process
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                How Is AI-Assisted Semen Analysis Performed?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                The process involves proper sample collection, laboratory
                examination and interpretation of the findings.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className="bg-white rounded-xl p-7 shadow-sm hover:shadow-md transition"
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
        <section className="bg-[#faf7f8] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Key Advantages
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3">
                Benefits of AI-Assisted Analysis
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 border border-gray-100"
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
                Important Information
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3">
                Limitations and Considerations
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto mt-4">
                AI-assisted technology can support laboratory assessment,
                but results must be interpreted carefully and in the
                context of the complete fertility evaluation.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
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

        {/* Interpretation */}
        <section className="bg-gray-900 py-16 md:py-20 text-white">
          <div className="max-w-6xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-300 font-semibold uppercase tracking-wider text-sm">
                Understanding Your Report
              </span>

              <h2 className="text-2xl md:text-4xl font-bold mt-3 mb-4">
                What Influences Male Fertility Assessment?
              </h2>

              <p className="text-gray-300 max-w-3xl mx-auto">
                Semen analysis findings are considered alongside several
                other factors before a fertility treatment plan is
                recommended.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {factors.map((factor, index) => (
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
        <section className="py-16 md:py-20">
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
              Take the First Step Towards Understanding Male Fertility
            </h2>

            <p className="text-pink-100 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-8">
              If you are facing difficulty conceiving or have concerns
              about sperm health, a semen analysis can be an important
              first step in understanding male fertility factors.
              Consult a fertility specialist for appropriate evaluation
              and guidance.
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
              educational purposes and should not be considered a
              substitute for individual medical advice. Semen analysis
              results should be interpreted by a qualified healthcare
              professional. Further investigations may be recommended
              depending on the patient's medical history and clinical
              findings.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default AISemenAnalysis;
