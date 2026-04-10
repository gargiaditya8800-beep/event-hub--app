
"use client"

import Link from "next/link"
import { ArrowRight, Calendar, MapPin, Users, Zap, Shield, Globe, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { EventCard } from "@/components/event-card"
import { events } from "@/lib/events-data"

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
}

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const features = [
  {
    icon: Calendar,
    title: "Discover Events",
    description: "Browse curated events happening in your community, from tech meetups to cultural festivals.",
    gradient: "from-pink-400 to-rose-400",
    iconBg: "bg-pink-100",
    iconColor: "text-pink-500",
  },
  {
    icon: Users,
    title: "Connect & Network",
    description: "Meet like-minded people, expand your professional network, and build lasting relationships.",
    gradient: "from-purple-400 to-violet-400",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-500",
  },
  {
    icon: MapPin,
    title: "Local Venues",
    description: "Find events at venues near you. Never miss what&apos;s happening in your neighborhood.",
    gradient: "from-cyan-400 to-teal-400",
    iconBg: "bg-cyan-100",
    iconColor: "text-cyan-500",
  },
]

const stats = [
  { value: "10K+", label: "Events Hosted", color: "text-pink-500" },
  { value: "50K+", label: "Community Members", color: "text-purple-500" },
  { value: "200+", label: "Cities", color: "text-cyan-500" },
  { value: "98%", label: "Satisfaction Rate", color: "text-amber-500" },
]

export default function HomePage() {
  const featuredEvents = events.slice(0, 3)

  return (
    <div className="min-h-screen gradient-pastel-animated relative overflow-hidden">
      {/* Floating Background Blobs */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          className="blob absolute -left-32 -top-32 h-96 w-96 bg-pink-300/40 blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="blob-2 absolute -right-32 top-1/4 h-80 w-80 bg-purple-300/40 blur-3xl"
          animate={{
            x: [0, -40, 0],
            y: [0, 50, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="blob absolute left-1/3 top-2/3 h-72 w-72 bg-cyan-300/40 blur-3xl"
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
        <motion.div
          className="blob-2 absolute -bottom-32 right-1/4 h-96 w-96 bg-amber-200/30 blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, -50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <motion.div
            initial="initial"
            animate="animate"
            variants={stagger}
            className="mx-auto max-w-4xl text-center"
          >
            <motion.div
              variants={fadeInUp}
              className="mb-8 inline-flex items-center gap-2 rounded-full glass-card px-5 py-2.5 text-sm font-semibold text-foreground"
            >
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="h-4 w-4 text-amber-500" />
              </motion.div>
              The #1 Community Events Platform
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              <span className="text-foreground">Discover Local</span>
              <br />
              <span className="text-gradient">Events Near You</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mt-8 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl lg:text-2xl"
            >
              Find and join amazing events happening around you. Connect with your community through tech meetups, sports activities, and cultural celebrations.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link href="/events">
                <motion.div
                  whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(236, 72, 153, 0.5)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" className="h-14 gap-3 rounded-2xl gradient-button px-10 text-base font-semibold text-white shadow-xl shadow-pink-500/30">
                    Explore Events
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </motion.div>
              </Link>
              <Link href="/add-event">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" variant="outline" className="h-14 rounded-2xl glass-card border-white/40 px-10 text-base font-semibold text-foreground hover:bg-white/60">
                    Create an Event
                  </Button>
                </motion.div>
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              variants={fadeInUp}
              className="mt-20 flex flex-wrap items-center justify-center gap-10 text-sm"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100">
                  <Shield className="h-4.5 w-4.5 text-emerald-500" />
                </div>
                <span className="font-medium text-muted-foreground">Verified Events</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100">
                  <Globe className="h-4.5 w-4.5 text-purple-500" />
                </div>
                <span className="font-medium text-muted-foreground">200+ Cities</span>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink-100">
                  <Users className="h-4.5 w-4.5 text-pink-500" />
                </div>
                <span className="font-medium text-muted-foreground">50K+ Members</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl glass-strong p-10"
          >
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className={`text-4xl font-extrabold ${stat.color} sm:text-5xl`}>{stat.value}</div>
                  <div className="mt-2 text-sm font-medium text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl lg:text-5xl">
              Everything you need to <span className="text-gradient">connect</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              EventHub brings together the tools you need to discover, create, and manage community events.
            </p>
          </motion.div>

          <div className="mt-20 grid gap-8 sm:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative rounded-3xl glass-card p-8 transition-all hover:shadow-2xl hover:shadow-pink-500/10"
              >
                {/* Glow effect */}
                <div className={`absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br ${feature.gradient} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20`} />

                <motion.div
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  className={`mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl ${feature.iconBg} shadow-lg`}
                >
                  <feature.icon className={`h-8 w-8 ${feature.iconColor}`} />
                </motion.div>
                <h3 className="text-xl font-bold text-foreground">{feature.title}</h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"
          >
            <div>
              <h2 className="text-3xl font-extrabold text-foreground sm:text-4xl">Featured Events</h2>
              <p className="mt-3 text-lg text-muted-foreground">Handpicked events happening soon in your community</p>
            </div>
            <Link href="/events">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" className="gap-2 rounded-2xl glass-card border-white/40 font-semibold text-foreground hover:bg-white/60">
                  View All Events
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredEvents.map((event, index) => (
              <EventCard key={event.id} event={event} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2.5rem] gradient-button p-14 text-center shadow-2xl shadow-pink-500/30 sm:p-20"
          >
            {/* Floating decorative elements */}
            <motion.div
              className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/20 blur-2xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white/20 blur-2xl"
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            />

            <div className="relative">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20 backdrop-blur-sm"
              >
                <Zap className="h-10 w-10 text-white" />
              </motion.div>
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
                Ready to Host Your Own Event?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">
                Share your passion with the community. Create and publish your event in minutes with our easy-to-use platform.
              </p>
              <Link href="/add-event">
                <motion.div
                  whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-10 inline-block"
                >
                  <Button size="lg" className="h-14 rounded-2xl bg-white px-10 text-base font-semibold text-pink-600 shadow-xl hover:bg-white/90">
                    Create Your Event
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl glass-card p-8">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl gradient-button shadow-lg shadow-pink-500/30">
                  <Calendar className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold">
                  <span className="text-gradient">Event</span>
                  <span className="text-foreground">Hub</span>
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} EventHub. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
