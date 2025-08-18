import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { useToast } from '../hooks/use-toast';

const PricingSection = () => {
  const { toast } = useToast();

  const pricingPlans = [
    {
      id: 1,
      name: "TENOR TROMBONE",
      price: "$600",
      features: [
        "Lorem ipsum.",
        "Lorem ipsum.",
        "Lorem ipsum dolor.",
        "Lorem ipsum."
      ]
    },
    {
      id: 2,
      name: "BASS TROMBONE",
      price: "$900",
      features: [
        "Lorem ipsum.",
        "Lorem ipsum.",
        "Lorem ipsum dolor.",
        "Lorem ipsum."
      ]
    },
    {
      id: 3,
      name: "VALVE TROMBONE",
      price: "$1200",
      features: [
        "Plays similar to a Trumpet",
        "Great for Jazz Bands",
        "Lorem ipsum dolor.",
        "Lorem ipsum."
      ]
    }
  ];

  const handleSelect = (planName) => {
    toast({
      title: "Selection Made!",
      description: `You've selected ${planName}. Contact us to proceed with your order.`,
    });
  };

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <Card 
              key={plan.id} 
              className={`border-2 hover:shadow-lg transition-all duration-300 ${
                index === 1 ? 'border-orange-200 shadow-md' : 'border-gray-200'
              }`}
            >
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-lg font-semibold text-gray-700 mb-4">
                  {plan.name}
                </CardTitle>
                <div className="text-4xl font-bold text-gray-900 mb-6">
                  {plan.price}
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li 
                      key={featureIndex}
                      className="text-gray-600 text-center"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  onClick={() => handleSelect(plan.name)}
                  className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2"
                >
                  SELECT
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;