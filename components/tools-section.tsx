"use client"

import type React from "react"

import { motion } from "framer-motion"
import {
  KanbanSquare,
  BookText,
  MessageSquare,
  PenTool,
  LayoutPanelLeft,
  CheckSquare,
  CalendarClock,
  Megaphone,
  BarChart2,
  Mail,
  Workflow,
  Users2,
} from "lucide-react"

type Tool = {
  name: string
  caption: string
  icon: React.ElementType
  category: string
}

const tools: Tool[] = [
  { name: "MetaAds", caption: "Agile boards • Ad platform • Ads", icon: KanbanSquare, category: "Advertisement" },
  { name: "Excel", caption: "Analytics • Tracking • Knowledge base", icon: BookText, category: "Analytics" },
  { name: "R", caption: "Analytics • Huddles • Integrations", icon: MessageSquare, category: "Analytics" },
  { name: "SQL", caption: "Analytics • Prototyping • Data", icon: PenTool, category: "Data" },
  { name: "Notion", caption: "Wikis • Tasks • Databases", icon: LayoutPanelLeft, category: "Workspace" },
  { name: "Trello", caption: "Boards • Cards • Power-Ups", icon: CheckSquare, category: "Task Management" },
  { name: "Asana", caption: "Timelines • Workflows", icon: CalendarClock, category: "Execution" },
  { name: "GA4", caption: "Attribution • Events • Insights", icon: BarChart2, category: "Analytics" },
  { name: "HubSpot", caption: "CRM • Automation • Emails", icon: Megaphone, category: "Marketing" },
  { name: "Mailchimp", caption: "Journeys • Campaigns", icon: Mail, category: "Email" },
  { name: "Airtable", caption: "Views • Automations", icon: Users2, category: "Ops" },
]

export function ToolsSection() {
  return (
    <section id="tools" className="py-24 relative">
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-10 left-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="container relative z-10">
        <div className="text-center space-y-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="inline-block">
              <div className="relative px-3 py-1 text-sm font-medium rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
                <span className="relative z-10">Tools & Platforms</span>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 animate-pulse"></span>
              </div>
            </div>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            The stack I use to plan, ship, and measure
          </motion.h2>
          <motion.p
            className="text-zinc-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            From sprint planning in Jira to documentation in Confluence and collaboration across Slack and Figma.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {tools.map((tool, i) => {
            const Icon = tool.icon
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.02 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-xl bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 p-5 transition-all duration-300 group-hover:border-purple-500/50 h-full">
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl blur opacity-25 group-hover:opacity-100 transition duration-700"></div>

                  <div className="relative flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">{tool.name}</h3>
                        <span className="text-xs text-zinc-400">{tool.category}</span>
                      </div>
                      <p className="text-sm text-zinc-400 mt-1">{tool.caption}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Subtle marquee of tool names for visual interest */}
        <div className="mt-10 overflow-hidden">
          <div className="flex gap-6 whitespace-nowrap animate-tools-marquee text-zinc-500">
            {[...tools, ...tools].map((t, idx) => (
              <span key={idx} className="text-sm px-3 py-1 rounded-full border border-zinc-700/50 bg-zinc-800/40">
                {t.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes tools-marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-tools-marquee {
          animation: tools-marquee 28s linear infinite;
        }
        .animate-tools-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}
