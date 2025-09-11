"use client";

import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaReact,
  FaFigma,
  FaNodeJs,
  FaPython,
} from "react-icons/fa";

import { SiTailwindcss, SiNextdotjs } from "react-icons/si";

const about = {
  title: "About me",
  description:
    "lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum ",
  info: [
    {
      fieldName: "Name",
      fieldValue: "Christopher Ramnath",
    },
    {
      fieldName: "Phone",
      fieldValue: "(+1) 868 276 4931",
    },
    {
      fieldName: "Experience",
      fieldValue: "2 years",
    },
    {
      fieldName: "Nationality",
      fieldValue: "Trinidadian",
    },
    {
      fieldName: "Email",
      fieldValue: "dariusramnath6@gmail.com",
    },
    {
      fieldName: "Languages",
      fieldValue: "English",
    },
  ],
};

const experience = {
  icon: "",
  title: "My experience",
  description: "",
  items: [
    {
      company: "FactorLabs.io",
      position: "Junior Software Developer",
      duration: "Jan 2023 - Dec 2024",
    },
    {
      company: "WeldFab",
      position: "Document Control",
      duration: "Oct 2021 - Feb 2022",
    },
    {
      company: "Unipet",
      position: "Business Transformation Intern",
      duration: "July 2021 - Sep 2021",
    },
  ],
};

const education = {
  icon: "",
  title: "My education",
  description: "",
  items: [
    {
      institution: "University of the West Indies",
      degree: "BSc Mechanical and Manufactural Engineering",
      duration: "2017-2021",
    },
  ],
};

const skills = {
  title: "Skills",
  description: "",
  skillList: [
    { icon: <FaHtml5 />, name: "html 5" },
    { icon: <FaCss3 />, name: "css 3" },
    { icon: <FaJs />, name: "javascript" },
    { icon: <FaFigma />, name: "figma" },
    { icon: <FaPython />, name: "python" },
    { icon: <FaNodeJs />, name: "node js" },
    { icon: <FaReact />, name: "react" },
    { icon: <SiNextdotjs />, name: "next js" },
    { icon: <SiTailwindcss />, name: "tailwindcss" },
  ],
};

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";

const Resume = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeInOut" },
      }}
      className="min-h-[80vh] flex items-center justify-center py-12 xl:py:0"
    >
      <div className="container mx-auto">
        <Tabs
          defaultValue="experience"
          className="flex flex-col xl:flex-row gap-[60px]"
        >
          <TabsList className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6">
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="about">About me</TabsTrigger>
          </TabsList>

          <div>content</div>
        </Tabs>
      </div>
    </motion.div>
  );
};

export default Resume;
