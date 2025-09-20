"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Quote } from "lucide-react"

const marketingQuotes = [
  {
    quote: "The best marketing doesn't feel like marketing.",
    author: "Tom Fishburne",
    role: "Founder of Marketoonist",
    category: "Brand Strategy",
  },
  {
    quote: "Content is fire, social media is gasoline.",
    author: "Jay Baer",
    role: "Digital Marketing Expert",
    category: "Content Marketing",
  },
  {
    quote: "Marketing is no longer about the stuff that you make, but about the stories you tell.",
    author: "Seth Godin",
    role: "Marketing Guru",
    category: "Storytelling",
  },
  {
    quote:
      "The aim of marketing is to know and understand the customer so well the product or service fits him and sells itself.",
    author: "Peter Drucker",
    role: "Management Consultant",
    category: "Customer Focus",
  },
  {
    quote: "Your brand is what other people say about you when you're not in the room.",
    author: "Jeff Bezos",
    role: "Amazon Founder",
    category: "Brand Identity",
  },
  {
    quote: "Don't find customers for your products, find products for your customers.",
    author: "Seth Godin",
    role: "Marketing Guru",
    category: "Customer-Centric",
  },
  {
    quote: "Marketing is really just about sharing your passion.",
    author: "Michael Hyatt",
    role: "Leadership Expert",
    category: "Passion Marketing",
  },
  {
    quote: "The consumer isn't a moron; she is your wife.",
    author: "David Ogilvy",
    role: "Advertising Legend",
    category: "Consumer Respect",
  },
  {
    quote: "Good marketing makes the company look smart. Great marketing makes the customer feel smart.",
    author: "Joe Chernov",
    role: "Marketing Executive",
    category: "Customer Experience",
  },
  {
    quote: "Marketing without data is like driving with your eyes closed.",
    author: "Dan Zarrella",
    role: "Social Media Scientist",
    category: "Data-Driven",
  },
]

export function MarketingQuotesSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  // Auto-advance quotes
  useEffect(() => {
    if (!isHovered) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % marketingQuotes.length)
      }, 4000) // Change quote every 4 seconds
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isHovered])

  const handleQuoteClick = (index: number) => {
    setCurrentIndex(index)
  }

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
                <span className="relative z-10">Marketing Wisdom</span>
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
            Inspiration from Industry Leaders
          </motion.h2>

          <motion.p
            className="text-zinc-400 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Timeless marketing insights that guide my strategic approach and creative thinking
          </motion.p>
        </div>

        {/* Main Quote Display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-12"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative overflow-hidden rounded-2xl bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 p-8 md:p-12 transition-all duration-300 hover:border-purple-500/50">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl blur opacity-25 hover:opacity-100 transition duration-1000 hover:duration-200"></div>

            <div className="relative">
              {/* Quote Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <Quote className="h-8 w-8 text-white" />
                </div>
              </div>

              {/* Quote Text */}
              <motion.blockquote
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-xl md:text-2xl lg:text-3xl font-medium text-center text-white leading-relaxed mb-8"
              >
                "{marketingQuotes[currentIndex].quote}"
              </motion.blockquote>

              {/* Author Info */}
              <motion.div
                key={`author-${currentIndex}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-center"
              >
                <div className="text-lg font-semibold text-purple-400 mb-1">{marketingQuotes[currentIndex].author}</div>
                <div className="text-zinc-400 mb-2">{marketingQuotes[currentIndex].role}</div>
                <div className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-zinc-700/50 text-zinc-300">
                  {marketingQuotes[currentIndex].category}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Quote Navigation Dots */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center gap-2 mb-8"
        >
          {marketingQuotes.map((_, index) => (
            <button
              key={index}
              onClick={() => handleQuoteClick(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 scale-125"
                  : "bg-zinc-600 hover:bg-zinc-500"
              }`}
              aria-label={`Go to quote ${index + 1}`}
            />
          ))}
        </motion.div>

        {/* Mini Quote Preview Slider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          viewport={{ once: true }}
          className="overflow-hidden"
        >
          <div className="flex gap-4 animate-scroll-quotes">
            {[...marketingQuotes, ...marketingQuotes].map((quote, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-80 p-4 rounded-xl bg-zinc-800/30 backdrop-blur-sm border border-zinc-700/30 hover:border-purple-500/50 transition-all duration-300 cursor-pointer"
                onClick={() => handleQuoteClick(index % marketingQuotes.length)}
              >
                <div className="text-sm text-zinc-300 mb-2 line-clamp-2">
                  "{quote.quote.length > 80 ? quote.quote.substring(0, 80) + "..." : quote.quote}"
                </div>
                <div className="text-xs text-purple-400 font-medium">— {quote.author}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          viewport={{ once: true }}
          className="max-w-md mx-auto mt-8"
        >
          <div className="w-full h-1 bg-zinc-700 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
              initial={{ width: "0%" }}
              animate={{ width: `${((currentIndex + 1) / marketingQuotes.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className="flex justify-between text-xs text-zinc-500 mt-2">
            <span>Quote {currentIndex + 1}</span>
            <span>of {marketingQuotes.length}</span>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes scroll-quotes {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll-quotes {
          animation: scroll-quotes 30s linear infinite;
        }
        
        .animate-scroll-quotes:hover {
          animation-play-state: paused;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  )
}
