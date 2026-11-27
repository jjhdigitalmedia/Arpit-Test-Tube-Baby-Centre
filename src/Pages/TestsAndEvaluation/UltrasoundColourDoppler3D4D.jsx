
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import lab0 from "../../assets/lab0.png";

const UltrasoundColourDoppler3D4D = () => {
  const scanTypes = [
    {
      title: "2D Ultrasound",
      description:
        "Provides two-dimensional images of the uterus, ovaries and other pelvic structures. It is commonly used for routine gynaecological and fertility assessments.",
    },
    {
      title: "3D Ultrasound",
      description:
        "Creates three-dimensional images of reproductive structures, helping provide a more detailed view of uterine shape and certain anatomical abnormalities.",
    },
    {
      title: "4D Ultrasound",
      description:
        "Adds real-time movement to 3D imaging, allowing dynamic visualisation of structures during the examination.",
    },
    {
      title: "Colour Doppler",
      description:
        "Uses colour-coded imaging to assess the direction and pattern of blood flow in selected blood vessels and reproductive organs.",
    },
  ];

  const candidates = [
    "Women undergoing evaluation for uterine abnormalities or structural concerns.",
    "Patients experiencing recurrent pregnancy loss who need further uterine assessment.",
    "Women undergoing infertility evaluation or IVF treatment planning.",
    "Individuals with suspected uterine fibroids, polyps or congenital uterine variations.",
    "Patients who require assessment of selected pelvic blood-flow patterns.",
    "Women who need detailed pelvic imaging based on their symptoms or clinical findings.",
  ];

  const steps = [
    {
      number: "01",
      title: "Initial Consultation",
      description:
        "The doctor reviews medical history, symptoms, menstrual cycle and the reason for recommending the ultrasound examination.",
    },
    {
      number: "02",
      title: "Preparation for the Scan",
      description:
        "Preparation depends on the type of scan. A full bladder may be required for some abdominal scans, while transvaginal scans generally require an empty bladder.",
    },
    {
      number: "03",
      title: "Ultrasound Examination",
      description:
        "The scan is performed using an abdominal or transvaginal ultrasound probe, depending on the clinical requirement and suitability.",
    },
    {
      number: "04",
      title: "3D and 4D Imaging",
      description:
        "When indicated, additional imaging is performed to obtain three-dimensional views or real-time visualisation of selected structures.",
    },
    {
      number: "05",
      title: "Colour Doppler Assessment",
      description:
        "Doppler imaging may be used to evaluate selected blood-flow patterns in the uterus, ovaries or other relevant areas.",
    },
    {
      number: "06",
      title: "Report and Interpretation",
      description:
        "The findings are reviewed and interpreted alongside symptoms, medical history and other investigations to guide further care.",
    },
  ];

  const benefits = [
    {
      title: "Detailed Anatomical Imaging",
      description:
        "3D ultrasound can provide additional views of uterine anatomy and help assess certain structural abnormalities.",
    },
    {
      title: "Assessment of Blood Flow",
      description:
        "Colour Doppler provides information about blood-flow patterns in selected vessels and pelvic structures.",
    },
    {
      title: "Supports Fertility Evaluation",
      description:
        "Ultrasound imaging helps assess the uterus and ovaries during infertility investigations and treatment planning.",
    },
    {
      title: "Non-Surgical Examination",
      description:
        "Ultrasound uses sound waves rather than ionising radiation and is generally a non-invasive imaging method.",
    },
  ];

  const considerations = [
    {
      title: "Not Every Scan Requires 3D or 4D",
      description:
        "Routine 2D ultrasound is sufficient for many gynaecological and fertility assessments. Advanced imaging is recommended when clinically useful.",
    },
    {
      title: "Image Quality Can Vary",
      description:
        "The quality of images may depend on the examination approach, patient's anatomy, equipment and other technical factors.",
    },
    {
      title: "Not All Abnormalities Are Detected",
      description:
        "Ultrasound may not identify every small or subtle abnormality. Additional investigations may be needed in selected cases.",
    },
    {
      title: "Results Need Clinical Interpretation",
      description:
        "Ultrasound and Doppler findings must be interpreted in the context of symptoms, medical history and other test results.",
    },
  ];

  const factors = [
    "The type of ultrasound examination recommended.",
    "The clinical question being investigated.",
    "The position and accessibility of the structures being examined.",
    "Image quality and technical limitations.",
    "The experience of the person performing and interpreting the scan.",
    "The need for additional investigations based on the findings.",
  ];

  const faqs = [
    {
      question: "What is a 3D and 4D ultrasound?",
      answer:
        "3D ultrasound creates three-dimensional images of body structures, while 4D ultrasound adds real-time movement to those images. These techniques may provide additional information in selected examinations.",
    },
    {
      question: "What is Colour Doppler ultrasound?",
      answer:
        "Colour Doppler is an ultrasound technique that uses colour-coded imaging to assess the direction and pattern of blood flow in selected blood vessels and organs.",
    },
    {
      question: "Why is ultrasound used in fertility evaluation?",
      answer:
        "Ultrasound helps assess the uterus, endometrium and ovaries. It can help identify certain structural abnormalities, monitor ovarian follicles and support fertility treatment planning.",
    },
    {
      question: "Can 3D ultrasound detect uterine abnormalities?",
      answer:
        "3D ultrasound can provide detailed views of the uterine cavity and outer uterine contour. It may help evaluate certain congenital uterine variations and other structural concerns. Further testing may be recommended when necessary.",
    },
    {
      question: "Is Colour Doppler necessary for every fertility patient?",
      answer:
        "No. Colour Doppler is not required in every fertility evaluation. It is used when the doctor considers blood-flow assessment relevant to the clinical question.",
    },
    {
      question: "Is a 3D or 4D ultrasound painful?",
      answer:
        "Ultrasound examinations are generally well tolerated. An abdominal scan is usually painless. A transvaginal scan may cause mild temporary discomfort in some individuals.",
    },
    {
      question: "Is transvaginal ultrasound better than abdominal ultrasound?",
      answer:
        "Neither approach is universally better. Transvaginal ultrasound often provides more detailed views of pelvic structures, while abdominal ultrasound is useful in other situations. The choice depends on the clinical requirement and patient's suitability.",
    },
    {
      question: "Does ultrasound use radiation?",
      answer:
        "No. Ultrasound uses high-frequency sound waves and does not use ionising radiation like X-rays or CT scans.",
    },
    {
      question: "Does 3D or 4D ultrasound improve IVF success rates?",
      answer:
        "These imaging techniques may provide additional diagnostic information in selected cases, but they do not independently guarantee or directly establish higher IVF success rates.",
    },
    {
      question: "How long does an ultrasound examination take?",
      answer:
        "The duration depends on the type of scan and the structures being assessed. The doctor or imaging centre can provide an estimate based on the examination planned.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          3D & 4D Ultrasound and Colour Doppler in Prayagraj | Arpit Test Tube Baby Centre
        </title>

        <meta
          name="description"
          content="Explore 3D and 4D ultrasound and Colour Doppler imaging at Arpit Test Tube Baby Centre, Prayagraj. Learn about pelvic imaging, uterine assessment, blood-flow evaluation and fertility diagnosis."
        />

        <meta
          name="keywords"
          content="3D Ultrasound Prayagraj, 4D Ultrasound Prayagraj, Colour Doppler Prayagraj, Fertility Ultrasound, Pelvic Ultrasound, Uterine Ultrasound, IVF Ultrasound, Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:title"
          content="3D & 4D Ultrasound and Colour Doppler | Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:description"
          content="Advanced ultrasound imaging for gynaecological evaluation and fertility assessment."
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
                  Advanced Diagnostic Imaging
                </span>

                <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900 mb-6">
                  3D & 4D Ultrasound
                  <span className="block text-pink-800">
                    & Colour Doppler
                  </span>
                </h1>

                <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-7">
                  Advanced ultrasound imaging helps doctors examine
                  reproductive organs and evaluate selected blood-flow
                  patterns. 3D, 4D and Colour Doppler technologies provide
                  additional imaging information that may support
                  gynaecological assessment and fertility treatment planning.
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
                    Advanced Imaging
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    Pelvic Assessment
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    Blood-Flow Evaluation
                  </span>
                </div>
              </div>

              <div className="relative">
                <img
                  src={lab0}
                  alt="Advanced ultrasound and diagnostic imaging facilities"
                  className="w-full h-[320px] md:h-[460px] object-cover rounded-2xl shadow-xl"
                />

                <div className="absolute -bottom-5 left-5 md:left-8 bg-white shadow-lg rounded-xl p-5 max-w-xs">
                  <p className="text-pink-800 font-bold text-lg">
                    Advanced Imaging
                  </p>

                  <p className="text-gray-600 text-sm">
                    Detailed visualisation to support informed medical decisions.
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
              Understanding the Technology
            </span>

            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-6">
              What Are 3D & 4D Ultrasound and Colour Doppler?
            </h2>

            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Ultrasound is an imaging technique that uses high-frequency
              sound waves to create images of internal organs. In
              gynaecological and fertility care, it helps assess the uterus,
              endometrium and ovaries. 3D imaging provides three-dimensional
              views, 4D imaging displays real-time movement, and Colour
              Doppler helps evaluate blood-flow patterns in selected vessels.
              The appropriate technique is selected according to the
              patient's medical needs.
            </p>
          </div>
        </section>

        {/* Scan Types */}
        <section className="bg-[#faf7f8] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Imaging Techniques
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                Understanding Different Ultrasound Technologies
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                Each ultrasound technique offers different information.
                The doctor recommends the imaging method according to
                the purpose of the examination.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {scanTypes.map((scan, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition"
                >
                  <div className="w-11 h-11 rounded-full bg-pink-100 text-pink-800 flex items-center justify-center font-bold mb-4">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {scan.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed text-sm">
                    {scan.description}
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
                Clinical Applications
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                Who May Benefit from These Ultrasound Scans?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                Advanced ultrasound imaging may be recommended for
                patients who need detailed assessment of reproductive
                organs or selected pelvic structures.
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
                Step-by-Step Process
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                How Is the Ultrasound Examination Performed?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                The examination is planned according to the clinical
                requirement and may involve abdominal or transvaginal
                imaging.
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
        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Key Advantages
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3">
                Benefits of Advanced Ultrasound Imaging
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="bg-[#faf7f8] rounded-xl p-6 border border-gray-100"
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
        <section className="bg-[#faf7f8] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Important Considerations
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3">
                Limitations of Ultrasound Imaging
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto mt-4">
                Although ultrasound is a valuable diagnostic tool,
                no single imaging technique can identify every condition.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {considerations.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 bg-white rounded-xl p-6"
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

        {/* Interpretation Factors */}
        <section className="bg-gray-900 py-16 md:py-20 text-white">
          <div className="max-w-6xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-300 font-semibold uppercase tracking-wider text-sm">
                Understanding Your Scan
              </span>

              <h2 className="text-2xl md:text-4xl font-bold mt-3 mb-4">
                Factors That Influence Ultrasound Findings
              </h2>

              <p className="text-gray-300 max-w-3xl mx-auto">
                Scan findings are interpreted according to the purpose
                of the examination, image quality and the patient's
                clinical condition.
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
              Get a Better Understanding of Your Reproductive Health
            </h2>

            <p className="text-pink-100 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-8">
              If you have been advised to undergo an ultrasound examination
              or need further evaluation for fertility concerns, consult
              a specialist to understand which imaging technique is
              appropriate for you.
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
              for individual medical advice. The type of ultrasound
              examination required should be decided by a qualified
              healthcare professional based on clinical findings and
              individual medical needs.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default UltrasoundColourDoppler3D4D;
