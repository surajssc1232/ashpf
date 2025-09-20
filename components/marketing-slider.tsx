"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { Award, TrendingUp, Users, Zap, Target, BarChart3, Heart, Star } from "lucide-react"

const marketingHighlights = [
  {
    icon: TrendingUp,
    title: "300% Growth",
    subtitle: "Social Media Engagement",
    description: "Achieved through strategic content planning",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Users,
    title: "2M+ Reach",
    subtitle: "Campaign Audience",
    description: "Multi-platform brand awareness campaign",
    color: "from-blue-500 to-purple-500",
  },
  {
    icon: Award,
    title: "Best Campaign",
    subtitle: "Marketing Excellence Award",
    description: "Recognized for innovative brand strategy",
    color: "from-pink-500 to-red-500",
  },
  {
    icon: Zap,
    title: "40% Increase",
    subtitle: "Sales Performance",
    description: "Product launch campaign results",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Target,
    title: "95% Accuracy",
    subtitle: "Target Audience Reach",
    description: "Precision marketing with data insights",
    color: "from-green-500 to-blue-500",
  },
  {
    icon: BarChart3,
    title: "ROI 450%",
    subtitle: "Campaign Return",
    description: "Exceptional return on marketing investment",
    color: "from-indigo-500 to-purple-500",
  },
  {
    icon: Heart,
    title: "85% Satisfaction",
    subtitle: "Client Retention Rate",
    description: "Long-term partnership success",
    color: "from-pink-500 to-purple-500",
  },
  {
    icon: Star,
    title: "50+ Brands",
    subtitle: "Successfully Launched",
    description: "Diverse portfolio of brand campaigns",
    color: "from-purple-500 to-blue-500",
  },
]

const clientLogos = [
  { name: "TechCorp", logo: "TC" },
  { name: "BrandFlow", logo: "BF" },
  { name: "Creative Co", logo: "CC" },
  { name: "Digital Plus", logo: "D+" },
  { name: "Market Pro", logo: "MP" },
  { name: "Brand Studio", logo: "BS" },
  { name: "Growth Labs", logo: "GL" },
  { name: "Vision Inc", logo: "VI" },
]

export function MarketingSlider() {
  const sliderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return

    const scrollWidth = slider.scrollWidth
    const clientWidth = slider.clientWidth

    let scrollPosition = 0
    const speed = 0.5 // pixels per frame

    const animate = () => {
      scrollPosition += speed

      if (scrollPosition >= scrollWidth - clientWidth) {
        scrollPosition = 0
      }

      slider.scrollLeft = scrollPosition
      requestAnimationFrame(animate)
    }

    const animationId = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="container relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="inline-block">
              <div className="relative px-3 py-1 text-sm font-medium rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-2">
                <span className="relative z-10">Campaign Highlights</span>
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 animate-pulse"></span>
              </div>
            </div>
          </motion.div>

          <motion.h2
            className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-300 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Marketing Success Stories
          </motion.h2>

          <motion.p
            className="text-zinc-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Showcasing measurable results and impactful campaigns that drive brand growth and engagement
          </motion.p>
        </div>

        {/* Marketing Highlights Slider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div ref={sliderRef} className="flex gap-6 overflow-hidden" style={{ scrollBehavior: "auto" }}>
            {/* Duplicate the array to create seamless loop */}
            {[...marketingHighlights, ...marketingHighlights].map((highlight, index) => {
              const IconComponent = highlight.icon
              return (
                <div
                  key={index}
                  className="flex-shrink-0 w-80 relative overflow-hidden rounded-xl bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 p-6 transition-all duration-300 hover:border-purple-500/50"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl blur opacity-25 hover:opacity-100 transition duration-1000 hover:duration-200"></div>

                  <div className="relative">
                    <div
                      className={`w-12 h-12 rounded-full bg-gradient-to-r ${highlight.color} flex items-center justify-center mb-4`}
                    >
                      <IconComponent className="h-6 w-6 text-white" />
                    </div>

                    <h3 className="text-2xl font-bold mb-1">{highlight.title}</h3>
                    <h4 className="text-lg text-purple-400 mb-2">{highlight.subtitle}</h4>
                    <p className="text-zinc-400 text-sm">{highlight.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Client Logos Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-semibold text-center mb-8 text-zinc-300">Trusted by Leading Brands</h3>

          <div className="relative overflow-hidden">
            <div className="flex gap-8 animate-scroll">
              {[...clientLogos, ...clientLogos, ...clientLogos].map((client, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-24 h-24 rounded-xl bg-zinc-800/30 backdrop-blur-sm border border-zinc-700/30 flex items-center justify-center hover:border-purple-500/50 transition-all duration-300"
                >
                  <span className="text-lg font-bold text-zinc-400 hover:text-white transition-colors">
                    {client.logo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}
