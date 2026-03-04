import LeadForm from "./LeadForm";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  sourcePage: string;
}

export default function HeroSection({ title, subtitle, sourcePage }: HeroSectionProps) {
  return (
    <section className="bg-gradient-to-br from-[#6C3FA5] to-[#4A2B7A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">{title}</h1>
            <p className="text-lg sm:text-xl text-purple-100 leading-relaxed">{subtitle}</p>
          </div>
          <div>
            <LeadForm sourcePage={sourcePage} />
          </div>
        </div>
      </div>
    </section>
  );
}
