export type Event = {
  id: string
  title: string
  date: string
  time: string
  location: string
  description: string
  fullDescription: string
  category: "Tech" | "Sports" | "Cultural"
  image: string
}

export const events: Event[] = [
  {
    id: "1",
    title: "Tech Innovators Meetup",
    date: "April 15, 2026",
    time: "6:00 PM - 9:00 PM",
    location: "Regal Sqaure",
    description: "Join fellow tech enthusiasts for an evening of networking and innovation talks.",
    fullDescription: "Join fellow tech enthusiasts for an evening of networking, learning, and innovation. This meetup brings together developers, designers, and entrepreneurs to share ideas and collaborate on exciting projects. Featured speakers will discuss the latest trends in AI, web development, and startup culture. Light refreshments will be provided, and there will be plenty of time for networking with like-minded professionals.",
    category: "Tech",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop"
  },
  {
    id: "2",
    title: "Community Soccer Tournament",
    date: "April 20, 2026",
    time: "10:00 AM - 4:00 PM",
    location: "JRD Sports Complex",
    description: "Annual soccer tournament bringing together teams from across the community.",
    fullDescription: "Get ready for an exciting day of soccer action at our annual community tournament! Teams from all skill levels are welcome to participate. The tournament features multiple divisions to ensure competitive and fun matches for everyone. Prizes will be awarded to the top teams in each division. Food vendors will be on-site, and spectators are welcome to come cheer on their favorite teams. Registration includes team jerseys and participation medals.",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=600&fit=crop"
  },
  {
    id: "3",
    title: "Spring Cultural Festival",
    date: "April 25, 2026",
    time: "12:00 PM - 8:00 PM",
    location: "Regal Ground",
    description: "Celebrate diverse cultures with music, dance, food, and art from around the world.",
    fullDescription: "Experience the rich tapestry of cultures in our community at the annual Spring Cultural Festival! This vibrant celebration features live performances from traditional dance groups, musicians from various cultural backgrounds, and an array of authentic cuisine from around the world. Browse artisan crafts, participate in cultural workshops, and enjoy family-friendly activities throughout the day. The festival concludes with a spectacular multicultural performance on the main stage.",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=600&fit=crop"
  },
  {
    id: "4",
    title: "AI Workshop: Building Smart Apps",
    date: "May 2, 2026",
    time: "2:00 PM - 6:00 PM",
    location: "Vizztal Academy,Kadma",
    description: "Hands-on workshop on integrating AI capabilities into your applications.",
    fullDescription: "Dive deep into the world of artificial intelligence in this hands-on workshop designed for developers and tech enthusiasts. Learn how to integrate cutting-edge AI models into your applications, from natural language processing to computer vision. Our expert instructors will guide you through practical exercises and real-world examples. Bring your laptop and leave with working AI-powered demos you built yourself. Prerequisites: Basic programming knowledge recommended.",
    category: "Tech",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop"
  },
  {
    id: "5",
    title: "Marathon Training Session",
    date: "May 8, 2026",
    time: "7:00 AM - 9:00 AM",
    location: "Bistupur",
    description: "Professional coaching session for runners preparing for upcoming marathons.",
    fullDescription: "Whether you are training for your first 5K or preparing for a full marathon, this coaching session is designed to help you reach your goals. Our certified running coaches will cover proper form, pacing strategies, nutrition tips, and injury prevention. The session includes a group warm-up, technique drills, and a training run suitable for all levels. Meet fellow runners and join our supportive community of endurance athletes. Water and energy snacks provided.",
    category: "Sports",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&h=600&fit=crop"
  },
  {
    id: "6",
    title: "Art in the Park Exhibition",
    date: "May 15, 2026",
    time: "11:00 AM - 6:00 PM",
    location: "Jubliee Park",
    description: "Outdoor art exhibition featuring works from local artists and live demonstrations.",
    fullDescription: "Discover the incredible artistic talent in our community at this beautiful outdoor exhibition. Stroll through the park and admire paintings, sculptures, photography, and mixed media works from over 50 local artists. Watch live art demonstrations throughout the day and participate in interactive art activities suitable for all ages. Artists will be available to discuss their work and techniques. A portion of all art sales supports local arts education programs.",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&h=600&fit=crop"
  }
]

export function getEventById(id: string): Event | undefined {
  return events.find((event) => event.id === id)
}

export function getEventsByCategory(category: string): Event[] {
  if (category === "All") return events
  return events.filter((event) => event.category === category)
}

export function searchEvents(query: string, category: string): Event[] {
  const filtered = category === "All" ? events : events.filter((e) => e.category === category)
  if (!query) return filtered
  const lowerQuery = query.toLowerCase()
  return filtered.filter(
    (event) =>
      event.title.toLowerCase().includes(lowerQuery) ||
      event.description.toLowerCase().includes(lowerQuery) ||
      event.location.toLowerCase().includes(lowerQuery)
  )
}
