import { experienceData } from '@/assets/assets';
import React from 'react';
import { motion } from 'motion/react';

const Experience = () => {
  return (
    <motion.div
      id="experience"
      className="w-full px-[12%] py-20 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-center text-xs uppercase tracking-widest font-semibold mb-3"
        style={{ color: '#ec1552' }}
      >
        Where I've worked
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="text-center text-4xl sm:text-5xl font-bold font-Ovo dark:text-white"
      >
        <span className="gradient-text">Experience</span>
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="flex justify-center mt-5 mb-14"
      >
        <a
          href="/Precious_Ngelale_CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium px-5 py-2 rounded-full border border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:border-accent hover:text-accent transition-colors duration-300"
        >
          Download my CV (PDF)
        </a>
      </motion.div>

      <ol className="relative max-w-3xl mx-auto border-l border-gray-200 dark:border-white/10">
        {experienceData.map(({ role, company, dates, place, points }, i) => (
          <motion.li
            key={company}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
            className="mb-10 ml-6 last:mb-0"
          >
            <span
              className="absolute -left-[7px] mt-2 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-darkTheme"
              style={{ background: 'linear-gradient(135deg, #ec1552, #7c3aed)' }}
            />
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white leading-snug">
                {role} <span className="text-gray-500 dark:text-gray-400 font-normal">· {company}</span>
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                {dates} · {place}
              </p>
            </div>
            <ul className="mt-3 space-y-1.5">
              {points.map((point) => (
                <li key={point} className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed flex gap-2">
                  <span className="mt-2.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#ec1552' }} />
                  {point}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </motion.div>
  );
};

export default Experience;
