import React, { useMemo, useState } from "react";
import { Helmet } from "react-helmet";

// import A from "../assets/Gallery/AwardsPhotos/A.jpg";
// import B from "../assets/Gallery/AwardsPhotos/B.jpg";
// import C from "../assets/Gallery/AwardsPhotos/C.jpg";
// import D from "../assets/Gallery/AwardsPhotos/D.jpg";
// import E from "../assets/Gallery/AwardsPhotos/E.jpg";
// import F from "../assets/Gallery/AwardsPhotos/F.jpg";
// import H from "../assets/Gallery/AwardsPhotos/H.jpeg";
// import I from "../assets/Gallery/AwardsPhotos/I.jpeg";
// import J from "../assets/Gallery/AwardsPhotos/J.jpg";
// import K from "../assets/Gallery/AwardsPhotos/K.jpg";

// import G from "../assets/Gallery/AwardsPhotos/G.jpg";

// import OldA from "../assets/Gallery/Old/OldA.jpg";
// import OldB from "../assets/Gallery/Old/OldB.jpg";
// import OldC from "../assets/Gallery/Old/OldC.jpeg";
// import OldD from "../assets/Gallery/Old/OldD.jpeg";

// import OTA from "../assets/Gallery/OT/OTA.jpg";
// import OTB from "../assets/Gallery/OT/OTB.png";
// import OTC from "../assets/Gallery/OT/OTC.jpeg";

// import ConferenceA from "../assets/Gallery/EventsConferences/ConferenceA.jpg";
// import ConferenceB from "../assets/Gallery/EventsConferences/ConferenceB.jpg";
// import ConferenceC from "../assets/Gallery/EventsConferences/ConferenceC.jpg";
// import ConferenceD from "../assets/Gallery/EventsConferences/ConferenceD.jpg";
// import ConferenceE from "../assets/Gallery/EventsConferences/ConferenceE.png";
// import ConferenceF from "../assets/Gallery/EventsConferences/ConferenceF.jpg";
// import ConferenceG from "../assets/Gallery/EventsConferences/ConferenceG.jpg";
// import ConferenceH from "../assets/Gallery/EventsConferences/ConferenceH.jpeg";
// import ConferenceI from "../assets/Gallery/EventsConferences/ConferenceI.jpeg";
// import ConferenceJ from "../assets/Gallery/EventsConferences/ConferenceJ.jpg";

import IVFLabA from "../assets/Gallery/IVFLab/IVFLabA.jpg";
import IVFLabB from "../assets/Gallery/IVFLab/IVFLabB.jpg";
import IVFLabC from "../assets/Gallery/IVFLab/IVFLabC.png";
import IVFLabD from "../assets/Gallery/IVFLab/IVFLabD.jpg";
import IVFLabE from "../assets/Gallery/IVFLab/IVFLabE.jpg";
import IVFLabF from "../assets/Gallery/IVFLab/IVFLabF.jpg";
import IVFLabG from "../assets/Gallery/IVFLab/IVFLabG.jpg";
import IVFLabH from "../assets/Gallery/IVFLab/IVFLabH.png";
import IVFLabI from "../assets/Gallery/IVFLab/IVFLabI.jpg";

// import HospitalA from "../assets/Gallery/HospitalClinic/HospitalA.jpeg";
// import HospitalB from "../assets/Gallery/HospitalClinic/HospitalB.jpeg";
// import HospitalC from "../assets/Gallery/HospitalClinic/HospitalC.jpg";
// import HospitalD from "../assets/Gallery/HospitalClinic/HospitalD.jpg";
// import HospitalE from "../assets/Gallery/HospitalClinic/HospitalE.jpg";

// import SocialActA from "../assets/Gallery/SocialActivities/SocialActA.jpg";
// import SocialActB from "../assets/Gallery/SocialActivities/SocialActB.jpg";

// import DrVandanaCollage from '../assets/DrVandanaCollage.png'


const galleryItems = [
//   { id: 1, src: A, category: "Awards & Felicitations", title: "" },
//   { id: 2, src: B, category: "Awards & Felicitations", title: "" },
//   { id: 3, src: C, category: "Awards & Felicitations", title: "" },
//   { id: 4, src: D, category: "Awards & Felicitations", title: "" },
//   { id: 5, src: E, category: "Awards & Felicitations", title: "" },
//   { id: 6, src: F, category: "Awards & Felicitations", title: "" },
//   { id: 8, src: H, category: "Awards & Felicitations", title: "" },
//   { id: 9, src: I, category: "Awards & Felicitations", title: "" },
//   { id: 10, src: J, category: "Awards & Felicitations", title: "" },
//   { id: 11, src: K, category: "Awards & Felicitations", title: "" },
  // { id: 7, src: G, category: "Awards & Felicitations", title: "" },

  { id: 12, src: IVFLabA, category: "IVF Lab", title: "" },
  { id: 13, src: IVFLabB, category: "IVF Lab", title: "" },
  { id: 14, src: IVFLabC, category: "IVF Lab", title: "" },
  { id: 15, src: IVFLabD, category: "IVF Lab", title: "" },
  { id: 16, src: IVFLabE, category: "IVF Lab", title: "" },
  { id: 17, src: IVFLabF, category: "IVF Lab", title: "" },
  { id: 18, src: IVFLabG, category: "IVF Lab", title: "" },
  { id: 19, src: IVFLabH, category: "IVF Lab", title: "" },
  { id: 20, src: IVFLabI, category: "IVF Lab", title: "" },

//   { id: 21, src: OTA, category: "OT", title: "" },
//   { id: 22, src: OTB, category: "OT", title: "" },
//   { id: 23, src: OTC, category: "OT", title: "" },

//   { id: 24, src: ConferenceA, category: "Events & Conferences", title: "" },
//   { id: 25, src: ConferenceB, category: "Events & Conferences", title: "" },
//   { id: 26, src: ConferenceC, category: "Events & Conferences", title: "" },
//   { id: 27, src: ConferenceD, category: "Events & Conferences", title: "" },
//   { id: 28, src: ConferenceE, category: "Events & Conferences", title: "" },
//   { id: 29, src: ConferenceF, category: "Events & Conferences", title: "" },
//   { id: 30, src: ConferenceG, category: "Events & Conferences", title: "" },
//   { id: 31, src: ConferenceH, category: "Events & Conferences", title: "" },
//   { id: 32, src: ConferenceI, category: "Events & Conferences", title: "" },
//   { id: 33, src: ConferenceJ, category: "Events & Conferences", title: "" },

//   { id: 34, src: HospitalA, category: "Hospital", title: "" },
//   { id: 35, src: HospitalB, category: "Hospital", title: "" },
//   { id: 36, src: HospitalC, category: "Hospital", title: "" },
//   { id: 37, src: HospitalD, category: "Hospital", title: "" },
//   { id: 38, src: HospitalE, category: "Hospital", title: "" },

//   { id: 39, src: OldA, category: "Old", title: "" },
//   { id: 40, src: OldB, category: "Old", title: "" },
//   { id: 41, src: OldC, category: "Old", title: "" },
//   { id: 42, src: OldD, category: "Old", title: "" },

//   { id: 43, src: SocialActB, category: "Social Activities", title: "" },
//   { id: 44, src: SocialActA, category: "Social Activities", title: "" },
];

const categories = ["All", "Hospital", "Awards & Felicitations", "IVF Lab", "Old", "Events & Conferences", "Annual Function Arpit IVF"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState(null);

  const filteredItems = useMemo(
    () =>
      activeCategory === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeCategory),
    [activeCategory]
  );
