
import { useState } from 'react';

import {
    FaFacebook,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaClock
} from 'react-icons/fa';

const Contact = () => {

    const [loading, setLoading] = useState(false);

    const onSubmit = async (event) => {
        event.preventDefault();

        if (loading) return;

        setLoading(true);

        const form = event.currentTarget;
        const formData = new FormData(form);

        formData.append(
            "access_key",
            "f5a98577-08b5-4cd3-ae37-3bb1137a0e35"
        );

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        try {

            // Web3Forms Submission
            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json"
                    },
                    body: json
                }
            );

            const res = await response.json();

            if (!res.success) {
                throw new Error(
                    res.message || "Unable to submit the form."
                );
            }

            // Pabbly Webhook (Best effort)
            try {
                await fetch(
                    "https://connect.pabbly.com/workflow/sendwebhookdata/IjU3NjYwNTZiMDYzMTA0MzA1MjY4NTUzMzUxMzQi_pc",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: json
                    }
                );
            } catch (webhookError) {
                console.error("Pabbly Webhook Error:", webhookError);
            }

            // Google Ads Conversion Tracking
            setTimeout(() => {
                if (typeof window.gtag === "function") {
                    window.gtag('event', 'conversion', {
                        send_to: 'AW-17183522494/B18dCMyb0eEaEL793oFA'
                    });
                }
            }, 1000);

            alert(
                "Your enquiry has been submitted successfully. Thank you for contacting us!"
            );

            form.reset();

        } catch (error) {

            console.error("Form Submission Error:", error);

            alert(
                "Something went wrong. Please try again or contact us directly."
            );

        } finally {
            setLoading(false);
        }
    };

    const socialLinks = [
        {
            icon: FaInstagram,
            url: "https://www.instagram.com/dr.vandanabansal",
            label: "Instagram"
        },
        {
            icon: FaFacebook,
            url: "https://www.facebook.com/vandana.bansal.33",
            label: "Facebook"
        },
        {
            icon: FaYoutube,
            url: "https://www.youtube.com/@DrVandanaBansal",
            label: "YouTube"
        },
        {
            icon: FaLinkedinIn,
            url: "https://www.linkedin.com/in/dr-vandana-bansal-5916279b/",
            label: "LinkedIn"
        }
    ];

    const inputStyle = `
        w-full bg-gray-50 border border-gray-200 rounded-xl
        px-4 py-3.5 text-sm text-gray-800
        placeholder:text-gray-400
        outline-none transition-all duration-300
        focus:border-rose-800 focus:bg-white
        focus:ring-4 focus:ring-rose-800/10
    `;

    return (
        <section
            id="contact"
            className="relative w-full bg-gray-50 py-16 md:py-24 overflow-hidden"
        >

            <div className="max-w-7xl mx-auto px-5 md:px-8">

                {/* Section Heading */}
                <div className="text-center mb-12 md:mb-16">

                    <span className="inline-block text-rose-800 text-xs md:text-sm font-bold tracking-[0.25em] uppercase mb-4">
                        Get In Touch
                    </span>

                    <h2 className="text-3xl md:text-5xl font-semibold text-gray-900">
                        Let's Start Your{' '}
                        <span className="text-rose-800">
                            Journey
                        </span>
                    </h2>

                    <div className="w-20 h-1 bg-rose-800 rounded-full mx-auto mt-5" />

                    <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto mt-5 leading-7">
                        Have questions or looking for expert guidance?
                        Get in touch with us. Our team will be happy
                        to assist you.
                    </p>

                </div>

                {/* Main Contact Layout */}
                <div className="grid lg:grid-cols-5 bg-white rounded-3xl shadow-xl shadow-gray-200/70 overflow-hidden border border-gray-100">

                    {/* LEFT CONTACT INFORMATION */}
                    <div className="lg:col-span-2 relative bg-rose-950 text-white p-8 md:p-10 lg:p-12 overflow-hidden">

                        {/* Decorative Circles */}
                        <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full border border-white/10" />
                        <div className="absolute -bottom-28 -left-20 w-72 h-72 rounded-full border border-white/10" />

                        <div className="relative z-10">

                            <span className="text-rose-300 text-xs font-bold tracking-[0.2em] uppercase">
                                Contact Information
                            </span>

                            <h3 className="text-3xl font-semibold mt-4 leading-snug">
                                We're Here
                                <br />
                                <span className="text-rose-300">
                                    For You
                                </span>
                            </h3>

                            <p className="text-rose-100/70 text-sm leading-7 mt-5 mb-10">
                                Your health and well-being matter to us.
                                Reach out for appointments, consultations
                                or any other enquiries.
                            </p>

                            {/* Contact Details */}
                            <div className="space-y-8">

                                {/* Address */}
                                <div className="flex items-start gap-4">

                                    <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-white/10 flex items-center justify-center">
                                        <FaMapMarkerAlt className="text-rose-300 text-lg" />
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-sm mb-2">
                                            Our Location
                                        </h4>

                                        <a
                                            href="https://www.google.com/maps/place/Arpit+Test+Tube+Baby+Centre/@25.4362706,81.8466593"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-rose-100/70 text-sm leading-6 hover:text-white transition"
                                        >
                                            162 Bai Ka Bagh, Lowther Road,
                                            Jeevan Jyoti Hospital,
                                            Prayagraj, Uttar Pradesh 211003
                                        </a>
                                    </div>

                                </div>

                                {/* Email */}
                                <div className="flex items-start gap-4">

                                    <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-white/10 flex items-center justify-center">
                                        <FaEnvelope className="text-rose-300 text-lg" />
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-sm mb-2">
                                            Email Address
                                        </h4>

                                        <a
                                            href="mailto:arpitivf@gmail.com"
                                            className="text-rose-100/70 text-sm hover:text-white transition"
                                        >
                                            arpitivf@gmail.com
                                        </a>
                                    </div>

                                </div>

                                {/* Working Hours */}
                                <div className="flex items-start gap-4">

                                    <div className="w-11 h-11 flex-shrink-0 rounded-xl bg-white/10 flex items-center justify-center">
                                        <FaClock className="text-rose-300 text-lg" />
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-sm mb-2">
                                            Hospital Hours
                                        </h4>

                                        <p className="text-rose-100/70 text-sm leading-6">
                                            Hospital Open 24 Hours
                                            <br />
                                            OPD: 11:00 AM – 4:00 PM
                                        </p>
                                    </div>

                                </div>

                            </div>

                            {/* Social Media */}
                            <div className="mt-12 pt-8 border-t border-white/15">

                                <h4 className="text-sm font-semibold mb-5">
                                    Connect With Us
                                </h4>

                                <div className="flex items-center gap-3">

                                    {socialLinks.map((social, index) => {
                                        const Icon = social.icon;

                                        return (
                                            <a
                                                key={index}
                                                href={social.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={social.label}
                                                className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-white hover:text-rose-900 hover:-translate-y-1 transition-all duration-300"
                                            >
                                                <Icon className="text-lg" />
                                            </a>
                                        );
                                    })}

                                </div>
                            </div>

                        </div>
                    </div>

                    {/* RIGHT APPOINTMENT FORM */}
                    <div className="lg:col-span-3 p-7 md:p-10 lg:p-14">

                        <div className="mb-8">

                            <span className="text-rose-800 text-xs font-bold tracking-[0.2em] uppercase">
                                Appointment Enquiry
                            </span>

                            <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mt-3">
                                Book Your Appointment
                            </h3>

                            <p className="text-gray-500 text-sm mt-3 leading-6">
                                Fill in your details below and we will
                                get back to you as soon as possible.
                            </p>

                        </div>

                        <form
                            onSubmit={onSubmit}
                            className="space-y-6"
                        >

                            {/* Name and Mobile */}
                            <div className="grid sm:grid-cols-2 gap-5">

                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-sm font-semibold text-gray-700 mb-2"
                                    >
                                        Full Name *
                                    </label>

                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        placeholder="Enter your name"
                                        className={inputStyle}
                                        required
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="mobile"
                                        className="block text-sm font-semibold text-gray-700 mb-2"
                                    >
                                        Mobile Number *
                                    </label>

                                    <input
                                        type="tel"
                                        id="mobile"
                                        name="mobile"
                                        placeholder="Enter mobile number"
                                        className={inputStyle}
                                        pattern="[0-9+\-\s()]{7,20}"
                                        required
                                    />
                                </div>

                            </div>

                            {/* Email */}
                            <div>

                                <label
                                    htmlFor="email"
                                    className="block text-sm font-semibold text-gray-700 mb-2"
                                >
                                    Email Address *
                                </label>

                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Enter your email address"
                                    className={inputStyle}
                                    required
                                />

                            </div>

                            {/* Message */}
                            <div>

                                <label
                                    htmlFor="message"
                                    className="block text-sm font-semibold text-gray-700 mb-2"
                                >
                                    Your Message *
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    rows="5"
                                    placeholder="How can we help you?"
                                    className={`${inputStyle} resize-none`}
                                    required
                                />

                            </div>

                            {/* Submit */}
                            <div className="pt-2">

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-rose-800 text-white px-9 py-4 rounded-xl text-sm font-semibold shadow-lg shadow-rose-900/20 hover:bg-rose-950 hover:-translate-y-1 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                                >

                                    {loading ? (
                                        <>
                                            <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            Submit Enquiry
                                            <span className="text-lg">→</span>
                                        </>
                                    )}

                                </button>

                                <p className="text-xs text-gray-400 mt-4">
                                    Your information will only be used
                                    to respond to your enquiry.
                                </p>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Contact;
