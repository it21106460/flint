import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee";

const testimonials = [
  {
    author: {
      name: "James Mitchell",
      handle: "Workshop Owner",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    text: "Flint equipment has transformed our operations. The compressor and washer are built to last. Excellent after-sales support.",
  },
  {
    author: {
      name: "Sarah Chen",
      handle: "Homeowner",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    },
    text: "Purchased the water pump for our farm. Reliable, efficient, and the team was incredibly helpful with installation advice.",
  },
  {
    author: {
      name: "David Okonkwo",
      handle: "Industrial Contractor",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
    text: "Quality tools at fair prices. We've been buying from Flint for three years and have never been disappointed.",
  },
  {
    author: {
      name: "Maria Santos",
      handle: "Facility Manager",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    },
    text: "The high-pressure washer performs beyond expectations. Flint's spare parts availability makes maintenance hassle-free.",
  },
  {
    author: {
      name: "Robert Kim",
      handle: "Equipment Specialist",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    },
    text: "Professional-grade equipment at competitive prices. The support team knows their products inside out.",
  },
];

const ReviewsSection = () => {
  return (
    <div id="reviews">
      <TestimonialsSection
        title="What Our Customers Say"
        description="Trusted by professionals and homeowners alike for quality equipment and reliable service."
        testimonials={testimonials}
        className="bg-secondary"
        gradientFrom="from-secondary"
      />
    </div>
  );
};

export default ReviewsSection;
