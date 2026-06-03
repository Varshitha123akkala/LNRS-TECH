import { useState } from "react";

const qaData = [

  {
    question: "🚀 What services does LNRS provide?",
    answer:
      "LNRS Technologies provides AI Engineering, Full Stack Development, Cloud Infrastructure, UI/UX Designing, Digital Marketing, Salesforce Solutions, and Enterprise Automation Systems.",
  },

  {
    question: "🤖 Tell me about AI solutions",
    answer:
      "We build intelligent AI-powered enterprise ecosystems using Machine Learning, Automation Systems, Cloud AI Services, and scalable digital platforms.",
  },

  {
    question: "🌍 Where is LNRS Technologies located?",
    answer:
      "Our corporate office is located at Manjeera Trinity Corporate, Kukatpally, Hyderabad, Telangana, India.",
  },

  {
    question: "🎓 Do you provide internships?",
    answer:
      "Yes 👋 LNRS Technologies provides internships, technical training programs, and real-world project exposure for students and developers.",
  },

  {
    question: "☁️ Which technologies do you use?",
    answer:
      "We work with React, Node.js, Salesforce, Azure, AWS, MongoDB, AI Systems, Cloud Infrastructure, and Enterprise Technologies.",
  },

  {
    question: "📞 How can I contact LNRS?",
    answer:
      "You can contact LNRS Technologies via talentacquisitiongroup@lnrstechnologies.com",
  },

];

function ChatBot() {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAnswer = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <>
      {/* BOT BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="
        fixed
        bottom-5
        md:bottom-6
        right-5
        md:right-6
        z-50
        w-12
        h-12
        md:w-14
        md:h-14
        rounded-full
        bg-gradient-to-br
        from-cyan-500
        to-blue-600
        shadow-[0_6px_25px_rgba(0,180,255,0.3)]
        hover:scale-105
        transition-all
        duration-300
        border
        border-white/20
        flex
        items-center
        justify-center
        overflow-hidden
        group
        "
      >
        {/* GLOW */}
        <div
          className="
          absolute
          inset-0
          bg-white/10
          opacity-0
          group-hover:opacity-100
          transition
          duration-300
          "
        />

        {/* ROBOT */}
        <img
          src="https://cdn-icons-png.flaticon.com/512/8943/8943377.png"
          alt="AI Bot"
          className="
          w-6
          h-6
          md:w-8
          md:h-8
          object-contain
          "
        />
      </button>

      {/* CHAT WINDOW */}
      {open && (
        <div
          className="
          fixed
          bottom-20
          md:bottom-24
          right-4
          md:right-6
          z-50
          w-[88vw]
          sm:w-[320px]
          md:w-[330px]
          h-[60vh]
          sm:h-[450px]
          md:h-[470px]
          bg-white
          rounded-[20px]
          md:rounded-[24px]
          shadow-2xl
          overflow-hidden
          border
          border-gray-200
          flex
          flex-col
          "
        >
          {/* HEADER */}
          <div
            className="
            bg-black
            text-white
            px-4
            py-3
            flex
            items-center
            justify-between
            "
          >
            <div className="flex items-center gap-3">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
                alt="bot"
                className="
                w-7
                h-7
                md:w-8
                md:h-8
                "
              />
              <div>
                <h2 className="text-xs sm:text-sm font-semibold">
                  LNRS AI Assistant
                </h2>
                <p className="text-[9px] sm:text-[10px] text-gray-300">
                  Enterprise Support
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-lg md:text-xl hover:text-cyan-400 transition"
            >
              ×
            </button>
          </div>

          {/* INTRO */}
          <div
            className="
            px-4
            py-2
            bg-[#f5f7fa]
            border-b
            border-gray-200
            "
          >
            <div
              className="
              bg-white
              rounded-[12px]
              p-3
              border
              border-gray-200
              text-gray-700
              text-[11px]
              sm:text-xs
              leading-relaxed
              shadow-sm
              "
            >
              👋 Welcome to LNRS AI Assistant.
              Explore our services, technology ecosystem,
              AI solutions, and enterprise platforms.
            </div>
          </div>

          {/* FAQ */}
          <div
            className="
            flex-1
            overflow-y-auto
            p-3
            space-y-2
            bg-white
            "
          >
            {qaData.map((item, index) => (
              <div
                key={index}
                className="
                bg-[#f7f9fc]
                border
                border-gray-200
                rounded-[12px]
                overflow-hidden
                hover:shadow-md
                transition-all
                duration-300
                "
              >
                {/* QUESTION */}
                <button
                  onClick={() => toggleAnswer(index)}
                  className="
                  w-full
                  text-left
                  px-3.5
                  py-2.5
                  flex
                  items-center
                  justify-between
                  text-black
                  hover:bg-cyan-500
                  hover:text-white
                  transition-all
                  duration-300
                  "
                >
                  <span className="font-medium text-[11px] sm:text-xs leading-relaxed pr-3">
                    {item.question}
                  </span>
                  <span className="text-base flex-shrink-0">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </button>

                {/* ANSWER */}
                {activeIndex === index && (
                  <div
                    className="
                    px-3.5
                    pb-3
                    pt-0.5
                    bg-white
                    text-gray-600
                    text-[11px]
                    sm:text-xs
                    leading-relaxed
                    "
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* FOOTER */}
          <div
            className="
            px-4
            py-2
            bg-[#f7f9fc]
            border-t
            border-gray-200
            text-center
            "
          >
            <p className="text-[9px] sm:text-[10px] text-gray-500">
              LNRS Technologies • AI Powered Ecosystem
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatBot;