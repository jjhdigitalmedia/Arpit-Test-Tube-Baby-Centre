
import DrVandanaPic from '../assets/IVFTeamPic/DrVandanaPic.jpg';
import DrArpitPic from '../assets/IVFTeamPic/DrArpitPic.png';
import DrAnjulaPic from '../assets/IVFTeamPic/DrAnjulaPic.png';
import DrHarshitPic from '../assets/IVFTeamPic/DrHarshitPic.jpg';
import DrSakshiPic from '../assets/IVFTeamPic/DrSakshiPic.jpg';
import DrShipraPic from '../assets/IVFTeamPic/DrShipraPic.jpg';
import MrsMamtaPic from '../assets/IVFTeamPic/MrsMamtaPic.jpg';

import { useRef } from 'react';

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

    const sliderRef = useRef(null);

    // Duplicate cards for seamless infinite animation
    const sliderData = [...data, ...data];

    const handleMouseEnter = () => {
        if (sliderRef.current) {
            sliderRef.current.style.animationPlayState = 'paused';
        }
    };

    const handleMouseLeave = () => {
        if (sliderRef.current) {
            sliderRef.current.style.animationPlayState = 'running';
        }
    };

    return (
        <section className="relative overflow-hidden bg-rose-900 py-16 md:py-10">

            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-rose-800/30 rounded-full blur-3xl pointer-events-none" />

            <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">

                {/* Section Heading */}
                <div className="text-center px-5 mb-12 md:mb-16">

                    <h2 className="text-3xl md:text-5xl font-semibold text-white tracking-wide">
                        Our IVF <span className="">Team</span>
                    </h2>

                    <div className="w-20 h-1 bg-rose-300 rounded-full mx-auto mt-5" />

                    <p className="max-w-3xl mx-auto text-rose-100/80 text-sm md:text-base leading-7 mt-6">
                        A dedicated team of experienced specialists and
                        healthcare professionals working together to
                        support every step of your fertility journey
                        with expertise, compassion and care.
                    </p>
                </div>

                {/* Moving Cards */}
                <div
                    className="w-full overflow-hidden"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >

                    <div
                        ref={sliderRef}
                        className="flex w-max gap-5 md:gap-7 animate-ivf-scroll"
                    >

                        {sliderData.map((item, index) => (
                            <div
                                key={`${item.id}-${index}`}
                                className="w-[270px] sm:w-[290px] md:w-[320px] flex-shrink-0 bg-white rounded-2xl p-4 md:p-5 shadow-xl border border-white/20"
                            >

                                {/* Image */}
                                <div className="h-[250px] md:h-[280px] overflow-hidden rounded-xl bg-gray-100">

                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        loading="lazy"
                                        draggable="false"
                                        className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                                    />

                                </div>

                                {/* Content */}
                                <div className="pt-5 px-1">

                                    <p className="text-xs text-rose-800 font-semibold uppercase tracking-widest mb-2">
                                        {item.role}
                                    </p>

                                    <h3 className="text-xl md:text-2xl font-semibold text-gray-900 leading-tight">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm text-gray-500 mt-3 leading-6 min-h-[48px]">
                                        {item.desc}
                                    </p>

                                    <div className="mt-5 flex items-center gap-2">
                                        <span className="w-8 h-[2px] bg-rose-800 rounded-full" />

                                        <span className="text-xs text-gray-400 font-medium">
                                            Arpit Test Tube Baby Centre
                                        </span>
                                    </div>

                                </div>
                            </div>
                        ))}

                    </div>
                </div>

                {/* Footer */}
                <div className="text-center mt-12 px-5">
                    <p className="text-rose-100/70 text-xs md:text-sm tracking-wide">
                        Dedicated to your health, your family and your future.
                    </p>
                </div>

            </div>

            {/* Animation CSS */}
            <style>{`
                @keyframes ivfScroll {
                    from {
                        transform: translateX(0);
                    }
                    to {
                        transform: translateX(-50%);
                    }
                }

                .animate-ivf-scroll {
                    animation: ivfScroll 35s linear infinite;
                    width: max-content;
                    will-change: transform;
                }

                @media (max-width: 767px) {
                    .animate-ivf-scroll {
                        animation-duration: 28s;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .animate-ivf-scroll {
                        animation: none;
                    }
                }
            `}</style>

        </section>
    );
}
