"use client"

import { useState, useMemo } from "react"
import { Search, SlidersHorizontal, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Navbar } from "@/components/navbar"
import { EventCard, EventCardSkeleton } from "@/components/event-card"
import { searchEvents } from "@/lib/events-data"
import { cn } from "@/lib/utils"

const categories = [
  { value: "All", label: "All Events", color: "pink" },
  { value: "Tech", label: "Tech", color: "purple" },
  { value: "Sports", label: "Sports", color: "cyan" },
  { value: "Cultural", label: "Cultural", color: "amber" },
] as const

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [isLoading, setIsLoading] = useState(false)

  const filteredEvents = useMemo(() => {
    return searchEvents(searchQuery, selectedCategory)
  }, [searchQuery, selectedCategory])

  const handleCategoryChange = (category: string) => {
    setIsLoading(true)
    setSelectedCategory(category)
    setTimeout(() => setIsLoading(false), 300)
  }

  return (
    <div className="min-h-screen gradient-pastel-animated relative overflow-hidden">
      {/* Floating Background Blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div 
          className="blob absolute -left-20 top-20 h-72 w-72 bg-pink-300/30 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="blob-2 absolute right-0 top-1/3 h-64 w-64 bg-purple-300/30 blur-3xl"
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div 
          className="blob absolute bottom-0 left-1/2 h-80 w-80 bg-cyan-300/30 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
      </div>

      <Navbar />

      {/* Hero Header */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full glass-card px-5 py-2.5 text-sm font-semibold text-foreground"
            >
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="h-4 w-4 text-amber-500" />
              </motion.div>
              Discover Amazing Events
            </motion.div>
            <h1 className="text-4xl font-extrabold text-foreground sm:text-5xl lg:text-6xl">
              Explore <span className="text-gradient">Events</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
              Find your next experience from our curated collection of community events
            </p>
          </motion.div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {/* Search and Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12 space-y-8"
        >
          {/* Search Bar */}
          <div className="relative mx-auto max-w-2xl">
            <div className="absolute inset-y-0 left-0 flex items-center pl-5">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <Input
              type="text"
              placeholder="Search events by name, location, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-16 rounded-2xl glass-input border-white/40 pl-14 pr-14 text-base shadow-xl shadow-pink-500/5 transition-all focus:border-pink-300 focus:shadow-2xl focus:shadow-pink-500/10"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-4">
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="rounded-xl bg-white/60 p-3 text-muted-foreground transition-all hover:bg-pink-100 hover:text-pink-500 shadow-lg"
              >
                <SlidersHorizontal className="h-4.5 w-4.5" />
              </motion.button>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <motion.button
                key={category.value}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCategoryChange(category.value)}
                className={cn(
                  "relative rounded-full px-6 py-3 text-sm font-semibold transition-all",
                  selectedCategory === category.value
                    ? "text-white shadow-xl"
                    : "glass-card text-muted-foreground hover:text-foreground"
                )}
              >
                {selectedCategory === category.value && (
                  <motion.div
                    layoutId="category-pill"
                    className="absolute inset-0 rounded-full gradient-button shadow-lg shadow-pink-500/30"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative">{category.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 rounded-2xl glass-card px-5 py-2.5">
            <span className="text-sm text-muted-foreground">
              Showing <span className="font-bold text-foreground">{filteredEvents.length}</span> events
            </span>
          </div>
        </motion.div>

        {/* Events Grid */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            >
              {[...Array(6)].map((_, i) => (
                <EventCardSkeleton key={i} />
              ))}
            </motion.div>
          ) : filteredEvents.length > 0 ? (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredEvents.map((event, index) => (
                <EventCard key={event.id} event={event} index={index} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center py-24 text-center"
            >
              <motion.div 
                className="flex h-24 w-24 items-center justify-center rounded-3xl glass-card"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Search className="h-12 w-12 text-pink-400" />
              </motion.div>
              <h3 className="mt-8 text-2xl font-bold text-foreground">No events found</h3>
              <p className="mt-3 max-w-sm text-muted-foreground">
                Try adjusting your search or filter to find what you&apos;re looking for.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("All")
                }}
                className="mt-8 rounded-2xl gradient-button px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-500/30"
              >
                Clear all filters
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
