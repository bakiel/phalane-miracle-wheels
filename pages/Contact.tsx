import React, { useState } from 'react';
import { CONTACT_INFO, ASSETS } from '../constants';
import { MapPin, Phone, Mail, Clock, Send, Download, FileText, ClipboardList, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const FORMSPREE_ID = 'manrbrre';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          service: formData.service,
          message: formData.message,
          _subject: `New PMW Enquiry: ${formData.service || 'General'} - ${formData.name}`
        })
      });

      if (response.ok) {
        setFormState('success');
        setFormData({ name: '', phone: '', email: '', service: '', message: '' });
      } else {
        setFormState('error');
      }
    } catch {
      setFormState('error');
    }
  };

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="relative bg-pmw-navy text-white py-16 md:py-24 overflow-hidden">
        {/* Blueprint Background */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'url(/backgrounds/blueprint-side.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'lighten'
          }}
        />
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <span className="inline-block py-1 px-4 rounded-full bg-white/10 text-pmw-gold font-bold text-xs uppercase tracking-wider mb-4 border border-white/10">
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">Contact Us</h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
            Ready to restore your mobility? Our team in Alexandra is here to help.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          {/* Mobile: Form First, then Info | Desktop: Side by side */}
          <div className="flex flex-col-reverse lg:flex-row gap-10 lg:gap-12">

            {/* Contact Info - Shows second on mobile */}
            <div className="w-full lg:w-5/12">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-pmw-navy mb-6">Let's Get Moving</h2>
              <p className="text-gray-500 mb-6">
                Whether you need a quick repair or a complete overhaul, reach out today. We're here to help.
              </p>

              <div className="space-y-3">
                {[
                  { icon: <MapPin size={18} />, title: "Visit Us", content: CONTACT_INFO.address },
                  { icon: <Phone size={18} />, title: "Call Us", content: `${CONTACT_INFO.phone1} / ${CONTACT_INFO.phone2}` },
                  { icon: <Mail size={18} />, title: "Email Us", content: CONTACT_INFO.email },
                  { icon: <Clock size={18} />, title: "Hours", content: "Mon - Fri: 08:00 - 17:00 | Sat: 08:00 - 13:00" }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-white rounded-xl shadow-sm border border-gray-100">
                    <div className="bg-pmw-light p-2.5 rounded-lg text-pmw-navy shrink-0">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-pmw-navy text-sm">{item.title}</h3>
                      <p className="text-gray-600 text-sm mt-0.5 break-words">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Embed - Hidden on mobile to avoid crowding */}
              <div className="hidden md:block mt-6 rounded-xl overflow-hidden shadow-lg h-52 bg-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3583.7936857858!2d28.107!3d-26.1066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDA2JzI0LjAiUyAyOMKwMDYnMjUuMiJF!5e0!3m2!1sen!2sza!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Phalane Miracle Wheels Location"
                ></iframe>
              </div>

              {/* Downloads Section */}
              <div className="mt-6">
                <h3 className="text-lg font-bold text-pmw-navy mb-3">Download Resources</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href="/downloads/PMW_Company_Profile.pdf"
                    download="Phalane_Miracle_Wheels_Profile.pdf"
                    className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-pmw-orange hover:shadow-md transition-all group"
                  >
                    <div className="w-12 h-12 bg-pmw-navy rounded-xl flex items-center justify-center text-white group-hover:bg-pmw-orange transition-colors">
                      <FileText size={22} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-pmw-navy text-sm">Company Profile</div>
                      <div className="text-xs text-gray-500">PDF • 9.3 MB</div>
                    </div>
                    <Download size={18} className="text-pmw-orange" />
                  </a>
                  <a
                    href="/downloads/PMW_Service_Request_Form.pdf"
                    download="PMW_Service_Request_Form.pdf"
                    className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-pmw-orange hover:shadow-md transition-all group"
                  >
                    <div className="w-12 h-12 bg-pmw-orange rounded-xl flex items-center justify-center text-white group-hover:bg-pmw-navy transition-colors">
                      <ClipboardList size={22} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-pmw-navy text-sm">Service Request Form</div>
                      <div className="text-xs text-gray-500">PDF • 69 KB</div>
                    </div>
                    <Download size={18} className="text-pmw-orange" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form - Shows first on mobile */}
            <div className="w-full lg:w-7/12">
              <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10">
                {formState === 'success' ? (
                  <div className="text-center py-8">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={40} className="text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-pmw-navy mb-2">Message Sent!</h3>
                    <p className="text-gray-500 mb-6">
                      Thank you for reaching out. We'll get back to you within 24-48 hours.
                    </p>
                    <button
                      onClick={() => setFormState('idle')}
                      className="px-6 py-3 bg-pmw-navy text-white rounded-full font-bold hover:bg-pmw-orange transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl md:text-2xl font-bold text-pmw-navy mb-6">Send us a message</h3>

                    {formState === 'error' && (
                      <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
                        <AlertCircle size={20} className="text-red-500 shrink-0" />
                        <p className="text-red-700 text-sm">Something went wrong. Please try again or call us directly.</p>
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Name *</label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full bg-gray-50 border border-gray-200 focus:border-pmw-orange focus:bg-white rounded-xl px-4 py-3 outline-none transition-all"
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Phone *</label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            className="w-full bg-gray-50 border border-gray-200 focus:border-pmw-orange focus:bg-white rounded-xl px-4 py-3 outline-none transition-all"
                            placeholder="076 123 4567"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full bg-gray-50 border border-gray-200 focus:border-pmw-orange focus:bg-white rounded-xl px-4 py-3 outline-none transition-all"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Service Required</label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full bg-gray-50 border border-gray-200 focus:border-pmw-orange focus:bg-white rounded-xl px-4 py-3 outline-none transition-all text-pmw-navy"
                        >
                          <option value="">Select a service...</option>
                          <option value="General Repair">General Repair</option>
                          <option value="Custom Modification">Custom Modification</option>
                          <option value="Wheelchair Rental">Wheelchair Rental</option>
                          <option value="Training Programme">Training Programme</option>
                          <option value="Transport Service">Transport Service</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Message *</label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={4}
                          className="w-full bg-gray-50 border border-gray-200 focus:border-pmw-orange focus:bg-white rounded-xl px-4 py-3 outline-none transition-all resize-none"
                          placeholder="Tell us how we can help..."
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        disabled={formState === 'submitting'}
                        className="w-full bg-pmw-orange text-white font-bold py-4 rounded-xl shadow-lg hover:bg-pmw-navy transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {formState === 'submitting' ? (
                          <>
                            <Loader2 size={20} className="animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={20} />
                            Send Message
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
