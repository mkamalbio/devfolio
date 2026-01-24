"use client";
import { projects } from "@/content/projects";
import Image from "next/image";
import React from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { motion } from "motion/react";
import {
  cardHoverSmall,
  fadeIn,
  fadeInUp,
  staggerContainer,
} from "@/utilities/animate";

const Projects = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
      <motion.h2 {...fadeInUp} className="mb-12 text-center text-4xl font-bold">
        Featured Projects
      </motion.h2>
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 gap-8 md:grid-cols-3"
      >
        {projects.map((project) => (
          <motion.article
            variants={fadeInUp}
            {...cardHoverSmall}
            key={projects.title}
            className="dark:bg-dark/50 rounded-lg bg-white p-6 shadow-md"
          >
            <div className="relative mb-4 aspect-video overflow-hidden rounded-lg">
              <Image
                src={project.image}
                alt={project.title}
                className="object-cover"
                sizes="(max-width:768px)100vw, (1200px)50vw, 33vw"
                fill
              />
            </div>
            <motion.h3
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="mb-2 text-xl font-semibold"
            >
              {project.title}
            </motion.h3>
            <motion.p
              {...fadeIn}
              transition={{ delay: 0.2 }}
              className="mb-4 text-gray-600 dark:text-gray-300"
            >
              {project.description}
            </motion.p>
            <motion.div
              {...fadeIn}
              transition={{ delay: 0.3 }}
              className="mb-4 flex flex-wrap gap-2"
            >
              {project.technologies.map((tech) => (
                <motion.span
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary/10 text-primary rounded-full px-3 py-1"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
            <motion.div
              {...fadeIn}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-4"
            >
              <motion.a
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
                href={project.githubLink}
                className="hover:text-primary flex items-center gap-2 text-gray-600 transition-colors dark:text-gray-300"
              >
                <FaGithub className="size-5" />
                <span>Code</span>
              </motion.a>
              <motion.a
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
                href={project.demoLink}
                className="hover:text-primary flex items-center gap-2 text-gray-600 transition-colors dark:text-gray-300"
              >
                <FaExternalLinkAlt className="size-4" />
                <span>Live Demo</span>
              </motion.a>
            </motion.div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
};

export default Projects;
