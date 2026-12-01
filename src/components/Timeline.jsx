import React from "react";
import { motion } from "framer-motion";

const Timeline = () => {
  const experiences = [
    {
      title: "Engineering Lead / Project Lead",
      company: "MetaKlouds",
      period: "Mar 2025 - Present",
      description: "Lead delivery of AI agents and full-stack products from client discovery through rollout.",
    },
    {
      title: "Software Engineer",
      company: "TruMemo",
      period: "Feb 2022 - Nov 2025",
      description: "Built healthcare operations features for patient records, incidents, and care plans.",
    },
    {
      title: "Software Engineer (Contract)",
      company: "MetaKlouds",
      period: "Jan 2024 - Apr 2024",
      description: "Led delivery and worked on the interactive React timeline for Intralign.",
    },
    {
      title: "MERN Stack Developer",
      company: "Dark Army Studios",
      period: "Jan 2023 - Oct 2023",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  return (
    <div id="experience">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Experience
      </motion.h2>

      <motion.div
        className="timelineBox"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {experiences.map((item, index) => (
          <TimelineItem
            key={item.period}
            {...item}
            index={index}
            variants={itemVariants}
          />
        ))}
      </motion.div>
    </div>
  );
};

const TimelineItem = ({ title, company, period, description, index, variants }) => (
  <motion.div
    className={`timelineItem ${index % 2 === 0 ? "leftTimeline" : "rightTimeline"}`}
    variants={variants}
  >
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3 }}
    >
      <h2>{title}</h2>
      <p>{company}</p>
      <span>{period}</span>
      {description && <p className="timelineDescription">{description}</p>}
    </motion.div>
  </motion.div>
);

export default Timeline;
