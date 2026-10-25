import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How can I become a seller on LocalDukaan.ai?",
    answer:
      "Simply contact our team or click on 'Become a Partner'. We'll guide you through the onboarding process and help you set up your digital store.",
  },
  {
    question: "How long does delivery usually take?",
    answer:
      "Most deliveries are completed within 30–60 minutes depending on your location and the selected store.",
  },
  {
    question: "Can I track my order in real time?",
    answer:
      "Yes. Once your order is confirmed, you'll receive live order tracking along with delivery status updates.",
  },
  {
    question: "Are my online payments secure?",
    answer:
      "Absolutely. All transactions are encrypted and processed using trusted payment gateways to ensure complete security.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can contact us via phone, email, or by submitting the contact form. Our AI assistant is available 24/7 for instant help.",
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

const FAQ = () => {
  return (
    <section className="relative overflow-hidden py-28">

      <div className="mx-auto max-w-5xl px-6">

        <motion.div
          {...fadeUp()}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            Frequently Asked Questions
          </span>

          <h2 className="mt-6 font-display text-4xl font-medium lg:text-5xl">
            Got Questions?
            <span className="text-gradient-marigold">
              {" "}We've Got Answers
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Here are some of the most common questions about
            LocalDukaan.ai and our services.
          </p>
        </motion.div>

        <motion.div
          {...fadeUp(0.15)}
          className="rounded-[32px] border border-border bg-card/70 p-3 shadow-lifted backdrop-blur-sm"
        >
          <Accordion
            type="single"
            collapsible
            className="w-full"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b last:border-none"
              >
                <AccordionTrigger className="px-6 py-6 text-left font-display text-lg font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>

                <AccordionContent className="px-6 pb-6 text-base leading-7 text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

      </div>

    </section>
  );
};

export default FAQ;