
import '../Style/neonStyle.css'
import DrVandanaPic from '../assets/DrVandanaPic.jpg'
import akBansal from '../assets/akBansal.jpg'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const About = () => {
    const vandanaSpecializations = [
        'IVF & Infertility',
        'Laparoscopic Surgery',
        'High-Risk Pregnancy'
    ]

    const akSpecializations = [
        'General Surgery',
        'Male Infertility',
        'Hospital Founder'
    ]

    const specializationStyle =
        'px-4 py-2 rounded-full bg-white/10 text-white text-xs md:text-sm font-medium border border-white/20 backdrop-blur-sm'

    const buttonStyle =
        'inline-flex items-center gap-3 mt-8 px-6 py-3 bg-white text-rose-900 rounded-lg text-sm font-semibold hover:bg-rose-100 transition-all duration-300 group shadow-lg'

    return (
        <section
            id="about"
            className="w-full bg-rose-900 py-16 md:py-24 overflow-hidden"
        >
            <div className="w-11/12 max-w-7xl mx-auto">

                {/* Section Heading */}
                <div className="text-center mb-16 md:mb-24">

                    <span className="inline-block text-rose-200 text-xs md:text-sm font-semibold tracking-[0.25em] uppercase mb-4">
                        Our Legacy
                    </span>

                    <h2 className="text-3xl md:text-5xl font-semibold text-white leading-tight">
                        Compassion, Care &
                        <span className="text-rose-200"> Commitment</span>
                    </h2>

                    <div className="w-20 h-1 bg-rose-300 mx-auto mt-6 rounded-full" />

                    <p className="text-rose-100/80 text-sm md:text-base max-w-2xl mx-auto mt-6 leading-7">
                        A legacy of medical excellence, dedication and trust
                        that continues to make a difference.
                    </p>
                </div>

                {/* ================= DR. VANDANA BANSAL ================= */}
                <div className="grid md:grid-cols-2 items-center gap-10 lg:gap-16 mb-24 md:mb-32">

                    {/* Image - LEFT */}
                    <div className="relative group">

                        <div className="absolute -top-4 -left-4 w-28 h-28 border-t-[3px] border-l-[3px] border-rose-200 rounded-tl-3xl" />

                        <div className="relative overflow-hidden rounded-2xl bg-rose-950 shadow-2xl">
                            <img
                                src={DrVandanaPic}
                                alt="Dr. Vandana Bansal - Senior Gynaecologist"
                                loading="lazy"
                                className="w-full h-[380px] md:h-[480px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>

                        {/* Experience Badge */}
                        <div className="absolute -bottom-6 right-5 md:-right-5 bg-white text-rose-900 px-6 py-4 rounded-xl shadow-xl">
                            <p className="text-xs uppercase tracking-widest text-rose-700">
                                Experience
                            </p>

                            <p className="text-2xl font-bold mt-1">
                                38+ Years
                            </p>
                        </div>
                    </div>

                    {/* Content - RIGHT */}
                    <div className="relative md:pl-5 pt-5 md:pt-0">

                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-10 h-[2px] bg-rose-300" />

                            <span className="text-rose-200 text-xs md:text-sm font-bold uppercase tracking-[0.18em]">
                                Leadership & Expertise
                            </span>
                        </div>

                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-4">
                            Dr. Vandana Bansal
                        </h3>

                        <p className="text-rose-200 font-semibold text-sm md:text-base leading-relaxed mb-6">
                            Director | Senior Gynaecologist |
                            Infertility & IVF Specialist
                        </p>

                        <p className="text-rose-100/90 text-sm md:text-base leading-8 text-justify">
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

                        {/* Specializations */}
                        <div className="flex flex-wrap gap-2 mt-7">
                            {vandanaSpecializations.map((item, index) => (
                                <span
                                    key={index}
                                    className={specializationStyle}
                                >
                                    {item}
                                </span>
                            ))}
                        </div>

                        {/* Know More */}
                        <Link
                            to="/our-founder"
                            className={buttonStyle}
                        >
                            Know More

                            <ArrowRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>
                    </div>
                </div>

                {/* ================= LATE DR. A.K. BANSAL ================= */}
                <div className="grid md:grid-cols-2 items-center gap-10 lg:gap-16">

                    {/* Content - LEFT SIDE */}
                    <div className="relative md:pr-5 pt-5 md:pt-0">

                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-10 h-[2px] bg-rose-300" />

                            <span className="text-rose-200 text-xs md:text-sm font-bold uppercase tracking-[0.18em]">
                                The Founder's Legacy
                            </span>
                        </div>

                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white mb-4">
                            Late Dr. A.K. Bansal
                        </h3>

                        <p className="text-rose-200 font-semibold text-sm md:text-base mb-6">
                            Director | Senior Surgeon
                        </p>

                        <p className="text-rose-100/90 text-sm md:text-base leading-8 text-justify">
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

                        {/* Specializations */}
                        <div className="flex flex-wrap gap-2 mt-7">
                            {akSpecializations.map((item, index) => (
                                <span
                                    key={index}
                                    className={specializationStyle}
                                >
                                    {item}
                                </span>
                            ))}
                        </div>

                        {/* Know More */}
                        <Link
                            to="/about-dr-ak-bansal"
                            className={buttonStyle}
                        >
                            Know More

                            <ArrowRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>
                    </div>

                    {/* Image - RIGHT SIDE */}
                    <div className="relative group">

                        <div className="absolute -top-4 -right-4 w-28 h-28 border-t-[3px] border-r-[3px] border-rose-200 rounded-tr-3xl" />

                        <div className="relative overflow-hidden rounded-2xl bg-rose-950 shadow-2xl">
                            <img
                                src={akBansal}
                                alt="Late Dr. Ashwini Kumar Bansal - Founder"
                                loading="lazy"
                                className="w-full h-[380px] md:h-[480px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
                            />
                        </div>

                        {/* Hospital Badge */}
                        <div className="absolute -bottom-6 left-5 md:-left-5 bg-white border border-rose-100 px-6 py-4 rounded-xl shadow-xl">
                            <p className="text-xs uppercase tracking-widest text-rose-700">
                                Established Legacy
                            </p>

                            <p className="text-lg md:text-xl font-bold text-rose-900 mt-1">
                                Jeevan Jyoti Hospital
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default About
