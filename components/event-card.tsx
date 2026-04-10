"use client"

import Link from "next/link"
import Image from "next/image"
import { Calendar, MapPin, Bookmark, Heart } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import type { Event } from "@/lib/events-data"
import { cn } from "@/lib/utils"

const categoryStyles: Record<Event["category"], { bg: string; text: string; icon: string }> = {
  Tech: { bg: "bg-purple-100/80", text: "text-purple-600", icon: "bg-purple-200" },
  Sports: { bg: "bg-cyan-100/80", text: "text-cyan-600", icon: "bg-cyan-200" },
  Cultural: { bg: "bg-amber-100/80", text: "text-amber-600", icon: "bg-amber-200" },
}

export function EventCard({ event, index = 0 }: { event: Event; index?: number }) {
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const style = categoryStyles[event.category]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <motion.div 
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="group relative overflow-hidden rounded-3xl glass-card"
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-cyan-500/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
        
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover transition-all duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          
          {/* Category Badge */}
          <div className="absolute left-4 top-4">
            <motion.span
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className={cn(
                "inline-flex items-center rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md shadow-lg",
                style.bg, style.text
              )}
            >
              {event.category}
            </motion.span>
          </div>

          {/* Action Buttons */}
          <div className="absolute right-4 top-4 flex gap-2">
            <motion.button
              onClick={(e) => {
                e.preventDefault()
                setIsLiked(!isLiked)
              }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all shadow-lg",
                isLiked 
                  ? "bg-pink-500 text-white shadow-pink-500/40" 
                  : "bg-white/70 text-gray-600 hover:bg-white hover:text-pink-500"
              )}
            >
              <Heart className={cn("h-4.5 w-4.5", isLiked && "fill-current")} />
            </motion.button>
            <motion.button
              onClick={(e) => {
                e.preventDefault()
                setIsBookmarked(!isBookmarked)
              }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all shadow-lg",
                isBookmarked 
                  ? "bg-purple-500 text-white shadow-purple-500/40" 
                  : "bg-white/70 text-gray-600 hover:bg-white hover:text-purple-500"
              )}
            >
              <Bookmark className={cn("h-4.5 w-4.5", isBookmarked && "fill-current")} />
            </motion.button>
          </div>
        </div>

        <div className="p-6">
          <h3 className="mb-4 text-lg font-bold text-foreground line-clamp-1 transition-colors group-hover:text-gradient">
            {event.title}
          </h3>
          
          <div className="mb-5 flex flex-col gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink-100/80">
                <Calendar className="h-4 w-4 text-pink-500" />
              </div>
              <span className="font-medium">{event.date}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-100/80">
                <MapPin className="h-4 w-4 text-cyan-500" />
              </div>
              <span className="line-clamp-1">{event.location}</span>
            </div>
          </div>

          <p className="mb-6 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {event.description}
          </p>

          <Link href={`/events/${event.id}`}>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button 
                variant="outline" 
                className="w-full rounded-2xl border-white/40 bg-white/40 font-semibold text-foreground backdrop-blur-sm transition-all hover:bg-white/60 hover:shadow-lg hover:shadow-pink-500/10"
              >
                View Details
              </Button>
            </motion.div>
          </Link>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function EventCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl glass-card">
      <div className="aspect-[16/10] animate-pulse bg-gradient-to-br from-pink-100/50 to-purple-100/50" />
      <div className="p-6">
        <div className="mb-4 h-6 w-3/4 animate-pulse rounded-xl bg-pink-100/50" />
        <div className="mb-3 h-9 w-1/2 animate-pulse rounded-xl bg-purple-100/50" />
        <div className="mb-5 h-9 w-2/3 animate-pulse rounded-xl bg-cyan-100/50" />
        <div className="mb-6 h-12 w-full animate-pulse rounded-xl bg-pink-100/50" />
        <div className="h-11 w-full animate-pulse rounded-2xl bg-purple-100/50" />
      </div>
    </div>
  )
}
