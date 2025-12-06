import { testimonials } from "../lib/utils/data";
import { InfiniteMovingCards } from "../ui/testimonials/testimonial-cards";

export default function TestimonialsPage() {
  return (
    <>
      <InfiniteMovingCards items={testimonials} />
    </>
  );
}
