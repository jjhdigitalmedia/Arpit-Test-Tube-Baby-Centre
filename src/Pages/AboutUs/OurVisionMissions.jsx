
import React from "react";
import { Helmet } from "react-helmet";

const OurVisionMissions = () => {
  const missions = [
    {
      number: "01",
      title: "Empowering Parenthood",
      description:
        "We strive to empower individuals and couples, regardless of background or circumstance, to achieve their dreams of parenthood through compassionate care and cutting-edge reproductive technology.",
    },
    {
      number: "02",
      title: "Excellence in Care",
      description:
        "We are dedicated to providing the highest standard of medical care, personalized attention, and support throughout every step of the fertility journey.",
    },
    {
      number: "03",
      title: "Innovation and Research",
      description:
        "We are committed to continuous innovation and research, pushing the boundaries of reproductive science to improve success rates, minimize risks, and enhance the overall experience for our patients.",
    },
    {
      number: "04",
      title: "Ethical Practice",
      description:
        "We adhere to the highest ethical standards, ensuring the well-being and autonomy of our patients while respecting the dignity of every individual and the sanctity of life.",
    },
    {
      number: "05",
      title: "Education and Advocacy",
      description:
        "We aim to educate our community about fertility issues, promote awareness, and advocate for access to fertility treatments, striving for a world where every individual has the opportunity to build the family they desire.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Our Vision and Mission | Arpit Test Tube Baby Centre</title>

        <meta
          name="description"
          content="Discover the vision and mission of Arpit Test Tube Baby Centre. Our commitment is to compassionate fertility care, ethical practices, innovation, research, and helping couples achieve parenthood."
        />

        <meta
          name="keywords"
          content="Arpit IVF, IVF Centre Prayagraj, fertility treatment, assisted reproductive technology, infertility care"
        />

        <meta
          property="og:title"
          content="Our Vision and Mission | Arpit IVF"
        />

        <meta
          property="og:description"
          content="Our vision and mission are built around compassionate care, ethical fertility treatment, innovation, and supporting couples on their journey to parenthood."
        />
      </Helmet>

      <main className="arpit-vision-page">
        <style>{`
          .arpit-vision-page {
            --vision-brand: #9d174d;
            --vision-dark: #831843;
            --vision-text: #343039;
            --vision-muted: #6b6570;
            --vision-border: #eee5e9;

            background: #faf8f9;
            color: var(--vision-text);
            padding: 55px 0 90px;
          }

          .arpit-vision-page * {
            box-sizing: border-box;
          }

          .vision-container {
            width: min(1120px, 90%);
            margin: 0 auto;
          }

          /* Header */

          .vision-hero {
            position: relative;
            overflow: hidden;
            padding: clamp(32px, 5vw, 62px);
            border: 1px solid #f0dce5;
            border-radius: 26px;
            background: linear-gradient(
              120deg,
              #ffffff 0%,
              #ffffff 55%,
              #f8eaf0 100%
            );
            box-shadow: 0 15px 45px rgba(92, 24, 54, 0.05);
          }

          .vision-hero::after {
            content: "";
            position: absolute;
            width: 250px;
            height: 250px;
            right: -105px;
            top: -115px;
            border: 38px solid rgba(157, 23, 77, 0.06);
            border-radius: 50%;
            pointer-events: none;
          }

          .vision-eyebrow {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 18px;
            color: var(--vision-brand);
            font-size: 12px;
            font-weight: 800;
            letter-spacing: 2px;
            text-transform: uppercase;
          }

          .vision-eyebrow::before {
            content: "";
            width: 28px;
            height: 2px;
            background: currentColor;
          }

          .vision-main-title {
            margin: 0;
            color: var(--vision-dark);
            font-size: clamp(32px, 4.5vw, 54px);
            font-weight: 800;
            line-height: 1.15;
            letter-spacing: -1.5px;
          }

          .vision-hero-description {
            max-width: 750px;
            margin: 20px 0 0;
            color: #62535c;
            font-size: 17px;
            line-height: 1.85;
          }

          /* Intro */

          .vision-intro {
            max-width: 900px;
            margin: 42px auto;
            text-align: center;
          }

          .vision-intro p {
            margin: 0;
            color: var(--vision-muted);
            font-size: 16px;
            line-height: 1.9;
          }

          /* Vision Card */

          .vision-card {
            position: relative;
            overflow: hidden;
            display: grid;
            grid-template-columns: 190px 1fr;
            align-items: center;
            gap: 35px;
            padding: clamp(28px, 5vw, 48px);
            margin-bottom: 55px;
            border-radius: 24px;
            background: var(--vision-brand);
            box-shadow: 0 16px 40px rgba(157, 23, 77, 0.13);
          }

          .vision-card::after {
            content: "";
            position: absolute;
            width: 220px;
            height: 220px;
            right: -90px;
            bottom: -140px;
            border: 35px solid rgba(255,255,255,.08);
            border-radius: 50%;
          }

          .vision-symbol {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 155px;
            height: 155px;
            border: 1px solid rgba(255,255,255,.3);
            border-radius: 50%;
            background: rgba(255,255,255,.09);
            color: white;
            font-size: 48px;
            font-weight: 700;
            letter-spacing: -3px;
          }

          .vision-card-label {
            margin: 0 0 10px;
            color: rgba(255,255,255,.75);
            font-size: 12px;
            font-weight: 800;
            letter-spacing: 2px;
            text-transform: uppercase;
          }

          .vision-card h2 {
            margin: 0 0 15px;
            color: #fff;
            font-size: clamp(25px, 3vw, 34px);
            font-weight: 750;
          }

          .vision-card p {
            max-width: 680px;
            margin: 0;
            color: rgba(255,255,255,.92);
            font-size: 16px;
            line-height: 1.9;
          }

          /* Mission Heading */

          .mission-heading {
            margin-bottom: 28px;
          }

          .mission-heading span {
            display: block;
            margin-bottom: 9px;
            color: var(--vision-brand);
            font-size: 12px;
            font-weight: 800;
            letter-spacing: 2px;
            text-transform: uppercase;
          }

          .mission-heading h2 {
            margin: 0;
            color: var(--vision-dark);
            font-size: clamp(27px, 3.5vw, 38px);
            font-weight: 800;
          }

          .mission-heading p {
            max-width: 700px;
            margin: 12px 0 0;
            color: var(--vision-muted);
            font-size: 15px;
            line-height: 1.8;
          }

          /* Mission Grid */

          .mission-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 20px;
          }

          .mission-card {
            position: relative;
            padding: 30px;
            background: #fff;
            border: 1px solid var(--vision-border);
            border-radius: 20px;
            box-shadow: 0 8px 25px rgba(40, 20, 30, 0.025);
            transition: transform .25s ease, box-shadow .25s ease;
          }

          .mission-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 35px rgba(92, 24, 54, 0.08);
          }

          .mission-number {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 46px;
            height: 46px;
            margin-bottom: 20px;
            border-radius: 13px;
            background: #f9edf2;
            color: var(--vision-brand);
            font-size: 14px;
            font-weight: 800;
          }

          .mission-card h3 {
            margin: 0 0 12px;
            color: var(--vision-dark);
            font-size: 20px;
            font-weight: 750;
          }

          .mission-card p {
            margin: 0;
            color: var(--vision-muted);
            font-size: 15px;
            line-height: 1.85;
          }

          /* Closing Statement */

          .vision-closing {
            margin-top: 32px;
            padding: 30px;
            border: 1px solid #f0dce5;
            border-radius: 20px;
            background: #fff;
            text-align: center;
          }

          .vision-closing p {
            max-width: 800px;
            margin: 0 auto;
            color: var(--vision-dark);
            font-size: 17px;
            font-weight: 600;
            line-height: 1.9;
          }

          @media (max-width: 768px) {
            .vision-card {
              grid-template-columns: 1fr;
              gap: 25px;
            }

            .vision-symbol {
              width: 100px;
              height: 100px;
              font-size: 34px;
            }

            .mission-grid {
              grid-template-columns: 1fr;
            }
          }

          @media (max-width: 560px) {
            .arpit-vision-page {
              padding: 28px 0 55px;
            }

            .vision-container {
              width: 92%;
            }

            .vision-hero {
              border-radius: 20px;
            }

            .vision-main-title {
              letter-spacing: -0.7px;
            }

            .vision-hero-description {
              font-size: 15px;
            }

            .vision-intro {
              margin: 30px auto;
              text-align: left;
            }

            .vision-card {
              padding: 26px 22px;
              margin-bottom: 40px;
              border-radius: 20px;
            }

            .vision-card p {
              font-size: 15px;
            }

            .mission-card {
              padding: 25px 22px;
            }

            .vision-closing {
              padding: 24px 20px;
            }

            .vision-closing p {
              font-size: 15px;
            }
          }
        `}</style>

        <div className="vision-container">

          {/* Hero */}

          <section className="vision-hero">
            <span className="vision-eyebrow">
              What Drives Us
            </span>

            <h1 className="vision-main-title">
              Our Vision &amp; Mission
            </h1>

            <p className="vision-hero-description">
              Guided by compassion, medical excellence, and innovation,
              we are committed to supporting every couple on their
              journey towards parenthood.
            </p>
          </section>

          {/* Introduction */}

          <section className="vision-intro">
            <p>
              The vision and mission of an IVF (In Vitro Fertilization)
              centre revolve around their commitment to helping
              individuals and couples achieve their dreams of starting
              a family. Here's an example:
            </p>
          </section>

          {/* Vision */}

          <section className="vision-card">
            <div className="vision-symbol">
              V
            </div>

            <div>
              <p className="vision-card-label">
                Our Vision
              </p>

              <h2>
                A Future Filled With Hope
              </h2>

              <p>
                "To pioneer advancements in assisted reproductive
                technology, fostering hope and enabling parenthood
                for all."
              </p>
            </div>
          </section>

          {/* Mission */}

          <section>
            <div className="mission-heading">
              <span>Our Commitment</span>

              <h2>
                Our Mission
              </h2>

              <p>
                The principles that guide our approach to fertility
                care and define our commitment to every patient.
              </p>
            </div>

            <div className="mission-grid">
              {missions.map((mission) => (
                <article
                  className="mission-card"
                  key={mission.number}
                >
                  <div className="mission-number">
                    {mission.number}
                  </div>

                  <h3>
                    {mission.title}
                  </h3>

                  <p>
                    {mission.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Closing Statement */}

          <section className="vision-closing">
            <p>
              By adhering to these principles, we endeavour to be
              a beacon of hope and a trusted partner on the journey
              to parenthood.
            </p>
          </section>

        </div>
      </main>
    </>
  );
};

export default OurVisionMissions;
