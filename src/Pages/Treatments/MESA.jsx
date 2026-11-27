
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import lab0 from "../../assets/lab0.png";

const MESA = () => {
  const indications = [
    "Men diagnosed with obstructive azoospermia, where sperm production may be present but sperm cannot enter the ejaculate.",
    "Men who have undergone vasectomy and are considering biological parenthood.",
    "Patients with congenital absence or blockage of the vas deferens.",
    "Men with epididymal blockage due to previous infection, inflammation or surgery.",
    "Patients with previous unsuccessful attempts at sperm retrieval using other methods.",
    "Men who require surgical sperm retrieval for an IVF-ICSI treatment plan.",
  ];

  const steps = [
    {
      number: "01",
      title: "Preoperative Evaluation",
      description:
        "The specialist reviews medical history, physical examination, semen reports, hormone levels and previous investigations to confirm the cause of azoospermia and suitability for MESA.",
    },
    {
      number: "02",
      title: "Anaesthesia",
      description:
        "The procedure is performed using an appropriate anaesthesia plan. The choice depends on the patient's health, surgical approach and the anaesthetist's assessment.",
    },
    {
      number: "03",
      title: "Surgical Exposure",
      description:
        "A small incision is made to expose the epididymis. The surgeon uses an operating microscope to identify suitable epididymal tubules.",
    },
    {
      number: "04",
      title: "Sperm Aspiration",
      description:
        "Fluid is carefully aspirated from selected epididymal tubules using specialised microsurgical instruments and a fine aspiration pipette.",
    },
    {
      number: "05",
      title: "Laboratory Examination",
      description:
        "The collected fluid is examined by the embryology team to identify sperm and assess their suitability for use in assisted reproduction.",
    },
    {
      number: "06",
      title: "ICSI or Cryopreservation",
      description:
        "Retrieved sperm may be used for ICSI or frozen for future treatment, depending on sperm availability, quality and the treatment plan.",
    },
  ];

  const benefits = [
    {
      title: "Sperm Retrieval from the Epididymis",
      description:
        "MESA provides a surgical approach to retrieve sperm directly from the epididymis in selected men with obstructive azoospermia.",
    },
    {
      title: "Microsurgical Precision",
      description:
        "An operating microscope helps the surgeon identify suitable epididymal tubules and perform controlled sperm aspiration.",
    },
    {
      title: "Potential for Sperm Freezing",
      description:
        "When sufficient suitable sperm are retrieved, some may be cryopreserved for future ICSI cycles, subject to laboratory assessment.",
    },
    {
      title: "Option for Biological Parenthood",
      description:
        "Retrieved sperm may be used in ICSI to help selected couples pursue pregnancy using the man's own sperm.",
    },
  ];

  const considerations = [
    {
      title: "Surgical Procedure",
      description:
        "MESA requires a surgical incision and specialised microsurgical expertise. It is more invasive than percutaneous sperm aspiration techniques.",
    },
    {
      title: "Anaesthesia-Related Risks",
      description:
        "As with other surgical procedures, anaesthesia may carry risks that are assessed individually before treatment.",
    },
    {
      title: "Pain, Swelling or Bruising",
      description:
        "Temporary discomfort, swelling or bruising may occur around the surgical area during recovery.",
    },
    {
      title: "Bleeding or Infection",
      description:
        "There is a risk of bleeding, haematoma or infection at the surgical site, although serious complications are uncommon.",
    },
    {
      title: "Possible Retrieval Failure",
      description:
        "Sperm retrieval is not guaranteed. The outcome depends on the underlying cause of obstruction, epididymal condition and individual factors.",
    },
    {
      title: "ICSI Is Usually Required",
      description:
        "Epididymal sperm are generally used for ICSI rather than conventional IVF. Pregnancy is not guaranteed even when sperm are successfully retrieved.",
    },
  ];

  const factors = [
    "The underlying cause and location of the obstruction.",
    "The condition of the epididymis and availability of sperm.",
    "The number and quality of sperm retrieved.",
    "The embryology laboratory's ability to identify and process sperm.",
    "Female partner's age and reproductive health.",
    "Egg quality, embryo development and other treatment-related factors.",
  ];

  const faqs = [
    {
      question: "What is MESA?",
      answer:
        "MESA stands for Microepididymal Sperm Aspiration. It is a microsurgical procedure in which sperm-containing fluid is collected directly from the epididymis. It is generally used in men with obstructive azoospermia.",
    },
    {
      question: "Who is a suitable candidate for MESA?",
      answer:
        "MESA may be considered for men with obstructive azoospermia, including those with vasectomy-related obstruction, congenital absence of the vas deferens or epididymal blockage. A specialist evaluates the cause of obstruction before recommending the procedure.",
    },
    {
      question: "What is the difference between MESA and PESA?",
      answer:
        "MESA is a microsurgical procedure involving surgical exposure of the epididymis and sperm aspiration under magnification. PESA, or Percutaneous Epididymal Sperm Aspiration, uses a needle passed through the skin to aspirate sperm from the epididymis without surgical exposure.",
    },
    {
      question: "Is MESA performed under general anaesthesia?",
      answer:
        "MESA is commonly performed under general anaesthesia, although the anaesthesia plan may vary according to the patient, surgical approach and specialist's assessment.",
    },
    {
      question: "Can MESA help men after vasectomy?",
      answer:
        "Yes. Men with vasectomy-related obstruction may be candidates for MESA. The retrieved sperm can be used for ICSI. Depending on individual circumstances, surgical reversal of vasectomy may also be discussed as an alternative.",
    },
    {
      question: "Can the sperm retrieved through MESA be frozen?",
      answer:
        "Yes. If sufficient suitable sperm are retrieved, they may be cryopreserved for future use. The decision depends on sperm availability, laboratory findings and the planned fertility treatment.",
    },
    {
      question: "Is IVF required after MESA?",
      answer:
        "Retrieved epididymal sperm are generally used through ICSI, a specialised form of IVF in which an individual sperm is injected into an egg. Conventional IVF is usually not suitable for epididymal sperm retrieval cases.",
    },
    {
      question: "Does MESA guarantee pregnancy?",
      answer:
        "No. MESA is a sperm retrieval procedure, not a pregnancy treatment by itself. Successful sperm retrieval does not guarantee fertilisation, embryo development, implantation or pregnancy. Outcomes depend on several factors involving both partners.",
    },
    {
      question: "What are the possible risks of MESA?",
      answer:
        "Possible risks include pain, swelling, bruising, bleeding, infection, anaesthesia-related complications and injury to epididymal structures. The treating specialist will explain the individual risks before the procedure.",
    },
    {
      question: "How long does recovery take after MESA?",
      answer:
        "Recovery varies from person to person. Some discomfort and swelling may occur for a few days. Patients should follow the surgeon's instructions regarding wound care, physical activity and follow-up.",
    },
    {
      question: "Is MESA suitable for every man with azoospermia?",
      answer:
        "No. Azoospermia can be obstructive or non-obstructive. MESA is mainly used for obstructive azoospermia. Men with non-obstructive azoospermia may require a different evaluation and sperm retrieval approach.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          MESA Treatment in Prayagraj | Microepididymal Sperm Aspiration
        </title>

        <meta
          name="description"
          content="Learn about MESA (Microepididymal Sperm Aspiration) at Arpit Test Tube Baby Centre, Prayagraj. Understand sperm retrieval for obstructive azoospermia, the procedure, ICSI treatment and recovery."
        />

        <meta
          name="keywords"
          content="MESA Treatment Prayagraj, Microepididymal Sperm Aspiration, Surgical Sperm Retrieval, Obstructive Azoospermia, Male Infertility Treatment, Epididymal Sperm Retrieval, IVF ICSI Prayagraj"
        />

        <meta
          property="og:title"
          content="MESA – Microepididymal Sperm Aspiration | Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:description"
          content="Specialised surgical sperm retrieval for selected men with obstructive azoospermia as part of an IVF-ICSI treatment plan."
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
                  Advanced Male Fertility Treatment
                </span>

                <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900 mb-6">
                  MESA
                  <span className="block text-pink-800">
                    Microepididymal Sperm Aspiration
                  </span>
                </h1>

                <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-7">
                  MESA is a specialised microsurgical sperm retrieval
                  procedure used in selected men with obstructive
                  azoospermia. It involves collecting sperm directly
                  from the epididymis for use in assisted reproductive
                  treatments, particularly ICSI.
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
                    Microsurgical Technique
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    Sperm Retrieval
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    ICSI Treatment Support
                  </span>
                </div>
              </div>

              <div className="relative">
                <img
                  src={lab0}
                  alt="Advanced fertility laboratory"
                  className="w-full h-[320px] md:h-[460px] object-cover rounded-2xl shadow-xl"
                />

                <div className="absolute -bottom-5 left-5 md:left-8 bg-white shadow-lg rounded-xl p-5 max-w-xs">
                  <p className="text-pink-800 font-bold text-lg">
                    Surgical Sperm Retrieval
                  </p>

                  <p className="text-gray-600 text-sm">
                    A specialised option for selected cases of obstructive azoospermia.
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
              Understanding MESA
            </span>

            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-6">
              What Is Microepididymal Sperm Aspiration?
            </h2>

            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              In some men, sperm production takes place in the testes,
              but a blockage in the reproductive tract prevents sperm
              from appearing in the semen. This condition is known as
              obstructive azoospermia. MESA is a microsurgical technique
              used to retrieve sperm directly from the epididymis.
              The retrieved sperm can then be used for ICSI, or
              cryopreserved when suitable for future treatment.
            </p>
          </div>
        </section>

        {/* Who Can Benefit */}
        <section className="bg-[#faf7f8] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Patient Selection
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                Who May Benefit from MESA?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                MESA may be considered when sperm production is present
                but a blockage prevents sperm from reaching the ejaculate.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {indications.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm"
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
                Treatment Process
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                How Is the MESA Procedure Performed?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                MESA involves microsurgical access to the epididymis,
                careful sperm aspiration and laboratory assessment.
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
                Benefits of MESA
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
                Risks and Limitations of MESA
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto mt-4">
                MESA is a specialised surgical procedure. The potential
                benefits and risks should be discussed with the treating
                specialist before proceeding.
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

        {/* ICSI and Outcome */}
        <section className="bg-gray-900 py-16 md:py-20 text-white">
          <div className="max-w-6xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-300 font-semibold uppercase tracking-wider text-sm">
                After Sperm Retrieval
              </span>

              <h2 className="text-2xl md:text-4xl font-bold mt-3 mb-4">
                How Are Retrieved Sperm Used in Fertility Treatment?
              </h2>

              <p className="text-gray-300 max-w-3xl mx-auto">
                Sperm retrieved through MESA are generally used in
                Intracytoplasmic Sperm Injection (ICSI), a specialised
                technique within IVF treatment.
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

            <p className="text-gray-300 text-sm leading-relaxed text-center mt-10 max-w-4xl mx-auto">
              Sperm retrieval rates and pregnancy outcomes are different
              measures. MESA does not have a single fixed success rate
              applicable to every patient. Results depend on the cause
              of obstruction, sperm availability, laboratory findings
              and other fertility factors.
            </p>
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
              Explore Your Options for Surgical Sperm Retrieval
            </h2>

            <p className="text-pink-100 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-8">
              If you have been diagnosed with obstructive azoospermia
              or are unable to conceive due to a suspected sperm duct
              blockage, consult a fertility specialist to understand
              whether MESA or another sperm retrieval technique may
              be appropriate.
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
              substitute for individual medical advice. MESA is a
              specialised surgical procedure and may not be suitable
              for every patient with azoospermia. Treatment decisions
              should be made after evaluation by a qualified specialist.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default MESA;
