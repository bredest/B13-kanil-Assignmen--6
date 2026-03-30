import React from 'react';

const pricingPlans = [
    {
        name: 'Starter',
        price: 0,
        period: '/Month',
        description: 'Perfect for getting started',
        features: ['Access to 5 free tools', 'Basic templates', 'Community support', '1 project per month'],
        highlighted: false,
        cta: 'Get Started Free',
    },
    {
        name: 'Pro',
        price: 29,
        period: '/Month',
        description: 'Best for professionals',
        features: ['Access to all premium tools', 'Unlimited templates', 'Priority support', 'Unlimited projects', 'Export to PDF', 'Advanced analytics'],
        highlighted: true,
        cta: 'Start Free Trial',
        badge: 'Most Popular',
    },
    {
        name: 'Enterprise',
        price: 99,
        period: '/Month',
        description: 'For large editing & teams',
        features: ['Everything in Pro', 'Team collaboration', 'Custom integrations', 'Dedicated support', 'SLA guarantee', 'Custom branding'],
        highlighted: false,
        cta: 'Contact Sales',
    },
];

const Pricing = () => {
    return (
        <section id="pricing" className="py-24 bg-white border-t border-gray-100">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-[40px] font-extrabold text-gray-900 mb-4">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="text-gray-500 max-w-lg mx-auto text-base">
                        Choose the plan that fits your needs. Upgrade or downgrade at any time.
                    </p>
                </div>

                {/* Plans Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
                    {pricingPlans.map((plan, idx) => (
                        <div
                            key={idx}
                            className={`relative rounded-3xl p-8 transition-all duration-300 flex flex-col ${plan.highlighted
                                ? 'bg-purple-600 text-white shadow-xl scale-[1.02] -my-4 z-10'
                                : 'bg-white border border-gray-100 shadow-sm'
                                }`}
                        >
                            {plan.badge && (
                                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                                    <span className="bg-yellow-400 text-yellow-900 text-[10px] uppercase tracking-wider font-bold px-4 py-1.5 rounded-full shadow-sm">
                                        {plan.badge}
                                    </span>
                                </div>
                            )}

                            <h3 className={`text-xl font-bold mb-1 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                            <p className={`text-sm mb-6 ${plan.highlighted ? 'text-purple-200' : 'text-gray-500'}`}>{plan.description}</p>

                            <div className="flex items-baseline gap-1 mb-8">
                                <span className={`text-[40px] leading-none font-extrabold ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>${plan.price}</span>
                                <span className={`text-sm font-medium ${plan.highlighted ? 'text-purple-200' : 'text-gray-400'}`}>{plan.period}</span>
                            </div>

                            <ul className="space-y-4 mb-8 grow">
                                {plan.features.map((feature, fIdx) => (
                                    <li key={fIdx} className="flex items-center gap-3 text-sm">
                                        <svg className={`w-4 h-4 flex-shrink-0 ${plan.highlighted ? 'text-white' : 'text-purple-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span className={`font-medium ${plan.highlighted ? 'text-white' : 'text-gray-600'}`}>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                className={`btn w-full rounded-full h-12 min-h-12 mt-auto ${plan.highlighted
                                    ? 'bg-white text-purple-600 hover:bg-gray-100 border-none font-bold'
                                    : 'bg-purple-600 text-white border-none hover:bg-purple-700'
                                    } transition-all duration-300`}
                            >
                                {plan.cta}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
