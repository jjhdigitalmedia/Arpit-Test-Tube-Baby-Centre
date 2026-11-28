
import '../Style/neonStyle.css'
import DrVandanaPic from '../assets/DrVandanaPic.jpg'
import akBansal from '../assets/akBansal.jpg'
import { Link } from 'react-router-dom'

const About = () => {
    return (
        <section
            id="about"
            className="w-11/12 max-w-7xl mx-auto py-16 md:py-20"
        >
            {/* Section Heading */}
            <div className="text-center mb-12 md:mb-16">
                <span className="inline-block text-rose-800 text-sm font-semibold tracking-[0.2em] uppercase mb-3">
                    Our Legacy
                </span>

                <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
                    Compassion, Care & <span className="text-rose-800">Commitment</span>
                </h2>

                <div className="w-20 h-1 bg-rose-800 mx-auto mt-5 rounded-full" />

                <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto mt-5 leading-relaxed">
                    A legacy of medical excellence, dedication and trust
                    that continues to make a difference.
                </p>
            </div>

            {/* Dr. Vandana Bansal */}
            <div className="grid md:grid-cols-2 items-center gap-8 lg:gap-14 mb-16 md:mb-24">

                {/* Image */}
                <div className="relative max-w-md mx-auto w-full">
                    <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-rose-800 rounded-tl-3xl" />

                    <div className="relative overflow-hidden rounded-2xl shadow-xl bg-gray-100">
                        <img
                            src={DrVandanaPic}
                            alt="Dr. Vandana Bansal"
                            className="w-full h-[380px] md:h-[450px] object-cover object-center"
                        />
                    </div>

                    <div className="absolute -bottom-5 right-4 md:-right-5 bg-rose-800 text-white px-5 py-4 rounded-xl shadow-lg">
                        <p className="text-xs uppercase tracking-wider text-rose-100">
                            Experience
                        </p>
                        <p className="text-xl font-semibold">
                            38+ Years
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="md:pl-4 pt-5 md:pt-0">
                    <span className="text-rose-800 text-sm font-semibold uppercase tracking-widest">
                        Leadership & Expertise
                    </span>

                    <h3 className="text-3xl lg:text-4xl font-semibold text-gray-900 mt-3 mb-5">
                        Dr. Vandana Bansal
                    </h3>

                    <p className="text-rose-800 font-medium text-sm md:text-base mb-5">
                        Director | Senior Gynaecologist | Infertility & IVF Specialist
                    </p>

                    <p className="text-gray-600 text-sm md:text-base leading-7 text-justify">
                        Dr. Vandana Bansal, MBBS, DGO, MS, D.Phil
                        (Gold Medalist), FCGP, is a renowned senior
                        gynaecologist and infertility specialist.
                        She specializes in IVF, high-risk pregnancy
                        care, laparoscopic and hysteroscopic surgery.
                        As Director of Jeevan Jyoti Hospital and
                        Arpit Test Tube Baby Centre, she continues
                        to uphold a legacy of compassionate care
                        and medical excellence.
                    </p>

                    <div className="flex flex-wrap gap-3 mt-7">
                        <span className="px-4 py-2 rounded-full bg-gray-50 text-rose-800 text-xs md:text-sm font-medium">
                            IVF & Infertility
                        </span>

                        <span className="px-4 py-2 rounded-full bg-gray-50 text-rose-800 text-xs md:text-sm font-medium">
                            Laparoscopic Surgery
                        </span>

                        <span className="px-4 py-2 rounded-full bg-gray-50 text-rose-800 text-xs md:text-sm font-medium">
                            High-Risk Pregnancy
                        </span>
                    </div>

                    <Link
                        to="/about-dr-vandana-bansal"
                        className="inline-flex items-center gap-3 mt-8 text-rose-800 font-semibold text-sm group"
                    >
                        Know More
                        <span className="transition-transform duration-300 group-hover:translate-x-2">
                            →
                        </span>
                    </Link>
                </div>
            </div>

            {/* Late Dr. A.K. Bansal */}
            <div className="grid md:grid-cols-2 items-center gap-8 lg:gap-14">

                {/* Content */}
                <div className="md:pr-4 order-2 md:order-1">
                    <span className="text-rose-800 text-sm font-semibold uppercase tracking-widest">
                        The Founder's Legacy
                    </span>

                    <h3 className="text-3xl lg:text-4xl font-semibold text-gray-900 mt-3 mb-5">
                        Late Dr. A.K. Bansal
                    </h3>

                    <p className="text-rose-800 font-medium text-sm md:text-base mb-5">
                        Founder & Director | Senior Surgeon
                    </p>

                    <p className="text-gray-600 text-sm md:text-base leading-7 text-justify">
                        Late Dr. Ashwini Kumar Bansal was a
                        distinguished senior laparoscopic and
                        general surgeon, remembered for his
                        exceptional medical expertise and
                        compassionate approach. A pioneer in
                        male infertility care, he founded
                        Jeevan Jyoti Hospital and laid the
                        foundation of a healthcare institution
                        built on trust, dedication and service.
                    </p>

                    <div className="flex flex-wrap gap-3 mt-7">
                        <span className="px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-xs md:text-sm font-medium">
                            General Surgery
                        </span>

                        <span className="px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-xs md:text-sm font-medium">
                            Male Infertility
                        </span>

                        <span className="px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-xs md:text-sm font-medium">
                            Hospital Founder
                        </span>
                    </div>

                    <Link
                        to="/about-dr-ak-bansal"
                        className="inline-flex items-center gap-3 mt-8 text-rose-800 font-semibold text-sm group"
                    >
                        Know More
                        <span className="transition-transform duration-300 group-hover:translate-x-2">
                            →
                        </span>
                    </Link>
                </div>

                {/* Image */}
                <div className="relative max-w-md mx-auto w-full order-1 md:order-2">
                    <div className="absolute -top-4 -right-4 w-24 h-24 border-t-4 border-r-4 border-rose-800 rounded-tr-3xl" />

                    <div className="relative overflow-hidden rounded-2xl shadow-xl bg-gray-100">
                        <img
                            src={akBansal}
                            alt="Late Dr. Ashwini Kumar Bansal"
                            className="w-full h-[380px] md:h-[450px] object-cover object-center"
                        />
                    </div>

                    <div className="absolute -bottom-5 left-4 md:-left-5 bg-white border border-gray-100 px-5 py-4 rounded-xl shadow-lg">
                        <p className="text-xs uppercase tracking-wider text-gray-500">
                            Founder
                        </p>
                        <p className="text-xl font-semibold text-rose-800">
                            Jeevan Jyoti Hospital
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
