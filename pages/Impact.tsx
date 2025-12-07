import React, { useState, useEffect, useRef } from 'react';
import { ASSETS, IMPACT_STATS, TESTIMONIALS } from '../constants';
import { Heart, Users, Wrench, Award, TrendingUp, Calendar, MapPin, Quote, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

// Animated counter hook
const useCountUp = (end: number, duration: number = 2000, startOnView: boolean = true) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(!startOnView);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (startOnView) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !hasStarted) {
            setHasStarted(true);
          }
        },
        { threshold: 0.3 }
      );
      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    }
  }, [startOnView, hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [end, duration, hasStarted]);

  return { count, ref };
};

// Timeline data - Based on verified facts
const TIMELINE = [
  { year: '2009', title: 'The Miracle', description: 'Ntate Phalane survives a devastating car accident after 8 months in a coma. His family switched off life support - he miraculously woke up. Lost his leg but not his spirit.', icon: <Heart size={20} /> },
  { year: '2010', title: 'Learning the Craft', description: 'Joins T-SHAD (Tembisa Self-Help Association for the Disabled), teaching himself wheelchair repair. Also trains at Medop Close Corporation in Germiston.', icon: <Wrench size={20} /> },
  { year: '2017', title: 'PMW Founded', description: 'Registers Phalane Miracle Wheels Repairs in Tembisa - an operation that repairs, customises and refurbishes manual wheelchairs.', icon: <Award size={20} /> },
  { year: '2018', title: 'Enactus Partnership', description: 'Story wins hearts of UP Enactus students. Ponatshego Sebola and team provide entrepreneurial support for sustainability.', icon: <Users size={20} /> },
  { year: '2019', title: '1Life Life Changer Award', description: 'Wins the prestigious DStv 1Life Life Changer Award at the Mzansi Viewers Choice Awards. Receives R100,000 to continue his mission.', icon: <Award size={20} /> },
  { year: '2024', title: 'Expanding Impact', description: 'Now also works at Ithembelihle LSEN School in Germiston, repairing wheelchairs for children with disabilities. 500+ wheelchairs serviced.', icon: <TrendingUp size={20} /> },
];

// Success stories
const STORIES = [
  {
    name: 'Thabo M.',
    location: 'Tembisa',
    image: ASSETS.TESTIMONIAL,
    story: 'After my accident, I thought my life was over. My wheelchair was broken, and I couldn\'t afford a new one. Ntate Phalane not only fixed my chair but gave me hope. Now I\'m back at work, supporting my family.',
    impact: 'Returned to work after 6 months'
  },
  {
    name: 'Grace N.',
    location: 'Germiston',
    story: 'The training programme changed my son\'s life. He went from being unemployed to having a skill that helps others. Every day he comes home proud of the work he does.',
    impact: 'Son employed as wheelchair technician'
  },
  {
    name: 'Community Centre',
    location: 'Soweto',
    story: 'PMW maintains all our wheelchairs for free. They understand that our elderly members depend on mobility. This partnership has been a blessing for our community.',
    impact: '20+ wheelchairs maintained annually'
  }
];

