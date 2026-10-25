import { motion } from "framer-motion";
import {
  Search,
  ShoppingBag,
  CreditCard,
  Truck,
  RotateCcw,
  UserRound,
  MessageCircle,
  ChevronRight,
  CircleHelp,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    title: "Orders & Tracking",
    description: "Track orders and manage purchases.",
    icon: ShoppingBag,
    color: "bg-blue-50 text-blue-600",
    questions: [
      "How can I track my order?",
      "Can I cancel an order?",
      "Where can I see my order history?",
    ],
  },
  {
    title: "Payments & Billing",
    description: "Payment methods, refunds and billing.",
    icon: CreditCard,
    color: "bg-green-50 text-green-600",
    questions: [
      "Which payment methods are supported?",
      "What if my payment fails?",
      "How do refunds work?",
    ],
  },
  {
    title: "Shipping & Delivery",
    description: "Delivery times and shipping updates.",
    icon: Truck,
    color: "bg-orange-50 text-orange-600",
    questions: [
      "When will my order arrive?",
      "How can I change my address?",
      "Why is my delivery delayed?",
    ],
  },
  {
    title: "Returns & Refunds",
    description: "Return products and check refund status.",
    icon: RotateCcw,
    color: "bg-purple-50 text-purple-600",
    questions: [
      "How do I return a product?",
      "When will I receive my refund?",
      "Can I exchange an item?",
    ],
  },
  {
    title: "Account & Profile",
    description: "Manage your account and personal details.",
    icon: UserRound,
    color: "bg-pink-50 text-pink-600",
    questions: [
      "How do I update my profile?",
      "How can I reset my password?",
      "How do I secure my account?",
    ],
  },
  {
    title: "General Help",
    description: "Find answers to other common questions.",
    icon: CircleHelp,
    color: "bg-yellow-50 text-yellow-700",
    questions: [
      "How does LocalDukaan work?",
      "How do I contact support?",
      "How can I report a problem?",
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

export default function HelpCenter() {
  const [search, setSearch] = useState("");
  const [openQuestion, setOpenQuestion] = useState(null);

  const filteredCategories = categories
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (question) =>
          question.toLowerCase().includes(search.toLowerCase()) ||
          category.title.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter(
      (category) =>
        category.questions.length > 0 ||
        category.title.toLowerCase().includes(search.toLowerCase()) ||
        category.description.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 text-slate-900">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-green-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-16 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="relative mx-auto max-w-3xl text-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-green-400 shadow-lg shadow-green-900/20"
          >
            <MessageCircle size={27} />
          </motion.div>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-green-400">
            LocalDukaan Support
          </p>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            How can we{" "}
            <span className="text-green-400">help you?</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Find answers, explore helpful guides, and get support with your
            LocalDukaan shopping experience.
          </p>

          <div className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-2 pl-4 shadow-2xl backdrop-blur-xl transition focus-within:border-green-400/70 focus-within:ring-4 focus-within:ring-green-400/10">
            <Search className="shrink-0 text-slate-300" size={21} />

            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setOpenQuestion(null);
              }}
              placeholder="Search for answers..."
              aria-label="Search help questions"
              className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-slate-400"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          <p className="mt-4 text-xs text-slate-400">
            Popular topics: Orders, Payments, Returns
          </p>
        </motion.div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-green-600">
            Help & Resources
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Explore help topics
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-500 sm:text-base">
            Browse categories below to find answers to your questions.
          </p>
        </motion.div>

        {filteredCategories.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredCategories.map((category) => {
              const Icon = category.icon;

              return (
                <motion.article
                  key={category.title}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow duration-300 hover:border-green-200 hover:shadow-xl hover:shadow-green-900/5 sm:p-7"
                >
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${category.color} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon size={23} />
                  </div>

                  <h3 className="text-lg font-bold">{category.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {category.description}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {category.questions.map((question) => {
                      const isOpen = openQuestion === question;

                      return (
                        <div
                          key={question}
                          className="overflow-hidden rounded-xl"
                        >
                          <button
                            onClick={() =>
                              setOpenQuestion(isOpen ? null : question)
                            }
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-3 rounded-xl px-2 py-2.5 text-left text-sm text-slate-600 transition hover:bg-green-50 hover:text-green-700"
                          >
                            <span>{question}</span>
                            <motion.span
                              animate={{ rotate: isOpen ? 90 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="shrink-0"
                            >
                              <ChevronRight size={17} />
                            </motion.span>
                          </button>

                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="px-3 pb-3 text-xs leading-6 text-slate-500"
                            >
                              {getAnswer(question)}
                            </motion.div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center"
          >
            <Search className="mx-auto mb-4 text-slate-400" size={32} />
            <h3 className="text-lg font-bold">No matching topics found</h3>
            <p className="mt-2 text-sm text-slate-500">
              Try a different keyword to find what you need.
            </p>
            <button
              onClick={() => setSearch("")}
              className="mt-5 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              View all topics
            </button>
          </motion.div>
        )}
      </section>

      {/* Contact CTA */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:pb-20"
      >
        <div className="relative overflow-hidden rounded-3xl bg-green-600 px-6 py-10 text-white sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-green-500/70 blur-2xl" />

          <div className="relative flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                Still need a hand?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-green-50 sm:text-base">
                We’re here to help. Reach out to our support team for
                assistance with your shopping experience.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-green-700 shadow-lg transition hover:-translate-y-1 hover:bg-green-50 hover:shadow-xl"
            >
              Contact Support
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </motion.section>
    </main>
  );
}

function getAnswer(question) {
  const answers = {
    "How can I track my order?":
      "Open your Orders page to check the latest status. Tracking details appear when they are available for your order.",
    "Can I cancel an order?":
      "Check the order details for available cancellation options. If cancellation is unavailable, contact support for help.",
    "Where can I see my order history?":
      "Sign in to your account and open the Orders page to review your purchases.",
    "Which payment methods are supported?":
      "Available payment methods are shown during checkout. The options depend on the payment services enabled by the store.",
    "What if my payment fails?":
      "Check your bank or payment app first. If money was deducted but your order was not confirmed, contact support with your transaction details.",
    "How do refunds work?":
      "Refund eligibility and processing time depend on the order and payment method. Check your order details or contact support.",
    "When will my order arrive?":
      "Check the order status for the latest delivery estimate. Delivery dates can vary by location and seller.",
    "How can I change my address?":
      "If the order has not been shipped, check whether address editing is available in your order details.",
    "Why is my delivery delayed?":
      "Delays may occur due to seller processing, courier issues, weather, or your delivery location. Check your order status for updates.",
    "How do I return a product?":
      "Review the return options in your order details. Return eligibility depends on the product and the store's return policy.",
    "When will I receive my refund?":
      "Refund timing varies by payment method and the store's processing policy. Check your refund status for updates.",
    "Can I exchange an item?":
      "Exchange availability depends on the product and store policy. Check your order details or contact support.",
    "How do I update my profile?":
      "Sign in and open your profile settings to update the personal information that can be edited.",
    "How can I reset my password?":
      "Use the password reset option on the sign-in page, if available, and follow the instructions sent to your registered contact.",
    "How do I secure my account?":
      "Use a strong, unique password and never share your password or verification codes with anyone.",
    "How does LocalDukaan work?":
      "Browse available products, review their details, add items to your cart, and follow the checkout steps to place an order.",
    "How do I contact support?":
      "Use the Contact Support link on this page to find the available support options.",
    "How can I report a problem?":
      "Contact support with a clear description of the issue and relevant order details. Avoid sharing passwords or verification codes.",
  };

  return (
    answers[question] ||
    "For the most accurate information, check your account and order details or contact the support team."
  );
}