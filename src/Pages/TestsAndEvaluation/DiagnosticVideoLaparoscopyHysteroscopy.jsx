
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import lab0 from "../../assets/lab0.png";

const DiagnosticVideoLaparoscopyHysteroscopy = () => {
  const procedureTypes = [
    {
      title: "Diagnostic Video Laparoscopy",
      description:
        "Laparoscopy is a minimally invasive surgical procedure in which a thin camera is inserted through small abdominal incisions to examine the uterus, fallopian tubes, ovaries and surrounding pelvic structures. It can help identify conditions such as endometriosis, pelvic adhesions and certain tubal abnormalities.",
    },
    {
      title: "Diagnostic Hysteroscopy",
      description:
        "Hysteroscopy involves passing a thin camera through the cervix into the uterus to directly examine the uterine cavity. It helps identify abnormalities such as endometrial polyps, adhesions, fibroids projecting into the cavity and other structural concerns.",
    },
  ];

  const candidates = [
    "Women experiencing unexplained infertility after initial investigations.",
    "Patients with suspected endometriosis or pelvic adhesions.",
    "Women with suspected uterine polyps or submucosal fibroids.",
    "Patients experiencing recurrent pregnancy loss who need further evaluation.",
    "Women with abnormal uterine bleeding or persistent menstrual concerns.",
    "Patients with suspected abnormalities of the fallopian tubes or uterine cavity.",
  ];

  const laparoscopySteps = [
    {
      number: "01",
      title: "Preoperative Assessment",
      description:
        "The doctor reviews medical history, examination findings, imaging reports and other investigations to determine whether laparoscopy is appropriate.",
    },
    {
      number: "02",
      title: "Anaesthesia",
      description:
        "The procedure is generally performed under general anaesthesia so that the patient remains asleep and comfortable.",
    },
    {
      number: "03",
      title: "Small Incisions",
      description:
        "Small incisions are made in the abdominal wall, usually near the navel, to introduce the laparoscope and surgical instruments.",
    },
    {
      number: "04",
      title: "Pelvic Examination",
      description:
        "The abdomen is gently inflated with carbon dioxide gas to create space. The camera allows the surgeon to examine the uterus, ovaries, fallopian tubes and surrounding structures.",
    },
    {
      number: "05",
      title: "Additional Assessment",
      description:
        "When clinically indicated, the surgeon may assess tubal patency using a suitable dye test or perform treatment for selected abnormalities.",
    },
    {
      number: "06",
      title: "Completion and Recovery",
      description:
        "Instruments are removed, the gas is released and the small incisions are closed. The patient is monitored during recovery.",
    },
  ];

  const hysteroscopySteps = [
    {
      number: "01",
      title: "Preoperative Evaluation",
      description:
        "The doctor reviews symptoms, ultrasound findings and medical history to assess the need for hysteroscopy.",
    },
    {
      number: "02",
      title: "Anaesthesia or Pain Management",
      description:
        "The anaesthesia or pain-management approach depends on the type of hysteroscopy, the procedure planned and individual patient factors.",
    },
    {
      number: "03",
      title: "Insertion of Hysteroscope",
      description:
        "A thin camera is gently passed through the vagina and cervix into the uterine cavity. An abdominal incision is not required.",
    },
    {
      number: "04",
      title: "Uterine Cavity Examination",
      description:
        "A suitable distension medium is used to expand the uterine cavity so that the doctor can examine its lining and internal structures.",
    },
    {
      number: "05",
      title: "Diagnosis or Treatment",
      description:
        "If indicated and planned, selected abnormalities such as polyps, adhesions or certain fibroids may be treated during the same procedure.",
    },
    {
      number: "06",
      title: "Completion and Recovery",
      description:
        "The hysteroscope is removed and the patient is observed. Recovery time depends on whether the procedure was diagnostic or operative.",
    },
  ];

  const benefits = [
    {
      title: "Direct Visual Examination",
      description:
        "Both procedures allow doctors to directly examine reproductive structures that may not be fully evaluated through routine imaging alone.",
    },
    {
      title: "Identifies Different Conditions",
      description:
        "Laparoscopy can help identify endometriosis and pelvic adhesions, while hysteroscopy helps assess abnormalities inside the uterine cavity.",
    },
    {
      title: "Diagnosis and Treatment",
      description:
        "Selected abnormalities may be treated during the same procedure when clinically appropriate and when consent and preparation allow.",
    },
    {
      title: "Minimally Invasive Approach",
      description:
        "Laparoscopy uses small abdominal incisions, while hysteroscopy reaches the uterine cavity through the cervix without an abdominal incision.",
    },
  ];

  const considerations = [
    {
      title: "Anaesthesia Requirements",
      description:
        "Laparoscopy generally requires general anaesthesia. Hysteroscopy may be performed with different anaesthesia or pain-management approaches depending on its type.",
    },
    {
      title: "Possible Bleeding or Infection",
      description:
        "Both procedures carry a risk of bleeding or infection, although serious complications are uncommon.",
    },
    {
      title: "Risk of Organ Injury",
      description:
        "Laparoscopy carries a small risk of injury to surrounding organs, blood vessels or structures during abdominal entry or surgery.",
    },
    {
      title: "Procedure-Specific Risks",
      description:
        "Hysteroscopy may rarely cause uterine perforation, fluid-related complications or injury to surrounding structures.",
    },
    {
      title: "Recovery Period",
      description:
        "Laparoscopy generally requires more recovery time than diagnostic hysteroscopy. The recovery period varies according to the procedure performed.",
    },
    {
      title: "Not Required for Everyone",
      description:
        "These procedures are not routine tests for every infertility patient. They are recommended when symptoms or investigation findings justify further evaluation.",
    },
  ];

  const factors = [
    "The presence and severity of endometriosis.",
    "Pelvic adhesions affecting reproductive organs.",
    "The condition and appearance of the fallopian tubes.",
    "Uterine polyps, adhesions or fibroids affecting the cavity.",
    "Previous pelvic infections or abdominal surgeries.",
    "Other fertility factors involving ovulation, egg reserve and sperm health.",
  ];

  const faqs = [
    {
      question:
        "What is the difference between diagnostic laparoscopy and hysteroscopy?",
      answer:
        "Laparoscopy uses a camera inserted through small abdominal incisions to examine pelvic organs outside the uterus, including the ovaries, fallopian tubes and external surface of the uterus. Hysteroscopy uses a thin camera passed through the cervix to examine the inside of the uterine cavity.",
    },
    {
      question: "Why are laparoscopy and hysteroscopy recommended in infertility?",
      answer:
        "They may be recommended when initial investigations suggest conditions such as endometriosis, pelvic adhesions, tubal abnormalities, uterine polyps or intrauterine adhesions that need direct examination.",
    },
    {
      question: "Can both procedures be performed together?",
      answer:
        "Yes. In selected patients, laparoscopy and hysteroscopy can be performed during the same anaesthesia session. The decision depends on the clinical indication, patient's condition and planned treatment.",
    },
    {
      question: "Is diagnostic laparoscopy painful?",
      answer:
        "Laparoscopy is generally performed under general anaesthesia, so the patient does not feel the procedure itself. Some abdominal discomfort, bloating or shoulder-tip pain may occur afterwards due to the gas used during the procedure.",
    },
    {
      question: "Is hysteroscopy a major surgery?",
      answer:
        "Diagnostic hysteroscopy is generally a minor procedure. Operative hysteroscopy may involve additional treatment, such as removal of polyps or adhesions, and its complexity depends on the condition being treated.",
    },
    {
      question: "Can hysteroscopy detect uterine polyps and fibroids?",
      answer:
        "Yes. Hysteroscopy allows direct visual examination of the uterine cavity and can identify polyps, adhesions and fibroids that project into the cavity. Selected abnormalities may also be treated during the procedure.",
    },
    {
      question: "Can laparoscopy detect endometriosis?",
      answer:
        "Yes. Laparoscopy allows direct examination of the pelvic cavity and can help identify endometriosis and pelvic adhesions. Biopsy or treatment may be performed when indicated.",
    },
    {
      question: "How long does recovery take after laparoscopy?",
      answer:
        "Recovery depends on whether the procedure was purely diagnostic or included additional surgery. Many patients need several days to resume routine activities, while more extensive procedures may require a longer recovery period.",
    },
    {
      question: "Does hysteroscopy require an abdominal incision?",
      answer:
        "No. Hysteroscopy is performed by passing a thin camera through the vagina and cervix into the uterus. It does not require an abdominal incision.",
    },
    {
      question: "Do these procedures guarantee pregnancy?",
      answer:
        "No. Laparoscopy and hysteroscopy are diagnostic or operative procedures, not guarantees of pregnancy. Their potential benefit depends on the condition identified, the treatment performed and other fertility factors.",
    },
    {
      question: "Are laparoscopy and hysteroscopy necessary for every IVF patient?",
      answer:
        "No. They are not routinely required for every IVF patient. A specialist recommends them when there is a specific clinical reason to examine or treat pelvic or uterine abnormalities.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Diagnostic Laparoscopy & Hysteroscopy in Prayagraj | Arpit Test Tube Baby Centre
        </title>

        <meta
          name="description"
          content="Learn about diagnostic video laparoscopy and hysteroscopy at Arpit Test Tube Baby Centre, Prayagraj. Understand their role in infertility evaluation, endometriosis, pelvic adhesions and uterine abnormalities."
        />

        <meta
          name="keywords"
          content="Diagnostic Laparoscopy Prayagraj, Diagnostic Hysteroscopy Prayagraj, Video Laparoscopy, Infertility Surgery, Endometriosis Diagnosis, Uterine Polyp Treatment, Pelvic Adhesions, Fertility Evaluation"
        />

        <meta
          property="og:title"
          content="Diagnostic Video Laparoscopy & Hysteroscopy | Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:description"
          content="Advanced minimally invasive procedures for evaluating pelvic organs and the uterine cavity during infertility investigations."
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
                  Minimally Invasive Gynaecological Procedures
                </span>

                <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900 mb-6">
                  Diagnostic Video
                  <span className="block text-pink-800">
                    Laparoscopy & Hysteroscopy
                  </span>
                </h1>

                <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-7">
                  Diagnostic laparoscopy and hysteroscopy are specialised
                  procedures that allow doctors to directly examine
                  reproductive organs. They help investigate selected
                  causes of infertility, pelvic pain, abnormal bleeding
                  and recurrent pregnancy loss.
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
                    Direct Visual Assessment
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    Minimally Invasive
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    Fertility Evaluation
                  </span>
                </div>
              </div>

              <div className="relative">
                <img
                  src={lab0}
                  alt="Minimally invasive diagnostic procedures"
                  className="w-full h-[320px] md:h-[460px] object-cover rounded-2xl shadow-xl"
                />

                <div className="absolute -bottom-5 left-5 md:left-8 bg-white shadow-lg rounded-xl p-5 max-w-xs">
                  <p className="text-pink-800 font-bold text-lg">
                    Advanced Diagnostic Care
                  </p>

                  <p className="text-gray-600 text-sm">
                    Detailed examination of pelvic organs and the uterine cavity.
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
              Understanding the Procedures
            </span>

            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-6">
              What Are Diagnostic Laparoscopy and Hysteroscopy?
            </h2>

            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Laparoscopy and hysteroscopy are two different minimally
              invasive procedures used to examine the female reproductive
              system. Laparoscopy evaluates organs and structures within
              the pelvic cavity, while hysteroscopy provides a direct view
              of the inside of the uterus. Depending on the findings,
              selected conditions may also be treated during the same
              procedure.
            </p>
          </div>
        </section>

        {/* Procedure Types */}
        <section className="bg-[#faf7f8] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Two Different Approaches
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                Types of Diagnostic Procedures
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                Each procedure examines a different area of the reproductive
                system and is recommended according to the clinical need.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {procedureTypes.map((procedure, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-7 shadow-sm border border-gray-100 hover:shadow-md transition"
                >
                  <div className="w-12 h-12 rounded-full bg-pink-100 text-pink-800 flex items-center justify-center font-bold mb-5">
                    0{index + 1}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {procedure.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {procedure.description}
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
                Who May Need These Procedures?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                These procedures may be recommended when symptoms,
                examination findings or previous investigations indicate
                the need for direct visual assessment.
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

        {/* Laparoscopy Procedure */}
        <section className="bg-[#fdf2f6] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Procedure 01
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                How Is Diagnostic Laparoscopy Performed?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                Laparoscopy is performed through small abdominal incisions
                using a camera and specialised instruments.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {laparoscopySteps.map((step) => (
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

        {/* Hysteroscopy Procedure */}
        <section className="py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Procedure 02
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                How Is Diagnostic Hysteroscopy Performed?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                Hysteroscopy allows direct examination of the uterine
                cavity through the cervix without an abdominal incision.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {hysteroscopySteps.map((step) => (
                <div
                  key={step.number}
                  className="bg-[#faf7f8] rounded-xl p-7 border border-gray-100 hover:shadow-md transition"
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
                Benefits of Laparoscopy & Hysteroscopy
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
                Important Considerations
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3">
                Risks and Limitations
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto mt-4">
                Like all medical procedures, laparoscopy and hysteroscopy
                have potential risks. These vary according to the procedure
                and the patient's health.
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

        {/* Diagnostic Findings */}
        <section className="bg-gray-900 py-16 md:py-20 text-white">
          <div className="max-w-6xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-300 font-semibold uppercase tracking-wider text-sm">
                What Can Be Evaluated?
              </span>

              <h2 className="text-2xl md:text-4xl font-bold mt-3 mb-4">
                Conditions That May Be Identified
              </h2>

              <p className="text-gray-300 max-w-3xl mx-auto">
                The findings from these procedures help doctors understand
                certain structural or pelvic factors that may affect
                reproductive health and fertility.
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
              Get the Right Evaluation for Your Fertility Concerns
            </h2>

            <p className="text-pink-100 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-8">
              If you are experiencing unexplained infertility, pelvic
              discomfort or recurrent pregnancy loss, consult a specialist
              to understand whether diagnostic laparoscopy or hysteroscopy
              may be appropriate for you.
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
              for individual medical advice. The need for diagnostic
              laparoscopy or hysteroscopy should be determined by a qualified
              healthcare professional after reviewing the patient's medical
              history, symptoms and investigation findings.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default DiagnosticVideoLaparoscopyHysteroscopy;
