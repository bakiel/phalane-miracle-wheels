import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Wrench, Settings, Users, Star, ChevronRight, ShieldCheck, Truck, GraduationCap, Car } from 'lucide-react';
import { ASSETS, IMPACT_STATS, TESTIMONIALS, SERVICES } from '../constants';

const CountUp: React.FC<{ end: number; suffix: string }> = ({ end, suffix }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end]);

  return <span>{count}{suffix}</span>;
};

const Home: React.FC = () => {
  return (
    <div className="overflow-x-hidden bg-white">
      {/* HERO SECTION */}
      <section className="relative min-h-screen bg-pmw-navy flex items-center pt-24 pb-12 md:pt-0 md:pb-0 overflow-hidden">
        {/* Blueprint Background */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'url(/backgrounds/blueprint-exploded.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'lighten'
          }}
        />
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-72 md:w-[600px] h-72 md:h-[600px] bg-pmw-blue/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 md:w-[400px] h-48 md:h-[400px] bg-pmw-orange/15 rounded-full blur-[80px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">

            {/* Left Content */}
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-pmw-gold px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                <ShieldCheck size={14} />
                <span>100% Black-Owned</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 leading-tight">
                Dignity Through{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pmw-gold to-pmw-orange">
                  Mobility.
                </span>
              </h1>

              <p className="text-lg md:text-xl text-white/70 mb-8 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Award-winning wheelchair repair and customisation in Alexandra, Johannesburg. We restore independence with care.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/contact">
                  <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-pmw-orange text-white font-bold text-lg shadow-lg shadow-pmw-orange/30 hover:shadow-pmw-orange/50 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                    Book Repair
                    <ChevronRight size={20} />
                  </button>
                </Link>
                <Link to="/about">
                  <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white font-semibold text-lg hover:bg-white hover:text-pmw-navy transition-all flex items-center justify-center gap-2">
                    Our Story
                  </button>
                </Link>
              </div>

              {/* Stats - Mobile */}
              <div className="mt-10 grid grid-cols-2 gap-4 lg:hidden">
                <div className="bg-white/10 rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-white"><CountUp end={500} suffix="+" /></div>
                  <div className="text-xs text-white/60 uppercase">Repairs/Year</div>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-white">10+</div>
                  <div className="text-xs text-white/60 uppercase">Years Exp.</div>
                </div>
              </div>
            </div>

            {/* Right - Hero Image */}
            <div className="w-full lg:w-1/2 mt-8 lg:mt-0">
              <div className="relative max-w-lg mx-auto">
                <img
                  src={ASSETS.HERO}
                  alt="Phalane Miracle Wheels"
                  className="w-full h-auto rounded-3xl shadow-2xl border-4 border-white/10"
                />

                {/* Floating Card */}
                <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-white/95 backdrop-blur p-4 rounded-2xl shadow-xl flex items-center gap-3">
                  <div className="bg-pmw-orange p-3 rounded-full text-white">
                    <Wrench size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-pmw-navy text-sm">Expert Repairs</div>
                    <div className="text-xs text-gray-500">Same day service</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Bar - Desktop */}
          <div className="hidden lg:block mt-16">
            <div className="bg-white/10 backdrop-blur border border-white/10 rounded-2xl p-6 grid grid-cols-4 gap-6 max-w-4xl mx-auto">
              {IMPACT_STATS.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-white mb-1">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs font-bold text-pmw-gold uppercase">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="relative py-16 md:py-24 bg-gray-50 overflow-hidden">
        {/* Blueprint Background */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'url(/backgrounds/blueprint-wheels.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-12">
            <span className="text-pmw-orange font-bold uppercase tracking-wider text-sm">What We Offer</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-pmw-navy mt-2 mb-4">Our Services</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Comprehensive wheelchair care from repairs to custom modifications.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => {
              const icons: Record<string, React.ReactNode> = {
                'Wrench': <Wrench size={24} />,
                'Settings': <Settings size={24} />,
                'Box': <Wrench size={24} />,
                'Truck': <Truck size={24} />,
                'GraduationCap': <GraduationCap size={24} />,
                'Car': <Car size={24} />
              };

              return (
                <div key={i} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all border border-gray-100">
                  <div className="w-14 h-14 bg-pmw-light text-pmw-navy rounded-xl flex items-center justify-center mb-4">
                    {icons[service.iconName] || <Wrench size={24} />}
                  </div>
                  <h3 className="text-xl font-bold text-pmw-navy mb-2">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link to="/services">
              <button className="px-8 py-3 bg-pmw-navy text-white rounded-full font-bold hover:bg-pmw-orange transition-colors inline-flex items-center gap-2">
                View All Services <ArrowRight size={18} />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-pmw-cream rounded-3xl p-8 md:p-16 relative overflow-hidden">
            <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

              {/* Image */}
              <div className="w-full lg:w-1/2 order-1">
                <div className="relative">
                  <img
                    src={ASSETS.ABOUT_PORTRAIT}
                    alt="Ntate Martin Phalane"
                    className="w-full max-w-md mx-auto rounded-2xl shadow-xl"
                  />
                  {/* Award Badge */}
                  <div className="absolute -bottom-4 right-4 md:right-auto md:-right-4 bg-white p-3 rounded-xl shadow-lg flex items-center gap-2">
                    <div className="bg-pmw-gold/20 p-2 rounded-full text-pmw-gold">
                      <Star size={18} fill="currentColor" />
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-500 uppercase font-bold">Winner</div>
                      <div className="text-sm font-bold text-pmw-navy">1Life Award</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2 order-2 text-center lg:text-left">
                <span className="text-pmw-orange font-bold uppercase tracking-wider text-sm">Who We Are</span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-pmw-navy mt-2 mb-6">We Are A Movement.</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  Founded by "The Miracle Man" Ntate Martin Phalane, we operate under a simple principle: mobility is a human right. Based in Tembisa, we understand the community because we are the community.
                </p>
                <Link to="/about">
                  <button className="px-8 py-3 bg-pmw-navy text-white rounded-full font-bold hover:bg-pmw-orange transition-colors">
                    Read Our Story
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL SECTION */}
      <section className="relative py-16 md:py-24 bg-pmw-navy overflow-hidden">
        {/* Blueprint Background */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: 'url(/backgrounds/blueprint-side.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'lighten'
          }}
        />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              {[1,2,3,4,5].map(i => <Star key={i} className="text-pmw-gold fill-current mx-0.5" size={20} />)}
            </div>
            <blockquote className="text-xl md:text-3xl lg:text-4xl font-serif italic text-white leading-relaxed mb-8">
              "{TESTIMONIALS[0].quote}"
            </blockquote>
            <div>
              <div className="font-bold text-lg text-white">{TESTIMONIALS[0].author}</div>
              <div className="text-pmw-orange">{TESTIMONIALS[0].location}</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-pmw-orange to-pmw-gold">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">Ready to Restore Your Mobility?</h2>
          <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">Contact us today for a free assessment. We'll have you moving again in no time.</p>
          <Link to="/contact">
            <button className="px-10 py-4 bg-white text-pmw-orange rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all">
              Get Started Today
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
