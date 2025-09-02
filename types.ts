export interface Feature {
  title: string;
  description: string;
  icon: string;
  number: string;
  image: string;
}

// Fix: Define and export the Testimonial interface to resolve an import error in TestimonialsSection.tsx.
export interface Testimonial {
  quote: string;
  author: string;
  title: string;
  avatar: string;
}
