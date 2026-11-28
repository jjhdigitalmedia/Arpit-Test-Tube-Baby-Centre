
import React, { useState } from 'react';
import '../Style/Style.css';
import 'aos/dist/aos.css';

import { FaPlus, FaMinus, FaSearch } from 'react-icons/fa';

export function FAQ() {

    const [open, setOpen] = useState(1);
    const [search, setSearch] = useState('');

    const qna = [
        {
            i: 1,
            q: 'What is infertility?',
            ana: 'Infertility is defined as the inability to conceive despite having regular, unprotected intercourse for a specified period. A fertility evaluation may be considered after 12 months of trying, or earlier depending on age and medical history.'
        },
        {
            i: 2,
            q: "Is infertility a woman's problem?",
            ana: 'No. Infertility is not exclusively a woman’s problem. Male factors contribute to approximately half of infertility cases, either independently or in combination with female factors. Both partners should be evaluated as part of the fertility assessment.'
        },
        {
            i: 3,
            q: 'What causes infertility in men?',
            ana: 'Several factors can affect male fertility, including low sperm count, poor sperm motility, abnormal sperm morphology, hormonal imbalances, infections, varicocele and genetic conditions. Lifestyle factors such as smoking, excessive alcohol consumption, certain medications and exposure to environmental toxins may also affect sperm quality.'
        },
        {
            i: 4,
            q: 'What causes infertility in women?',
            ana: 'Female infertility can be associated with ovulation disorders, PCOS, diminished ovarian reserve, blocked fallopian tubes, endometriosis, uterine abnormalities and hormonal imbalances. Age and certain lifestyle factors may also influence fertility.'
        },
        {
            i: 5,
            q: 'What is endometriosis?',
            ana: 'Endometriosis is a condition in which tissue similar to the lining of the uterus grows outside the uterus, commonly involving the ovaries, fallopian tubes and other pelvic structures. Symptoms may include painful periods, chronic pelvic pain, painful intercourse and difficulty conceiving.'
        },
        {
            i: 6,
            q: 'What are uterine fibroids?',
            ana: 'Uterine fibroids, also called leiomyomas or myomas, are non-cancerous growths that develop in or around the uterus. Many women may not experience symptoms. However, some may have heavy menstrual bleeding, pelvic pain, pressure symptoms or fertility-related concerns.'
        },
        {
            i: 7,
            q: 'What is artificial insemination or IUI?',
            ana: 'IUI (Intrauterine Insemination) is a fertility procedure in which specially prepared sperm are placed directly into the uterus around the time of ovulation. The process generally involves follicular monitoring, sperm preparation and insemination. It may be recommended for selected fertility conditions.'
        },
        {
            i: 8,
            q: 'What is In Vitro Fertilization (IVF) or Test Tube Baby?',
            ana: 'IVF (In Vitro Fertilization) is an assisted reproductive technique in which eggs are collected from the ovaries and fertilized with sperm in a laboratory. The resulting embryo may then be transferred into the uterus. IVF is one of the fertility options available to couples, depending on their individual medical circumstances.'
        },
        {
            i: 9,
            q: 'Can an IVF cycle be cancelled during treatment?',
            ana: 'Yes. An IVF cycle may occasionally need to be cancelled if the response to ovarian stimulation is unsatisfactory or if certain medical concerns arise. The decision is made by the fertility specialist after evaluating the patient’s response and overall clinical condition.'
        },
        {
            i: 10,
            q: 'How much time is required for IUI or IVF?',
            ana: 'IUI generally involves follicular monitoring over several days, followed by insemination around ovulation. IVF usually takes several weeks, including ovarian stimulation, egg retrieval, fertilization and embryo transfer or freezing. The exact duration varies depending on the individual treatment plan.'
        },
    ];

    const handleOpen = (id) => {
        setOpen(open === id ? null : id);
    };

    const filteredQuestions = qna.filter((item) =>
        item.q.toLowerCase().includes(search.toLowerCase()) ||
        item.ana.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <section
            id="faq"
            className="relative w-full bg-gray-50 py-16 md:py-24 overflow-hidden"
        >

            <div className="max-w-5xl mx-auto px-5 md:px-8">

                {/* Heading */}
                <div className="text-center mb-10 md:mb-14">

                    <span className="inline-block text-rose-800 text-xs md:text-sm font-bold uppercase tracking-[0.25em] mb-4">
                        Got Questions?
                    </span>

                    <h2 className="text-3xl md:text-5xl font-semibold text-gray-900">
                        Frequently Asked{' '}
                        <span className="text-rose-800">
                            Questions
                        </span>
                    </h2>

                    <div className="w-20 h-1 bg-rose-800 rounded-full mx-auto mt-5" />

                    <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto mt-5 leading-7">
                        Find answers to common questions about infertility,
                        IVF, IUI and women's reproductive health.
                    </p>

                </div>

                {/* Search */}
                <div className="max-w-xl mx-auto mb-10">

                    <div className="relative">

                        <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search your question..."
                            className="w-full bg-white border border-gray-200 rounded-full py-4 pl-12 pr-5 text-sm text-gray-700 outline-none focus:border-rose-800 focus:ring-4 focus:ring-rose-800/10 transition-all shadow-sm"
                        />

                    </div>

                </div>

                {/* FAQ List */}
                <div className="space-y-4">

                    {filteredQuestions.length > 0 ? (

                        filteredQuestions.map((item) => {

                            const isOpen = open === item.i;

                            return (
                                <div
                                    key={item.i}
                                    className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                                        isOpen
                                            ? 'border-rose-800/30 shadow-lg shadow-rose-900/5'
                                            : 'border-gray-200 hover:border-rose-800/30 shadow-sm'
                                    }`}
                                >

                                    {/* Question */}
                                    <button
                                        type="button"
                                        onClick={() => handleOpen(item.i)}
                                        aria-expanded={isOpen}
                                        className="w-full flex items-center justify-between gap-5 px-5 md:px-7 py-5 md:py-6 text-left"
                                    >

                                        <div className="flex items-center gap-4">

                                            <span className={`hidden sm:flex flex-shrink-0 w-9 h-9 rounded-xl items-center justify-center text-sm font-semibold ${
                                                isOpen
                                                    ? 'bg-rose-800 text-white'
                                                    : 'bg-rose-50 text-rose-800'
                                            }`}>
                                                {String(item.i).padStart(2, '0')}
                                            </span>

                                            <h3 className={`text-sm md:text-base font-semibold leading-6 ${
                                                isOpen
                                                    ? 'text-rose-900'
                                                    : 'text-gray-800'
                                            }`}>
                                                {item.q}
                                            </h3>

                                        </div>

                                        <span className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                                            isOpen
                                                ? 'bg-rose-800 text-white rotate-180'
                                                : 'bg-gray-100 text-rose-800'
                                        }`}>
                                            {isOpen
                                                ? <FaMinus className="text-xs" />
                                                : <FaPlus className="text-xs" />
                                            }
                                        </span>

                                    </button>

                                    {/* Answer */}
                                    <div
                                        className={`grid transition-all duration-300 ease-in-out ${
                                            isOpen
                                                ? 'grid-rows-[1fr] opacity-100'
                                                : 'grid-rows-[0fr] opacity-0'
                                        }`}
                                    >

                                        <div className="overflow-hidden">

                                            <div className="px-5 md:px-7 pb-6">

                                                <div className="border-t border-gray-100 pt-5 pl-0 sm:pl-[52px]">

                                                    <p className="text-sm text-gray-600 leading-7 text-justify">
                                                        {item.ana}
                                                    </p>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                </div>
                            );
                        })

                    ) : (

                        <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
                            <p className="text-gray-500 text-sm">
                                No questions found. Please try another search.
                            </p>
                        </div>

                    )}

                </div>

                {/* Bottom CTA */}
                <div className="mt-12 text-center">

                    <p className="text-gray-600 text-sm mb-4">
                        Still have questions? We're here to help.
                    </p>

                    <a
                        href="#contact"
                        className="inline-flex items-center gap-3 bg-rose-800 text-white px-7 py-3.5 rounded-full text-sm font-semibold shadow-lg shadow-rose-900/15 hover:bg-rose-950 hover:-translate-y-1 transition-all duration-300"
                    >
                        Contact Us
                        <span className="text-lg">→</span>
                    </a>

                </div>

            </div>

        </section>
    );
}

export default FAQ;
