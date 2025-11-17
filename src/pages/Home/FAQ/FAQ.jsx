import React from "react";

const FAQ = () => {
  return (
    <div>
      <div className="">
        <h1 className="text-secondary text-center font-extrabold text-4xl py-3 mt-8 px-10 md:px-20">
          Frequently Asked Question (FAQ)
        </h1>
        <p className="text-lg text-center text-neutral py-2 px-15 md:px-30 mb-4">
          Enhance posture, mobility, and well-being effortlessly with Posture
          Pro. Achieve proper alignment, reduce pain, and strengthen your body
          with ease!
        </p>
      </div>
      <div className="px-20">
        {/* Accordion */}
        <div className="space-y-2">
          {/* Item 1 - Open by default */}
          <div className="collapse collapse-arrow bg-base-200 rounded-box">
            <input type="checkbox" defaultChecked />
            <div className="collapse-title text-lg font-semibold">
              How does this posture corrector work?
            </div>
            <div className="collapse-content text-sm text-gray-600">
              <p>
                A posture corrector works by providing support and gentle
                alignment to your shoulders, back, and spine, encouraging you to
                maintain proper posture throughout the day. Here's how it
                typically functions: A posture corrector works by providing
                support and gentle alignment to your shoulders.
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="collapse collapse-arrow bg-base-200 rounded-box">
            <input type="checkbox" />
            <div className="collapse-title text-lg font-semibold">
              Is it suitable for all ages and body types?
            </div>
            <div className="collapse-content text-sm text-gray-600">
              <p>Yes, it is designed to fit most body types and age groups.</p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="collapse collapse-arrow bg-base-200 rounded-box">
            <input type="checkbox" />
            <div className="collapse-title text-lg font-semibold">
              Does it really help with back pain and posture improvement?
            </div>
            <div className="collapse-content text-sm text-gray-600">
              <p>Regular use can help improve posture and reduce back pain.</p>
            </div>
          </div>

          {/* Item 4 */}
          <div className="collapse collapse-arrow bg-base-200 rounded-box">
            <input type="checkbox" />
            <div className="collapse-title text-lg font-semibold">
              Does it have smart features like vibration alerts?
            </div>
            <div className="collapse-content text-sm text-gray-600">
              <p>
                Some models include vibration alerts for posture correction.
              </p>
            </div>
          </div>

          {/* Item 5 */}
          <div className="collapse collapse-arrow bg-base-200 rounded-box">
            <input type="checkbox" />
            <div className="collapse-title text-lg font-semibold">
              How will I be notified when the product is back in stock?
            </div>
            <div className="collapse-content text-sm text-gray-600">
              <p>
                You can subscribe to email notifications for restock alerts.
              </p>
            </div>
          </div>
        </div>

        {/* Button */}
        <div className="flex justify-center mt-6">
          <button className="btn bg-primary hover:bg-lime-600 text-black hover:text-white font-semibold rounded-full px-6">
            See More FAQ's
            <span className="ml-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
