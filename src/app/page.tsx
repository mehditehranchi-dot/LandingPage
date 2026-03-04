import HeroSection from "@/components/HeroSection";
import FeatureCard from "@/components/FeatureCard";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <HeroSection
        title="School Fundraising Made Easy"
        subtitle="Giving Market helps schools raise more with fresh, seasonal products families actually want. Simple setup, online ordering, and direct-to-school delivery."
        sourcePage="homepage"
      />

      {/* Trust Signals */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Schools Choose Giving Market
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon="&#127793;"
              title="Fresh Products"
              description="Seasonal fruits, snacks, and gifts that families love to buy and share."
            />
            <FeatureCard
              icon="&#128187;"
              title="Online Ordering"
              description="24/7 online store so supporters can shop anytime, anywhere."
            />
            <FeatureCard
              icon="&#128666;"
              title="Easy Delivery"
              description="Products delivered directly to your school — no parent sorting needed."
            />
            <FeatureCard
              icon="&#128176;"
              title="Fast Payouts"
              description="Schools receive funds quickly after each campaign wraps up."
            />
          </div>
        </div>
      </section>

      {/* Seasonal Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Seasonal Products Families Love
          </h2>
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            From fresh citrus in winter to beautiful plants in spring — we offer products
            that sell themselves.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-md p-8">
              <div className="text-5xl mb-4">&#127818;</div>
              <h3 className="font-bold text-lg text-gray-900">Fresh Fruit</h3>
              <p className="text-gray-600 text-sm mt-2">Premium oranges, grapefruits, and seasonal favourites.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-md p-8">
              <div className="text-5xl mb-4">&#127804;</div>
              <h3 className="font-bold text-lg text-gray-900">Spring Plants</h3>
              <p className="text-gray-600 text-sm mt-2">Flower baskets, garden plants, and bulbs for spring campaigns.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-md p-8">
              <div className="text-5xl mb-4">&#127876;</div>
              <h3 className="font-bold text-lg text-gray-900">Holiday Gifts</h3>
              <p className="text-gray-600 text-sm mt-2">Cookie dough, chocolate, and gift baskets for the holidays.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#6C3FA5] text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Fundraiser?</h2>
          <p className="text-purple-100 text-lg mb-8">
            Join hundreds of schools already raising more with Giving Market.
          </p>
          <Link
            href="#"
            className="inline-block bg-white text-[#6C3FA5] font-semibold py-3 px-8 rounded-lg hover:bg-purple-50 transition-colors"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </>
  );
}
