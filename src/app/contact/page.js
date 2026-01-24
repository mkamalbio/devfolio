"use client";
import React from "react";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import { motion } from "motion/react";

const ContactPage = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-30 pb-20 md:px-6 lg:px-8">
      <motion.h2
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-15 text-center text-3xl font-bold"
      >
        Contact Me
      </motion.h2>
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="mb-4 text-2xl font-semibold">Get in Touch</h3>
            <p>
              I&apos;m always open to discussing new projects, creative ideas,
              or opportunities to be part of your visions.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-2"
          >
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
              whileHover={{ x: 10 }}
              className="flex items-center gap-2"
            >
              <FaEnvelope className="size-4" />
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-semibold">Email :</h3>
                <a
                  href="mailto:makamalfreelance2019@gmail.com"
                  className="text-secondary hover:text-primary transition-colors"
                >
                  makamalfreelance2019@gmail.com
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
              whileHover={{ x: 10 }}
              className="flex items-center gap-2"
            >
              <FaPhone className="size-4" />
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-semibold">Phone :</h3>
                <a
                  href="tel:+8801766410807"
                  className="text-secondary hover:text-primary transition-colors"
                >
                  +8801766410807
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
              whileHover={{ x: 10 }}
              className="flex items-center gap-2"
            >
              <FaMapMarkerAlt className="size-4" />
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-semibold">Location :</h3>
                <p className="text-secondary">Shantenekton, Gulshan, Dhaka.</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="dark:bg-dark/50 rounded-lg bg-white p-6 shadow-md"
        >
          <motion.form
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <label htmlFor="name" className="mb-1 block text-sm font-medium">
                Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                placeholder="Enter your name"
                className="dark:bg-dark focus:ring-primary w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:border-transparent focus:ring-2 focus:outline-none dark:border-gray-600"
                required
              />
            </motion.div>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <label htmlFor="email" className="mb-1 block text-sm font-medium">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Enter your email"
                className="dark:bg-dark focus:ring-primary w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:border-transparent focus:ring-2 focus:outline-none dark:border-gray-600"
                required
              />
            </motion.div>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <label
                htmlFor="message"
                className="mb-1 block text-sm font-medium"
              >
                Message
              </label>
              <textarea
                name="message"
                id="message"
                placeholder="Enter your message"
                className="dark:bg-dark focus:ring-primary w-full rounded-lg border border-gray-300 bg-white px-4 py-3 focus:border-transparent focus:ring-2 focus:outline-none dark:border-gray-600"
                required
                rows={4}
              />
              <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.98}}
                type="submit"
                className="bg-primary hover:bg-primary/90 mt-4 w-full rounded-lg px-8 py-3 text-white transition-colors"
              >
                Submit
              </motion.button>
            </motion.div>
          </motion.form>
        </motion.div>
      </div>
    </div>
  );
};

export default ContactPage;
