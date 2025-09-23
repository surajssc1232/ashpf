"use client"

import { motion } from "framer-motion"
import { useMobile } from "@/hooks/use-mobile"

const experiences = [
  {
    title: "Brand Marketing Executive",
    company: "Revolt Motors",
    period: "2025 - Present",
    description:
      "Led national campaigns for RV BlazeX, Azadi From Petrol, and Festive Dhamaka, driving bookings, sales, and website visits. Achieved 16,000 bookings in 1 week for RV BlazeX and 1,200 sales in 1 month for Azadi From Petrol. Implemented data-driven ad strategies, optimizing ROI and CAC on Meta and Google Ads. Improved lead generation through REV AI chatbot A/B testing and surveys.",
  },
  {
    title: "Marketing Intern",
    company: "College Dekho",
    period: "July 2023 - March 2024",
    description:
      "Let the social media team in executing performance marketing campaigns and crafting content aligned with brand objectives. Created internal performance reports and contributed to paydad strategy through competitor research and engagement analysis.",
  },
  {
    title: "Social Media Manager",
    company: "India Khelo Football (IKF) Mumbai",
    period: "July 2022 - Aug 2022",
    description:
      "Managed daily content calenders for instagram and linkedin, focusing on talent scouting and grassroots ball events. Designed social media creatives and edited reels to promote the IKF national talent hunt initiative. Increased engagement by 30% through interactive campaigns and regional video storytelling.",
  },
  {
    title: "Business developement intern",
    company: "Kredily",
    period: "Feb 2022 - March 2022",
    description:
      "Handled cold outreach and lead generation across B2B SAAS clients for HR and payroll automation solutions. Maintained CRM dashboards and supported the sales funnel by preparing client breifs and pitch presentations.",
  },
]

export function Timeline() {
  const isMobile = useMobile()

  return (
    <div
      className={`space-y-12 relative ${
        !isMobile
          ? "before:absolute before:inset-0 before:left-1/2 before:ml-0 before:-translate-x-px before:border-l-2 before:border-zinc-700 before:h-full before:z-0"
          : ""
      }`}
    >
      {experiences.map((experience, index) => (
        <div
          key={index}
          className={`relative z-10 flex items-center ${index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"}`}
        >
          <motion.div
            className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pl-10" : "md:pr-10"}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-xl bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 p-6 transition-all duration-300 hover:border-purple-500/50">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl blur opacity-25 hover:opacity-100 transition duration-1000 hover:duration-200"></div>

              <div className="relative">
                <h3 className="text-xl font-bold">{experience.title}</h3>
                <div className="text-zinc-400 mb-4">
                  {experience.company} | {experience.period}
                </div>
                <p className="text-zinc-300">{experience.description}</p>
              </div>
            </div>
          </motion.div>

          {!isMobile && (
            <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
              <motion.div
                className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 z-10 flex items-center justify-center"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="w-2 h-2 rounded-full bg-white"></div>
              </motion.div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
