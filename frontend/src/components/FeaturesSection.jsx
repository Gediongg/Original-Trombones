import React from 'react';
import { Flame, Truck, Shield } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      id: 1,
      icon: <Flame className="w-16 h-16 text-orange-500" />,
      title: "Premium Materials",
      description: "Our trombones use the shiniest brass which is sourced locally. This will increase the longevity of your purchase."
    },
    {
      id: 2,
      icon: <Truck className="w-16 h-16 text-orange-500" />,
      title: "Fast Shipping",
      description: "We make sure you receive your trombone as soon as we have finished making it. We also provide free returns if you are not satisfied."
    },
    {
      id: 3,
      icon: <Shield className="w-16 h-16 text-orange-500" />,
      title: "Quality Assurance",
      description: "For every purchase you make, we will ensure there are no damages or faults and we will check and test the pitch of your instrument."
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {features.map((feature, index) => (
            <div 
              key={feature.id}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center">
                  {feature.icon}
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;