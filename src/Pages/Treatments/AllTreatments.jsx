
import { useState } from "react";
import { FaStethoscope, FaHeartbeat, FaCapsules } from "react-icons/fa";
import IuiTreatment from "./IuiTreatment";
import IvfEtTreatment from "./IvfEtTreatment";
import IcsiTreatment from "./IcsiTreatment";
import LaserAssistedTreatment from "./LaserAssistedTreatment";
import ImsiTreatment from "./ImsiTreatment";
import EmbryoDonation from "./EmbryoDonation";
import OocyteDonation from "./OocyteDonation";
import BlastocystTreatment from "./BlastocystTreatment";
import OocyteCryopreservation from "./OocyteCryopreservation";
import EmbryoBankTreatment from "./EmbryoBankTreatment";
import MESA from "./MESA";
import TESA from "./TESA";
import SemenCryopreservation from "./SemenCryopreservation";

import iui from "../../assets/icons/Treatment/iui.png";
import IVFet from "../../assets/icons/Treatment/IVFet.jpg";
import icsi from "../../assets/icons/Treatment/icsi.png";
import IMSI from "../../assets/icons/Treatment/IMSI.png";
import lasehatching from "../../assets/icons/Treatment/lasehatching.png";
import Blastocyst from "../../assets/icons/Treatment/Blastocyst.png";
import SemenCryo from "../../assets/icons/Treatment/SemenCryo.jpeg";
import OocyteDonationIcon from "../../assets/icons/Treatment/OocyteDonationIcon.jpg";
import ED from "../../assets/icons/Treatment/ED.png";

const treatmentsData = [
    {
        id: 1,
        icon: iui,
        title: "IUI",
        shortDescription: "Routine health checks and advice.",
        fullDescription:
            "During a general consultation, the doctor will perform a full assessment of your overall health, address any concerns, and suggest appropriate treatments or tests if needed.",
    },
    {
        id: 2,
        icon: IVFet,
        title: "IVF ET",
        shortDescription: "Heart health treatments and monitoring.",
        fullDescription:
            "Cardiac care involves detailed assessment, diagnosis, and management of heart-related conditions with personalized treatment plans.",
    },
    {
        id: 3,
        icon: icsi,
        title: "ICSI",
        shortDescription: "Proper medication usage and review.",
        fullDescription:
            "Medication management ensures that patients are prescribed the correct drugs at proper dosages, minimizing side effects and maximizing effectiveness.",
    },
    {
        id: 4,
        icon: lasehatching,
        title: "Laser Assisted Hatching (LAH)",
        shortDescription: "Proper medication usage and review.",
        fullDescription:
            "Medication management ensures that patients are prescribed the correct drugs at proper dosages, minimizing side effects and maximizing effectiveness.",
    },
    {
        id: 5,
        icon: IMSI,
        title: "IMSI",
        shortDescription: "Proper medication usage and review.",
        fullDescription:
            "Medication management ensures that patients are prescribed the correct drugs at proper dosages, minimizing side effects and maximizing effectiveness.",
    },
    {
        id: 6,
        icon: ED,
        title: "Embryo Donation (ED)",
        shortDescription: "Proper medication usage and review.",
        fullDescription:
            "Medication management ensures that patients are prescribed the correct drugs at proper dosages, minimizing side effects and maximizing effectiveness.",
    },
    {
        id: 7,
        icon: OocyteDonationIcon,
        title: "Oocyte Donation (OD)",
        shortDescription: "Proper medication usage and review.",
        fullDescription:
            "Medication management ensures that patients are prescribed the correct drugs at proper dosages, minimizing side effects and maximizing effectiveness.",
    },
    {
        id: 8,
        icon: Blastocyst,
        title: "Blastocyst Transfer",
        shortDescription: "Proper medication usage and review.",
        fullDescription:
            "Medication management ensures that patients are prescribed the correct drugs at proper dosages, minimizing side effects and maximizing effectiveness.",
    },
    {
        id: 9,
        icon: SemenCryo,
        title: "Semen Cryopreservation",
        shortDescription: "Proper medication usage and review.",
        fullDescription:
            "Medication management ensures that patients are prescribed the correct drugs at proper dosages, minimizing side effects and maximizing effectiveness.",
    },
    {
        id: 10,
        icon: <FaCapsules className="text-3xl text-green-500" />,
        title: "Oocyte Cryopreservation",
        shortDescription: "Proper medication usage and review.",
        fullDescription:
            "Medication management ensures that patients are prescribed the correct drugs at proper dosages, minimizing side effects and maximizing effectiveness.",
    },
    {
        id: 11,
        icon: <FaCapsules className="text-3xl text-green-500" />,
        title: "Embryo Banking (Cryopreservation)",
        shortDescription: "Proper medication usage and review.",
        fullDescription:
            "Medication management ensures that patients are prescribed the correct drugs at proper dosages, minimizing side effects and maximizing effectiveness.",
    },
    {
        id: 12,
        icon: <FaCapsules className="text-3xl text-green-500" />,
        title: "MESA (Microsurgical Epididymal Sperm Aspiration)",
        shortDescription: "Proper medication usage and review.",
        fullDescription:
            "Medication management ensures that patients are prescribed the correct drugs at proper dosages, minimizing side effects and maximizing effectiveness.",
    },
    {
        id: 13,
        icon: <FaCapsules className="text-3xl text-green-500" />,
        title: "TESA (Testicular Sperm Aspiration and Cryopreservation)",
        shortDescription: "Proper medication usage and review.",
        fullDescription:
            "Medication management ensures that patients are prescribed the correct drugs at proper dosages, minimizing side effects and maximizing effectiveness.",
    },
];

