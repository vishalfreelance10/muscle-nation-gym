import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Dumbbell, Heart, Users } from 'lucide-react';

export default function MuscleNationFitness() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });


  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  const heroImages = [
    '/images/hero1.webp',
    '/images/hero2.webp',
    '/images/hero3.webp',
    '/images/hero4.webp',
    '/images/hero5.webp',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitted(false);
    const phoneDigits = formData.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setSubmitError('Please enter a phone number with 7 to 15 digits.');
      return;
    }
    const form = e.currentTarget;
    const payload = new URLSearchParams(new FormData(form));
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });
      if (!response.ok) throw new Error('Form submission failed');
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch {
      setSubmitError('We could not send your inquiry. Please try again or call us.');
    }
  };

  const whatsappClick = (message = 'Hi, I would like to know more about Muscle Nation Fitness.') => {
    window.open(`https://wa.me/919503363863?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const callClick = () => {
    window.location.href = 'tel:+919503363863';
  };

  return (
    <div className="bg-black text-white">
      {/* Floating WhatsApp Button */}
      <button
        onClick={whatsappClick}
        aria-label="Chat with Muscle Nation Fitness on WhatsApp"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 p-4 rounded-full shadow-lg z-50 transition"
      >
        <svg className="w-6 h-6" fill="white" viewBox="0 0 24 24">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.79.47 3.47 1.29 4.92L2 22l5.29-1.38c1.41.75 3.03 1.18 4.75 1.18h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.51 2 12.04 2zm0 18.15h-.01c-1.51 0-2.99-.4-4.29-1.16l-.31-.18-3.15.82.84-3.07-.2-.32c-.83-1.32-1.27-2.85-1.27-4.42 0-4.59 3.74-8.33 8.33-8.33 2.22 0 4.32.87 5.89 2.44a8.28 8.28 0 012.44 5.89c0 4.6-3.74 8.33-8.27 8.33zm4.56-6.24c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.16.25-.64.81-.79.98-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.24-1.48-1.39-1.73-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.13-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.42.06-.65.31-.22.25-.85.83-.85 2.03 0 1.2.87 2.35.99 2.51.12.16 1.71 2.61 4.15 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.15.2-.57.2-1.05.14-1.15-.06-.11-.22-.17-.47-.29z" />
        </svg>
      </button>

      {/* Navigation */}
      <nav className="bg-black border-b border-red-600 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/images/favicon.webp" alt="Muscle Nation Fitness logo" className="h-10 w-10 rounded-full" />
            <h1 className="text-2xl font-bold">
              <span className="text-white">MUSCLE NATION</span>
              <span className="text-red-600 ml-2">FITNESS</span>
            </h1>
          </div>
          <button type="button" className="md:hidden text-white p-2" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span className="text-2xl" aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
          </button>
          <div className={`${menuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row gap-4 md:gap-6 absolute md:static top-full left-0 right-0 bg-black md:bg-transparent px-6 py-4 md:p-0`}>
            {['About', 'Trainers', 'Pricing', 'Gallery', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="hover:text-red-600 transition">{item}</a>)}
          </div>
        </div>
      </nav>

      <section className="relative min-h-screen w-full px-6 text-center overflow-hidden flex flex-col md:flex-row">
        {/* Left side - Text */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start py-16 md:py-0 md:pl-12">
          <h2 className="text-4xl sm:text-6xl font-bold mb-6">
            <span className="text-white">WE ARE</span>
            <br />
            <span className="text-red-600 text-5xl sm:text-7xl drop-shadow-lg">OPEN NOW</span>
          </h2>
          <p className="text-gray-200 text-xl mb-8">GET READY TO TRANSFORM YOUR BODY AND MIND.</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <button onClick={whatsappClick} className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-xl font-bold">WhatsApp Now</button>
            <button onClick={callClick} className="border-2 border-red-600 px-8 py-3 rounded font-bold">Call Us</button>
          </div>
        </div>

        {/* Right side - Images Carousel */}
        <div className="w-full md:w-1/2 relative h-[55vh] md:h-screen">
          {heroImages.map((img, i) => (
            <img key={i} src={img} alt={`Hero ${i + 1}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === currentHeroIndex ? 'opacity-100' : 'opacity-0'
                }`} />
          ))}

          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
            {heroImages.map((_, i) => (
              <button key={i} aria-label={`Show hero image ${i + 1}`} aria-pressed={i === currentHeroIndex} onClick={() => setCurrentHeroIndex(i)}
                className={`w-3 h-3 rounded-full ${i === currentHeroIndex ? 'bg-red-600 w-8' : 'bg-white/50'}`} />
            ))}
          </div>

          <button aria-label="Show previous hero image" onClick={() => setCurrentHeroIndex(currentHeroIndex === 0 ? heroImages.length - 1 : currentHeroIndex - 1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/30 p-2 rounded-full z-20">←</button>
          <button aria-label="Show next hero image" onClick={() => setCurrentHeroIndex((currentHeroIndex + 1) % heroImages.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/30 p-2 rounded-full z-20">→</button>
        </div>
      </section>
      {/* About Section */}
      <section id="about" className="scroll-mt-16 py-20 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12">
            <span className="text-red-600">ABOUT</span> MUSCLE NATION
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Dumbbell className="w-16 h-16 mx-auto mb-4 text-red-600" />
              <h4 className="text-xl font-bold mb-2">State-of-the-Art Equipment</h4>
              <p className="text-gray-400">Premium dumbbells, machines, and cardio equipment for complete fitness</p>
            </div>
            <div className="text-center">
              <Users className="w-16 h-16 mx-auto mb-4 text-red-600" />
              <h4 className="text-xl font-bold mb-2">Expert Trainers</h4>
              <p className="text-gray-400">Certified professionals dedicated to your fitness goals</p>
            </div>
            <div className="text-center">
              <Heart className="w-16 h-16 mx-auto mb-4 text-red-600" />
              <h4 className="text-xl font-bold mb-2">Community Focused</h4>
              <p className="text-gray-400">Join a supportive community committed to transformation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section id="trainers" className="scroll-mt-16 py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12">
            OUR <span className="text-red-600">TRAINERS</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Rajesh Singh', specialty: 'Strength Training', image: '/images/trainer 1.webp' },
              { name: 'Pranav Sharma', specialty: 'HIIT & Cardio', image: '/images/trainer 2.webp' },
              { name: 'Vikram Patel', specialty: 'Bodybuilding', image: '/images/trainer 3.webp' }
            ].map((trainer, i) => (
              <div key={i} className="text-center">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-80 object-cover mb-4 rounded"
                />
                <h4 className="text-xl font-bold">{trainer.name}</h4>
                <p className="text-red-600">{trainer.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="scroll-mt-16 py-20 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12">
            MEMBERSHIP <span className="text-red-600">PLANS</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'BASIC', price: '₹1,999', features: ['Gym Access', 'Lockers', 'Water'] },
              { name: 'STANDARD', price: '₹3,999', features: ['Gym Access', 'Trainer Sessions', 'Locker', 'Water', 'Nutrition Plan'], highlight: true },
              { name: 'PREMIUM', price: '₹5,999', features: ['Gym Access', 'Personal Trainer', 'Locker', 'Water', 'Nutrition + Meal Plan', 'Group Classes'] }
            ].map((plan, i) => (
              <div
                key={i}
                className={`p-8 rounded ${plan.highlight
                  ? 'bg-red-600 transform scale-105'
                  : 'bg-black border-2 border-red-600'
                  }`}
              >
                <h4 className="text-2xl font-bold mb-2">{plan.name}</h4>
                <p className="text-4xl font-bold mb-6">{plan.price}</p>
                <p className="text-sm text-gray-300 mb-6">per month</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center">
                      <span className="text-green-400 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => whatsappClick(`Hi, I would like to join the ${plan.name} plan (${plan.price} per month).`)}
                  aria-label={`Join ${plan.name} plan for ${plan.price} per month via WhatsApp`}
                  className="w-full bg-white text-black font-bold py-2 rounded hover:bg-gray-200 transition"
                >
                  JOIN NOW
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="scroll-mt-16 py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12">
            OUR <span className="text-red-600">FACILITY</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              '/images/gym1.jpg',
              '/images/gym2.jpg',
              '/images/gym3.jpg',
              '/images/gym4.jpg',
              '/images/gym5.jpg',
              '/images/gym6.jpg'
            ].map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Facility ${i + 1}`}
                className="w-full h-80 object-cover rounded hover:opacity-80 transition cursor-pointer"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-16 py-20 px-6 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center mb-12">
            GET IN <span className="text-red-600">TOUCH</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <form name="contact" method="POST" data-netlify="true" onSubmit={handleSubmit} className="space-y-4">
                <input type="hidden" name="form-name" value="contact" />
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-black border-2 border-red-600 px-4 py-2 rounded-2xl text-white placeholder-gray-500"
                  aria-label="Your name"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-black border-2 border-red-600 px-4 py-2 rounded-2xl text-white placeholder-gray-500"
                  aria-label="Your email (optional)"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-black border-2 border-red-600 px-4 py-2 rounded-2xl text-white placeholder-gray-500"
                  aria-label="Your phone number"
                  pattern="[0-9+() .-]{7,20}"
                  title="Enter a valid phone number"
                  required
                />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full bg-black border-2 border-red-600 px-4 py-2 rounded-2xl text-white placeholder-gray-500"
                  aria-label="Your message (optional)"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 px-6 py-3 rounded-2xl font-bold transition"
                >
                  SEND MESSAGE
                </button>
                {submitted && (
                  <p role="status" className="text-green-400 text-center">Thanks! Your inquiry was received.</p>
                )}
                {submitError && <p role="alert" className="text-red-400 text-center">{submitError}</p>}
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="border-2 border-red-600 p-6 rounded">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-red-600 mb-2">LOCATION</h4>
                    <p className="text-gray-300">2nd floor, ITI Rd, above Naivaidyam hotel, Goodwill Society, Sanewadi, Aundh, Pune, Maharashtra 411067</p>
                  </div>
                </div>
              </div>

              <div className="border-2 border-red-600 p-6 rounded">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-red-600 mb-2">PHONE</h4>
                    <a className="text-gray-300 hover:text-white" href="tel:+918080229273" aria-label="Call Muscle Nation Fitness at plus 91 80802 29273">+91 8080229273</a>
                  </div>
                </div>
              </div>


              {/* Google Maps Embed */}
              {/* Google Maps Embed */}
              <div className="rounded-2xl overflow-hidden h-80">
                <iframe
                  title="Muscle Nation Fitness location map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.4823443351065!2d73.8066984751924!3d18.552280582547436!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf75b7648adb%3A0xe41df9577e7916ad!2sMuscle%20Nation%20Fitness!5e0!3m2!1sen!2sin!4v1789122220629!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-red-600 py-8 px-6 text-center text-gray-500">
        <p>© {new Date().getFullYear()} Muscle Nation Fitness. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
