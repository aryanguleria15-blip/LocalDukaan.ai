import { BriefcaseBusiness, BookOpen, CheckCircle2, CircleHelp, FileText, Handshake, Headphones, Newspaper, ShieldCheck, Sparkles, Store, Users } from "lucide-react";

const card = (title, description, icon, meta) => ({ title, description, icon, meta });

export const publicPages = {
  faq: {
    eyebrow: "Answers, clearly explained", title: "Frequently asked", highlight: "questions", icon: CircleHelp,
    description: "Straightforward guidance for customers, local stores, and anyone getting more from LocalDukaan.ai.",
    stats: [{ value: "24/7", label: "AI assistance" }, { value: "8", label: "helpful topics" }, { value: "1 day", label: "support response" }],
    sections: [
      { kicker: "Getting started", title: "Shop local with confidence", description: "Everything you need to discover stores, place an order, and stay informed from checkout to delivery.", cards: [
        card("Finding nearby stores", "Browse categories or search for what you need. Store availability and delivery areas are shown before you order.", Store),
        card("Placing an order", "Add products to your cart, review your address and payment preference, then confirm your order in a few secure steps.", CheckCircle2),
        card("Tracking delivery", "Open My Orders after confirmation to view the latest order status and delivery progress.", Sparkles),
      ] },
      { kicker: "For sellers", title: "Grow your neighbourhood business", description: "Our seller tools are built to make the digital side of local commerce easier to manage.", cards: [
        card("Join the marketplace", "Share your business details and our onboarding team will help you prepare your storefront.", Handshake, "Start with a quick conversation"),
        card("Manage your catalogue", "Keep products, prices and availability accurate so customers can order with confidence.", BookOpen),
        card("Get practical support", "Reach our seller team whenever you need help with your account or customer orders.", Headphones),
      ] },
    ], cta: { title: "Still need a hand?", description: "Our support team is ready to help you find the right next step.", primaryLabel: "Contact support", primaryTo: "/support", secondaryLabel: "Visit Help Center", secondaryTo: "/help-center" },
  },
  privacy: {
    eyebrow: "Your information, respected", title: "Privacy built on", highlight: "trust", icon: ShieldCheck,
    description: "A clear overview of how LocalDukaan.ai handles the information needed to power a dependable local shopping experience.",
    stats: [{ value: "Clear", label: "data choices" }, { value: "Secure", label: "account access" }, { value: "Local", label: "commerce focus" }],
    sections: [
      { kicker: "What we collect", title: "Only what helps us serve you", description: "We use account, order and delivery information to make your purchases and support requests work smoothly.", cards: [
        card("Account details", "Your name, phone number and email help us identify your account and communicate about important activity.", Users),
        card("Order information", "Items, delivery preferences and payment status let us process purchases and resolve order questions.", FileText),
        card("Service improvements", "Aggregated usage signals help us make search, recommendations and store discovery more useful.", Sparkles),
      ] },
      { kicker: "Your control", title: "Simple, meaningful choices", description: "You can review account details, ask questions about your information and contact us when something needs attention.", cards: [
        card("Account updates", "Keep your profile and delivery details current from your account area.", CheckCircle2),
        card("Privacy questions", "Ask our team how information is used or request help with your account.", Headphones),
        card("Responsible sharing", "We share necessary details with stores and delivery partners only to fulfil the service you request.", Handshake),
      ] },
    ], cta: { title: "Have a privacy question?", description: "We believe clear answers are part of earning your trust.", primaryLabel: "Contact our team", primaryTo: "/contact", secondaryLabel: "Read our terms", secondaryTo: "/terms" },
  },
  terms: {
    eyebrow: "Clear expectations", title: "Terms for better", highlight: "local commerce", icon: FileText,
    description: "These practical terms explain how customers, sellers and LocalDukaan.ai work together to keep every order dependable.",
    stats: [{ value: "Fair", label: "marketplace use" }, { value: "Clear", label: "order updates" }, { value: "Shared", label: "responsibility" }],
    sections: [
      { kicker: "Using the platform", title: "A marketplace for real communities", description: "LocalDukaan.ai helps customers discover local sellers and helps sellers provide a better digital experience.", cards: [
        card("Accurate accounts", "Keep your registration information correct and protect access to your account.", Users),
        card("Respectful use", "Use the platform lawfully and treat local sellers, delivery partners and support teams with respect.", CheckCircle2),
        card("Store information", "Prices, stock and fulfilment times are maintained by participating stores and may change before checkout.", Store),
      ] },
      { kicker: "Orders and support", title: "Reliable steps from cart to doorstep", description: "We make order status visible and help resolve issues with practical, timely support.", cards: [
        card("Order confirmation", "An order is submitted after checkout and is confirmed as the store prepares it for fulfilment.", FileText),
        card("Changes and cancellations", "Contact support promptly if you need help before a store has started preparing your order.", Headphones),
        card("Marketplace care", "We investigate service concerns fairly and work with the relevant store or delivery partner to find a resolution.", ShieldCheck),
      ] },
    ], cta: { title: "Questions about these terms?", description: "Our team can help clarify how the marketplace works.", primaryLabel: "Get support", primaryTo: "/support", secondaryLabel: "Privacy Policy", secondaryTo: "/privacy" },
  },
  careers: {
    eyebrow: "Build with purpose", title: "Make local commerce", highlight: "better", icon: BriefcaseBusiness,
    description: "Join a team building thoughtful tools that help neighbourhood businesses thrive in a digital-first world.",
    stats: [{ value: "Hybrid", label: "ways of working" }, { value: "India", label: "local impact" }, { value: "People", label: "first culture" }],
    sections: [
      { kicker: "Why LocalDukaan.ai", title: "Work that stays close to people", description: "Every product decision has a visible impact on shoppers, shop owners and communities.", cards: [
        card("Meaningful problems", "Solve real challenges in discovery, fulfilment and digital access for local businesses.", Sparkles),
        card("Collaborative teams", "Work across design, engineering, operations and partnerships with direct, respectful communication.", Users),
        card("Room to grow", "Take ownership, learn quickly and build a career alongside a growing product.", BookOpen),
      ] },
      { kicker: "Open conversations", title: "Find the role that fits", description: "We are always glad to meet thoughtful people interested in product, engineering, operations and local-marketplace growth.", cards: [
        card("Product & design", "Shape intuitive experiences that make local shopping feel simple and reliable.", Sparkles, "Customer-first thinking"),
        card("Engineering", "Build resilient web experiences and systems that power everyday commerce.", FileText, "Practical craft"),
        card("Operations & partnerships", "Help sellers succeed and ensure each community receives dependable service.", Handshake, "Local impact"),
      ] },
    ], cta: { title: "Interested in building with us?", description: "Tell us what you care about and how you would like to contribute.", primaryLabel: "Contact careers", primaryTo: "/contact", secondaryLabel: "Explore our story", secondaryTo: "/about" },
  },
  becomeSeller: {
    eyebrow: "For local businesses", title: "Bring your store", highlight: "online", icon: Store,
    description: "Meet nearby customers where they already shop, with practical onboarding and a storefront built for local commerce.",
    stats: [{ value: "Simple", label: "onboarding" }, { value: "Local", label: "customer reach" }, { value: "Human", label: "seller support" }],
    sections: [
      { kicker: "How it works", title: "A clear path to your digital storefront", description: "We make setup approachable so you can stay focused on the customers and products you know best.", cards: [
        card("Share your details", "Tell us about your store, product range and service area so we can understand your business.", FileText),
        card("Set up together", "Our team helps you prepare your catalogue, operating hours and fulfilment preferences.", Handshake),
        card("Start serving", "Once your storefront is ready, nearby customers can discover and order from your business.", Sparkles),
      ] },
      { kicker: "Built for sellers", title: "Tools that respect your time", description: "LocalDukaan.ai is designed around the practical needs of independent stores.", cards: [
        card("Better discovery", "Help customers find your business through categories, search and local recommendations.", Store),
        card("Order visibility", "Stay informed as orders arrive and move through preparation and delivery.", CheckCircle2),
        card("Dedicated help", "Get thoughtful support when you need a hand with setup, orders or account questions.", Headphones),
      ] },
    ], cta: { title: "Ready to grow locally?", description: "Start selling to thousands of local customers in your neighborhood today.", primaryLabel: "Register Store Now", primaryTo: "/register?role=seller", secondaryLabel: "Explore stores", secondaryTo: "/stores" },
  },
  helpCenter: {
    eyebrow: "Guidance when you need it", title: "Your LocalDukaan", highlight: "Help Center", icon: BookOpen,
    description: "Browse practical guidance for shopping, orders, account access and getting the most from your local marketplace.",
    stats: [{ value: "Fast", label: "self-service help" }, { value: "Simple", label: "step-by-step guides" }, { value: "Helpful", label: "human backup" }],
    sections: [
      { kicker: "Popular guides", title: "Start with what matters most", description: "Quick explanations for the moments that most often need a little clarity.", cards: [
        card("Orders & delivery", "Learn how order confirmation, preparation and tracking work across local stores.", Store),
        card("Payments & checkout", "Understand checkout details, payment status and what to do if something looks unexpected.", ShieldCheck),
        card("Your account", "Update contact details, delivery preferences and other account information with confidence.", Users),
      ] },
      { kicker: "Need something specific?", title: "Support that meets you where you are", description: "If a guide does not answer your question, our support team is ready to help.", cards: [
        card("Search common answers", "Explore our FAQ for clear responses to frequent customer and seller questions.", CircleHelp),
        card("Get order help", "Share the relevant order details so our team can investigate quickly.", FileText),
        card("Talk to support", "Reach a real person for help with account, order or seller questions.", Headphones),
      ] },
    ], cta: { title: "Couldn’t find your answer?", description: "Our support team is one message away.", primaryLabel: "Contact support", primaryTo: "/support", secondaryLabel: "Read FAQs", secondaryTo: "/faq" },
  },
  support: {
    eyebrow: "Here to help", title: "Support for every", highlight: "next step", icon: Headphones,
    description: "Whether you are tracking an order, managing a store or setting up your account, we will help you move forward.",
    stats: [{ value: "24/7", label: "AI guidance" }, { value: "1 day", label: "support response" }, { value: "All", label: "customer types" }],
    sections: [
      { kicker: "Choose your path", title: "The right help, faster", description: "Start with the route closest to your question so we can give you a useful answer without delay.", cards: [
        card("Customer support", "Get help with orders, delivery, payments, account access or product availability.", Users),
        card("Seller support", "Talk to us about onboarding, store details, catalogue updates and fulfilment workflows.", Store),
        card("Platform guidance", "Ask about how LocalDukaan.ai works, our policies or a partnership conversation.", CircleHelp),
      ] },
      { kicker: "Before you write", title: "A little detail goes a long way", description: "Including the right context helps our team resolve questions with fewer back-and-forth messages.", cards: [
        card("Order reference", "For order questions, include the order ID and a concise description of what happened.", FileText),
        card("Account email", "Use the email or phone number attached to your account so we can locate it safely.", ShieldCheck),
        card("Your preferred outcome", "Tell us what a helpful resolution looks like and we will guide the next steps.", CheckCircle2),
      ] },
    ], cta: { title: "Let’s solve it together", description: "Send us your question and our team will get you moving again.", primaryLabel: "Contact support", primaryTo: "/contact", secondaryLabel: "Help Center", secondaryTo: "/help-center" },
  },
  blog: {
    eyebrow: "Ideas for local commerce", title: "Stories from the", highlight: "neighbourhood", icon: Newspaper,
    description: "Practical perspectives on smarter shopping, independent businesses and the people shaping local commerce.",
    stats: [{ value: "Local", label: "business insights" }, { value: "Useful", label: "shopping guides" }, { value: "Fresh", label: "new perspectives" }],
    sections: [
      { kicker: "Featured reads", title: "Practical ideas, close to home", description: "Explore thoughtful stories written for the people who make local commerce work every day.", cards: [
        card("The digital neighbourhood store", "How simple online discovery helps trusted local businesses reach customers beyond their doorstep.", Store, "Marketplace insight"),
        card("Shopping with more intention", "Small choices that make it easier to support nearby businesses without adding friction to your day.", Sparkles, "Customer guide"),
        card("Better tools for busy sellers", "Why useful product, catalogue and order workflows matter more than complicated dashboards.", BriefcaseBusiness, "Seller story"),
      ] },
      { kicker: "What we are learning", title: "Commerce works best when it feels human", description: "Our product is shaped by feedback from the communities, stores and shoppers who use it.", cards: [
        card("Trust is a product feature", "Clear status updates and reliable support build confidence one order at a time.", ShieldCheck),
        card("Discovery should be easy", "The best local search begins with the everyday things people actually need.", CircleHelp),
        card("Growth can stay local", "Digital tools can expand opportunity while keeping the relationship between stores and customers close.", Handshake),
      ] },
    ], cta: { title: "Want to see local commerce in action?", description: "Explore stores near you and discover what your neighbourhood has to offer.", primaryLabel: "Browse stores", primaryTo: "/stores", secondaryLabel: "Meet LocalDukaan.ai", secondaryTo: "/about" },
  },
};
