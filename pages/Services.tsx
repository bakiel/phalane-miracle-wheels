import React, { useState } from 'react';
import { SERVICES, ASSETS } from '../constants';
import { Wrench, Settings, Box, Truck, GraduationCap, Car, ArrowRight, X, Check, Clock, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

// Extended service details for modals
const SERVICE_DETAILS = [
  {
    title: 'Wheelchair Repairs',
    illustration: ASSETS.ILLUSTRATION_HANDSHAKE,
    features: [
      'Wheel replacements & tyre fitting',
      'Brake adjustments & repairs',
      'Frame straightening & welding',
      'Upholstery replacement',
      'Bearing & caster replacements'
    ],
    turnaround: '1-3 working days',
    warranty: '30-day workmanship guarantee',
    pricing: 'From R150 for minor repairs'
  },
  {
    title: 'Custom Modifications',
    illustration: ASSETS.ILLUSTRATION_CAREGIVER,
    features: [
      'Ergonomic seat cushioning',
      'Custom armrest & footrest adjustments',
      'Anti-tip wheel installation',
      'Push handle modifications',
      'Colour customisation'
    ],
    turnaround: '3-5 working days',
    warranty: '60-day guarantee',
    pricing: 'Custom quote based on requirements'
  },
  {
    title: 'Parts & Components',
    illustration: ASSETS.ILLUSTRATION_FAMILY,
    features: [
      'Original & compatible parts',
      'Wheels, tyres & inner tubes',
      'Bearings & casters',
      'Armrests & footrests',
      'Cushions & upholstery'
    ],
    turnaround: 'Same day if in stock',
    warranty: 'Manufacturer warranty applies',
    pricing: 'Competitive wholesale prices'
  },
  {
    title: 'Mobile Repair Service',
    illustration: ASSETS.ILLUSTRATION_HANDSHAKE,
    features: [
      'We come to your location',
      'Fully equipped service vehicle',
      'On-site diagnostics',
      'Most repairs done on the spot',
      'Covers Alexandra & surrounds'
    ],
    turnaround: 'Same day appointments',
    warranty: '30-day workmanship guarantee',
    pricing: 'Call-out fee + repair costs'
  },
  {
    title: 'Training Programmes',
    illustration: ASSETS.ILLUSTRATION_CAREGIVER,
    features: [
      'Accredited technician training',
      'Practical hands-on experience',
      'Job placement assistance',
      'Certificate upon completion',
      'Youth empowerment focus'
    ],
    turnaround: '3-month programme',
    warranty: 'Ongoing mentorship support',
    pricing: 'Sponsored & subsidised options'
  },
  {
    title: 'E-Hailing Transport',
    illustration: ASSETS.ILLUSTRATION_FAMILY,
    features: [
      'Wheelchair-accessible vehicles',
      'Trained & caring drivers',
      'Door-to-door service',
      'Medical appointments',
      'Community events transport'
    ],
    turnaround: 'Book 24 hours in advance',
    warranty: 'Safe & reliable service',
    pricing: 'Affordable per-trip rates'
  }
];

const Services: React.FC = () => {
  const [activeModal, setActiveModal] = useState<number | null>(null);

  const iconMap: Record<string, React.ReactNode> = {
    'Wrench': <Wrench size={24} />,
    'Settings': <Settings size={24} />,
    'Box': <Box size={24} />,
    'Truck': <Truck size={24} />,
    'GraduationCap': <GraduationCap size={24} />,
    'Car': <Car size={24} />
  };

  const openModal = (index: number) => setActiveModal(index);
  const closeModal = () => setActiveModal(null);

  return (
    <div className="pt-20 bg-gray-50 min-h-screen">
      {/* Header */}
      <section className="relative bg-pmw-navy text-white py-16 md:py-24 overflow-hidden">
        {/* Blueprint Background */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'url(/backgrounds/blueprint-topdown.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'lighten'
          }}
        />
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <span className="inline-block py-1 px-4 rounded-full bg-white/10 text-pmw-gold font-bold text-xs uppercase tracking-wider mb-4 border border-white/10">
            What We Offer
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">Our Services</h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
            Comprehensive mobility solutions tailored to your needs. Affordable, reliable, and dignified.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative py-12 md:py-20 overflow-hidden">
        {/* Blueprint Background */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'url(/backgrounds/blueprint-profile.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => (
              <div key={i} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all border border-gray-100 flex flex-col">
                <div className="w-14 h-14 bg-pmw-light text-pmw-navy rounded-xl flex items-center justify-center mb-4 group-hover:bg-pmw-orange group-hover:text-white transition-colors">
                  {iconMap[service.iconName] || <Wrench size={24} />}
                </div>
                <h3 className="text-xl font-bold text-pmw-navy mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-grow mb-4">{service.description}</p>
                <button
                  onClick={() => openModal(i)}
                  className="pt-4 border-t border-gray-100 flex items-center justify-between w-full hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <span className="text-sm font-bold text-pmw-navy">Learn more</span>
                  <div className="w-8 h-8 rounded-full bg-pmw-orange flex items-center justify-center text-white">
                    <ArrowRight size={16} />
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {activeModal !== null && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-pmw-orange hover:text-white transition-colors z-10"
            >
              <X size={20} />
            </button>

            {/* Modal Header with Illustration */}
            <div className="bg-gradient-to-br from-pmw-navy to-pmw-blue p-6 md:p-8 rounded-t-3xl relative overflow-hidden">
              {/* Illustration */}
              <div className="absolute -right-8 -bottom-8 opacity-30 md:opacity-50">
                <img
                  src={SERVICE_DETAILS[activeModal].illustration}
                  alt=""
                  className="w-48 md:w-64 h-auto"
                />
              </div>

              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 text-white">
                  {iconMap[SERVICES[activeModal].iconName] || <Wrench size={32} />}
                </div>
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">
                  {SERVICE_DETAILS[activeModal].title}
                </h2>
                <p className="text-white/80">{SERVICES[activeModal].description}</p>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8">
              {/* Features */}
              <div className="mb-6">
                <h3 className="text-sm font-bold text-pmw-orange uppercase tracking-wider mb-3">What's Included</h3>
                <ul className="space-y-2">
                  {SERVICE_DETAILS[activeModal].features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-pmw-light flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} className="text-pmw-navy" />
                      </div>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Info Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-pmw-cream rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock size={16} className="text-pmw-orange" />
                    <span className="text-xs font-bold text-pmw-navy uppercase">Turnaround</span>
                  </div>
                  <p className="text-sm text-gray-600">{SERVICE_DETAILS[activeModal].turnaround}</p>
                </div>
                <div className="bg-pmw-cream rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Shield size={16} className="text-pmw-orange" />
                    <span className="text-xs font-bold text-pmw-navy uppercase">Warranty</span>
                  </div>
                  <p className="text-sm text-gray-600">{SERVICE_DETAILS[activeModal].warranty}</p>
                </div>
                <div className="bg-pmw-cream rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-pmw-orange font-bold">R</span>
                    <span className="text-xs font-bold text-pmw-navy uppercase">Pricing</span>
                  </div>
                  <p className="text-sm text-gray-600">{SERVICE_DETAILS[activeModal].pricing}</p>
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/contact" className="flex-1">
                  <button className="w-full px-6 py-3 bg-pmw-orange text-white rounded-full font-bold hover:bg-pmw-navy transition-colors flex items-center justify-center gap-2">
                    Request This Service <ArrowRight size={18} />
                  </button>
                </Link>
                <a href="tel:0761073898" className="flex-1">
                  <button className="w-full px-6 py-3 bg-pmw-light text-pmw-navy rounded-full font-bold hover:bg-pmw-navy hover:text-white transition-colors">
                    Call Now: 076 107 3898
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Process Section */}
      <section className="py-12 md:py-20 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12 lg:p-16">
            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

              {/* Image */}
              <div className="w-full lg:w-1/2 order-1">
                <img
                  src={ASSETS.SERVICES}
                  alt="Workshop"
                  className="w-full rounded-2xl shadow-xl"
                />
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2 order-2">
                <span className="text-pmw-orange font-bold uppercase tracking-wider text-sm">How It Works</span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-pmw-navy mt-2 mb-6">The Miracle Wheels Cycle</h2>
                <p className="text-gray-600 mb-8">
                  From the moment you contact us to the final delivery, we ensure a seamless and transparent process.
                </p>

                <div className="space-y-5">
                  {[
                    { step: '01', title: 'Breakdown & Assessment', desc: 'Detailed inspection of your wheelchair.' },
                    { step: '02', title: 'Sourcing & Repair', desc: 'Using high-quality parts for durable fixes.' },
                    { step: '03', title: 'Testing & Quality', desc: 'Rigorous safety checks before release.' },
                    { step: '04', title: 'Delivery & Freedom', desc: 'Restoring your mobility and independence.' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-pmw-navy text-white flex items-center justify-center font-bold text-sm shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-bold text-pmw-navy">{item.title}</h4>
                        <p className="text-gray-500 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Link to="/contact">
                    <button className="px-8 py-3 bg-pmw-orange text-white rounded-full font-bold hover:bg-pmw-navy transition-colors inline-flex items-center gap-2">
                      Book a Repair <ArrowRight size={18} />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
