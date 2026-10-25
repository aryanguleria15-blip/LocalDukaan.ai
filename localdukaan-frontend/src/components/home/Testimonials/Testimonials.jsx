import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import Container from "@/components/common/Container";

const TESTIMONIALS = [
  {
    name: "Ananya Rao",
    role: "Working professional, Bengaluru",
    quote:
      "I stopped thinking about groceries entirely. The AI reorders my usual list before I even notice I'm running low.",
    rating: 5,
  },
  {
    name: "Rohan Mehta",
    role: "Store owner, Fresh Mart",
    quote:
      "Since joining LocalDukaan, footfall from online orders alone has replaced what we used to get from three delivery apps combined.",
    rating: 5,
  },
  {
    name: "Ishita Kapoor",
    role: "New parent, Chandigarh",
    quote:
      "Medicine delivery in fifteen minutes has genuinely saved us on more than one late night. Can't imagine going back.",
    rating: 4,
  },
];

const avatarUrl = (name) =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=E8590C&color=fff&bold=true&font-size=0.38`;

const Testimonials = () => {
  return (
    <section className="bg-muted/40 py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Testimonials
          </span>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground">
            Loved by shoppers and shopkeepers alike
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.figure
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="interactive-lift flex flex-col rounded-3xl border border-border bg-card p-8 shadow-soft"
            >
              <Quote className="h-8 w-8 text-primary/25" />

              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground">
                "{testimonial.quote}"
              </blockquote>

              <div className="mt-6 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    className={
                      i < testimonial.rating
                        ? "fill-marigold-light text-marigold-light"
                        : "text-border"
                    }
                  />
                ))}
              </div>

              <figcaption className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                <img
                  src={avatarUrl(testimonial.name)}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-10 w-10 rounded-full"
                />
                <div>
                  <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;
