"use client"

import { useState } from "react"
import Link from "next/link"
import { CalendarIcon, CheckCircle, Type, FileText, Sparkles, ArrowRight, Calendar, Zap, MapPin } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Navbar } from "@/components/navbar"

export default function AddEventPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    eventName: "",
    date: "",
    venue: "",
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleCreateAnother = () => {
    setIsSubmitted(false)
    setFormData({ eventName: "", date: "", venue: "", description: "" })
  }

  return (
    <div className="min-h-screen gradient-pastel-animated relative overflow-hidden">
      {/* Floating Background Blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          className="blob absolute -right-20 top-20 h-72 w-72 bg-purple-300/30 blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="blob-2 absolute left-0 bottom-0 h-80 w-80 bg-pink-300/30 blur-3xl"
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="blob absolute right-1/3 top-1/2 h-64 w-64 bg-cyan-300/30 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, 40, 0] }}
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
                <Zap className="h-4 w-4 text-amber-500" />
              </motion.div>
              Share with the Community
            </motion.div>
            <h1 className="text-4xl font-extrabold text-foreground sm:text-5xl lg:text-6xl">
              Create Your <span className="text-gradient">Event</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
              Bring your community together. Create an event in minutes and start connecting.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="mx-auto max-w-2xl px-4 pb-20 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div className="overflow-hidden rounded-3xl glass-strong p-12 shadow-2xl shadow-pink-500/10">
                <div className="flex flex-col items-center text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-400 to-cyan-400 shadow-xl shadow-emerald-500/30"
                  >
                    <CheckCircle className="h-12 w-12 text-white" />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h2 className="mt-10 text-3xl font-extrabold text-foreground">
                      Event Created!
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                      Your event has been successfully submitted and is now live for the community.
                    </p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-12 flex flex-col gap-4 sm:flex-row"
                  >
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        onClick={handleCreateAnother}
                        className="gap-2 rounded-2xl gradient-button px-8 py-6 font-semibold text-white shadow-xl shadow-pink-500/30"
                      >
                        Create Another Event
                      </Button>
                    </motion.div>
                    <Link href="/events">
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button variant="outline" className="gap-2 rounded-2xl glass-card border-white/40 px-8 py-6 font-semibold hover:bg-white/60">
                          Browse Events
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </motion.div>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
            >
              <div className="overflow-hidden rounded-3xl glass-strong shadow-2xl shadow-pink-500/10">
                <div className="border-b border-white/30 p-8">
                  <div className="flex items-center gap-5">
                    <motion.div
                      whileHover={{ rotate: 5, scale: 1.1 }}
                      className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-button shadow-xl shadow-pink-500/30"
                    >
                      <Calendar className="h-8 w-8 text-white" />
                    </motion.div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">Event Details</h2>
                      <p className="mt-1 text-muted-foreground">
                        Fill in the information below to create your event
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Event Name */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                      className="space-y-3"
                    >
                      <Label htmlFor="eventName" className="flex items-center gap-2 text-base font-semibold">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-100">
                          <Type className="h-4 w-4 text-pink-500" />
                        </div>
                        Event Name
                      </Label>
                      <Input
                        id="eventName"
                        name="eventName"
                        type="text"
                        placeholder="Give your event a catchy name"
                        value={formData.eventName}
                        onChange={handleInputChange}
                        required
                        className="h-16 rounded-2xl glass-input border-white/40 px-6 text-base transition-all focus:border-pink-300 focus:shadow-xl focus:shadow-pink-500/10"
                      />
                    </motion.div>

                    {/* Date */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="space-y-3"
                    >
                      <Label htmlFor="date" className="flex items-center gap-2 text-base font-semibold">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100">
                          <CalendarIcon className="h-4 w-4 text-purple-500" />
                        </div>
                        Event Date
                      </Label>
                      <Input
                        id="date"
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        required
                        className="h-16 rounded-2xl glass-input border-white/40 px-6 text-base transition-all focus:border-purple-300 focus:shadow-xl focus:shadow-purple-500/10"
                      />
                    </motion.div>

                    {/* Venue */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.25 }}
                      className="space-y-3"
                    >
                      <Label htmlFor="venue" className="flex items-center gap-2 text-base font-semibold">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100">
                          <MapPin className="h-4 w-4 text-amber-500" />
                        </div>
                        Event Venue
                      </Label>
                      <Input
                        id="venue"
                        name="venue"
                        type="text"
                        placeholder="Enter the event location or address"
                        value={formData.venue}
                        onChange={handleInputChange}
                        required
                        className="h-16 rounded-2xl glass-input border-white/40 px-6 text-base transition-all focus:border-amber-300 focus:shadow-xl focus:shadow-amber-500/10"
                      />
                    </motion.div>

                    {/* Description */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="space-y-3"
                    >
                      <Label htmlFor="description" className="flex items-center gap-2 text-base font-semibold">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-100">
                          <FileText className="h-4 w-4 text-cyan-500" />
                        </div>
                        Description
                      </Label>
                      <Textarea
                        id="description"
                        name="description"
                        placeholder="Tell people what your event is about, what they can expect, and why they should attend..."
                        rows={6}
                        value={formData.description}
                        onChange={handleInputChange}
                        required
                        className="rounded-2xl glass-input border-white/40 px-6 py-5 text-base transition-all focus:border-cyan-300 focus:shadow-xl focus:shadow-cyan-500/10 resize-none"
                      />
                      <p className="text-sm text-muted-foreground">
                        A detailed description helps attendees understand what to expect.
                      </p>
                    </motion.div>

                    {/* Submit Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="pt-4"
                    >
                      <motion.div whileHover={{ scale: 1.02, boxShadow: "0 25px 50px -12px rgba(236, 72, 153, 0.5)" }} whileTap={{ scale: 0.98 }}>
                        <Button
                          type="submit"
                          size="lg"
                          className="w-full h-16 rounded-2xl gradient-button text-lg font-bold text-white shadow-xl shadow-pink-500/30 transition-all"
                        >
                          Create Event
                        </Button>
                      </motion.div>
                    </motion.div>
                  </form>
                </div>
              </div>

              {/* Tips Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-10"
              >
                <div className="rounded-3xl glass-card p-8">
                  <h3 className="flex items-center gap-3 text-lg font-bold text-foreground">
                    <motion.div
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Sparkles className="h-5 w-5 text-amber-500" />
                    </motion.div>
                    Tips for a Great Event
                  </h3>
                  <ul className="mt-6 space-y-4">
                    {[
                      "Use a clear, descriptive title that tells people what to expect",
                      "Include key details like agenda, speakers, or activities",
                      "Mention any requirements or what attendees should bring"
                    ].map((tip, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + i * 0.1 }}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-emerald-100">
                          <CheckCircle className="h-4 w-4 text-emerald-500" />
                        </div>
                        {tip}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