const Impact: React.FC = () => {
  const [activeStory, setActiveStory] = useState(0);

  const stats = IMPACT_STATS.map(stat => ({
    ...stat,
    ...useCountUp(stat.value)
  }));

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Section with Blueprint Background */}
      <section className="relative bg-pmw-navy text-white py-20 md:py-32 overflow-hidden">
        {/* Blueprint Background */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'url(/backgrounds/blueprint-views.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'lighten'
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-pmw-navy via-pmw-navy/95 to-pmw-navy/90" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block py-1.5 px-5 rounded-full bg-white/10 text-pmw-gold font-bold text-xs uppercase tracking-wider mb-6 border border-white/10">
              Our Impact
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
              Changing Lives,<br />
              <span className="text-gradient-gold">One Wheel at a Time</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
              Every wheelchair we repair represents a life transformed.
              Discover the ripple effect of dignity restored.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Statistics with Blueprint Background */}
      <section className="relative py-16 md:py-24 bg-gray-50 overflow-hidden">
        {/* Blueprint Background */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'url(/backgrounds/blueprint-wheels.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, i) => (
              <div
                key={i}
                ref={stat.ref}
                className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 text-center group hover:-translate-y-1"
              >
                <div className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-pmw-navy mb-2 group-hover:text-pmw-orange transition-colors">
                  {stat.count}{stat.suffix}
                </div>
                <div className="text-sm md:text-base text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="relative py-16 md:py-24 bg-white overflow-hidden">
        {/* Blueprint Background */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'url(/backgrounds/blueprint-side.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block py-1 px-4 rounded-full bg-pmw-light text-pmw-navy font-bold text-xs uppercase tracking-wider mb-4">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-pmw-navy">
              A Decade of <span className="text-pmw-orange">Service</span>
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pmw-orange via-pmw-gold to-pmw-navy transform md:-translate-x-1/2" />

            {TIMELINE.map((item, i) => (
              <div key={i} className={`relative flex items-start mb-8 md:mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-5/12 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className="bg-white rounded-xl p-5 md:p-6 shadow-lg border border-gray-100 hover:border-pmw-orange/30 transition-all hover:shadow-xl">
                    <span className="text-pmw-orange font-bold text-lg md:text-xl">{item.year}</span>
                    <h3 className="font-heading font-bold text-pmw-navy text-lg md:text-xl mt-1 mb-2">{item.title}</h3>
                    <p className="text-gray-500 text-sm md:text-base">{item.description}</p>
                  </div>
                </div>

                {/* Icon Node */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 md:w-12 md:h-12 bg-pmw-navy rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white">
                  {item.icon}
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="relative py-16 md:py-24 bg-pmw-navy text-white overflow-hidden">
        {/* Blueprint Background */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: 'url(/backgrounds/blueprint-exploded.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'lighten'
          }}
        />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block py-1 px-4 rounded-full bg-white/10 text-pmw-gold font-bold text-xs uppercase tracking-wider mb-4 border border-white/10">
              Success Stories
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold">
              Voices of <span className="text-gradient-gold">Transformation</span>
            </h2>
          </div>

          {/* Story Carousel */}
          <div className="max-w-4xl mx-auto">
            <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-6 md:p-10 border border-white/10">
              <Quote size={48} className="absolute top-6 left-6 text-pmw-gold/20" />

              <div className="relative z-10">
                <p className="text-lg md:text-xl lg:text-2xl text-white/90 italic mb-6 leading-relaxed">
                  "{STORIES[activeStory].story}"
                </p>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <div className="font-heading font-bold text-xl text-white">{STORIES[activeStory].name}</div>
                    <div className="text-white/60 flex items-center gap-2">
                      <MapPin size={14} /> {STORIES[activeStory].location}
                    </div>
                  </div>
                  <div className="bg-pmw-orange/20 rounded-full px-4 py-2 text-pmw-gold text-sm font-semibold">
                    {STORIES[activeStory].impact}
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  onClick={() => setActiveStory(prev => prev === 0 ? STORIES.length - 1 : prev - 1)}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>

                <div className="flex gap-2">
                  {STORIES.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveStory(i)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${activeStory === i ? 'bg-pmw-gold w-8' : 'bg-white/30 hover:bg-white/50'}`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setActiveStory(prev => prev === STORIES.length - 1 ? 0 : prev + 1)}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Image with Overlay */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src={ASSETS.IMPACT}
          alt="PMW Community Impact"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pmw-navy via-pmw-navy/60 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="container mx-auto">
            <div className="max-w-2xl">
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-white mb-4">
                Beyond Repairs — Building Community
              </h3>
              <p className="text-white/80 text-lg mb-6">
                Our work extends beyond fixing wheelchairs. We're building a movement of
                dignity, independence, and hope across South Africa.
              </p>
              <a
                href="#/contact"
                className="inline-flex items-center gap-2 bg-pmw-orange text-white px-6 py-3 rounded-full font-bold hover:bg-white hover:text-pmw-navy transition-all group"
              >
                Partner With Us
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative py-16 md:py-20 bg-gray-50 overflow-hidden">
        {/* Blueprint Background */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'url(/backgrounds/blueprint-profile.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-pmw-navy mb-4">
              Be Part of the Story
            </h2>
            <p className="text-gray-500 text-lg mb-8">
              Whether you need our services, want to support our mission, or join our training programme —
              there's a place for you in the Phalane Miracle Wheels family.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#/services"
                className="px-8 py-4 bg-pmw-navy text-white rounded-full font-bold hover:bg-pmw-orange transition-colors"
              >
                Our Services
              </a>
              <a
                href="#/contact"
                className="px-8 py-4 bg-white text-pmw-navy rounded-full font-bold border-2 border-pmw-navy hover:bg-pmw-navy hover:text-white transition-colors"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;
