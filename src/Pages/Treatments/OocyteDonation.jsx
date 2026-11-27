
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import lab0 from "../../assets/lab0.png";

const OocyteDonation = () => {
  const steps = [
    {
      number: "01",
      title: "Initial Consultation",
      description:
        "The fertility specialist evaluates the recipient's medical history, ovarian reserve, reproductive health and previous fertility treatments to determine whether donor egg IVF is appropriate.",
    },
    {
      number: "02",
      title: "Donor Selection",
      description:
        "A suitable egg donor is selected through the clinic's approved donor programme, following applicable medical screening, eligibility and regulatory requirements.",
    },
    {
      number: "03",
      title: "Donor Ovarian Stimulation",
      description:
        "The selected donor receives prescribed hormonal medications to stimulate the ovaries and support the development of multiple mature eggs. The response is monitored through ultrasound and other investigations.",
    },
    {
      number: "04",
      title: "Egg Retrieval and Fertilisation",
      description:
        "Mature eggs are collected from the donor through a planned procedure and fertilised with the recipient's partner's sperm or donor sperm, as clinically appropriate.",
    },
    {
      number: "05",
      title: "Embryo Development",
      description:
        "The fertilised eggs are cultured in the IVF laboratory and monitored for embryo development. Suitable embryos are selected for transfer or cryopreservation.",
    },
    {
      number: "06",
      title: "Embryo Transfer",
      description:
        "The recipient's uterine lining is prepared according to an individualised treatment plan. A suitable embryo is then transferred into the uterus, followed by pregnancy testing at the recommended time.",
    },
  ];

  const benefits = [
    {
      icon: "♡",
      title: "Alternative for Low Ovarian Reserve",
      description:
        "Provides an option for women with significantly reduced ovarian reserve or poor egg quality.",
    },
    {
      icon: "◎",
      title: "Opportunity for Pregnancy",
      description:
        "Allows the recipient to carry the pregnancy and experience childbirth using a donated egg.",
    },
    {
      icon: "✧",
      title: "Established IVF Approach",
      description:
        "Donor egg IVF is an established assisted reproductive treatment for selected fertility conditions.",
    },
    {
      icon: "⌕",
      title: "Individualised Treatment",
      description:
        "Treatment can be planned according to the recipient's medical history, uterine health and reproductive needs.",
    },
  ];

  const considerations = [
    "The child will have a genetic connection to the egg donor rather than the recipient.",
    "Emotional and psychological counselling may be helpful before treatment.",
    "Donor screening and medical documentation are important.",
    "Donor egg IVF may involve additional financial costs.",
    "Pregnancy and live birth cannot be guaranteed.",
  ];

  const successFactors = [
    ["Donor Egg Quality", "Age of the donor and quality of retrieved eggs."],
    ["Embryo Development", "Fertilisation and subsequent embryo development."],
    ["Uterine Health", "Endometrial condition and recipient's reproductive health."],
    ["Sperm Quality", "Sperm characteristics and fertilisation factors."],
  ];

  const faqs = [
    {
      question: "What is Oocyte Donation?",
      answer:
        "Oocyte Donation, also known as egg donation, is a fertility treatment in which eggs from a screened donor are used to create embryos through IVF. The resulting embryo is transferred into the recipient's uterus to help achieve pregnancy.",
    },
    {
      question: "Who may need Oocyte Donation?",
      answer:
        "Oocyte Donation may be considered for women with diminished ovarian reserve, premature ovarian insufficiency, poor egg quality, certain genetic conditions or repeated unsuccessful IVF cycles. The suitability of treatment depends on individual medical assessment.",
    },
    {
      question: "Does the recipient carry the pregnancy?",
      answer:
        "Yes. In donor egg IVF, the embryo created using the donated egg is transferred into the recipient's uterus. The recipient carries the pregnancy and can experience childbirth.",
    },
    {
      question: "Will the baby have a genetic connection with the recipient?",
      answer:
        "The child inherits genetic material from the egg donor and the sperm provider. The recipient does not have a genetic connection through the donated egg, but she carries and gives birth to the baby.",
    },
    {
      question: "Is Oocyte Donation different from Embryo Donation?",
      answer:
        "Yes. In Oocyte Donation, eggs from a donor are fertilised with sperm in the IVF laboratory to create embryos. In Embryo Donation, an already-created embryo is donated and transferred into the recipient's uterus.",
    },
    {
      question: "What is the success rate of Oocyte Donation?",
      answer:
        "There is no single success rate applicable to every patient. Outcomes depend on factors such as donor age, egg quality, embryo development, uterine health and treatment protocols. Your fertility specialist can explain expected outcomes based on your individual circumstances.",
    },
    {
      question: "Is the egg donation procedure painful?",
      answer:
        "The donor egg retrieval procedure is generally performed under appropriate anaesthesia or sedation. The recipient does not undergo egg retrieval. The embryo transfer procedure is usually minimally invasive and involves little discomfort.",
    },
    {
      question: "Is Oocyte Donation legally permitted in India?",
      answer:
        "Oocyte Donation is regulated under the Assisted Reproductive Technology (Regulation) Act, 2021 and applicable rules in India. Donor eligibility, screening, consent, documentation and treatment must comply with the relevant legal requirements.",
    },
    {
      question: "How long does the Oocyte Donation process take?",
      answer:
        "The duration varies depending on donor availability, medical evaluation, ovarian stimulation, egg retrieval, embryo development and preparation of the recipient's uterus. Your fertility specialist can provide an estimated timeline.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Oocyte Donation Treatment in Prayagraj | Arpit Test Tube Baby Centre
        </title>

        <meta
          name="description"
          content="Learn about Oocyte Donation (Egg Donation) treatment, eligibility, procedure, benefits and important considerations. Explore donor egg IVF treatment at Arpit Test Tube Baby Centre, Prayagraj."
        />

        <meta
          name="keywords"
          content="Oocyte Donation Prayagraj, Egg Donation Treatment, Donor Egg IVF, Oocyte Donation IVF, Low Ovarian Reserve Treatment, Egg Donation Centre, Fertility Treatment Prayagraj, Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:title"
          content="Oocyte Donation Treatment | Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:description"
          content="Understand Oocyte Donation, its procedure, eligibility, benefits and role in fertility treatment."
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
                <span className="text-lg">♡</span>
                Advanced Fertility Treatment
              </span>

              <h1 className="mt-6 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
                Oocyte{" "}
                <span className="text-pink-800">Donation</span>
                {" "}Treatment
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
                Oocyte Donation, also known as Egg Donation, is an
                assisted reproductive treatment in which eggs from
                a donor are used to create embryos through IVF.
                It offers an alternative for women who cannot
                conceive using their own eggs.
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
                  Screened Egg Donors
                </span>

                <span className="flex items-center gap-2">
                  <span className="font-bold text-pink-800">✓</span>
                  Personalised IVF Care
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-pink-200/50 blur-xl" />

              <img
                src={lab0}
                alt="Advanced IVF laboratory for Oocyte Donation treatment"
                className="relative h-[320px] w-full rounded-[2rem] border-8 border-white object-cover shadow-2xl sm:h-[420px]"
              />

              <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-4 shadow-xl sm:left-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100 text-2xl text-pink-800">
                    ♡
                  </div>

                  <div>
                    <p className="font-bold text-gray-900">
                      Donor Egg IVF
                    </p>

                    <p className="text-sm text-gray-500">
                      Advanced Fertility Treatment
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
              What is Oocyte Donation?
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              Oocyte Donation is an assisted reproductive technique
              in which eggs from a donor are used to help a woman
              achieve pregnancy. The donated eggs are fertilised
              with sperm in the IVF laboratory to create embryos.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
              The resulting embryo is transferred into the recipient's
              uterus after appropriate medical preparation. This
              treatment may be considered for women with diminished
              ovarian reserve, premature ovarian insufficiency,
              certain genetic conditions or other fertility concerns.
              The recipient carries the pregnancy and gives birth.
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
                Who May Benefit from Oocyte Donation?
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Oocyte Donation may be considered for women
                experiencing specific ovarian and fertility
                conditions after a detailed medical evaluation.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Women with diminished ovarian reserve.",
                "Women experiencing premature ovarian insufficiency.",
                "Women with significantly reduced egg quality.",
                "Individuals with certain inherited genetic conditions.",
                "Women with repeated unsuccessful IVF cycles due to egg-related factors.",
                "Women who cannot use their own eggs for medical reasons.",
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
              Procedure of Oocyte Donation
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              The treatment involves donor selection, ovarian
              stimulation, egg retrieval, fertilisation and
              embryo transfer into the recipient's uterus.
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
                Benefits of Oocyte Donation
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Donor egg IVF can provide an alternative for women
                facing certain ovarian and fertility challenges.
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
              Limitations of Oocyte Donation
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              Although Oocyte Donation offers an established
              fertility treatment option, it involves certain
              medical, emotional and financial considerations.
              Understanding these factors can help individuals
              make informed decisions before starting treatment.
            </p>
          </div>

          <div className="space-y-4">
            {considerations.map((item, index) => (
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
                The outcome of Oocyte Donation treatment depends
                on several factors. Donor age and egg quality
                are important, but embryo development, sperm
                quality and the recipient's uterine health also
                play a role.
              </p>

              <p className="mt-4 leading-8 text-gray-300">
                A detailed fertility assessment helps the
                specialist plan treatment and explain realistic
                expectations for each individual.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {successFactors.map(([title, description]) => (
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
              Oocyte Donation FAQs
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
              Consult the fertility care team at Arpit Test Tube
              Baby Centre, Prayagraj, to understand whether
              Oocyte Donation may be appropriate for your
              individual fertility needs.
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
            Disclaimer: Treatment suitability and outcomes vary
            between individuals. Oocyte Donation is subject to
            applicable medical and legal guidelines. The information
            provided here is for educational purposes and should
            not replace consultation with a qualified fertility
            specialist.
          </p>
        </div>

      </main>
    </>
  );
};

export default OocyteDonation;
