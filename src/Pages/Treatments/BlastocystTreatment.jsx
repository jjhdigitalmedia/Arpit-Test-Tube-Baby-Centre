import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import {
  Microscope,
  CheckCircle2,
  ArrowRight,
  FlaskConical,
  HeartPulse,
  CalendarCheck,
  ShieldCheck,
  ChevronDown,
  Info,
  Dna,
  // Baby,
  // Clock,
} from "lucide-react";

import lab0 from "../../assets/lab0.png";

const BlastocystTreatment = () => {
  const benefits = [
    {
      icon: Microscope,
      title: "Advanced Embryo Selection",
      description:
        "Allows embryologists to observe embryo development for a longer period before selecting an embryo for transfer.",
    },
    {
      icon: Dna,
      title: "Better Development Assessment",
      description:
        "Provides additional information about an embryo's ability to develop to the blastocyst stage.",
    },
    {
      icon: HeartPulse,
      title: "Potential for Improved Implantation",
      description:
        "In appropriately selected patients, blastocyst transfer may offer better implantation outcomes.",
    },
    {
      icon: ShieldCheck,
      title: "Single Embryo Transfer Option",
      description:
        "May help support single embryo transfer decisions and reduce the risk of multiple pregnancy.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Ovarian Stimulation",
      description:
        "Fertility medications are used to stimulate the ovaries to produce multiple eggs.",
    },
    {
      number: "02",
      title: "Egg Retrieval",
      description:
        "Mature eggs are collected through a carefully monitored medical procedure.",
    },
    {
      number: "03",
      title: "Fertilisation",
      description:
        "The collected eggs are fertilised with sperm in the IVF laboratory.",
    },
    {
      number: "04",
      title: "Embryo Development",
      description:
        "Fertilised eggs are cultured under controlled laboratory conditions for approximately five to six days.",
    },
    {
      number: "05",
      title: "Embryo Selection",
      description:
        "Embryologists assess embryo development and select a suitable blastocyst for transfer.",
    },
    {
      number: "06",
      title: "Blastocyst Transfer",
      description:
        "The selected embryo is gently transferred into the uterus using a thin catheter.",
    },
  ];

  const faqs = [
    {
      question: "What is Blastocyst Transfer?",
      answer:
        "Blastocyst transfer is an IVF technique in which an embryo is transferred into the uterus after developing for approximately five to six days after fertilisation.",
    },
    {
      question: "How is Blastocyst Transfer different from Day 3 transfer?",
      answer:
        "In a Day 3 transfer, the embryo is transferred at an earlier developmental stage. In blastocyst transfer, embryos are cultured for additional days before transfer, allowing further assessment of their development.",
    },
    {
      question: "Is Blastocyst Transfer suitable for everyone?",
      answer:
        "No. Its suitability depends on factors such as the number of embryos available, embryo development, age, previous IVF history and individual clinical circumstances.",
    },
    {
      question: "Do all embryos reach the blastocyst stage?",
      answer:
        "No. Some embryos may stop developing before reaching the blastocyst stage. This is an important consideration when deciding whether to proceed with extended embryo culture.",
    },
    {
      question: "Does Blastocyst Transfer guarantee pregnancy?",
      answer:
        "No. Although it can offer advantages in selected cases, pregnancy is not guaranteed. Outcomes depend on several individual fertility and embryo-related factors.",
    },
    {
      question: "Can Blastocyst Transfer be used with frozen embryos?",
      answer:
        "Yes. Suitable blastocysts can be frozen and transferred in a later frozen embryo transfer cycle, depending on the treatment plan.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          Blastocyst Transfer in Prayagraj | Arpit Test Tube Baby Centre
        </title>

        <meta
          name="description"
          content="Learn about Blastocyst Transfer, an advanced IVF technique involving embryo culture for 5–6 days. Explore its procedure, benefits and suitability at Arpit Test Tube Baby Centre, Prayagraj."
        />

        <meta
          name="keywords"
          content="Blastocyst Transfer Prayagraj, Blastocyst IVF, Day 5 Embryo Transfer, IVF Treatment Prayagraj, Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:title"
          content="Blastocyst Transfer | Arpit Test Tube Baby Centre"
        />

        <meta
          property="og:description"
          content="Explore advanced Blastocyst Transfer treatment and understand the procedure, benefits and suitability."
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
                <Microscope size={16} />
                Advanced IVF Treatment
              </span>

              <h1 className="mt-6 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
                Blastocyst{" "}
                <span className="text-pink-800">Transfer</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
                An advanced IVF technique in which embryos are cultured for
                five to six days before transfer, allowing embryologists to
                assess their development and select a suitable embryo.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 rounded-full bg-pink-800 px-7 py-3.5 font-semibold text-white shadow-lg shadow-pink-800/20 transition hover:bg-pink-900"
                >
                  Book Appointment
                  <ArrowRight size={18} />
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
                  <CheckCircle2 size={17} className="text-pink-800" />
                  Advanced IVF Technique
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-pink-800" />
                  Embryo Development Assessment
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-pink-200/50 blur-xl" />
              <img
                src={lab0}
                alt="Advanced IVF laboratory for blastocyst transfer"
                className="relative h-[320px] w-full rounded-[2rem] border-8 border-white object-cover shadow-2xl sm:h-[420px]"
              />

              <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-4 shadow-xl sm:left-8">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-pink-100 p-3 text-pink-800">
                    <FlaskConical size={25} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">
                      Day 5–6 Embryo
                    </p>
                    <p className="text-sm text-gray-500">
                      Blastocyst Development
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
              What is Blastocyst Transfer?
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              Blastocyst Transfer is a specialised IVF procedure in which
              fertilised eggs are allowed to develop in the laboratory for
              approximately five to six days. At this stage, an embryo
              develops into a blastocyst, a more advanced stage of embryonic
              development.
            </p>

            <p className="mt-4 text-base leading-8 text-gray-600">
              This extended culture period allows the embryology team to
              observe embryo development for a longer duration before
              selecting an embryo for transfer. However, not all embryos
              reach this stage, and the treatment approach should be
              individualised.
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
                Who May Benefit from Blastocyst Transfer?
              </h2>

              <p className="mt-4 leading-7 text-gray-600">
                Blastocyst transfer may be considered in selected IVF
                treatment cycles based on embryo availability and individual
                fertility factors.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "Patients with multiple developing embryos available for culture.",
                "Couples with a previous IVF history where extended embryo culture may be appropriate.",
                "Patients considering preimplantation genetic testing (PGT), when clinically indicated.",
                "Patients where embryo development can be assessed over additional days.",
                "Cases where single blastocyst transfer is being considered.",
                "Couples whose clinical assessment supports extended embryo culture.",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <CheckCircle2
                    className="mt-1 shrink-0 text-pink-800"
                    size={22}
                  />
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
              Treatment Journey
            </span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Procedure of Blastocyst Transfer
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              The procedure involves several carefully monitored stages,
              from ovarian stimulation to embryo transfer.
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
                Potential Benefits of Blastocyst Transfer
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={index}
                    className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="inline-flex rounded-xl bg-pink-100 p-4 text-pink-800">
                      <Icon size={28} />
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-gray-900">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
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
              Limitations of Blastocyst Transfer
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              Although blastocyst transfer can offer advantages in selected
              cases, it is not suitable for every IVF cycle. The decision
              should be made after evaluating embryo development and the
              patient's clinical circumstances.
            </p>
          </div>

          <div className="space-y-4">
            {[
              "Not all embryos develop to the blastocyst stage.",
              "There may be no embryo available for transfer if none reaches a suitable stage.",
              "Extended embryo culture requires appropriate laboratory facilities and monitoring.",
              "Additional laboratory procedures may affect the overall treatment cost.",
              "Blastocyst transfer does not guarantee implantation or pregnancy.",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
              >
                <Info
                  size={20}
                  className="mt-1 shrink-0 text-pink-800"
                />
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
                Blastocyst transfer may improve embryo selection in
                appropriately selected cases, but it does not guarantee a
                successful pregnancy. IVF outcomes vary from patient to
                patient.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Age", "Maternal age and reproductive health"],
                ["Embryo Quality", "Embryo development and morphology"],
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
              Blastocyst Transfer FAQs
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
                  <ChevronDown
                    size={20}
                    className="shrink-0 text-pink-800 transition group-open:rotate-180"
                  />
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
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
              <CalendarCheck size={32} />
            </div>

            <h2 className="mt-6 text-3xl font-bold md:text-4xl">
              Explore Your IVF Treatment Options
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-8 text-pink-100">
              Consult the fertility care team at Arpit Test Tube Baby Centre,
              Prayagraj, to understand whether Blastocyst Transfer may be
              appropriate for your treatment journey.
            </p>

            <Link
              to="/book-appointment"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-bold text-pink-800 transition hover:bg-pink-50"
            >
              Book Your Appointment
              <ArrowRight size={18} />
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

export default BlastocystTreatment;
