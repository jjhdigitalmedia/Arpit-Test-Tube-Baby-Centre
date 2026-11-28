
import React from "react";
import { Helmet } from "react-helmet";

const SpiritualJourney = () => {
  const journeySteps = [
    {
      number: "01",
      title: "Intention Setting and Reflection",
      icon: "🪷",
      points: [
        "Begin your journey by setting clear intentions for parenthood. Reflect on your desire to become parents and the spiritual significance it holds for you.",
        "Connect with your inner self through meditation, prayer, or introspection. Allow your heart to guide you towards your purpose.",
        "Meditation and mindfulness may help manage stress and support emotional well-being during your journey.",
      ],
    },
    {
      number: "02",
      title: "Cultivate Patience and Surrender",
      icon: "⌛",
      points: [
        "Understand that the path to parenthood may not always unfold as expected. Cultivate patience and trust in the timing of the universe.",
        "Practice surrendering control and embracing the flow of life. Let go of fears and anxieties while taking things one step at a time.",
      ],
    },
    {
      number: "03",
      title: "Nourish Your Mind, Body, and Soul",
      icon: "🧘",
      points: [
        "Prioritize self-care practices that nourish your mind, body, and soul. Eat nourishing foods, engage in gentle exercise, and get adequate rest.",
        "Incorporate spiritual practices such as yoga, mindfulness, or spending time in nature to rejuvenate your spirit and enhance your connection with yourself and your partner.",
      ],
    },
    {
      number: "04",
      title: "Foster Connection with Your Partner",
      icon: "💗",
      points: [
        "Strengthen your bond with your partner through open communication, love, and support. Share your hopes, fears, and dreams surrounding parenthood.",
        "Engage in activities that deepen your connection, such as couples' meditation, heartfelt conversations, or creating rituals together.",
      ],
    },
    {
      number: "05",
      title: "Seek Guidance and Support",
      icon: "🤝",
      points: [
        "Reach out to spiritual mentors, counselors, or community members who can offer guidance and support on your journey towards parenthood.",
        "Attend workshops, retreats, or support groups focused on spirituality and fertility to connect with others who share similar experiences.",
      ],
    },
    {
      number: "06",
      title: "Practice Gratitude and Trust",
      icon: "🙏",
      points: [
        "Cultivate an attitude of gratitude for the blessings in your life, including the opportunity to embark on the journey towards parenthood.",
        "Trust in divine timing and have faith. Surrender any doubts or worries while maintaining hope and positivity.",
      ],
    },
    {
      number: "07",
      title: "Embrace the Miracle of Life",
      icon: "🌸",
      points: [
        "Approach the journey towards parenthood with reverence and awe, recognizing the miracle of life and the sacredness of the process.",
        "Celebrate each milestone, whether it is a positive pregnancy test, a fertility treatment milestone, or the arrival of a child, with gratitude and joy.",
      ],
    },
    {
      number: "08",
      title: "Connect with Your Future Child",
      icon: "👶",
      points: [
        "Foster a spiritual connection with your future child by visualizing their presence in your life and sending them love and blessings.",
        "Engage in practices such as writing letters to your future child, creating a special space for them in your home, or participating in rituals that honor their spirit.",
      ],
    },
    {
      number: "09",
      title: "Surrender to the Divine Plan",
      icon: "ॐ",
      points: [
        "Release any attachment to specific outcomes and surrender to the divine plan for your family. Trust that your journey towards parenthood is guided by love and wisdom.",
        "Embrace the lessons and blessings along the way, knowing that each experience contributes to your personal growth.",
      ],
    },
    {
      number: "10",
      title: "Welcome Your Child with Open Hearts",
      icon: "❤️",
      points: [
        "When the time comes, welcome your child into your lives with open hearts and open arms. Embrace parenthood with love, compassion, and gratitude.",
        "Nurture your child's growth and connection with the world, guiding them with wisdom and kindness.",
      ],
    },
  ];

  const mantras = [
    {
      title: "Santhana Gopala Mantra",
      subtitle: "संतान गोपाल मंत्र",
      sanskrit:
        "Om Shreem Hreem Kleem Glaum Devakisut Govind Vasudev Jagatpate Dehi Me Tanayam Krishn Tvaamaham Sharanam Gatah ||",
      hindi:
        "ॐ श्रीं ह्रीं क्लीं ग्लौं देवकीसुत गोविंद वासुदेव जगत्पते देहि मे तनयं कृष्ण त्वामहं शरणं गतः ||",
      note: "ॐ शांति शांति शांति",
    },
    {
      title: "Garbarakshambigai Mantra",
      subtitle: "गर्भरक्षाम्बिगई मंत्र",
      sanskrit:
        "Om Garbarakshambigaayai cha vidhmahe Mangala dhevadhaayai cha dheemahee Dhanno devi prachodhayaath ||",
      hindi:
        "ॐ गर्भराक्षम्बिगायै च विद्महे मंगला देवधायै च धीमहि धन्नो देवी प्रचोदयाथ ||",
      note: "",
    },
    {
      title: "Sai Mantra",
      subtitle: "ॐ श्री साईं नाथाय नमः",
      sanskrit:
        "Om Sri Sai Nathaya Namaha",
      hindi:
        "Sai devotees may offer a glass of milk to Shirdi Sai Baba, light two lamps, and chant this mantra for 10 minutes. The milk may then be consumed as prasad.",
      note: "A devotional practice followed by Sai devotees.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          A Spiritual Journey Towards Parenthood | Arpit Test Tube Baby Centre
        </title>
        <meta
          name="description"
          content="Explore a spiritual journey towards parenthood with mindfulness, meditation, gratitude, partner support and traditional Vedic mantras at Arpit Test Tube Baby Centre, Prayagraj."
        />
        <meta
          name="keywords"
          content="spiritual journey towards parenthood, Vedic mantra for child conception, Santhana Gopala Mantra, fertility wellness, Arpit Test Tube Baby Centre Prayagraj"
        />
        <meta
          property="og:title"
          content="A Spiritual Journey Towards Parenthood"
        />
        <meta
          property="og:description"
          content="A journey of faith, hope, mindfulness and togetherness towards parenthood."
        />
      </Helmet>

      <main className="spiritual-page overflow-hidden bg-white text-gray-700">
        {/* Hero Section */}
        <section className="relative bg-[#fff6f8]">
          <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
              <div>
                <span className="inline-flex items-center gap-2 text-rose-800 font-semibold tracking-widest uppercase text-xs md:text-sm mb-5">
                  <span className="w-8 h-[2px] bg-rose-800"></span>
                  Faith · Hope · Togetherness
                </span>

                <h1 className="text-4xl md:text-5xl xl:text-6xl leading-tight font-bold font-asap text-rose-800 mb-6">
                  A Spiritual Journey Towards Parenthood
                </h1>

                <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
                  Embarking on a Journey of Faith, Love and Hope
                </h2>

                <p className="text-gray-600 text-base md:text-lg leading-8">
                  Parenthood is a beautiful journey filled with hope,
                  emotions, patience and dreams. A harmonious blend of
                  faith, mindfulness and positive energy can bring
                  peace to your heart as you take each step towards
                  building your family.
                </p>

                <div className="flex flex-wrap gap-3 mt-8">
                  {["Mindfulness", "Faith", "Positive Energy"].map((item) => (
                    <span
                      key={item}
                      className="px-4 py-2 rounded-full bg-white border border-rose-100 text-rose-800 text-sm font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-3 bg-rose-200/50 rounded-[2rem] rotate-2"></div>
                <img
                  src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85"
                  alt="Peaceful sunrise symbolising hope and a new beginning"
                  className="relative w-full h-[320px] md:h-[430px] object-cover rounded-[1.5rem] shadow-xl"
                />
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-sm rounded-xl p-4 md:p-5 shadow-lg">
                  <p className="text-rose-800 font-semibold text-lg">
                    Every journey begins with hope.
                  </p>
                  <p className="text-gray-600 text-sm mt-1">
                    Let love, patience and faith guide your way.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="max-w-5xl mx-auto px-5 md:px-8 py-14 text-center">
          <span className="text-rose-700 text-sm uppercase tracking-[0.2em] font-semibold">
            The Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3 mb-5">
            Ten Steps Towards a Meaningful Journey
          </h2>
          <p className="text-gray-600 leading-8 max-w-3xl mx-auto">
            The journey towards parenthood is personal and unique for
            every couple. These practices can help nurture emotional
            well-being, strengthen relationships and create a positive
            mindset along the way.
          </p>
        </section>

        {/* Journey Steps */}
        <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {journeySteps.map((step) => (
              <article
                key={step.number}
                className="group relative bg-white border border-gray-100 rounded-2xl p-6 md:p-7 shadow-[0_5px_25px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_35px_rgba(157,23,77,0.10)] hover:border-rose-200 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-rose-800 text-white flex items-center justify-center font-bold text-lg">
                    {step.number}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-rose-800 transition-colors">
                        {step.title}
                      </h3>
                      <span className="hidden sm:block text-2xl">
                        {step.icon}
                      </span>
                    </div>

                    <ul className="space-y-3">
                      {step.points.map((point, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 text-gray-600 text-sm md:text-base leading-7"
                        >
                          <span className="w-2 h-2 rounded-full bg-rose-700 mt-2.5 shrink-0"></span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Mantra Section */}
        <section className="bg-[#fff6f8] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <div className="text-center mb-12">
              <span className="text-rose-700 text-sm uppercase tracking-[0.2em] font-semibold">
                Faith & Devotion
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-rose-800 mt-3 mb-4">
                Vedic Mantras for Child Conception
              </h2>
              <p className="max-w-3xl mx-auto text-gray-600 leading-8">
                For many families, prayers and traditional mantras are
                a meaningful part of their spiritual journey towards
                parenthood.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {mantras.map((mantra, index) => (
                <article
                  key={mantra.title}
                  className="bg-white rounded-2xl border border-rose-100 shadow-sm overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="bg-rose-800 px-6 py-5 text-center">
                    <span className="text-rose-200 text-xs uppercase tracking-widest">
                      Mantra {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-white text-xl font-bold mt-2">
                      {mantra.title}
                    </h3>
                    <p className="text-rose-100 mt-1 text-sm">
                      {mantra.subtitle}
                    </p>
                  </div>

                  <div className="p-6 md:p-7 text-center">
                    <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-rose-50 flex items-center justify-center text-2xl text-rose-800">
                      ॐ
                    </div>

                    <p className="text-gray-800 leading-8 font-medium">
                      {mantra.sanskrit}
                    </p>

                    {mantra.hindi && (
                      <div className="border-t border-rose-100 mt-5 pt-5">
                        <p className="text-gray-700 leading-8">
                          {mantra.hindi}
                        </p>
                      </div>
                    )}

                    {mantra.note && (
                      <p className="text-rose-800 font-semibold text-sm mt-5 bg-rose-50 rounded-lg p-3">
                        {mantra.note}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Traditional Practice Note */}
            <div className="mt-8 bg-white border border-rose-100 rounded-2xl p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-rose-100 text-rose-800 flex items-center justify-center shrink-0 text-xl">
                  ॐ
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">
                    Traditional Chanting Practice
                  </h3>
                  <p className="text-gray-600 leading-8">
                    According to the traditional practice described
                    for the Santhana Gopala Mantra, it may be recited
                    108 times daily. Thursday is traditionally
                    considered an auspicious day to begin. Some
                    traditions recommend chanting before sunrise.
                    These are devotional customs and can be followed
                    according to personal belief and comfort.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Important Note */}
        <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=85"
                alt="Family sharing a loving moment"
                className="w-full h-[280px] md:h-[340px] object-cover"
              />
            </div>

            <div>
              <span className="text-rose-700 text-sm uppercase tracking-widest font-semibold">
                A Gentle Reminder
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mt-3 mb-5">
                Faith, Hope and Medical Guidance
              </h2>
              <p className="text-gray-600 leading-8 mb-4">
                Spiritual practices can offer comfort, hope and
                emotional support during the journey towards
                parenthood. Meditation and prayer may help you feel
                calmer and more connected.
              </p>
              <p className="text-gray-600 leading-8">
                However, no mantra, meditation or spiritual practice
                can guarantee conception or replace medical
                evaluation and fertility treatment when needed.
                Seeking timely medical guidance is an important
                part of the journey too.
              </p>
            </div>
          </div>
        </section>

        {/* Closing Section */}
        <section className="bg-gray-200 text-whit py-14 md:py-16">
          <div className="max-w-4xl mx-auto px-5 text-center">
            <div className="text-4xl mb-5">🪷</div>
            <h2 className="text-2xl md:text-4xl font-bold mb-6">
              Every Journey Deserves Hope
            </h2>
            <p className="text-rose-900 text-base md:text-lg leading-8">
              Embarking on a spiritual journey towards parenthood is
              a sacred and transformative experience. May your hearts
              be filled with love, your spirits be lifted with hope,
              and your journey be blessed with peace, strength and
              happiness along the way.
            </p>
            <div className="w-20 h-1 bg-rose-800 rounded-full mx-auto mt-8"></div>
          </div>
        </section>
      </main>
    </>
  );
};

export default SpiritualJourney;