const TreatmentComponent = [
    {
        id: 1,
        title: "IUI",
        Comp: <IuiTreatment />,
    },
    {
        id: 2,
        title: "IVF ET",
        Comp: <IvfEtTreatment />,
    },
    {
        id: 3,
        title: "ICSI",
        Comp: <IcsiTreatment />,
    },
    {
        id: 4,
        title: "Laser Assisted Hatching (LAH)",
        Comp: <LaserAssistedTreatment />,
    },
    {
        id: 5,
        title: "IMSI",
        Comp: <ImsiTreatment />,
    },
    {
        id: 6,
        title: "Embryo Donation (ED)",
        Comp: <EmbryoDonation />,
    },
    {
        id: 7,
        title: "Oocyte Donation (OD)",
        Comp: <OocyteDonation />,
    },
    {
        id: 8,
        title: "Blastocyst Transfer",
        Comp: <BlastocystTreatment />,
    },
    {
        id: 9,
        title: "Semen Cryopreservation",
        Comp: <SemenCryopreservation />,
    },
    {
        id: 10,
        title: "Oocyte Cryopreservation",
        Comp: <OocyteCryopreservation />,
    },
    {
        id: 11,
        title: "Embryo Banking (Cryopreservation)",
        Comp: <EmbryoBankTreatment />,
    },
    {
        id: 12,
        title: "MESA (Microsurgical Epididymal Sperm Aspiration)",
        Comp: <MESA />,
    },
    {
        id: 13,
        title: "TESA (Testicular Sperm Aspiration and Cryopreservation)",
        Comp: <TESA />,
    },
];

