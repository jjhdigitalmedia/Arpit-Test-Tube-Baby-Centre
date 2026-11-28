
import { Link } from 'react-router-dom';

const Appointment = () => {
  return (
    <section className="w-full bg-gray-50 py-12 md:py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden bg-rose-900 rounded-2xl md:rounded-3xl px-6 py-10 md:px-14 md:py-14">

          {/* Decorative Background */}
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full border border-white/10" />
          <div className="absolute -top-10 -right-10 w-52 h-52 rounded-full border border-white/10" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">

            {/* Content */}
            <div className="w-full md:w-3/5 text-center md:text-left">

              <span className="inline-block text-rose-200 text-sm md:text-base font-semibold tracking-widest uppercase mb-4">
                Your Health, Our Priority
              </span>

              <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-5">
                Request an
                <span className="block text-rose-200">
                  Appointment
                </span>
              </h2>

              <p className="text-rose-100/80 text-base md:text-xl leading-relaxed max-w-xl mx-auto md:mx-0">
                Take the first step towards better health.
                Schedule your consultation with Dr. Vandana Bansal today.
              </p>

            </div>

            {/* Appointment Button */}
            <div className="w-full md:w-auto flex justify-center md:justify-end">

              <Link
                to="/book-appointment"
                className="group inline-flex items-center justify-center gap-3 bg-white text-rose-950 px-8 py-4 rounded-xl font-bold text-lg shadow-lg transition-all duration-300 hover:bg-rose-100 hover:shadow-xl hover:-translate-y-1 w-full sm:w-auto"
              >
                Book Appointment

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;
