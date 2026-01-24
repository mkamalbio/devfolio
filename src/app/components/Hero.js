"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { motion } from "motion/react";

const Hero = () => {
  return (
    <div className="pt-30 pb-20">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center"
          >
            <Image
              src="/profile.avif"
              alt="user_img"
              width={100}
              height={100}
              className="ring-primary size-32 rounded-full object-cover ring-2 ring-offset-1"
            />
          </motion.div>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="my-1 text-4xl font-bold md:text-6xl"
          >
            Hi! I&apos;m{" "}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="text-primary"
            >
              Mostofa Kamal
            </motion.span>
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-2xl md:text-4xl"
          >
            Full-Stack web developer based in Dhaka.
          </motion.p>
        </div>
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="my-5 flex justify-center gap-4"
        >
          <motion.a
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com"
            className="hover:text-primary text-gray-600 transition-colors dark:text-gray-300"
          >
            <FaGithub className="size-6 md:size-8" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com"
            className="hover:text-primary text-gray-600 transition-colors dark:text-gray-300"
          >
            <FaLinkedinIn className="size-6 md:size-8" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com"
            className="hover:text-primary text-gray-600 transition-colors dark:text-gray-300"
          >
            <FaTwitter className="size-6 md:size-8" />
          </motion.a>
        </motion.div>
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="my-10 flex flex-col justify-center gap-2 sm:flex-row"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/projects"
              className="bg-primary hover:bg-primary/90 inline-block w-full rounded-lg px-8 py-3 text-white transition-colors md:w-48"
            >
              View All Projects
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="/contact"
              className="inline-block w-full rounded-lg bg-gray-600 px-8 py-3 text-white transition-colors hover:bg-gray-700 md:w-48"
            >
              Contact Me
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