function AllTreatments() {
    const [selectedTreatment, setSelectedTreatment] = useState(
        treatmentsData[0]
    );

    return (
        <section className="w-full bg-gray-50 py-12 md:py-16">

            {/* Section Heading */}
            <div className="w-11/12 md:w-4/5 mx-auto mb-10 text-center">

                <span className="inline-block text-rose-900 font-semibold text-sm uppercase tracking-[3px] mb-3">
                    Fertility Care
                </span>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
                    Advanced Fertility Treatments
                </h2>

                <p className="text-gray-500 text-base md:text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
                    Explore our range of fertility treatments and
                    specialized reproductive care services.
                </p>

            </div>

            {/* Main Treatment Layout */}
            <div className="w-11/12 md:w-4/5 mx-auto">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

                    {/* Left Treatment Menu */}
                    <div className="lg:col-span-4 sticky top-20">

                        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

                            {/* Menu Header */}
                            <div className="bg-rose-900 px-5 py-5 md:px-6">

                                <h3 className="text-xl font-bold text-white">
                                    Our Treatments
                                </h3>

                                <p className="text-rose-100/70 text-sm mt-1">
                                    Select a treatment to explore
                                </p>

                            </div>

                            {/* Treatment List */}
                            <div className="flex lg:flex-col gap-3 p-4 overflow-x-auto lg:overflow-x-visible">

                                {treatmentsData.map((treatment) => {

                                    const isActive =
                                        selectedTreatment.id === treatment.id;

                                    return (
                                        <button
                                            key={treatment.id}
                                            type="button"
                                            onClick={() =>
                                                setSelectedTreatment(treatment)
                                            }
                                            aria-pressed={isActive}
                                            className={`
                                                group flex-shrink-0
                                                w-64 lg:w-full
                                                flex items-center gap-3
                                                p-3 md:p-4
                                                text-left rounded-xl
                                                border transition-all duration-300
                                                ${
                                                    isActive
                                                        ? "bg-rose-50 border-rose-900 shadow-sm"
                                                        : "bg-white border-transparent hover:bg-gray-50 hover:border-gray-200"
                                                }
                                            `}
                                        >

                                            {/* Treatment Image / Icon */}
                                            <div
                                                className={`
                                                    w-14 h-14
                                                    flex-shrink-0
                                                    rounded-xl
                                                    flex items-center justify-center
                                                    overflow-hidden
                                                    ${
                                                        isActive
                                                            ? "bg-white"
                                                            : "bg-gray-100"
                                                    }
                                                `}
                                            >

                                                {typeof treatment.icon === "string" ? (
                                                    <img
                                                        src={treatment.icon}
                                                        alt=""
                                                        className="w-full h-full object-contain p-2"
                                                    />
                                                ) : (
                                                    <div className="text-rose-900 text-2xl">
                                                        {treatment.icon}
                                                    </div>
                                                )}

                                            </div>

                                            {/* Treatment Text */}
                                            <div className="flex-1 min-w-0">

                                                <h4
                                                    className={`
                                                        font-semibold text-sm md:text-base
                                                        leading-snug
                                                        ${
                                                            isActive
                                                                ? "text-rose-950"
                                                                : "text-gray-800"
                                                        }
                                                    `}
                                                >
                                                    {treatment.title}
                                                </h4>

                                                <p className="text-gray-500 text-xs md:text-sm mt-1 line-clamp-2">
                                                    {treatment.shortDescription}
                                                </p>

                                            </div>

                                            {/* Arrow Icon */}
                                            <svg
                                                className={`
                                                    w-5 h-5 flex-shrink-0
                                                    transition-transform duration-300
                                                    ${
                                                        isActive
                                                            ? "text-rose-900 translate-x-1"
                                                            : "text-gray-400 group-hover:translate-x-1"
                                                    }
                                                `}
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M9 5l7 7-7 7"
                                                />
                                            </svg>

                                        </button>
                                    );
                                })}

                            </div>

                        </div>

                    </div>

                    {/* Right Treatment Details */}
                    <div className="lg:col-span-8 min-w-0">

                        {TreatmentComponent.map((treatment) => (

                            treatment.title === selectedTreatment.title ? (

                                <div
                                    key={treatment.id}
                                    className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
                                >

                                    {/* Details Header */}
                                    <div className="px-5 py-6 md:px-8 md:py-7 border-b border-gray-100">

                                        <div className="flex items-center gap-4">

                                            {/* Selected Treatment Icon */}
                                            <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-rose-50 flex items-center justify-center flex-shrink-0 overflow-hidden">

                                                {typeof selectedTreatment.icon === "string" ? (
                                                    <img
                                                        src={selectedTreatment.icon}
                                                        alt=""
                                                        className="w-full h-full object-contain p-2"
                                                    />
                                                ) : (
                                                    <div className="text-rose-900 text-2xl">
                                                        {selectedTreatment.icon}
                                                    </div>
                                                )}

                                            </div>

                                            <div className="min-w-0">

                                                <span className="text-rose-900 text-xs font-semibold uppercase tracking-widest">
                                                    Fertility Treatment
                                                </span>

                                                <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mt-1 leading-tight">
                                                    {selectedTreatment.title}
                                                </h3>

                                            </div>

                                        </div>

                                    </div>

                                    {/* Existing Treatment Component */}
                                    <div className="p-4 md:p-8">

                                        {treatment.Comp}

                                    </div>

                                </div>

                            ) : null

                        ))}

                    </div>

                </div>

            </div>

        </section>
    );
}

export default AllTreatments;
