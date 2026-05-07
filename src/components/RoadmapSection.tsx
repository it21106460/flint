import { Calendar, Code, Clock, FileText, User } from "lucide-react";

import RadialOrbitalTimeline, {
  type TimelineItem,
} from "@/components/ui/radial-orbital-timeline";

const timelineData: TimelineItem[] = [
  {
    id: 1,
    title: "Innovation",
    date: "Innovation",
    content: "We keep improving—new ideas, better engineering, smarter solutions.",
    category: "Innovation",
    icon: Calendar,
    relatedIds: [2],
    status: "completed",
    energy: 100,
  },
  {
    id: 2,
    title: "Trust",
    date: "Trust",
    content: "Reliable products, clear communication, and consistent support.",
    category: "Trust",
    icon: FileText,
    relatedIds: [1, 3],
    status: "completed",
    energy: 90,
  },
  {
    id: 3,
    title: "Union",
    date: "Union",
    content: "Stronger together—partnerships with customers, suppliers, and our team.",
    category: "Union",
    icon: Code,
    relatedIds: [2, 4],
    status: "in-progress",
    energy: 60,
  },
  {
    id: 4,
    title: "Passion",
    date: "Passion",
    content: "Driven by craft, pride in quality, and love for solving problems.",
    category: "Passion",
    icon: User,
    relatedIds: [3, 5],
    status: "pending",
    energy: 30,
  },
  {
    id: 5,
    title: "Care",
    date: "Care",
    content: "We listen, we help, and we stand by you after the purchase.",
    category: "Care",
    icon: Clock,
    relatedIds: [4],
    status: "pending",
    energy: 10,
  },
];

export default function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="relative w-full overflow-hidden bg-black py-24"
    >
      <div className="container mx-auto px-4">
        <h2 className="text-center font-heading text-3xl font-bold uppercase text-white md:text-4xl">
          OUR FLINT DNA
        </h2>
        <p className="mt-2 text-center text-white/60 max-w-2xl mx-auto">
          Professionals choose FLINT. Discover our values, history and how we are focused on innovation and technology in order to deliver the best performance products.
        </p>
      </div>

      <div className="mt-12 px-4">
        <div className="mx-auto w-full max-w-6xl">
          <div className="relative w-full h-[720px] md:h-[820px] rounded-2xl border border-white/10 overflow-hidden">
            <RadialOrbitalTimeline
              timelineData={timelineData}
              className="h-full min-h-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

