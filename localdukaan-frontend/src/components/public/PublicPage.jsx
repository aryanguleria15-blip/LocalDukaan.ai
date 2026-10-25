import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "@/components/common/Container";
import { Button } from "@/components/ui/button";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
});

const PublicPage = ({ eyebrow, title, highlight, description, icon: Icon, stats, sections, cta }) => {
  return (
    <>
      <section className="relative overflow-hidden bg-background bg-gradient-warm-surface py-24 sm:py-32">
        <div className="pointer-events-none absolute -left-28 top-8 h-80 w-80 rounded-full bg-marigold/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-violet/15 blur-3xl" />
        <Container className="relative grid items-center gap-12 lg:grid-cols-[1fr_0.72fr]">
          <motion.div {...fadeUp()} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-sm font-semibold text-primary shadow-soft backdrop-blur-sm">
              <Icon size={16} /> {eyebrow}
            </span>
            <h1 className="mt-7 font-display text-5xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-6xl">
              {title} <span className="text-gradient-marigold">{highlight}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{description}</p>
          </motion.div>

          <motion.div {...fadeUp(0.12)} className="glass relative overflow-hidden rounded-[32px] p-6 shadow-lifted sm:p-8">
            <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-gradient-ai opacity-20 blur-2xl" />
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-ai text-white shadow-glow-violet">
              <Icon size={26} />
            </div>
            <div className="relative mt-8 grid grid-cols-3 gap-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-border bg-card/70 p-4 text-center backdrop-blur-sm">
                  <p className="font-display text-2xl font-medium text-foreground">{stat.value}</p>
                  <p className="mt-1 text-xs leading-4 text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {sections.map((section, sectionIndex) => (
        <section key={section.title} className={sectionIndex % 2 ? "bg-muted/45 py-20 sm:py-28" : "py-20 sm:py-28"}>
          <Container>
            <motion.div {...fadeUp()} className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">{section.kicker}</p>
              <h2 className="mt-4 font-display text-4xl font-medium text-foreground sm:text-5xl">{section.title}</h2>
              <p className="mt-5 text-lg leading-8 text-muted-foreground">{section.description}</p>
            </motion.div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {section.cards.map((card, cardIndex) => {
                const CardIcon = card.icon || CheckCircle2;
                return (
                  <motion.article
                    key={card.title}
                    {...fadeUp(cardIndex * 0.08)}
                    className="interactive-lift rounded-[26px] border border-border bg-card/80 p-7 shadow-soft backdrop-blur-sm"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <CardIcon size={20} />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-medium text-foreground">{card.title}</h3>
                    <p className="mt-3 leading-7 text-muted-foreground">{card.description}</p>
                    {card.meta && <p className="mt-5 text-sm font-semibold text-primary">{card.meta}</p>}
                  </motion.article>
                );
              })}
            </div>
          </Container>
        </section>
      ))}

      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-x-0 top-1/2 h-72 -translate-y-1/2 bg-gradient-ai opacity-[0.08] blur-3xl" />
        <Container className="relative">
          <motion.div {...fadeUp()} className="overflow-hidden rounded-[32px] bg-gradient-ai px-7 py-12 text-center text-white shadow-glow-violet sm:px-14 sm:py-16">
            <h2 className="font-display text-4xl font-medium sm:text-5xl">{cta.title}</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/85">{cta.description}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="rounded-xl bg-white px-7 py-6 font-semibold text-ink shadow-card hover:bg-white/90 cursor-pointer">
                <Link to={cta.primaryTo}>
                  {cta.primaryLabel} <ArrowRight size={18} />
                </Link>
              </Button>
              {cta.secondaryLabel && (
                <Button asChild size="lg" className="rounded-xl border border-white/35 bg-white/10 px-7 py-6 font-semibold text-white hover:bg-white/20 cursor-pointer">
                  <Link to={cta.secondaryTo}>
                    {cta.secondaryLabel}
                  </Link>
                </Button>
              )}
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  );
};

export default PublicPage;
