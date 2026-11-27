
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import lab0 from "../../assets/lab0.png";

const EmbryoDonation = () => {
  const steps = [
    {
      number: "01",
      title: "Initial Consultation",
      description:
        "The fertility specialist evaluates the recipient's medical history, reproductive health and previous fertility treatments to determine whether embryo donation is suitable.",
    },
    {
      number: "02",
      title: "Donor Embryo Selection",
      description:
        "Suitable donated embryos are identified through the clinic's approved donor programme, following applicable screening and regulatory requirements.",
    },
    {
      number: "03",
      title: "Medical Evaluation",
      description:
        "The recipient undergoes necessary medical investigations to assess uterine health and overall readiness for embryo transfer.",
    },
    {
      number: "04",
      title: "Uterine Preparation",
      description:
        "The recipient's uterine lining is prepared using an individually planned natural or medicated cycle, depending on clinical requirements.",
    },
    {
      number: "05",
      title: "Embryo Transfer",
      description:
        "A suitable embryo is carefully transferred into the recipient's uterus using a specialised catheter under ultrasound guidance.",
    },
    {
      number: "06",
      title: "Pregnancy Assessment",
      description:
        "A pregnancy blood test (Beta-hCG) is performed at the appropriate time after embryo transfer to assess whether implantation has occurred.",
    },
  ];

  const benefits = [
    {
      icon: "♡",
      title: "Alternative to Traditional IVF",
      description:
        "Provides an option for individuals and couples who may not be able to use their own eggs and sperm.",
    },
    {
      icon: "◎",
      title: "Opportunity for Parenthood",
      description:
        "Offers an opportunity to experience pregnancy and childbirth using a donated embryo.",
    },
    {
      icon: "✧",
      title: "No Egg Retrieval Required",
      description:
        "The recipient does not need ovarian stimulation or egg retrieval as part of the embryo donation treatment.",
    },
    {
      icon: "⌕",
      title: "Individualised Treatment",
      description:
        "The treatment plan can be tailored according to the recipient's medical history and reproductive health.",
    },
  ];

  const faqs = [
    {
      question: "What is Embryo Donation?",
      answer:
        "Embryo donation is a fertility treatment in which an embryo created from donor eggs and donor sperm, or donated by another couple, is transferred into the recipient's uterus to help achieve pregnancy. The treatment is carried out according to applicable medical and regulatory guidelines.",
    },
    {
      question: "Who may need Embryo Donation?",
      answer:
        "Embryo donation may be considered for individuals or couples with poor egg quality, severely compromised sperm quality, certain genetic conditions, repeated unsuccessful IVF treatments or situations where using their own eggs and sperm is not advisable.",
    },
    {
      question: "Is Embryo Donation different from Egg Donation?",
      answer:
        "Yes. In egg donation, donor eggs are used and fertilised with sperm to create embryos. In embryo donation, an already-created embryo is donated and transferred into the recipient's uterus.",
    },
    {
      question: "Does the baby have a genetic connection with the recipient?",
      answer:
        "When both the egg and sperm come from donors, the resulting embryo does not have a genetic connection with the recipient or the recipient's partner. However, the recipient can carry the pregnancy and give birth.",
    },
    {
      question: "Is Embryo Donation painful?",
      answer:
        "Embryo transfer is generally a simple and minimally invasive procedure. Most patients experience little or no discomfort, although individual experiences may vary.",
    },
    {
      question: "What is the success rate of Embryo Donation?",
      answer:
        "There is no single success rate applicable to every patient. Outcomes depend on factors such as embryo quality, embryo development stage, uterine health and the recipient's medical condition. Your fertility specialist can explain the expected outcomes after evaluating your case.",
    },
    {
      question: "Is Embryo Donation legally permitted in India?",
      answer:
        "Embryo donation is subject to the Assisted Reproductive Technology (Regulation) Act, 2021, its rules and applicable regulatory requirements in India. Eligibility, donor screening, documentation and treatment must comply with the relevant legal framework.",
    },
    {
      question: "How long does the Embryo Donation process take?",
      answer:
        "The duration varies depending on medical evaluation, embryo availability, recipient preparation and the treatment protocol. Your fertility specialist can provide an estimated timeline based on your individual circumstances.",
    },
    {
      question: "Is Embryo Donation the same as Surrogacy?",
      answer:
        "No. In embryo donation, the embryo is transferred into the intended recipient's uterus, and she carries the pregnancy herself. In surrogacy, another woman carries the pregnancy, subject to applicable legal requirements.",
    },
  ];

  const considerations = [
    "The child will not have a genetic connection with the recipient when both gametes are from donors.",
    "Emotional and psychological counselling may be helpful before treatment.",
    "Donor screening and medical documentation are important.",
    "Treatment is subject to applicable legal and regulatory requirements.",
    "Pregnancy is not guaranteed, even after a successful embryo transfer.",
  ];

  const successFactors = [
    ["Embryo Quality", "Embryo development stage and overall quality."],
    ["Uterine Health", "Endometrial thickness and uterine condition."],
    ["Recipient's Health", "Overall medical and reproductive health."],
    ["Treatment Planning", "Appropriate preparation and transfer protocol."],
  ];

  return (
    <>
      <Helmet>
        <title>
          Embryo Donation Treatment in Prayagraj | Arpit Test Tube Baby Centre
        </title>

        <meta
          name="description"
          content="Learn about Embryo Donation treatment, eligibility, procedure, benefits and important considerations. Explore embryo donation fertility treatment at Arpit Test Tube Baby Centre, Prayagraj."
        />

        <meta
          name="keywords"
          content="Embryo Donation Prayagraj, Embryo Donation Treatment, Embryo Adoption, Donor Embryo IVF, IVF Treatment Prayagraj, Fertility Treatment, Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:title"
          content="Embryo Donation Treatment | Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:description"
          content="Understand embryo donation, its procedure, eligibility, benefits and role in fertility treatment."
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
                Embryo{" "}
                <span className="text-pink-800">Donation</span>
                {" "}Treatment
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
                Embryo Donation is a fertility treatment in which a donated
                embryo is transferred into the recipient's uterus to help
                achieve pregnancy. It offers an alternative for individuals
                and couples who cannot use their own eggs and sperm.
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
                  Donor Embryo Transfer
                </span>

                <span className="flex items-center gap-2">
                  <span className="font-bold text-pink-800">✓</span>
                  Individualised Fertility Care
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-pink-200/50 blur-xl" />

              <img
                src={lab0}
                alt="Embryo donation and IVF laboratory treatment"
                className="relative h-[320px] w-full rounded-[2rem] border-8 border-white object-cover shadow-2xl sm:h-[420px]"
              />

              <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-4 shadow-xl sm:left-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100 text-2xl text-pink-800">
                    ♡
                  </div>

                  <div>
                    <p className="font-bold text-gray-900">
                      Embryo Donation
                    </p>

                    <p className="text-sm text-gray-500">
                      An Alternative Path to Parenthood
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
              What is Embryo Donation?
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              Embryo Donation is an assisted reproductive technique in
              which an embryo created using donor eggs and sperm, or an
              embryo donated by another couple, is transferred into the
              uterus of a recipient who wishes to achieve pregnancy.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
              This treatment may be an option for individuals and couples
              who cannot conceive using their own eggs and sperm due to
              certain fertility conditions, genetic concerns or previous
              unsuccessful treatments. The recipient carries the pregnancy
              and can experience childbirth, although the child may not have
              a genetic connection with the recipient.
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
                Who May Benefit from Embryo Donation?
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Embryo Donation may be considered for individuals and
                couples facing certain fertility challenges after a
                detailed medical evaluation.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Women with severely diminished ovarian reserve or poor egg quality.",
                "Couples with severe male and female infertility factors.",
                "Individuals with certain inherited genetic conditions.",
                "Couples with repeated unsuccessful IVF attempts.",
                "Individuals who cannot use their own eggs and sperm.",
                "Patients for whom other fertility treatment options may not be suitable.",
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
              Procedure of Embryo Donation
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              The treatment involves medical evaluation, donor embryo
              selection, preparation of the recipient's uterus and
              carefully planned embryo transfer.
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
                Benefits of Embryo Donation
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Embryo Donation can offer an alternative route to
                parenthood for individuals and couples who face
                specific fertility challenges.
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

        {/* Considerations */}
        <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-20 lg:px-12">
          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-pink-800">
              Important Considerations
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              Considerations of Embryo Donation
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              Although Embryo Donation offers an alternative for
              individuals and couples facing fertility challenges,
              it involves important medical, emotional and legal
              considerations. A detailed consultation is essential
              before proceeding with treatment.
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
                Understanding Embryo Donation Success
              </h2>

              <p className="mt-5 leading-8 text-gray-300">
                The outcome of Embryo Donation treatment varies from
                patient to patient. While embryo quality plays an
                important role, the recipient's uterine health,
                medical condition and treatment planning also
                contribute to the overall outcome.
              </p>

              <p className="mt-4 leading-8 text-gray-300">
                A fertility specialist can help assess individual
                factors and explain realistic expectations before
                starting the treatment.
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
              Embryo Donation FAQs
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
              Centre, Prayagraj, to understand whether Embryo Donation
              may be an appropriate option for your individual
              fertility needs.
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
            individuals. Embryo Donation is subject to applicable
            medical and legal guidelines. The information provided
            here is for educational purposes and should not replace
            consultation with a qualified fertility specialist.
          </p>
        </div>

      </main>
    </>
  );
};

export default EmbryoDonation;
