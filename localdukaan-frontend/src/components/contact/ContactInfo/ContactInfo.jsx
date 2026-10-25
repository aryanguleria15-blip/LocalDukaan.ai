import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock3,
} from "lucide-react";

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 98765 43210",
    subtitle: "Mon - Sat, 9:00 AM - 7:00 PM",
    href: "tel:+919876543210",
    tone:
      "bg-[color-mix(in_oklab,var(--jade)_16%,transparent)] text-jade",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: "support@localdukaan.ai",
    subtitle: "We'll reply within 30 minutes",
    href: "mailto:support@localdukaan.ai",
    tone:
      "bg-[color-mix(in_oklab,var(--violet)_14%,transparent)] text-violet",
  },
  {
    icon: MapPin,
    title: "Office",
    value: "Chandigarh, India",
    subtitle: "Visit us during working hours",
    href: "#",
    tone:
      "bg-[color-mix(in_oklab,var(--marigold)_14%,transparent)] text-marigold",
  },
  {
    icon: Clock3,
    title: "Working Hours",
    value: "24/7 AI Support",
    subtitle: "Human Support: 9 AM - 7 PM",
    href: "#",
    tone:
      "bg-[color-mix(in_oklab,var(--primary)_14%,transparent)] text-primary",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: {
    duration: 0.6,
    delay,
    ease: [0.16, 1, 0.3, 1],
  },
});

const ContactInfo = () => {
  return (
    <section className="relative py-24">

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          {...fadeUp()}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            Contact Information
          </span>

          <h2 className="mt-6 font-display text-4xl font-medium lg:text-5xl">
            We're Always
            <span className="text-gradient-marigold"> Here to Help</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Reach out through your preferred channel. Our team is committed
            to providing quick responses and exceptional support.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {contactCards.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.a
                key={item.title}
                href={item.href}
                {...fadeUp(index * 0.08)}
                className="interactive-lift group rounded-3xl border border-border bg-card/70 p-7 backdrop-blur-sm shadow-soft transition-all duration-300 hover:shadow-lifted"
              >

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${item.tone}`}
                >
                  <Icon size={26} />
                </div>

                <h3 className="mt-6 font-display text-xl font-medium">
                  {item.title}
                </h3>

                <p className="mt-3 font-semibold text-foreground break-all">
                  {item.value}
                </p>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.subtitle}
                </p>

              </motion.a>

            );

          })}

        </div>

      </div>

    </section>
  );
};

export default ContactInfo;