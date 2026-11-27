
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import lab0 from "../../assets/lab0.png";

const HSGSSG = () => {
  const testTypes = [
    {
      title: "Hysterosalpingography (HSG)",
      description:
        "HSG is an X-ray-based diagnostic test in which contrast dye is introduced through the cervix into the uterus. X-ray images help evaluate the shape of the uterine cavity and whether the fallopian tubes are open.",
    },
    {
      title: "Sono Salpingography (SSG)",
      description:
        "SSG is an ultrasound-guided procedure in which saline or a suitable contrast medium is introduced into the uterine cavity. Ultrasound helps assess the uterine cavity and the passage of fluid through the fallopian tubes.",
    },
  ];

  const candidates = [
    "Women with suspected blocked or damaged fallopian tubes.",
    "Couples experiencing difficulty conceiving without a known cause.",
    "Women with a history of pelvic infection or previous pelvic surgery.",
    "Patients with a history of ectopic pregnancy.",
    "Women who need evaluation of the uterine cavity before fertility treatment.",
    "Patients undergoing infertility investigations before IUI or other treatment options.",
  ];

  const steps = [
    {
      number: "01",
      title: "Initial Consultation",
      description:
        "The doctor reviews menstrual history, previous pregnancies, medical conditions, allergies and relevant fertility investigations.",
    },
    {
      number: "02",
      title: "Scheduling the Test",
      description:
        "The test is generally scheduled after menstrual bleeding has ended and before ovulation, when pregnancy can be reasonably excluded.",
    },
    {
      number: "03",
      title: "Preparation",
      description:
        "The patient is positioned for the examination. The cervix and vaginal area are prepared, and a small catheter is placed through the cervix.",
    },
    {
      number: "04",
      title: "Contrast or Saline Introduction",
      description:
        "For HSG, contrast dye is introduced into the uterus. For SSG, saline or a suitable contrast medium is introduced under ultrasound guidance.",
    },
    {
      number: "05",
      title: "Imaging Assessment",
      description:
        "X-ray images in HSG or ultrasound images in SSG are used to evaluate the uterine cavity and observe the passage of fluid through the fallopian tubes.",
    },
    {
      number: "06",
      title: "Report and Follow-Up",
      description:
        "The findings are reviewed by the doctor. Further investigations or treatment may be recommended depending on the results.",
    },
  ];

  const benefits = [
    {
      title: "Evaluates Tubal Patency",
      description:
        "Helps determine whether the fallopian tubes appear open or whether there may be an obstruction.",
    },
    {
      title: "Assesses the Uterine Cavity",
      description:
        "Can help identify certain uterine cavity abnormalities, such as filling defects or structural irregularities.",
    },
    {
      title: "Supports Fertility Planning",
      description:
        "The findings help doctors decide which fertility investigations or treatment options may be appropriate.",
    },
    {
      title: "Minimally Invasive Diagnostic Tests",
      description:
        "Both procedures are generally performed without surgery and usually allow patients to return home the same day.",
    },
  ];

  const considerations = [
    {
      title: "Temporary Discomfort",
      description:
        "Some women experience period-like cramps, pressure or mild discomfort during or shortly after the procedure.",
    },
    {
      title: "Small Risk of Infection",
      description:
        "There is a small risk of pelvic infection, particularly in patients with a history of pelvic infection or certain risk factors.",
    },
    {
      title: "Contrast-Related Reactions",
      description:
        "HSG involves iodinated contrast dye, which may rarely cause an allergic reaction. Relevant allergies should be discussed beforehand.",
    },
    {
      title: "Not Every Abnormality Is Detected",
      description:
        "These tests cannot identify every cause of infertility. Further evaluation, such as hysteroscopy or laparoscopy, may be required in selected cases.",
    },
  ];

  const factors = [
    "Whether one or both fallopian tubes are open.",
    "The presence and location of a possible tubal obstruction.",
    "The shape and appearance of the uterine cavity.",
    "Previous pelvic infections, surgery or ectopic pregnancy.",
    "Other fertility factors, including ovulation and sperm health.",
    "The patient's overall clinical history and treatment goals.",
  ];

  const faqs = [
    {
      question: "What is HSG in fertility evaluation?",
      answer:
        "Hysterosalpingography (HSG) is an X-ray-based test used to examine the uterine cavity and assess whether the fallopian tubes are open. A contrast dye is introduced through the cervix during the examination.",
    },
    {
      question: "What is Sono Salpingography (SSG)?",
      answer:
        "SSG is an ultrasound-guided procedure in which saline or a suitable contrast medium is introduced into the uterine cavity. The doctor observes the passage of fluid to assess the uterine cavity and fallopian tubes.",
    },
    {
      question: "What is the difference between HSG and SSG?",
      answer:
        "HSG uses X-rays and iodinated contrast dye, whereas SSG uses ultrasound guidance and saline or a suitable contrast medium. Both can help assess tubal patency, but the technique and imaging method are different.",
    },
    {
      question: "When should HSG or SSG be performed?",
      answer:
        "These tests are generally scheduled after the menstrual period has ended and before ovulation, often during the early part of the menstrual cycle. The exact timing should be decided by the treating doctor.",
    },
    {
      question: "Are HSG and SSG painful?",
      answer:
        "Some women experience mild to moderate cramping or pressure during the procedure. The level of discomfort varies between individuals and usually settles after the examination.",
    },
    {
      question: "Can HSG detect blocked fallopian tubes?",
      answer:
        "Yes. HSG can help identify whether the contrast dye passes through the fallopian tubes. However, an apparent blockage, particularly near the uterus, may sometimes be due to temporary tubal spasm and may need further assessment.",
    },
    {
      question: "Can HSG or SSG improve the chances of pregnancy?",
      answer:
        "These are primarily diagnostic procedures, not fertility treatments. Some studies suggest that pregnancy chances may temporarily improve after certain HSG procedures, particularly when oil-based contrast is used, but this is not guaranteed and depends on individual circumstances.",
    },
    {
      question: "Are there any risks associated with HSG?",
      answer:
        "Possible risks include temporary cramping, light spotting, infection and, rarely, an allergic reaction to contrast dye. The doctor will assess individual risk factors before recommending the test.",
    },
    {
      question: "Can I undergo HSG or SSG if I have an infection?",
      answer:
        "These procedures are generally postponed if an active pelvic infection is suspected or confirmed. Inform your doctor about fever, unusual vaginal discharge, pelvic pain or any history of pelvic infection.",
    },
    {
      question: "What happens if both fallopian tubes are blocked?",
      answer:
        "If both tubes appear blocked, the doctor may recommend further evaluation to confirm the findings. Depending on the cause and overall fertility assessment, treatment options may include selected surgical procedures or IVF.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          HSG & SSG Test in Prayagraj | Arpit Test Tube Baby Centre
        </title>

        <meta
          name="description"
          content="Learn about Hysterosalpingography (HSG) and Sono Salpingography (SSG) at Arpit Test Tube Baby Centre, Prayagraj. Understand fallopian tube evaluation, procedure, benefits and fertility assessment."
        />

        <meta
          name="keywords"
          content="HSG Test Prayagraj, SSG Test Prayagraj, Hysterosalpingography, Sono Salpingography, Fallopian Tube Blockage Test, Tubal Patency Test, Infertility Evaluation, IVF Centre Prayagraj"
        />

        <meta
          property="og:title"
          content="HSG & SSG Test in Prayagraj | Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:description"
          content="Understand HSG and SSG tests for evaluating fallopian tubes and uterine cavity during fertility investigations."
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
                  Fertility Diagnostic Tests
                </span>

                <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900 mb-6">
                  HSG & SSG Tests
                  <span className="block text-pink-800">
                    Evaluating Fallopian Tube Health
                  </span>
                </h1>

                <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-7">
                  Hysterosalpingography (HSG) and Sono Salpingography (SSG)
                  are diagnostic procedures used to evaluate the uterine
                  cavity and check whether the fallopian tubes are open.
                  These investigations play an important role in identifying
                  certain factors that may contribute to difficulty conceiving.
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
                    Tubal Evaluation
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    Uterine Assessment
                  </span>

                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    Fertility Investigation
                  </span>
                </div>
              </div>

              <div className="relative">
                <img
                  src={lab0}
                  alt="Diagnostic imaging facilities for fertility evaluation"
                  className="w-full h-[320px] md:h-[460px] object-cover rounded-2xl shadow-xl"
                />

                <div className="absolute -bottom-5 left-5 md:left-8 bg-white shadow-lg rounded-xl p-5 max-w-xs">
                  <p className="text-pink-800 font-bold text-lg">
                    Know Your Tubal Health
                  </p>

                  <p className="text-gray-600 text-sm">
                    Diagnostic imaging to support informed fertility decisions.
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
              Understanding the Tests
            </span>

            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-6">
              What Are HSG and SSG?
            </h2>

            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              The fallopian tubes play an essential role in natural
              conception because they provide the pathway through which
              the egg and sperm meet. If a tube is blocked or damaged,
              it may affect fertility. HSG and SSG are diagnostic
              investigations that help assess whether the tubes are open
              and examine the uterine cavity. The choice between these
              tests depends on the patient's medical history and the
              doctor's recommendation.
            </p>
          </div>
        </section>

        {/* Test Types */}
        <section className="bg-[#faf7f8] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Understanding the Difference
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                Types of Tubal Patency Tests
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                Both tests help evaluate the fallopian tubes, but they
                use different imaging methods.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {testTypes.map((test, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-7 shadow-sm border border-gray-100 hover:shadow-md transition"
                >
                  <div className="w-12 h-12 rounded-full bg-pink-100 text-pink-800 flex items-center justify-center font-bold mb-5">
                    0{index + 1}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {test.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {test.description}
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
                Who May Need Testing?
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                Who Can Benefit from HSG & SSG?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                These investigations may be recommended when a doctor
                needs to assess the fallopian tubes or uterine cavity
                during fertility evaluation.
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
                How Are HSG and SSG Performed?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                The exact procedure differs depending on whether HSG
                or SSG is recommended.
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
                Benefits of HSG & SSG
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
                Possible Discomforts and Limitations
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto mt-4">
                HSG and SSG are commonly performed diagnostic procedures,
                but patients should understand their possible discomforts
                and limitations.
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

        {/* Result Interpretation */}
        <section className="bg-gray-900 py-16 md:py-20 text-white">
          <div className="max-w-6xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-300 font-semibold uppercase tracking-wider text-sm">
                Understanding Your Report
              </span>

              <h2 className="text-2xl md:text-4xl font-bold mt-3 mb-4">
                What Do HSG & SSG Results Tell Us?
              </h2>

              <p className="text-gray-300 max-w-3xl mx-auto">
                The results provide useful information about tubal
                patency and the uterine cavity, but they are interpreted
                alongside the complete fertility assessment.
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
              Take the Next Step in Your Fertility Evaluation
            </h2>

            <p className="text-pink-100 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-8">
              If you are experiencing difficulty conceiving or have been
              advised to undergo HSG or SSG, consult a fertility specialist
              to understand the right investigation for your condition.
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
              for individual medical advice. HSG and SSG should be performed
              after appropriate clinical assessment. The choice of test
              depends on the patient's medical history and individual
              clinical requirements.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default HSGSSG;
