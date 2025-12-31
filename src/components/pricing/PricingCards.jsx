import React from 'react';

const PricingCards = () => {
  const plans = [
    {
      name: "3 Months",
      price: "5,999",
      promo: "1 Month FREE",
      features: ["Full Gym Access", "Cardio Zone Access", "Locker Room Access", "Free WiFi"],
      highlight: false,
    },
    {
      name: "6 Months",
      price: "7,999",
      promo: "3 Months FREE",
      features: ["Full Gym Access", "Cardio Zone Access", "Locker Room Access", "Free WiFi", "1 Personal Training Session", "Diet Consultation"],
      highlight: true,
      tag: "Most Popular"
    },
    {
      name: "12 Months",
      price: "9,999",
      promo: "2 Months FREE + T-Shirt",
      features: ["Full Gym Access", "Cardio Zone Access", "Locker Room Access", "Free WiFi", "4 Personal Training Sessions", "Monthly Diet Consultation", "Free Merchandise"],
      highlight: false,
    },
    {
      name: "12 Months Premium",
      price: "11,999",
      promo: "6 Months FREE + Gym Bag",
      features: ["All Standard Benefits", "Unlimited Personal Training", "Weekly Progress Tracking", "Priority Support", "Gym Bag + Merchandise", "Guest Passes (2/month)"],
      highlight: false,
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white py-16 px-4 font-sans">
      {/* Header */}
      <div className="text-center mb-16">
        <p className="text-[#d4af37] text-sm font-bold tracking-widest uppercase mb-2">Join the Pack</p>
        <h1 className="text-5xl font-bold tracking-tight">
          MEMBERSHIP <span className="text-[#d4af37]">PLANS</span>
        </h1>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Choose the plan that fits your goals. All plans include access to our premium facilities.
        </p>
      </div>

      {/* Pricing Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan, index) => (
          <div 
            key={index} 
            className={`relative flex flex-col p-8 rounded-xl border transition-all duration-300 hover:scale-105 ${
              plan.highlight 
                ? 'bg-[#0f0f0f] border-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.2)]' 
                : 'bg-[#121212] border-gray-800 hover:border-gray-600'
            }`}
          >
            {/* Most Popular Tag */}
            {plan.tag && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#d4af37] text-black text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1">
                <span>★</span> {plan.tag}
              </div>
            )}

            <div className="text-center mb-8">
              <h3 className="text-xl font-medium text-gray-300">{plan.name}</h3>
              <div className="flex justify-center items-start mt-4">
                <span className="text-[#d4af37] text-lg mt-1">₹</span>
                <span className="text-5xl font-bold ml-1">{plan.price}</span>
              </div>
              <p className="text-[#d4af37] text-sm font-semibold mt-2">{plan.promo}</p>
            </div>

            {/* Features List */}
            <ul className="flex-grow space-y-4 mb-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-400">
                  <svg className="w-4 h-4 text-[#d4af37] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            {/* Button */}
            <button 
              className={`w-full py-3 rounded-lg font-bold transition-all duration-200 ${
                plan.highlight 
                  ? 'bg-gradient-to-r from-[#d4af37] to-[#f2cf66] text-black hover:opacity-90' 
                  : 'bg-[#1e1e1e] text-gray-400 hover:bg-[#2a2a2a]'
              }`}
            >
              Get Started
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingCards;