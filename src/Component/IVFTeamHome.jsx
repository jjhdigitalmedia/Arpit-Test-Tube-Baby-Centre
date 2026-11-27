// import { useState, useEffect } from "react";

// const data = [
//   {
//     title: "Heights Plus",
//     desc: "Significant surge in client inquiries and brand recognition.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Urvara Fertility",
//     desc: "Increase in patient consultations and online reach.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dr Bindu Garg",
//     desc: "Remarkable growth in engagement and visibility.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dr Bindu Garg",
//     desc: "Remarkable growth in engagement and visibility.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dr Bindu Garg",
//     desc: "Remarkable growth in engagement and visibility.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dr Bindu Garg",
//     desc: "Remarkable growth in engagement and visibility.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dr Bindu Garg",
//     desc: "Remarkable growth in engagement and visibility.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dr Bindu Garg",
//     desc: "Remarkable growth in engagement and visibility.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dr Bindu Garg",
//     desc: "Remarkable growth in engagement and visibility.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dr Bindu Garg",
//     desc: "Remarkable growth in engagement and visibility.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dr Bindu Garg",
//     desc: "Remarkable growth in engagement and visibility.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dr Bindu Garg",
//     desc: "Remarkable growth in engagement and visibility.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   }
// ];

// export default function CardCarousel() {
//   const [index, setIndex] = useState(0);

//   // ✅ Auto Slide
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % data.length);
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   // ✅ Manual Controls
//   const prev = () => {
//     setIndex((prev) => (prev - 1 + data.length) % data.length);
//   };

//   const next = () => {
//     setIndex((prev) => (prev + 1) % data.length);
//   };

//   return (
//     <div className="relative w-full h-[500px] flex items-center justify-center bg-[#071a2f] overflow-hidden">

//       {/* Left Button */}
//       <button
//         onClick={prev}
//         className="absolute left-5 z-20 bg-rose-400 text-white w-10 h-10 rounded-full flex items-center justify-center"
//       >
//         ❮
//       </button>

//       {/* Slider */}
//       <div className="relative w-[700px] h-[350px] flex items-center justify-center [perspective:1200px]">

//         {data.map((item, i) => {
//           // ✅ PERFECT LOOP LOGIC
//           let position = (i - index + data.length) % data.length;

//           if (position > data.length / 2) {
//             position -= data.length;
//           }

//           return (
//             <div
//               key={i}
//               className="absolute w-[280px] h-[340px] bg-[#0f2a44] rounded-2xl p-4 text-white shadow-xl transition-all duration-500"
//               style={{
//                 transform: `
//                   translateX(${position * 260}px)
//                   scale(${position === 0 ? 1 : 0.8})
//                   rotateY(${position * 25}deg)
//                 `,
//                 opacity: Math.abs(position) > 2 ? 0 : position === 0 ? 1 : 0.4,
//                 zIndex: position === 0 ? 10 : 1,
//                 filter: position === 0 ? "blur(0px)" : "blur(2px)"
//               }}
//             >
//               <img
//                 src={item.img}
//                 alt=""
//                 className="w-full h-[160px] object-cover rounded-lg mb-3"
//               />

//               <h3 className="text-lg font-semibold">{item.title}</h3>
//               <p className="text-sm opacity-80 mt-1">{item.desc}</p>

//               <button className="mt-4 px-4 py-2 bg-rose-400 rounded-full text-sm">
//                 Explore Case Study
//               </button>
//             </div>
//           );
//         })}
//       </div>

//       {/* Right Button */}
//       <button
//         onClick={next}
//         className="absolute right-5 z-20 bg-rose-400 text-white w-10 h-10 rounded-full flex items-center justify-center"
//       >
//         ❯
//       </button>
//     </div>
//   );
// }





// import { useState, useEffect } from "react";

// const data = [
//   {
//     title: "Heights Plus",
//     desc: "Significant surge in client inquiries and brand recognition.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Urvara Fertility",
//     desc: "Increase in patient consultations and online reach.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dr Bindu Garg",
//     desc: "Remarkable growth in engagement and visibility.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Skin Clinic",
//     desc: "Boosted online presence and lead generation.",
//     img: "https://via.placeholder.com/400x250"
//   }
// ];
// const data = [
//   {
//     title: "Heights Plus",
//     desc: "Significant surge in client inquiries and brand recognition.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Urvara Fertility",
//     desc: "Increase in patient consultations and online reach.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dr Bindu Garg",
//     desc: "Remarkable growth in engagement and visibility.",
//     img: "https://via.placeholder.com/400x250"
//   },
//   {
//     title: "Dental Care",
//     desc: "Better ROI and improved marketing performance.",
//     img: "https://via.placeholder.com/400x250"
//   }
// ];

import DrVandanaPic from '../assets/IVFTeamPic/DrVandanaPic.jpg';
import DrArpitPic from '../assets/IVFTeamPic/DrArpitPic.png';
import DrAnjulaPic from '../assets/IVFTeamPic/DrAnjulaPic.png';
import DrHarshitPic from '../assets/IVFTeamPic/DrHarshitPic.jpg';
import DrSakshiPic from '../assets/IVFTeamPic/DrSakshiPic.jpg';
import DrShipraPic from '../assets/IVFTeamPic/DrShipraPic.jpg';
import MrsMamtaPic from '../assets/IVFTeamPic/MrsMamtaPic.jpg';

import { useState, useEffect, useRef } from 'react';

const data = [
    {
        id: 1,
        img: DrVandanaPic,
        title: 'Dr. Vandana Bansal',
        desc: 'MS, D.Phil (Gold Medalist), DGO, FCGP',
        role: 'Infertility & IVF Specialist',
    },
    {
        id: 2,
        img: DrArpitPic,
        title: 'Dr. Arpit Bansal',
        desc: 'MBBS, MS, FMAS, FCS',
        role: 'Laparoscopic Surgeon',
    },
    {
        id: 3,
        img: MrsMamtaPic,
        title: 'Mrs. Mamta Tiwari',
        desc: 'M.Sc. (Medical Microbiology)',
        role: 'IVF Laboratory',
    },
    {
        id: 4,
        img: DrAnjulaPic,
        title: 'Dr. Anjula Sahai',
        desc: 'MBBS, DGO, FCPS',
        role: 'Senior Gynaecologist',
    },
    {
        id: 5,
        img: DrSakshiPic,
        title: 'Dr. Sakshi Bansal',
        desc: 'MBBS, MD (Paediatrics)',
        role: 'Paediatrician',
    },
    {
        id: 6,
        img: DrHarshitPic,
        title: 'Dr. Harshit Bansal',
        desc: 'MBBS, MD Radio Diagnosis (UCMS)',
        role: 'Radiologist',
    },
    {
        id: 7,
        img: DrShipraPic,
        title: 'Dr. Shipra Verma',
        desc: 'MD, CGO, OBS & Gynae',
        role: 'Gynaecologist',
    },
];

export default function IVFTeamHome() {
    const [index, setIndex] = useState(0);
    const [pause, setPause] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [dragging, setDragging] = useState(false);

    const startX = useRef(0);
    const currentX = useRef(0);

    // Responsive screen detection
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();

        window.addEventListener('resize', checkMobile);

        return () => {
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    // Automatic carousel
    useEffect(() => {
        if (pause || dragging) return;

        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % data.length);
        }, 3500);

        return () => clearInterval(interval);
    }, [pause, dragging]);

    const next = () => {
        setIndex((prev) => (prev + 1) % data.length);
    };

    const prev = () => {
        setIndex((prev) => (prev - 1 + data.length) % data.length);
    };

    // Swipe / drag handlers
    const handleStart = (x) => {
        setDragging(true);
        startX.current = x;
        currentX.current = x;
    };

    const handleMove = (x) => {
        if (!dragging) return;
        currentX.current = x;
    };

    const handleEnd = () => {
        if (!dragging) return;

        const diff = startX.current - currentX.current;

        if (diff > 50) {
            next();
        } else if (diff < -50) {
            prev();
        }

        setDragging(false);
    };

    return (
        <section className="relative overflow-hidden bg-rose-950 py-16 md:py-24">

            {/* Decorative Background */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-rose-800/30 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/20 rounded-full blur-3xl" />

            <div className="relative z-10">

                {/* Section Heading */}
                <div className="text-center px-5 mb-10 md:mb-14">

                    <span className="inline-block text-rose-200 text-xs md:text-sm font-semibold uppercase tracking-[0.25em] mb-4">
                        Expertise You Can Trust
                    </span>

                    <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-wide">
                        Our IVF <span className="text-rose-300">Team</span>
                    </h2>

                    <div className="w-20 h-1 bg-rose-300 rounded-full mx-auto mt-5" />

                    <p className="max-w-3xl mx-auto text-rose-100/80 text-sm md:text-base leading-7 mt-6 text-center">
                        A dedicated team of experienced specialists and
                        healthcare professionals working together to
                        support every step of your fertility journey
                        with expertise, compassion and care.
                    </p>
                </div>

                {/* Carousel */}
                <div
                    className="relative w-full h-[570px] md:h-[680px] flex items-center justify-center overflow-hidden select-none touch-pan-y"
                    onMouseDown={(e) => handleStart(e.clientX)}
                    onMouseMove={(e) => handleMove(e.clientX)}
                    onMouseUp={handleEnd}
                    onMouseLeave={() => {
                        if (dragging) handleEnd();
                        setPause(false);
                    }}
                    onTouchStart={(e) => handleStart(e.touches[0].clientX)}
                    onTouchMove={(e) => handleMove(e.touches[0].clientX)}
                    onTouchEnd={handleEnd}
                >

                    {/* Navigation Buttons */}
                    <button
                        type="button"
                        onClick={prev}
                        aria-label="Previous team member"
                        className="hidden md:flex absolute left-8 lg:left-16 z-30 w-12 h-12 items-center justify-center rounded-full bg-white text-rose-900 shadow-lg hover:bg-rose-100 hover:scale-110 transition duration-300"
                    >
                        <span className="text-2xl">‹</span>
                    </button>

                    <button
                        type="button"
                        onClick={next}
                        aria-label="Next team member"
                        className="hidden md:flex absolute right-8 lg:right-16 z-30 w-12 h-12 items-center justify-center rounded-full bg-white text-rose-900 shadow-lg hover:bg-rose-100 hover:scale-110 transition duration-300"
                    >
                        <span className="text-2xl">›</span>
                    </button>

                    {/* Cards */}
                    <div
                        className="relative w-full max-w-[1400px] h-full flex items-center justify-center"
                        style={{ perspective: '1200px' }}
                    >
                        {data.map((item, i) => {
                            let position =
                                (i - index + data.length) % data.length;

                            if (position > data.length / 2) {
                                position -= data.length;
                            }

                            const abs = Math.abs(position);

                            if (abs > 3) return null;

                            const isCenter = position === 0;

                            const translateX = isMobile
                                ? position * 145
                                : position * 230;

                            const translateZ = -abs * 100;

                            const scale = isMobile
                                ? 1 - abs * 0.12
                                : 1 - abs * 0.10;

                            return (
                                <div
                                    key={item.id}
                                    onMouseEnter={() => setPause(true)}
                                    onMouseLeave={() => setPause(false)}
                                    className="absolute w-[280px] md:w-[340px] h-[460px] md:h-[540px] rounded-2xl bg-white p-4 md:p-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                                    style={{
                                        transform: `
                                            translateX(${translateX}px)
                                            translateZ(${translateZ}px)
                                            scale(${scale})
                                        `,
                                        opacity: abs > 2 ? 0 : 1,
                                        zIndex: 20 - abs,
                                        filter: `blur(${abs * 0.5}px)`,
                                        boxShadow: isCenter
                                            ? '0 25px 70px rgba(0,0,0,0.35)'
                                            : '0 10px 35px rgba(0,0,0,0.18)',
                                        pointerEvents: abs > 2 ? 'none' : 'auto',
                                    }}
                                >

                                    {/* Image */}
                                    <div className="relative h-[250px] md:h-[300px] overflow-hidden rounded-xl bg-gray-100">

                                        <img
                                            src={item.img}
                                            alt={item.title}
                                            draggable="false"
                                            className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                                        />

                                        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/40 to-transparent" />

                                        <span className="absolute bottom-3 left-4 text-xs text-white font-medium tracking-wider uppercase">
                                            IVF Specialist Team
                                        </span>
                                    </div>

                                    {/* Card Content */}
                                    <div className="pt-5 px-1">

                                        <p className="text-xs text-rose-800 font-semibold uppercase tracking-widest mb-2">
                                            {item.role}
                                        </p>

                                        <h3 className="text-xl md:text-2xl font-semibold text-gray-900 leading-tight">
                                            {item.title}
                                        </h3>

                                        <p className="text-sm text-gray-500 mt-3 leading-6">
                                            {item.desc}
                                        </p>

                                        <div className="mt-5 flex items-center gap-2">
                                            <span className="w-8 h-[2px] bg-rose-800 rounded-full" />
                                            <span className="text-xs text-gray-400 font-medium">
                                                Jeevan Jyoti Hospital
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className="flex md:hidden justify-center items-center gap-6 mt-2">

                    <button
                        type="button"
                        onClick={prev}
                        aria-label="Previous team member"
                        className="w-10 h-10 rounded-full border border-white/30 text-white hover:bg-white hover:text-rose-900 transition"
                    >
                        ‹
                    </button>

                    <div className="flex items-center gap-2">
                        {data.map((item, i) => (
                            <button
                                key={item.id}
                                type="button"
                                aria-label={`Show ${item.title}`}
                                onClick={() => setIndex(i)}
                                className={`h-2 rounded-full transition-all duration-300 ${
                                    i === index
                                        ? 'w-7 bg-rose-300'
                                        : 'w-2 bg-white/40'
                                }`}
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={next}
                        aria-label="Next team member"
                        className="w-10 h-10 rounded-full border border-white/30 text-white hover:bg-white hover:text-rose-900 transition"
                    >
                        ›
                    </button>
                </div>

                {/* Footer */}
                <div className="text-center mt-10 md:mt-14 px-5">
                    <p className="text-rose-100/70 text-xs md:text-sm tracking-wide">
                        Dedicated to your health, your family and your future.
                    </p>
                </div>

            </div>
        </section>
    );
}
