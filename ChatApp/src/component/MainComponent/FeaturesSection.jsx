import { Users, Zap,Lock } from "lucide-react";
import FeatureCard from "./FeatureCard";

const FeaturesSection = () => {
  const features = [
    { icon: Zap, title: "Blazing Fast Speed", description: "Experience zero-latency real-time communication. Messages are delivered instantly, every time." },
    { icon: Lock, title: "End-to-End Encryption", description: "Your privacy is our priority. All conversations are secured with AES-256 encryption." },
    { icon: Users, title: "Group & Community Chat", description: "Create groups for your team or massive communities for global interaction without limits." },
  ];

  return (
    <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-text-light dark:text-white">
          Why Choose ChatFlow?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};
export default FeaturesSection
