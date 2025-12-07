import React from 'react';
import { ASSETS, LEADERS } from '../constants';
import { Star, Award, Heart, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-20 bg-white">
      {/* Header */}
      <section className="relative bg-pmw-navy text-white py-16 md:py-24 overflow-hidden">
        {/* Blueprint Background */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'url(/backgrounds/blueprint-views.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'lighten'
          }}
        />
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <span className="inline-block py-1 px-4 rounded-full bg-white/10 text-pmw-gold font-bold text-xs uppercase tracking-wider mb-4 border border-white/10">
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">Our Story</h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
            Born from a miracle in Tembisa, driven by a mission to restore dignity through mobility. 100% black-owned and community focused.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
            {/* Image */}
            <div className="w-full lg:w-1/2">
              <div className="relative">
                <img
                  src={ASSETS.STORY}
                  alt="Phalane Miracle Wheels Story"
                  className="w-full rounded-2xl shadow-xl"
                />
                <div className="absolute -bottom-4 -right-4 bg-pmw-orange text-white p-4 rounded-xl shadow-lg">
                  <Award size={32} />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="w-full lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-pmw-navy mb-6">The Miracle Man</h2>
              <div className="text-gray-600 text-lg leading-relaxed space-y-4">
                <p>
                  In 2009, Ntate Martin Phalane was involved in a devastating car accident that left him in a <strong className="text-pmw-orange">coma for eight months</strong>. When his family made the heartbreaking decision to switch off life support — he miraculously woke up.
                </p>
                <p>
                  Though he lost his leg, he gained a new purpose. During rehabilitation, he experienced firsthand the struggles wheelchair users face when their equipment breaks down. In 2010, he joined T-SHAD in Tembisa, teaching himself wheelchair repair.
                </p>
                <p>
                  In 2017, he founded <span className="text-pmw-navy font-bold">Phalane Miracle Wheels Repairs</span> in Tembisa. His selfless work earned him the <span className="text-pmw-navy font-bold">DStv 1Life Life Changer Award</span> in 2019.
                </p>
                <p>
                  Today, Ntate Phalane also serves children at Ithembelihle LSEN School in Germiston, proving that the biggest change we can achieve is being selfless in order to serve others.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="relative py-12 md:py-20 bg-gray-50 overflow-hidden">
        {/* Blueprint Background */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'url(/backgrounds/blueprint-wheels.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-12">
            <span className="text-pmw-orange font-bold uppercase tracking-wider text-sm">What Drives Us</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-pmw-navy mt-2">Our Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <Heart size={28} />, title: 'Dignity', desc: 'Every person deserves to live with dignity, regardless of their physical abilities.' },
              { icon: <Users size={28} />, title: 'Community', desc: 'We are deeply rooted in our community and committed to giving back.' },
              { icon: <Star size={28} />, title: 'Excellence', desc: 'We never compromise on quality because your safety depends on it.' }
            ].map((value, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow text-center">
                <div className="w-16 h-16 bg-pmw-light text-pmw-navy rounded-xl flex items-center justify-center mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-pmw-navy mb-2">{value.title}</h3>
                <p className="text-gray-500">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <span className="text-pmw-orange font-bold uppercase tracking-wider text-sm">Leadership</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-pmw-navy mt-2">Meet Our Team</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
            {LEADERS.map((leader, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow flex flex-col h-full">
                <div className="aspect-[4/3] overflow-hidden relative flex-shrink-0">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pmw-navy/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-2xl font-bold text-white">{leader.name}</h3>
                    <span className="text-pmw-gold font-bold text-sm uppercase tracking-wider">{leader.role}</span>
                  </div>
                </div>
                <div className="p-6 flex-grow">
                  <p className="text-gray-600">{leader.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 md:py-20 bg-pmw-navy">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">Our Mission</h2>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            "To provide high-quality, affordable wheelchair repair and customisation services, restoring independence and dignity through compassionate, innovative solutions."
          </p>
          <div className="mt-8 flex items-center justify-center gap-2">
            {[1,2,3,4,5].map(i => <Star key={i} className="text-pmw-gold fill-current" size={24} />)}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
