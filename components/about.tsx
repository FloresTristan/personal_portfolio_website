"use client";

import { motion } from "motion/react";

export default function AboutSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <p className="mb-4">
        I’m a web developer and computer engineering student with a passion for building clean, accessible, and responsive web applications. I enjoy bringing ideas to life through thoughtful design and well-structured code.
      </p>
      <p className="mb-4">
        As a student, I’ve built projects that range from simple static websites to dynamic applications using React, Next.js, and Python. I’m always exploring new technologies to expand my skills and deliver better solutions — whether it’s modern frontend frameworks, backend development, or cloud tools.
      </p>
      <p className="mb-4">
        Right now, I’m focused on growing as a developer through self-driven projects and contributing to real-world solutions that make people’s lives easier. I love collaborating, solving problems, and learning new ways to make the web faster, more user-friendly, and accessible to everyone.
      </p>
      <p className="mb-4">
        When I’m not coding, you’ll usually find me gaming, tinkering with tech, or researching my next project idea.
      </p>
    </motion.div>
  );
}
