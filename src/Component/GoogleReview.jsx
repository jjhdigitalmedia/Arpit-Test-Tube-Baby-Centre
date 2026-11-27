// import "aos/dist/aos.css";
// import "../Style/Style.css";

// const GoogleReview = () => {
//   return (
//     <div className="my-8 w-full md:px-32 py- mx-auto">
//         <script src="https://elfsightcdn.com/platform.js" async></script>
//         <div class="elfsight-app-2cc578f8-6153-4917-87c6-234fdb1e61a3" data-elfsight-app-lazy></div>
//     </div>
//   );
// };
// export default GoogleReview;


import { useEffect, useRef } from 'react';

const reviews = [
    {
        id: 1,
        name: 'Satyam Mishra',
        initial: 'S',
        color: 'bg-violet-300',
        date: '1 month ago',
        review:
            'Main Katyayani hospital aur Nishi mam ki jitni tareef karu kum hai.. unhone mujhe vo khushi di hai jiska main kabse intezar kar rahi thi... Aaj mera 9 month chal r',
        rating: 5,
    },
    {
        id: 2,
        name: 'Sanjeet Kumar',
        initial: 'S',
        color: 'bg-pink-500',
        date: '1 month ago',
        review:
            'I have great experience with Dr vandana she done opretion of my wife now she is fine now iam discharge from hospital tx to mam',
        rating: 5,
    },
    {
        id: 3,
        name: 'Jay Yadav',
        initial: 'K',
        color: 'bg-teal-900',
        date: '10 weeks ago',
        review:
            'I visit to jeevan jyoti hospital and Dr. Vandana Bansal has treated very well and outstanding. I highly recommend to as per my experience outstanding',
        rating: 5,
    },
    {
        id: 4,
        name: 'Poonal Suri',
        initial: 'A',
        color: 'bg-orange-400',
        date: '1 month ago',
        review:
            'My delivery done by Dr vandana bansal now I and my baby is very 👍 good and also tx to madam and all staff very competitive and best service tx again',
        rating: 5,
    },
    {
        id: 5,
        name: 'Sandeep Kumar',
        initial: 'M',
        color: 'bg-pink-700',
        date: '1 month ago',
        review:
            'Dr vandna mam given medicine for my sister in law now she is best I am belong from karchana and many patients are cae for there treatment minimum cost and best security services',
        rating: 5,
    },
    {
        id: 6,
        name: 'Dharmraj Bhartiya',
        initial: 'P',
        color: 'bg-sky-700',
        date: '2 months ago',
        review:
            'My wife taking medicine for thyroid by dr vandana mam and she is feeling better she is suffering by headache and abdomen pain now she is fine tx to madam for all',
        rating: 5,
    },
];

const StarRating = ({ rating = 5 }) => {
    return (
        <div
            className="flex items-center gap-1"
            aria-label={`${rating} out of 5 stars`}
        >
            {Array.from({ length: 5 }, (_, i) => (
                <span
                    key={i}
                    className={`text-xl leading-none ${
                        i < rating
                            ? 'text-amber-500'
                            : 'text-gray-200'
                    }`}
                >
                    ★
                </span>
            ))}
        </div>
    );
};

