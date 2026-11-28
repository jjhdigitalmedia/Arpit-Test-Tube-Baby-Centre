
import React from "react";
import { Helmet } from "react-helmet";

const OurProfiles = () => {
  return (
    <>
      <Helmet>
        <title>Our Profile | Arpit Test Tube Baby Centre</title>
        <meta
          name="description"
          content="Get to know the expert team and compassionate care philosophy of Arpit Test Tube Baby Centre. Learn about our IVF journey, mission, and commitment to helping couples achieve parenthood."
        />
        <meta
          name="keywords"
          content="gynecologist, women's health, pregnancy care, PCOS treatment"
        />
        <meta property="og:title" content="Best Gynecology Services" />
        <meta
          property="og:description"
          content="Expert women's healthcare with trusted gynecologists."
        />
      </Helmet>

      <main className="arpit-profile-page">
        <style>{`
          .arpit-profile-page {
            --brand: #9d174d;
            --brand-dark: #831843;
            --text: #343039;
            --muted: #6b6570;
            --border: #eee5e9;
            background: #faf8f9;
            color: var(--text);
            padding: 55px 0 90px;
          }

          .arpit-profile-page * {
            box-sizing: border-box;
          }

          .profile-container {
            width: min(1120px, 90%);
            margin: auto;
          }

          /* Hero Section */

          .profile-hero {
            position: relative;
            overflow: hidden;
            padding: clamp(30px, 5vw, 65px);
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

          .profile-hero::after {
            content: "";
            position: absolute;
            width: 260px;
            height: 260px;
            right: -110px;
            top: -120px;
            border: 40px solid rgba(157, 23, 77, 0.06);
            border-radius: 50%;
            pointer-events: none;
          }

          .profile-eyebrow {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 18px;
            color: var(--brand);
            font-size: 12px;
            font-weight: 800;
            letter-spacing: 2px;
            text-transform: uppercase;
          }

          .profile-eyebrow::before {
            content: "";
            width: 28px;
            height: 2px;
            background: currentColor;
          }

          .profile-title {
            max-width: 800px;
            margin: 0;
            color: var(--brand-dark);
            font-size: clamp(32px, 4.5vw, 54px);
            font-weight: 800;
            line-height: 1.15;
            letter-spacing: -1.5px;
          }

          .profile-subtitle {
            max-width: 700px;
            margin: 22px 0 0;
            color: #62535c;
            font-size: 17px;
            line-height: 1.8;
          }

          /* Main Layout */

          .profile-layout {
            display: grid;
            grid-template-columns: minmax(0, 1fr) 270px;
            gap: 30px;
            align-items: start;
            margin-top: 32px;
          }

          .profile-article {
            min-width: 0;
            padding: clamp(24px, 4vw, 44px);
            background: #fff;
            border: 1px solid var(--border);
            border-radius: 24px;
            box-shadow: 0 10px 35px rgba(40, 20, 30, 0.035);
          }

          .profile-article p {
            margin: 0 0 24px;
            color: #514b51;
            font-size: 16px;
            line-height: 1.95;
            text-align: left;
          }

          .profile-article p:not(:first-child) {
            padding-top: 23px;
            border-top: 1px solid #f1e9ed;
          }

          .profile-article p:last-child {
            margin-bottom: 0;
          }

          /* Sidebar */

          .profile-sidebar {
            position: sticky;
            top: 25px;
            display: grid;
            gap: 15px;
          }

          .profile-info-card {
            padding: 24px;
            background: #fff;
            border: 1px solid var(--border);
            border-radius: 20px;
          }

          .profile-info-label {
            margin: 0 0 10px;
            color: #8a7b84;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 1.5px;
            text-transform: uppercase;
          }

          .profile-info-title {
            margin: 0;
            color: var(--brand);
            font-size: 20px;
            font-weight: 750;
            line-height: 1.4;
          }

          .profile-info-text {
            margin: 10px 0 0;
            color: var(--muted);
            font-size: 14px;
            line-height: 1.7;
          }

          .profile-highlight {
            padding: 25px;
            border-radius: 20px;
            background: var(--brand);
            color: #fff;
          }

          .profile-highlight h3 {
            margin: 0 0 12px;
            font-size: 19px;
            font-weight: 750;
          }

          .profile-highlight p {
            margin: 0;
            color: rgba(255,255,255,.9);
            font-size: 14px;
            line-height: 1.8;
          }

          /* Responsive */

          @media (max-width: 850px) {
            .profile-layout {
              grid-template-columns: 1fr;
            }

            .profile-sidebar {
              position: static;
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }

            .profile-highlight {
              grid-column: 1 / -1;
            }
          }

          @media (max-width: 560px) {
            .arpit-profile-page {
              padding: 28px 0 55px;
            }

            .profile-container {
              width: 92%;
            }

            .profile-hero {
              border-radius: 20px;
            }

            .profile-title {
              letter-spacing: -0.7px;
            }

            .profile-subtitle {
              font-size: 15px;
            }

            .profile-article {
              padding: 23px 19px;
              border-radius: 18px;
            }

            .profile-article p {
              font-size: 15px;
              line-height: 1.85;
            }

            .profile-sidebar {
              grid-template-columns: 1fr;
            }
          }
        `}</style>

        <div className="profile-container">

          {/* Hero Section */}

          <section className="profile-hero">
            <span className="profile-eyebrow">
              About Arpit IVF
            </span>

            <h1 className="profile-title">
              ARPIT IVF – Best IVF Centre in Prayagraj
            </h1>

            <p className="profile-subtitle">
              A journey built on experience, advanced reproductive
              technology, compassionate care, and a commitment
              to helping couples achieve parenthood.
            </p>
          </section>

          {/* Content Section */}

          <div className="profile-layout">

            <article className="profile-article">

              <p>
                Arpit Test Tube Baby Centre is situated in Prayagraj, also known as the City of God in Persian, and Sangam city in the North Indian state of Uttar Pradesh. The ancient name of the city was Prayag, believed to be the spot where Brahma offered his first sacrifice after creating the world. It is one of four sites of the mass Hindu pilgrimage, Kumbh Mela. It holds a position of importance in Hindu scriptures as it is situated at the confluence of the 'Triveni Sangam' of the holy rivers Ganges and Yamuna, and the mythical Saraswati River. The Purna (complete) Kumbh or Maha Kumbh, the biggest and most auspicious fair, which falls once every 12 years, is always held in Prayagraj. An entire sea of humanity descends upon the riverside town during this time. Ardha Kumbh Mela is held every 6th year, and the Magh Mela is the annual version of the Kumbh. The Maha Kumbh Mela will be held in Prayagraj in 2025. On important bathing dates, lakhs of pilgrims take baths on the banks of the holy Sangam.
              </p>

              <p>
                Arpit Test Tube Baby Centre, a unit of Jeevan Jyoti Hospital Prayagraj, was established on 18th December 1999 and inaugurated by His Excellency Governor of Uttar Pradesh Sri Suraj Bhan and Human Resources Development, Science &amp; Technology, and Oceanography Development Minister Dr. Murli Manohar Joshi. It is one of the best IVF clinics in Prayagraj, centrally located and easily accessible to people around Prayagraj. Our unwavering purpose and steadfast determination are to fulfil each couple's dream of becoming parents and enjoying parenthood. In our fertility centre, every staff member works with utmost passion and dedication. By stepping into the world of state-of-the-art reproductive technology, our doctors and benevolent team offer constant support at every stage of infertility treatment.
              </p>

              <p>
                In a city like Prayagraj, Arpit IVF Centre is a beacon of hope for couples struggling with parenthood. Every couple deserves the happiness and joy a child brings into the family. With our highly experienced doctors and the latest technology, we are here to guide you to parenthood. Our super speciality fertility centre is adorned with state-of-the-art labs, professional embryologists, multidisciplinary personalized care, and cutting-edge practices that assist patients.
              </p>

              <p>
                Today, thousands of our IVF babies are spreading happiness worldwide, a resounding testament to the remarkable achievements of Arpit Test Tube Baby Centre. Our IVF centre is known for its high success rate and for managing multiple failed IVF cases. We follow a patient-friendly approach to make infertile couples or pregnant women feel comfortable throughout their treatment and care process. Arpit IVF Fertility Centre has a policy to maintain transparency, confidential patient data, affordable pricing, and provide utmost care and support. Our pioneering work has led to advancing and implementing medical technologies and methods that have helped overcome male and female infertility. Our centre has helped couples from all over the world achieve their dream of having a child. We hope that you are our next success.
              </p>

              <p>
                We believe in creating a partnership with the patient, and we have found that the most successful partnerships occur when the patient is well-informed and can play an active role in their treatment. We value an open and ethical relationship with each patient in an environment that fosters trust and mutual respect, where questions are welcome and encouraged.
              </p>

              <p>
                Being pioneers in infertility and IVF treatment, for the last 25 years we are at the forefront of helping couples achieve their dreams of parenthood. It's not just about providing medical assistance but also offering hope and support to those who are struggling with fertility issues. Our contributions at both the state and national levels have been appreciated, and extending our expertise internationally further solidifies our reputation as a leader in the field.
              </p>

            </article>

            {/* Sidebar */}

            <aside className="profile-sidebar">

              <div className="profile-info-card">
                <p className="profile-info-label">
                  Our Foundation
                </p>

                <h2 className="profile-info-title">
                  Established in 1999
                </h2>

                <p className="profile-info-text">
                  A long-standing commitment to fertility care
                  in Prayagraj.
                </p>
              </div>

              <div className="profile-info-card">
                <p className="profile-info-label">
                  Our Approach
                </p>

                <h2 className="profile-info-title">
                  Care with Compassion
                </h2>

                <p className="profile-info-text">
                  Patient-focused guidance, ethical care, and
                  support at every stage of treatment.
                </p>
              </div>

              <div className="profile-highlight">
                <h3>
                  Parenthood is a Journey
                </h3>

                <p>
                  We aim to make every couple feel informed,
                  supported, and respected throughout their
                  fertility care.
                </p>
              </div>

            </aside>
          </div>
        </div>
      </main>
    </>
  );
};

export default OurProfiles;
