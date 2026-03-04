import HeroSection from "@/components/HeroSection";
import StepCard from "@/components/StepCard";
import FeatureCard from "@/components/FeatureCard";

export const metadata = {
  title: "How It Works — Giving Market",
  description: "Learn how Giving Market makes school fundraising simple in 3 easy steps.",
};

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <HeroSection
        title="Fundraising in 3 Simple Steps"
        subtitle="No complicated setup. No inventory headaches. Just a simple process that lets your school focus on what matters — raising funds."
        sourcePage="how-it-works"
      />

      {/* 3-Step Process */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <StepCard
              step={1}
              title="Register Your School"
              description="Sign up online or contact us. We'll set up your personalized fundraising campaign and online store within 24 hours."
            />
            <StepCard
              step={2}
              title="Share With Families"
              description="Send your unique store link to families via email, social media, or flyers. Supporters can browse and order online."
            />
            <StepCard
              step={3}
              title="Collect & Give"
              description="We handle the orders, packaging, and delivery. Your school receives the funds — it's that simple."
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Everything You Need to Succeed
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon="&#128222;"
              title="Dedicated Support"
              description="A personal fundraising coordinator helps you every step of the way."
            />
            <FeatureCard
              icon="&#127942;"
              title="Student Prizes"
              description="Motivate students with exciting prizes for top sellers and participation."
            />
            <FeatureCard
              icon="&#128666;"
              title="Direct Delivery"
              description="Products are delivered directly to school — no sorting or distribution by parents."
            />
            <FeatureCard
              icon="&#128200;"
              title="Real-Time Tracking"
              description="Monitor your campaign progress and sales in real-time through your dashboard."
            />
            <FeatureCard
              icon="&#128181;"
              title="High Profit Margins"
              description="Schools keep a generous percentage of every sale — more money for your programs."
            />
            <FeatureCard
              icon="&#128197;"
              title="Flexible Scheduling"
              description="Run campaigns when it works for your school — fall, winter, spring, or year-round."
            />
          </div>
        </div>
      </section>
    </>
  );
}
