"use client";
import React from "react";
import { FaCode, FaGraduationCap, FaLaptopCode } from "react-icons/fa";
import { motion } from "motion/react";
import {
  cardHover,
  cardHoverSmall,
  fadeIn,
  fadeInDown,
  fadeInUp,
  staggerContainer,
} from "@/utilities/animate";

const AboutPage = () => {
  return (
    <div className="pt-30 pb-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <motion.h1
          {...fadeInDown}
          className="mb-4 text-center text-4xl font-bold"
        >
          About Me
        </motion.h1>
        {/* Bio sectoin */}
        <section className="mb-16">
          <motion.p
            {...fadeInUp}
            className="text-secondary mx-auto max-w-3xl text-center text-lg"
          >
            I&apos;m a passionate Full Stack Developer with expertise in
            building modern web applications. With a strong foundation in both
            frontend and backend technologies, I create seamless user
            experiences and robust server-side solutions.
          </motion.p>
        </section>
        {/* skills section */}
        <motion.section
          {...fadeIn}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <motion.h2 {...fadeInUp} className="section-title">
            Skills
          </motion.h2>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 gap-8 md:grid-cols-3"
          >
            <motion.div
              variants={fadeInUp}
              {...cardHover}
              className="dark:bg-dark/50 rounded-lg bg-white p-6 shadow-md"
            >
              <FaCode className="text-primary mb-4 size-8" />
              <h3 className="mb-2 text-xl font-semibold">Frontend</h3>
              <ul className="text-secondary space-y-2">
                <li>React / Next.js</li>
                <li>TypeScript</li>
                <li>Tailwind CSS</li>
                <li>HTML5 / CSS3</li>
              </ul>
            </motion.div>
            <motion.div
              variants={fadeInUp}
              {...cardHover}
              className="dark:bg-dark/50 rounded-lg bg-white p-6 shadow-md"
            >
              <FaLaptopCode className="text-primary mb-4 size-8" />
              <h3 className="mb-2 text-xl font-semibold">Backend</h3>
              <ul className="text-secondary space-y-2">
                <li>Node.js</li>
                <li>Express</li>
                <li>PostgreSQL</li>
                <li>MongoDB</li>
              </ul>
            </motion.div>
            <motion.div
              variants={fadeInUp}
              {...cardHover}
              className="dark:bg-dark/50 rounded-lg bg-white p-6 shadow-md"
            >
              <FaGraduationCap className="text-primary mb-4 size-8" />
              <h3 className="mb-2 text-xl font-semibold">Tools & Others</h3>
              <ul className="text-secondary space-y-2">
                <li>Git / Github</li>
                <li>Docker</li>
                <li>AWS</li>
                <li>CI/CD</li>
              </ul>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* Experience section */}
        <motion.section
          {...fadeIn}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <motion.h2 {...fadeInUp} className="section-title">
            Experience
          </motion.h2>
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="mx-auto max-w-3xl space-y-8"
          >
            <motion.div variants={fadeInUp} {...cardHoverSmall} className="dark:bg-dark/50 rounded-lg bg-white p-6 shadow-md">
              <h3 className="mb-2 text-xl font-semibold">
                Senion Full-Stack developer
              </h3>
              <p className="text-primary">MaxBD. 2026 - Present</p>
              <ul className="text-secondary space-y-2">
                <li>
                  Led development of multiple web applications using React and
                  Node.js
                </li>
                <li>
                  Implemented CI/CD pipelines reducing deployment time by 50%
                </li>
                <li>Mentored junior developers and conducted code reviews</li>
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp} {...cardHoverSmall} className="dark:bg-dark/50 rounded-lg bg-white p-6 shadow-md">
              <h3 className="mb-2 text-xl font-semibold">
                Full-Stack developer
              </h3>
              <p className="text-primary">MaxBD. 2018 - 2025</p>
              <ul className="text-secondary space-y-2">
                <li>
                  Led development of multiple web applications using React and
                  Node.js
                </li>
                <li>
                  Implemented CI/CD pipelines reducing deployment time by 50%
                </li>
                <li>Mentored junior developers and conducted code reviews</li>
              </ul>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* Education section */}
        <motion.section {...fadeIn} transition={{delay:0.6}} className="mx-auto max-w-3xl">
          <motion.h2 {...fadeInUp} className="section-title">Education</motion.h2>
          <motion.div variants={fadeInUp} {...cardHoverSmall} className="dark:bg-dark/50 rounded-lg bg-white p-6 shadow-md">
            <h3 className="mb-2 text-xl font-semibold">
              Bachelor of Science in Computer Science
            </h3>
            <p className="text-primary mb-2">University Name • 2014 - 2018</p>
            <p className="text-secondary">
              Graduated with honors. Focused on software engineering and web
              development.
            </p>
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
};

export default AboutPage;
