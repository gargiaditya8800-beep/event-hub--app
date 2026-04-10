"use client"

import Link from "next/link"
import Image from "next/image"
import { notFound, useParams } from "next/navigation"
import { ArrowLeft, Calendar, Clock, MapPin, Share2, Bookmark, Users, CheckCircle, Heart, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { getEventById } from "@/lib/events-data"
import { cn } from "@/lib/utils"

const categoryStyles: Record<string, { bg: string; text: string }> = {
  Tech: { bg: "bg-purple-100/80", text: "text-purple-600" },
  Sports: { bg: "bg-cyan-100/80", text: "text-cyan-600" },
  Cultural: { bg: "bg-amber-100/80", text: "text-amber-600" },
}

export default function EventDetailsPage() {
  const params = useParams()
  const id = params.id as string
  const event = getEventById(id)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [isRegistered, setIsRegistered] = useState(false)

  if (!event) {
    notFound()
  }

  const style = categoryStyles[event.category]

  return (
    <div className="min-h-screen gradient-pastel-animated relative overflow-hidden">
      {/* Floating Background Blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div 
          className="blob absolute -left-20 top-40 h-72 w-72 bg-pink-300/30 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="blob-2 absolute right-0 bottom-0 h-80 w-80 bg-purple-300/30 blur-3xl"
          animate={{ x: [0, -20, 0], y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link
            href="/events"
            className="group mb-10 inline-flex items-center gap-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            <motion.span
              whileHover={{ x: -4 }}
              className="flex h-10 w-10 items-center justify-center rounded-2xl glass-card transition-all group-hover:bg-pink-100 group-hover:text-pink-500"
            >
              <ArrowLeft className="h-4.5 w-4.5" />
            </motion.span>
            Back to Events
          </Link>
        </motion.div>

        {/* Event Image */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative aspect-[21/9] w-full overflow-hidden rounded-[2rem] shadow-2xl shadow-pink-500/20"
        >
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          
          {/* Category Badge */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute left-6 top-6"
          >
            <span className={cn(
              "inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold backdrop-blur-md shadow-lg",
              style.bg, style.text
            )}>
              {event.category}
            </span>
          </motion.div>

          {/* Action Buttons */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="absolute right-6 top-6 flex gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsLiked(!isLiked)}
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-2xl backdrop-blur-md transition-all shadow-lg",
                isLiked 
                  ? "bg-pink-500 text-white shadow-pink-500/40" 
                  : "bg-white/70 text-gray-600 hover:bg-white hover:text-pink-500"
              )}
            >
              <Heart className={cn("h-5 w-5", isLiked && "fill-current")} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-2xl backdrop-blur-md transition-all shadow-lg",
                isBookmarked 
                  ? "bg-purple-500 text-white shadow-purple-500/40" 
                  : "bg-white/70 text-gray-600 hover:bg-white hover:text-purple-500"
              )}
            >
              <Bookmark className={cn("h-5 w-5", isBookmarked && "fill-current")} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/70 text-gray-600 backdrop-blur-md transition-all shadow-lg hover:bg-white hover:text-cyan-500"
            >
              <Share2 className="h-5 w-5" />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Event Details */}
        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          {/* Main Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <h1 className="text-3xl font-extrabold text-foreground sm:text-4xl lg:text-5xl">
              {event.title}
            </h1>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              <motion.div 
                whileHover={{ y: -5, scale: 1.02 }}
                className="flex items-center gap-4 rounded-2xl glass-card p-5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-100 shadow-lg">
                  <Calendar className="h-7 w-7 text-pink-500" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Date</p>
                  <p className="font-bold text-foreground">{event.date}</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5, scale: 1.02 }}
                className="flex items-center gap-4 rounded-2xl glass-card p-5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 shadow-lg">
                  <Clock className="h-7 w-7 text-purple-500" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Time</p>
                  <p className="font-bold text-foreground">{event.time}</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5, scale: 1.02 }}
                className="flex items-center gap-4 rounded-2xl glass-card p-5"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 shadow-lg">
                  <MapPin className="h-7 w-7 text-cyan-500" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Location</p>
                  <p className="font-bold text-foreground line-clamp-1">{event.location}</p>
                </div>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-12"
            >
              <h2 className="text-2xl font-bold text-foreground">About this Event</h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                {event.fullDescription}
              </p>
            </motion.div>

            {/* Attendees Preview */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12 rounded-2xl glass-card p-7"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-100 shadow-lg">
                    <Users className="h-7 w-7 text-pink-500" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">127 people attending</p>
                    <p className="text-sm text-muted-foreground">Join the community</p>
                  </div>
                </div>
                <div className="flex -space-x-3">
                  {[...Array(4)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0, x: 20 }}
                      animate={{ scale: 1, x: 0 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                      className="h-11 w-11 rounded-full border-3 border-white bg-gradient-to-br from-pink-400 via-purple-400 to-cyan-400 shadow-lg"
                    />
                  ))}
                  <motion.div 
                    initial={{ scale: 0, x: 20 }}
                    animate={{ scale: 1, x: 0 }}
                    transition={{ delay: 1 }}
                    className="flex h-11 w-11 items-center justify-center rounded-full border-3 border-white bg-white/80 text-xs font-bold text-muted-foreground shadow-lg backdrop-blur-sm"
                  >
                    +123
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Sidebar */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24 rounded-3xl glass-strong p-8 shadow-2xl shadow-pink-500/10">
              <div className="mb-8 text-center">
                <p className="text-sm font-medium text-muted-foreground">Registration</p>
                <p className="mt-2 text-4xl font-extrabold text-gradient">Free</p>
              </div>

              {isRegistered ? (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center rounded-2xl bg-emerald-50/80 p-8 text-center backdrop-blur-sm"
                >
                  <motion.div 
                    className="flex h-18 w-18 items-center justify-center rounded-2xl bg-emerald-100 shadow-lg"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
                    transition={{ delay: 0.2 }}
                  >
                    <CheckCircle className="h-9 w-9 text-emerald-500" />
                  </motion.div>
                  <p className="mt-5 text-lg font-bold text-emerald-700">You&apos;re registered!</p>
                  <p className="mt-2 text-sm text-emerald-600">We&apos;ll send you a reminder</p>
                </motion.div>
              ) : (
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    size="lg" 
                    onClick={() => setIsRegistered(true)}
                    className="w-full h-16 rounded-2xl gradient-button text-lg font-bold text-white shadow-xl shadow-pink-500/30 transition-all hover:shadow-2xl hover:shadow-pink-500/40"
                  >
                    Register Now
                  </Button>
                </motion.div>
              )}

              <div className="mt-6 flex gap-3">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                  <Button 
                    variant="outline" 
                    className="w-full rounded-2xl glass-card border-white/40 font-semibold hover:bg-white/60"
                    onClick={() => setIsBookmarked(!isBookmarked)}
                  >
                    <Bookmark className={cn("mr-2 h-4 w-4", isBookmarked && "fill-current text-purple-500")} />
                    {isBookmarked ? "Saved" : "Save"}
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                  <Button 
                    variant="outline" 
                    className="w-full rounded-2xl glass-card border-white/40 font-semibold hover:bg-white/60"
                  >
                    <Share2 className="mr-2 h-4 w-4" />
                    Share
                  </Button>
                </motion.div>
              </div>

              <div className="mt-8 border-t border-white/30 pt-8">
                <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  Event Highlights
                </div>
                <ul className="mt-5 space-y-4">
                  {["Networking opportunities", "Expert speakers", "Free refreshments"].map((item, i) => (
                    <motion.li 
                      key={item} 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                      className="flex items-center gap-3 text-sm text-muted-foreground"
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100">
                        <CheckCircle className="h-4 w-4 text-emerald-500" />
                      </div>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
