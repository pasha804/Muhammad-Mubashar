import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Github, Globe, User } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const TypewriterEffect = ({ text }) => {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= text.length) {
        setDisplayText(text.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 120);
    return () => clearInterval(timer);
  }, [text]);

  return (
    <span className="inline-block">
      {displayText}
      <span className="animate-pulse text-[#ff6b35]">|</span>
    </span>
  );
};

const BackgroundEffect = () => (
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/15 via-[#7b2ff7]/15 to-[#ff6b35]/10 blur-3xl animate-pulse" />
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00d4ff]/10 rounded-full blur-3xl animate-pulse" />
    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#7b2ff7]/10 rounded-full blur-3xl animate-pulse delay-1000" />
  </div>
);

const IconButton = ({ Icon, color }) => (
  <div className="relative group hover:scale-110 transition-transform duration-300">
    <div className={`absolute -inset-2 bg-gradient-to-r ${color} rounded-full blur opacity-30 group-hover:opacity-75 transition duration-300`} />
    <div className="relative p-2 sm:p-3 bg-black/50 backdrop-blur-sm rounded-full border border-white/10">
      <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />
    </div>
  </div>
);

const WelcomeScreen = ({ onLoadingComplete }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 1000, once: false, mirror: false });
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => { onLoadingComplete?.(); }, 800);
    }, 4000);
    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  const containerVariants = {
    exit: {
      opacity: 0, scale: 1.1, filter: "blur(10px)",
      transition: { duration: 0.8, ease: "easeInOut", when: "beforeChildren", staggerChildren: 0.1 }
    }
  };

  const childVariants = {
    exit: { y: -20, opacity: 0, transition: { duration: 0.4, ease: "easeInOut" } }
  };

  const icons = [
    { Icon: Code2, color: "from-[#00d4ff] to-[#7b2ff7]" },
    { Icon: User, color: "from-[#7b2ff7] to-[#ff6b35]" },
    { Icon: Github, color: "from-[#ff6b35] to-[#00d4ff]" },
  ];

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 bg-[#030014]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit="exit"
          variants={containerVariants}
        >
          <BackgroundEffect />

          <div className="relative min-h-screen flex items-center justify-center px-4">
            <div className="w-full max-w-4xl mx-auto">
              {/* Icons */}
              <motion.div className="flex justify-center gap-3 sm:gap-4 md:gap-8 mb-6 sm:mb-8 md:mb-12" variants={childVariants}>
                {icons.map(({ Icon, color }, index) => (
                  <div key={index} data-aos="fade-down" data-aos-delay={index * 200}>
                    <IconButton Icon={Icon} color={color} />
                  </div>
                ))}
              </motion.div>

              {/* Welcome Text */}
              <motion.div className="text-center mb-6 sm:mb-8 md:mb-12" variants={childVariants}>
                <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold space-y-2 sm:space-y-4">
                  <div className="mb-2 sm:mb-4">
                    {["Welcome", "To", "My"].map((word, i) => (
                      <span
                        key={word}
                        data-aos="fade-right"
                        data-aos-delay={200 + i * 200}
                        className="inline-block px-2 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent"
                      >
                        {word}
                      </span>
                    ))}
                  </div>
                  <div>
                    {["Portfolio", "Website"].map((word, i) => (
                      <span
                        key={word}
                        data-aos="fade-up"
                        data-aos-delay={800 + i * 200}
                        className={`inline-block px-2 bg-gradient-to-r ${i === 0 ? 'from-[#00d4ff] to-[#7b2ff7]' : 'from-[#7b2ff7] to-[#ff6b35]'} bg-clip-text text-transparent`}
                      >
                        {word}
                      </span>
                    ))}
                  </div>
                </h1>
              </motion.div>

              {/* Name link */}
              <motion.div className="text-center" variants={childVariants} data-aos="fade-up" data-aos-delay="1200">
                <div className="inline-flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-full relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/20 via-[#7b2ff7]/20 to-[#ff6b35]/20 rounded-full blur-md group-hover:blur-lg transition-all duration-300" />
                  <div className="relative flex items-center gap-2 text-lg sm:text-xl md:text-2xl">
                    <User className="w-4 h-4 sm:w-5 sm:h-5 text-[#00d4ff]" />
                    <span className="bg-gradient-to-r from-[#00d4ff] via-[#7b2ff7] to-[#ff6b35] bg-clip-text text-transparent font-bold">
                      <TypewriterEffect text="Muhammad Mubashar" />
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeScreen;