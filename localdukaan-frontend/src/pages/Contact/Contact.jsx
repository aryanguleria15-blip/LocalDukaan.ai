import Hero from "@/components/contact/Hero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import FAQ from "@/components/contact/FAQ";
import Map from "@/components/contact/Map";
import Social from "@/components/contact/Social";
import CTA from "@/components/contact/CTA";

const Contact = () => {
  return (
    <>
      <Hero />
      <ContactInfo />
      <ContactForm />
      <Map />
      <FAQ />
      <Social />
      <CTA />
    </>
  );
};

export default Contact;