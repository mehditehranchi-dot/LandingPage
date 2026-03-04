import HeroSection from "@/components/HeroSection";
import FeatureCard from "@/components/FeatureCard";

export const metadata = {
  title: "Online Shopping — Giving Market",
  description: "Discover how Giving Market's online store makes fundraising easier than ever.",
};

export default function OnlineShoppingPage() {
  return (
    <>
      {/* Hero */}
      <HeroSection
        title="Your Online Fundraising Store"
        subtitle="Give supporters the convenience of shopping online — anytime, anywhere. Quick setup, easy sharing, and fast payouts for your school."
        sourcePage="online-shopping"
      />

      {/* Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
            Online Store Benefits
          </h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Everything you need to run a successful online fundraiser — no tech skills required.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon="&#9889;"
              title="Quick Setup"
              description="Your personalized online store is ready within 24 hours. We handle all the technical details."
            />
            <FeatureCard
              icon="&#128279;"
              title="Easy Sharing"
              description="Share your unique store link via email, text, or social media to reach more supporters."
            />
            <FeatureCard
              icon="&#128337;"
              title="24/7 Shopping"
              description="Supporters can browse and purchase anytime — no more chasing order forms."
            />
            <FeatureCard
              icon="&#128202;"
              title="Order Tracking"
              description="Track every order and see your fundraising progress in real-time from your dashboard."
            />
            <FeatureCard
              icon="&#128179;"
              title="Secure Payments"
              description="Safe, encrypted online payments via credit card, debit, and other popular methods."
            />
            <FeatureCard
              icon="&#128176;"
              title="Fast Payouts"
              description="Schools receive their earnings quickly after each campaign ends — no waiting months."
            />
          </div>
        </div>
      </section>

      {/* How Online Works */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How Online Shopping Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#6C3FA5] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">We Build Your Store</h3>
              <p className="text-gray-600">
                We create a branded online store for your school with your selected products.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#6C3FA5] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Families Shop Online</h3>
              <p className="text-gray-600">
                Share the link and let supporters browse, select, and pay — all online.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#6C3FA5] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">We Deliver, You Earn</h3>
              <p className="text-gray-600">
                Orders ship directly. Your school earns funds with zero logistics to manage.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
