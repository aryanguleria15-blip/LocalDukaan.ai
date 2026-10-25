import CTA from "@/components/about/CTA";
import Hero from "@/components/about/Hero";
import MissionVision from "@/components/about/MissionVision";
import Stats from "@/components/about/Stats";
import Story from "@/components/about/Story";
import Values from "@/components/about/Values";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Timeline from "@/components/about/Timeline";

const About = () => {
  return (
    <>
      <Hero />
      <Story />
      <MissionVision/>
      <Stats/>
      <WhyChooseUs/>
      <Timeline/>
      <Values/>
      <CTA/>

    </>
  );
};

export default About;