const GoogleReviews = () => {
    const trackRef = useRef(null);
    const animationRef = useRef(null);
    const positionRef = useRef(0);
    const pausedRef = useRef(false);

    // Continuous infinite slider
    useEffect(() => {
        const track = trackRef.current;

        if (!track) return;

        let lastTime = 0;

        // Slider speed in pixels per second
        const speed = 35;

        const animate = (time) => {
            if (!lastTime) {
                lastTime = time;
            }

            const delta = time - lastTime;
            lastTime = time;

            if (!pausedRef.current) {
                positionRef.current += (speed * delta) / 1000;

                // Original reviews width (one set)
                const halfWidth = track.scrollWidth / 2;

                if (halfWidth > 0 && positionRef.current >= halfWidth) {
                    positionRef.current -= halfWidth;
                }

                track.style.transform = `translate3d(-${positionRef.current}px, 0, 0)`;
            }

            animationRef.current = requestAnimationFrame(animate);
        };

        animationRef.current = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animationRef.current);
        };
    }, []);

    const googleReviewsLink = 'YOUR_GOOGLE_REVIEWS_LINK';
    const writeReviewLink = 'YOUR_GOOGLE_WRITE_REVIEW_LINK';

    return (
        <section className="w-full bg-white py-16 md:py-20 overflow-hidden">

            {/* Header */}
            <div className="max-w-6xl mx-auto px-5 md:px-8 mb-12">

                <div className="grid md:grid-cols-[1fr_auto] items-center gap-8">

                    {/* Heading and Buttons */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="w-7 h-[1px] bg-teal-600" />

                            <span className="text-teal-700 text-xs font-bold uppercase tracking-[0.2em]">
                                Patient Reviews
                            </span>
                        </div>

                        <h2 className="text-3xl md:text-4xl lg:text-[44px] leading-tight text-purple-950 font-serif">
                            What patients say{' '}
                            <span className="italic text-purple-700">
                                on Google
                            </span>
                        </h2>

                        <div className="flex flex-wrap items-center gap-3 mt-7">

                            <a
                                href={googleReviewsLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-purple-800 text-white text-sm font-semibold shadow-lg shadow-purple-900/20 hover:bg-purple-900 hover:-translate-y-0.5 transition duration-300"
                            >
                                Read all reviews
                            </a>

                            <a
                                href={writeReviewLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-purple-200 text-purple-950 text-sm font-semibold hover:bg-purple-50 transition duration-300"
                            >
                                Write a review
                            </a>
                        </div>
                    </div>

                    {/* Google Rating */}
                    <div className="flex items-center justify-center md:justify-end">

                        <div className="flex items-center gap-4 px-5 py-4 rounded-3xl border border-purple-100 shadow-md">

                            <span className="text-4xl md:text-5xl font-serif text-purple-950">
                                4.9
                            </span>

                            <div>
                                <StarRating rating={5} />

                                <p className="text-xs text-gray-500 font-semibold mt-2 whitespace-nowrap">
                                    out of 5 · Google (113+ reviews)
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Continuous Reviews Carousel */}
            <div
                className="w-full overflow-hidden"
                onMouseEnter={() => {
                    pausedRef.current = true;
                }}
                onMouseLeave={() => {
                    pausedRef.current = false;
                }}
                onTouchStart={() => {
                    pausedRef.current = true;
                }}
                onTouchEnd={() => {
                    pausedRef.current = false;
                }}
            >
                <div
                    ref={trackRef}
                    className="flex gap-5 w-max px-5"
                    style={{
                        willChange: 'transform',
                    }}
                >
                    {/* Duplicate list for seamless loop */}
                    {[...reviews, ...reviews].map((review, index) => (
                        <article
                            key={`${review.id}-${index}`}
                            className="flex-shrink-0 w-[300px] md:w-[340px] min-h-[310px] rounded-3xl border border-purple-100 bg-white p-6 flex flex-col hover:shadow-xl hover:shadow-purple-900/5 transition-shadow duration-300"
                        >

                            {/* Stars and Quote */}
                            <div className="flex items-center justify-between mb-5">
                                <StarRating rating={review.rating} />

                                <span className="text-4xl leading-none font-serif text-purple-300">
                                    “
                                </span>
                            </div>

                            {/* Review Text */}
                            <p className="text-sm text-gray-600 leading-6 line-clamp-6 flex-grow">
                                {review.review}
                            </p>

                            {/* Reviewer Info */}
                            <div className="border-t border-purple-100 mt-5 pt-4">

                                <div className="flex items-center gap-3">

                                    <div
                                        className={`w-10 h-10 flex-shrink-0 rounded-full ${review.color} text-white flex items-center justify-center text-lg font-medium`}
                                    >
                                        {review.initial}
                                    </div>

                                    <div className="min-w-0">
                                        <h3 className="text-sm font-bold text-purple-950 truncate">
                                            {review.name}
                                        </h3>

                                        <p className="text-xs text-gray-500 mt-1">
                                            {review.date} · Google review
                                        </p>
                                    </div>
                                </div>
                            </div>

                        </article>
                    ))}
                </div>
            </div>

        </section>
    );
};

export default GoogleReviews;
