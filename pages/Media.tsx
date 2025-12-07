import React from 'react';
import { ASSETS } from '../constants';
import { PlayCircle, Newspaper, ExternalLink, Tv, Image } from 'lucide-react';

const Media: React.FC = () => {
  const videos = [
    {
      id: '93WP9zlW2gc',
      title: 'Restoring Mobility in Alexandra',
      source: 'YouTube'
    },
    {
      id: 'MhvM8zfFJVM',
      title: 'Phalane Miracle Wheels Feature',
      source: 'YouTube'
    }
  ];

  const articles = [
    {
      title: 'Rolling Inspiration Feature',
      source: 'Rolling Inspiration Magazine',
      description: 'Our journey in this leading disability publication.',
      link: 'https://share.google/QCwTuGmIZaGlHTBqw',
      icon: <Newspaper size={24} />,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Thisability Newspaper',
      source: 'Thisability',
      description: 'Community coverage of our services.',
      link: 'https://share.google/urMns1gZkpv2wMVCJ',
      icon: <Newspaper size={24} />,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      title: 'DStv Feature Coverage',
      source: 'DStv',
      description: 'Television feature on our impact.',
      link: 'https://share.google/J3qazXkhWT3ei8J6z',
      icon: <Tv size={24} />,
      color: 'bg-cyan-100 text-cyan-600'
    },
    {
      title: 'DStv Community Spotlight',
      source: 'DStv',
      description: 'Highlighting our community work.',
      link: 'https://share.google/9Z4A0L6Io1jeQArqY',
      icon: <Tv size={24} />,
      color: 'bg-cyan-100 text-cyan-600'
    }
  ];

  const galleryImages = [
    ASSETS.HERO,
    ASSETS.ABOUT_PORTRAIT,
    ASSETS.TESTIMONIAL,
    ASSETS.SERVICES,
    ASSETS.IMPACT,
    ASSETS.STORY,
    ASSETS.CARE,
    ASSETS.EVENT
  ];

  return (
    <div className="pt-20 bg-gray-50 min-h-screen">
      {/* HEADER */}
      <section className="relative bg-pmw-navy text-white py-16 md:py-24 overflow-hidden">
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
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <span className="inline-block py-1 px-4 rounded-full bg-white/10 text-pmw-gold font-bold text-xs uppercase tracking-wider mb-4 border border-white/10">
            Press & News
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">In The Media</h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
            Watch our story unfold and read about how we are making headlines in the community.
          </p>
        </div>
      </section>

      {/* VIDEO SECTION */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-pmw-orange rounded-full text-white">
              <PlayCircle size={24} />
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-pmw-navy">Video Features</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {videos.map((video) => (
              <div key={video.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <div className="aspect-video w-full bg-gray-900 relative">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  ></iframe>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-pmw-navy">{video.title}</h3>
                  <span className="text-sm text-gray-500">{video.source}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRESS ARTICLES SECTION */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-white rounded-3xl shadow-lg p-6 md:p-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-pmw-navy rounded-full text-white">
                <Newspaper size={24} />
              </div>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-pmw-navy">Press Coverage</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {articles.map((article, index) => (
                <a
                  key={index}
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-50 rounded-2xl p-5 hover:bg-white hover:shadow-lg border border-transparent hover:border-pmw-orange/20 transition-all group flex flex-col h-full"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${article.color}`}>
                    {article.icon}
                  </div>
                  <h3 className="text-base font-bold text-pmw-navy mb-1 group-hover:text-pmw-orange transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 flex-grow">{article.description}</p>
                  <div className="flex items-center text-sm font-bold text-pmw-navy mt-auto">
                    Read <ExternalLink size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="py-12 md:py-16 pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-pmw-gold rounded-full text-white">
              <Image size={24} />
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-pmw-navy">Photo Gallery</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {galleryImages.map((src, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden bg-gray-100 hover:shadow-lg transition-shadow group">
                <img
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Media;
