import React from "react";

const Header = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap');

        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      {/* Container */}
      <section className="-mt-12 mb-16">
        <div className="max-w-[1100px] mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">

            {/* Left Image */}
            <div className="relative shadow-2xl shadow-green-600/40 rounded-2xl overflow-hidden shrink-0">
              <img
                className="max-w-md w-full object-cover rounded-2xl"
                src="https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?q=80&w=451&h=451&auto=format&fit=crop"
                alt=""
              />

              <div className="flex items-center gap-1 max-w-72 absolute bottom-8 left-8 bg-white p-4 rounded-xl">
                <div className="flex -space-x-4 shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
                    alt=""
                    className="size-9 rounded-full border-[3px] border-white"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200"
                    alt=""
                    className="size-9 rounded-full border-[3px] border-white"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200"
                    alt=""
                    className="size-9 rounded-full border-[3px] border-white"
                  />

                  <div className="flex items-center justify-center text-xs text-white size-9 rounded-full border-[3px] border-white bg-indigo-600">
                    50+
                  </div>
                </div>

                <p className="text-sm font-medium text-slate-800">
                  Join our developer community
                </p>
              </div>
            </div>

            {/* Right Content */}
            <div className="max-w-xl">
              <h1 class="text-3xl md:text-4xl font-semibold text-gray-800 pb-2 pt-0 pb-0">About us</h1>

              <p className="mt-4 text-base text-justify text-zinc-900">
                PrebuiltUI helps you build faster by transforming your design
                vision into fully functional, production-ready UI components.
                Whether you're launching a SaaS app, landing page, or dashboard,
                our collection of Tailwind CSS components is crafted to boost
                your development speed and improve user experience.
              </p>

              <p className="mt-4 text-base text-justify text-zinc-900">
                Whether you're launching a SaaS app, landing page, or dashboard,
                our collection of Tailwind CSS components is crafted to boost
                your development speed and improve user experience.
              </p>

              <div className="mt-6 space-y-3 flex">
  <div className="flex items-center gap-3">
    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100">
      <svg
        className="w-4 h-4 text-green-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </div>
    <span className="text-zinc-900">
      Professional Google Workspace Migration Services
    </span>
  </div>

  <div className="flex items-center gap-3">
    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100">
      <svg
        className="w-4 h-4 text-green-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </div>
    <span className="text-zinc-900">
      24×7 Expert Email & Technical Support
    </span>
  </div>
</div>

              <a
  href="tel:+919342077629"
  className="inline-flex items-center gap-2 mt-8 bg-gradient-to-r from-green-600 to-[#21bf5f] px-6 py-3 rounded-full text-white hover:-translate-y-1 transition"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="w-5 h-5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.128a11.042 11.042 0 005.262 5.262l1.128-2.257a1 1 0 011.21-.502l4.493 1.498A1 1 0 0121 15.72V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
    />
  </svg>

  <span>Contact Now</span>
</a>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Header;