const sortedItems = [...filteredItems].sort(
  (a, b) => b.id - a.id
);
  const openNext = (direction) => {
    if (!selected) return;
    const currentIndex = filteredItems.findIndex((item) => item.id === selected.id);
    const nextIndex =
      (currentIndex + direction + filteredItems.length) % filteredItems.length;
    setSelected(filteredItems[nextIndex]);
  };

  return (
    <>
      <Helmet>
        <title>Gallery | Dr. Vandana Bansal | Gynaecologist in Prayagraj</title>
        <meta
          name="description"
          content="Explore the photo gallery of Dr. Vandana Bansal, Senior Gynaecologist and Infertility & IVF Specialist in Prayagraj, featuring medical conferences, professional events, awards, achievements, and moments from her medical journey."
        />
        <meta
          name="keywords"
          content="Dr Vandana Bansal gallery, Dr Vandana Bansal photos, Dr Vandana Bansal images, Dr Vandana Bansal Prayagraj, Dr Vandana Bansal awards photos, Dr Vandana Bansal conference photos, Dr Vandana Bansal achievements, gynecologist Prayagraj, senior gynecologist Prayagraj, IVF specialist Prayagraj, infertility specialist Prayagraj, Dr Vandana Bansal medical events, Dr Vandana Bansal professional events, Dr Vandana Bansal hospital photos, women healthcare specialist Prayagraj"
        />
        <meta
          property="og:title"
          content="Gallery | Dr. Vandana Bansal | Gynaecologist in Prayagraj"
        />
        <meta
          property="og:description"
          content="View photos from Dr. Vandana Bansal's medical conferences, professional events, awards, achievements, and journey as a Senior Gynaecologist and Infertility & IVF Specialist in Prayagraj."
        />
        <meta
          property="og:type"
          content="website"
        />
        <meta
          property="og:url"
          content="https://drvandanabansal.in/gallery"
        />
        <meta
          property="og:site_name"
          content="Dr. Vandana Bansal"
        />
        <meta
          name="twitter:card"
          content="summary_large_image"
        />
        <meta
          name="twitter:title"
          content="Gallery | Dr. Vandana Bansal | Gynaecologist in Prayagraj"
        />
        <meta
          name="twitter:description"
          content="Explore photos of Dr. Vandana Bansal from medical conferences, professional events, awards, achievements, and important moments from her medical journey in women's healthcare."
        />

        <link
          rel="canonical"
          href="https://drvandanabansal.in/gallery"
        />
      </Helmet>
      <main className="min-h-screen bg-[#f1f1f1] text-slate-900">
        {/* Hero */}
        <section className="relative overflow-hidden bg-white">
          <div className="flex flex-wrap mx-auto w-11/12 md:w-4/5 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="mx-w text-center md:my-40 my-10 md:mr-20">
              <p className="mb-3 flex items-center w-fit mx-auto gap-3 text-sm font-semibold uppercase tracking-[0.28em] text-pink-950">
                {/* <span className="h-px w-10 bg-pink-800" /> */}
                Dr. Vandana Bansal
                {/* <span className="h-px w-10 bg-pink-800" /> */}
              </p>
              <h1 className="text-4xl text-center font-semibold leading-tight tracking-tight text-gray-800 sm:text-5xl lg:text-6xl">
                A glimpse into our
                <span className="block text-pink-800">journey of care</span>
              </h1>
              <p className="mt-6 text-center text-base leading-7 text-pink-900 sm:text-lg">
                Explore moments from clinical practice, professional events,
                conferences and achievements.
              </p>
            </div>
            {/* <div className="mx-auto">
              <img src={DrVandanaCollage} className="w-96 rounded-xl" alt="" />
            </div> */}
          </div>
        </section>

        {/* Gallery */}
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          {/* Filters */}
          <div className="mb-10 flex flex-wrap items-center gap-2">
            {categories.map((category) => {
              const active = activeCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border-[1px] border-pink-800 px-5 py-2.5 text-sm font-medium transition-all duration-300 ${active
                    ? "border-pink-800 bg-pink-800 text-white shadow-lg shadow-pink-900/15"
                    : "border-slate-300 bg-white text-slate-600 hover:border-pink-200 hover:text-pink-800"
                    }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          {/* Responsive masonry-style grid */}
          <div className="gap-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setSelected(item)}
                className="group relative mb-5 block w-full overflow-hidden border-[1px] border-gray-300 rounded-2xl bg-white text-left shadow-md ring-1 ring-slate-200/70 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="h-auto w-full object-contain transition duration-700 ease-out group-hover:scale-[1.035]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-pink-950/85 via-pink-950/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-200">
                    {item.category}
                  </span>
                  <h2 className="mt-1 text-lg font-medium text-white">{item.title}</h2>
                </div>
                <span className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white/90 text-pink-900 opacity-0 shadow-lg transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="m15 3 6 6m0-6-6 6M21 3l-9 9" />
                    <path d="M13 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
                  </svg>
                </span>
              </button>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
              <p className="text-slate-500">No images found in this category.</p>
            </div>
          )}
        </section>

        {/* Lightbox */}
        {selected && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image preview"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              aria-label="Close"
            >
              <span className="text-2xl leading-none">×</span>
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                openNext(-1);
              }}
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
              aria-label="Previous image"
            >
              ←
            </button>

            <div
              className="relative max-h-[90vh] max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selected.src}
                alt={selected.title}
                className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
              />
              <div className="mt-4 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-300">
                  {selected.category}
                </p>
                <p className="mt-1 text-lg font-medium text-white">{selected.title}</p>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                openNext(1);
              }}
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
              aria-label="Next image"
            >
              →
            </button>
          </div>
        )}
      </main>
    </>
  );
}
