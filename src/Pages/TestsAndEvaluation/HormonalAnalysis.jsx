
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import lab0 from "../../assets/lab0.png";

const HormonalAnalysis = () => {
  const hormoneTests = [
    {
      title: "FSH (Follicle-Stimulating Hormone)",
      description:
        "Helps evaluate ovarian function and provides information about ovarian response, particularly when assessed at the appropriate stage of the menstrual cycle.",
    },
    {
      title: "LH (Luteinizing Hormone)",
      description:
        "Plays an important role in ovulation. Its levels may help assess ovulatory function and certain hormonal conditions.",
    },
    {
      title: "AMH (Anti-Müllerian Hormone)",
      description:
        "Provides an estimate of ovarian reserve. It helps assess the number of remaining eggs, but does not independently predict natural pregnancy.",
    },
    {
      title: "Prolactin",
      description:
        "Elevated prolactin levels can interfere with ovulation and menstrual regularity, making testing useful in selected cases.",
    },
    {
      title: "Thyroid Hormones (TSH)",
      description:
        "Thyroid function is important for menstrual health, ovulation and pregnancy. TSH testing helps identify possible thyroid-related issues.",
    },
    {
      title: "Estrogen and Progesterone",
      description:
        "These hormones help assess different aspects of the menstrual cycle, ovarian activity and ovulation, depending on when the tests are performed.",
    },
  ];

  const candidates = [
    "Women experiencing irregular, delayed or absent periods.",
    "Individuals with suspected PCOS or other hormonal disorders.",
    "Couples facing difficulty conceiving.",
    "Women with suspected ovulation-related problems.",
    "Individuals with symptoms suggesting thyroid or prolactin imbalance.",
    "Women undergoing fertility evaluation before IUI or IVF treatment.",
  ];

  const steps = [
    {
      number: "01",
      title: "Initial Consultation",
      description:
        "The fertility specialist reviews medical history, menstrual patterns, symptoms and previous test reports.",
    },
    {
      number: "02",
      title: "Test Selection",
      description:
        "Relevant hormone tests are recommended according to the individual's symptoms, age and fertility concerns.",
    },
    {
      number: "03",
      title: "Blood Sample Collection",
      description:
        "Blood samples are collected for the required hormonal investigations. Some tests may need to be performed on specific cycle days.",
    },
    {
      number: "04",
      title: "Laboratory Evaluation",
      description:
        "The samples are analysed to measure hormone levels such as FSH, LH, AMH, prolactin, thyroid hormones and others when indicated.",
    },
    {
      number: "05",
      title: "Result Interpretation",
      description:
        "The specialist interprets the results alongside symptoms, menstrual history, age and other relevant investigations.",
    },
    {
      number: "06",
      title: "Treatment Planning",
      description:
        "Based on the findings, further evaluation or an individualised treatment plan may be recommended.",
    },
  ];

  const benefits = [
    {
      title: "Identifies Hormonal Imbalances",
      description:
        "Helps detect hormonal variations that may contribute to menstrual irregularities or ovulation-related difficulties.",
    },
    {
      title: "Evaluates Ovarian Reserve",
      description:
        "Tests such as AMH and FSH provide useful information about ovarian reserve when interpreted in the right clinical context.",
    },
    {
      title: "Supports Fertility Assessment",
      description:
        "Hormonal investigations form an important part of evaluating certain causes of infertility.",
    },
    {
      title: "Guides Treatment Decisions",
      description:
        "The results can help specialists plan further investigations and select suitable fertility treatment options.",
    },
  ];

  const considerations = [
    {
      title: "Timing Matters",
      description:
        "Some hormone levels vary during the menstrual cycle. Certain tests need to be performed on specific cycle days.",
    },
    {
      title: "Results Need Clinical Interpretation",
      description:
        "A hormone level outside the reference range does not always indicate a disease. Results must be interpreted with symptoms and medical history.",
    },
    {
      title: "Multiple Tests May Be Required",
      description:
        "Depending on the clinical situation, a specialist may recommend repeat testing or additional investigations.",
    },
    {
      title: "Not a Complete Fertility Assessment",
      description:
        "Hormonal tests alone cannot identify every cause of infertility. Ultrasound, tubal evaluation and semen analysis may also be required.",
    },
  ];

  const factors = [
    "Age and reproductive history.",
    "Menstrual cycle pattern and regularity.",
    "The specific hormones being evaluated.",
    "The day of the menstrual cycle when the sample is collected.",
    "Current medications and relevant medical conditions.",
    "Clinical findings and other fertility investigations.",
  ];

  const faqs = [
    {
      question: "What is hormonal analysis in fertility treatment?",
      answer:
        "Hormonal analysis involves blood tests that measure hormones involved in reproductive health, ovulation, menstrual cycles and ovarian function. These tests help specialists investigate possible hormonal causes of fertility difficulties.",
    },
    {
      question: "Which hormone tests are commonly recommended?",
      answer:
        "Depending on the individual's condition, tests may include FSH, LH, AMH, prolactin, TSH, estradiol and progesterone. Not every person requires all these tests.",
    },
    {
      question: "On which day of the menstrual cycle should hormone tests be done?",
      answer:
        "The timing depends on the hormone being tested. FSH, LH and estradiol are commonly assessed during the early follicular phase, often around days 2–5. Progesterone is generally measured about seven days before the expected next period. AMH can usually be tested on any cycle day. Follow your doctor's instructions.",
    },
    {
      question: "Does hormonal analysis require fasting?",
      answer:
        "Fasting is not necessary for every hormonal test. Requirements depend on the specific tests prescribed. Follow the instructions provided by your doctor or laboratory.",
    },
    {
      question: "Can hormonal imbalance cause infertility?",
      answer:
        "Yes. Certain hormonal conditions can affect ovulation, menstrual regularity and reproductive function. However, infertility can have several causes, and hormonal imbalance is only one possibility.",
    },
    {
      question: "Does a low AMH level mean pregnancy is impossible?",
      answer:
        "No. AMH is mainly a marker of ovarian reserve and helps predict response to ovarian stimulation. A low AMH level does not by itself mean that natural pregnancy is impossible.",
    },
    {
      question: "Can hormonal analysis detect PCOS?",
      answer:
        "Hormonal tests can support the evaluation of PCOS, but no single blood test confirms the condition. Diagnosis usually involves menstrual history, clinical features, selected investigations and sometimes ultrasound.",
    },
    {
      question: "Can hormonal levels change over time?",
      answer:
        "Yes. Some hormone levels fluctuate during the menstrual cycle and may also change with age, medications and medical conditions. This is why test timing and clinical interpretation are important.",
    },
    {
      question: "Is hormonal analysis enough to diagnose infertility?",
      answer:
        "No. Hormonal analysis is one part of fertility evaluation. Depending on the situation, assessment may also include ultrasound, evaluation of the fallopian tubes and semen analysis.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Hormonal Analysis in Prayagraj | Fertility Hormone Tests
        </title>
        <meta
          name="description"
          content="Learn about hormonal analysis and fertility hormone tests at Arpit Test Tube Baby Centre, Prayagraj. Understand AMH, FSH, LH, prolactin, thyroid and other hormone tests."
        />
        <meta
          name="keywords"
          content="Hormonal Analysis Prayagraj, Fertility Hormone Tests, AMH Test Prayagraj, FSH Test, LH Test, Hormonal Imbalance, Infertility Evaluation, IVF Centre Prayagraj"
        />
        <meta
          property="og:title"
          content="Hormonal Analysis in Prayagraj | Arpit Test Tube Baby Centre"
        />
        <meta
          property="og:description"
          content="Understand fertility hormone testing, its purpose, common tests and role in reproductive health."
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
                  Fertility & Hormonal Evaluation
                </span>

                <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900 mb-6">
                  Hormonal Analysis
                  <span className="block text-pink-800">
                    Understand Your Reproductive Health
                  </span>
                </h1>

                <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-7">
                  Hormones play an important role in ovulation, menstrual
                  regularity and reproductive health. Hormonal analysis
                  involves specialised blood tests that help identify
                  possible hormonal imbalances and support a more informed
                  fertility evaluation.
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
                    Hormonal Evaluation
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    Fertility Assessment
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-pink-800 font-bold">✓</span>
                    Individualised Guidance
                  </span>
                </div>
              </div>

              <div className="relative">
                <img
                  src={lab0}
                  alt="Laboratory testing for hormonal and fertility evaluation"
                  className="w-full h-[320px] md:h-[460px] object-cover rounded-2xl shadow-xl"
                />

                <div className="absolute -bottom-5 left-5 md:left-8 bg-white shadow-lg rounded-xl p-5 max-w-xs">
                  <p className="text-pink-800 font-bold text-lg">
                    Know Your Hormones
                  </p>
                  <p className="text-gray-600 text-sm">
                    A clearer understanding of your reproductive health.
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
              What Is Hormonal Analysis?
            </h2>

            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              Hormonal analysis is a part of reproductive and fertility
              evaluation that measures specific hormones through blood
              tests. These hormones influence ovulation, ovarian function,
              menstrual cycles and other aspects of reproductive health.
              The tests selected depend on a person's symptoms, age,
              medical history and fertility goals. Their results help
              guide further evaluation and treatment planning.
            </p>
          </div>
        </section>

        {/* Hormone Tests */}
        <section className="bg-[#faf7f8] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-10">
            <div className="text-center mb-12">
              <span className="text-pink-800 font-semibold uppercase tracking-wider text-sm">
                Common Investigations
              </span>

              <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mt-3 mb-4">
                Important Hormone Tests in Fertility Evaluation
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                Different hormones provide different information about
                reproductive function. Your specialist will recommend
                tests based on your individual needs.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {hormoneTests.map((test, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition"
                >
                  <div className="w-11 h-11 rounded-full bg-pink-100 text-pink-800 flex items-center justify-center font-bold mb-4">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {test.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed text-sm">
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
                Who Can Benefit from Hormonal Analysis?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                Hormonal testing may be recommended when symptoms or
                fertility concerns suggest a possible hormonal issue.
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
                How Is Hormonal Analysis Performed?
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto">
                The process is generally straightforward and involves
                selecting the relevant tests, collecting blood samples
                and interpreting the results.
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
                Benefits of Hormonal Analysis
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
                Limitations of Hormonal Testing
              </h2>

              <p className="text-gray-600 max-w-3xl mx-auto mt-4">
                Hormonal tests are valuable diagnostic tools, but their
                results must be understood in the right clinical context.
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
                Understanding Your Reports
              </span>

              <h2 className="text-2xl md:text-4xl font-bold mt-3 mb-4">
                What Influences Hormone Test Results?
              </h2>

              <p className="text-gray-300 max-w-3xl mx-auto">
                Hormone levels can vary according to several factors.
                A test report should always be interpreted alongside
                the patient's medical history and clinical findings.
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
              Take the First Step Towards Understanding Your Fertility
            </h2>

            <p className="text-pink-100 text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-8">
              If you are experiencing irregular periods, hormonal concerns
              or difficulty conceiving, a personalised fertility evaluation
              can help identify the next steps.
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
              for individual medical advice. Hormonal tests should be selected
              and interpreted by a qualified healthcare professional based
              on the individual's symptoms, medical history and clinical needs.
            </p>
          </div>
        </section>
      </div>
    </>
  );
};

export default HormonalAnalysis;
