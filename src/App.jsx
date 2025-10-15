import { useState, useEffect, useRef } from 'react';
import { Menu, X, Code, Smartphone, MessageSquare, Mail, Bot, Wrench, ChevronRight, Phone, MapPin, Rocket, Star, Sparkles, Check } from 'lucide-react';
import { motion } from "framer-motion"
import '@google/model-viewer';

//splashscreen
import SplashScreen from "./splashscreen";

//whatsapp floating button
import FloatingWhatsApp from "./components/FloatingWhatsApp";

// AR Product Grid
import ProductGridAR from './components/ProductGridAR';

//3d Models
import { ThreeDProductCard } from './components/ThreeDProductCard';

//Formspree
import FormspreeForm from './components/FormspreeForm';

//Product Cards
import { 
  RotatableShoeCard, 
  ParticleAnimationCard, 
  BouncingBallCard, 
  MinimizeMaximizeCard, 
  FlipCard, 
  MorphingShapeCard 
} from './components/ProductCards';

//logo, ceo photo, showcase hero images
import logo from '/images/logo.png';
import ceoPhoto from '/images/ceo-photo.png';
import showcaseHero from '/images/showcase-hero.png';

// Service images
import serviceWebsite from '/images/service-website.png';
import serviceWhatsapp from '/images/service-whatsapp.png';
import serviceEmail from '/images/service-email.webp';
import serviceChatbot from '/images/service-chatbot.png';
import serviceMaintenance from '/images/service-maintenance.jpg';

// Industry images
import industryFashion from '/images/industry-fashion.png';
import industryRestaurant from '/images/industry-restaurant.png';
import industrySkincare from '/images/industry-skincare.png';
import industryFitness from '/images/industry-fitness.png';
import industryHome from '/images/industry-home.png';
import industryJewelry from '/images/industry-jewelry.png';
import industryCandle from '/images/industry-candlemaking.png';
import industryHair from '/images/industry-hair.png';
import industryElectronics from '/images/industry-electronics.png';

// Benefits images
import benefitsGrowth from '/images/benefits-growth.webp';
import benefitsCommunication from '/images/benefits-communication.webp';
import benefitsTrust from '/images/benefits-trust.webp';

//Product Cards images
import card1 from '/images/shoes.png';
import card2 from '/images/t-shirt.png';
import card3 from '/images/drink.png';
import card4 from '/images/necklace.png';
import card5 from '/images/vitaminC.png';
import card6 from '/images/watch.png';

export default function PrimeRadiantPortfolio() {
  const [loading, setLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const servicesRef = useRef(null);
  const industriesRef = useRef(null);
  const benefitsRef = useRef(null);
  const ourWorkRef = useRef(null);

  const base = import.meta.env.BASE_URL;

   useEffect(() => {
    const minLoadTime = 2000; // loader (5 seconds mandatory)
    const startTime = Date.now();

    const handleLoad = () => {
    const elapsedTime = Date.now() - startTime;
    const remainingTime = Math.max(0, minLoadTime - elapsedTime);
      
      setTimeout(() => {
        setLoading(false);
      }, remainingTime);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
    }

  // Animate cards on scroll into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.animate-card');
            cards.forEach((card, index) => {
            setTimeout(() => {
              card.classList.add('visible');
              card.classList.add('shake-on-scroll');
            }, index * 100);
          });
          }
        });
      },
    { threshold: 0.1 }
    
  );

    if (servicesRef.current) observer.observe(servicesRef.current);
    if (industriesRef.current) observer.observe(industriesRef.current);
    if (benefitsRef.current) observer.observe(benefitsRef.current);
    if (ourWorkRef.current) observer.observe(ourWorkRef.current);

    return () => {
      window.removeEventListener("load", handleLoad);
      observer.disconnect();
    };
  }, []);

  if (loading) {
  return <SplashScreen />;
}

  const industries = [
    { name: 'Fashion & Apparel', color: 'from-pink-500 to-purple-500', image: industryFashion},
    { name: 'Food & Beverages', color: 'from-orange-500 to-red-500', image: industryRestaurant},
    { name: 'Skincare & Beauty', color: 'from-purple-500 to-pink-500', image: industrySkincare},
    { name: 'Fitness & Wellness', color: 'from-green-500 to-teal-500', image: industryFitness},
    { name: 'Home Decor', color: 'from-blue-500 to-indigo-500', image: industryHome},
    { name: 'Jewelry & Accessories', color: 'from-yellow-500 to-pink-500', image: industryJewelry}, 
    { name: 'Candle Making', color: 'from-yellow-500 to-orange-500', image: industryCandle}, 
    { name: 'Hair & Beauty', color: 'from-pink-500 to-purple-500', image: industryHair}, 
    { name: 'Electronics & Gadgets', color: 'from-cyan-500 to-blue-500', image: industryElectronics}

  ];

  const services = [
    {
      icon: <Code className="w-12 h-12" />,
      title: 'Custom Websites & Apps',
      description: 'Beautiful, responsive websites and cross-platform apps tailored to your brand and business needs.',
      color: 'from-purple-500 to-blue-500',
      image: serviceWebsite
    },
    {
      icon: <Smartphone className="w-12 h-12" />,
      title: '3D Viewer & Augmented Reality (AR)',
      description: 'Showcase products in 3D and AR so customers can explore, rotate, and place them in their space — boosting confidence and sales. No more endless slides of 48+ product photos.',
      color: 'from-blue-500 to-cyan-500',
      modelUrl: `${base}models/iphone.glb`,
      usdz: `${base}models/iphone.usdz`,
    },
    {
      icon: <MessageSquare className="w-12 h-12" />,
      title: 'WhatsApp Integration',
      description: 'Seamless WhatsApp messaging integration for direct customer communication.',
      color: 'from-green-500 to-emerald-500',
      image: serviceWhatsapp
    },
    {
      icon: <Mail className="w-12 h-12" />,
      title: 'Email Systems',
      description: 'Professional email setup and automated email marketing solutions.',
      color: 'from-red-500 to-pink-500',
      image: serviceEmail
    },
    {
      icon: <Bot className="w-12 h-12" />,
      title: 'AI Chatbots',
      description: 'Intelligent chatbots that engage customers 24/7 and boost conversions.',
      color: 'from-purple-500 to-pink-500',
      image: serviceChatbot
    },
    {
      icon: <Wrench className="w-12 h-12" />,
      title: 'Maintenance & Support',
      description: 'Monthly maintenance plans to keep your software running smoothly.',
      color: 'from-orange-500 to-yellow-500',
      image: serviceMaintenance
    }
  ];

    const threeDProducts = [
    {
      id: 1,
      name: "Blue Vans",
      description: "Lightweight and flexible for all-day comfort.",
      rating: 5,
      reviews: 237,
      price: 68,
      modelUrl: `${base}models/shoe.glb`,
      usdz: `${base}models/shoe.usdz`,
    },
    {
      id: 2,
      name: "Grand Piano",
      description: "Elegant piano delivering rich tone and timeless sophistication.",
      rating: 3,
      reviews: 1241,
      price: 2999,
      modelUrl: `${base}models/piano.glb`,
      usdz: `${base}models/piano.usdz`,
      
    },
    {
      id: 3,
      name: "Luxury bag",
      description: "Premium handbag with gold accents and soft inner lining.",
      rating: 4,
      reviews: 94,
      price: 43,
      modelUrl: `${base}models/bag.glb`,
      usdz: `${base}models/bag.usdz`,
    },
  ];

  const showcaseProducts = [
  {
    id: 1,
    type: 'rotatable',
    name: 'Niky Runners',
    description: 'Made for comfort and speed, these shoes deliver superior grip and cushioning on every stride.',
    rating: 5,
    reviews: 61,
    price: 199,
    image: card1,
    colors: ['#DC143C', '#000000', '#4169E1', '#FFD700', '#FFFFFF']
  },
  {
    id: 2,
    type: 'particle',
    name: 'Vibrant T-shirt',
    description: 'Soft, breathable fabric that keeps you cool and confident all day.',
    price: 7.99,
    rating: 4,
    reviews: 34,
    image: card2,
    colors: ['#000000', '#FFD700','#FFFFFF']
  },
  {
    id: 3,
    type: 'bouncing',
    name: 'Monsta Energy',
    description: 'Recharge your body and mind with a burst of clean energy.',
    rating: 5,
    reviews: 103,
    price: 2.49,
    image: card3,
  },
  {
    id: 4,
    type: 'minimize',
    name: 'Diamond Necklace',
    description: 'Handcrafted 18k gold with natural diamonds',
    rating: 3,
    reviews: 813,
    price: 2499,
    image: card4,
  },
  {
    id: 5,
    type: 'flip',
    name: 'Radiance Serum',
    description: 'Vitamin C infused anti-aging formula',
    rating: 3,
    reviews: 1379,
    price: 18,
    image: card5,
  },
  {
    id: 6,
    type: 'morphing',
    name: 'Smart Watch Pro',
    description: 'Advanced fitness tracking and health monitoring',
    rating: 4,
    reviews: 946,
    price: 399,
    image: card6,
  }
];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

 const getCardSize = (index) => {
    const pattern = [
      { scale: 'scale-100', offset: 'translate-y-0' },
      { scale: 'scale-100', offset: '-translate-y-0' },
      { scale: 'scale-100', offset: 'translate-y-0' },
      { scale: 'scale-100', offset: 'translate-y-0' },
      { scale: 'scale-100', offset: '-translate-y-0' },
      { scale: 'scale-100', offset: 'translate-y-0' }
    ];
    return pattern[index % pattern.length];
  };

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden" style={{ fontFamily: "'Avenir', sans-serif" }}>
      {/* Animated Space Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-slate-900/20" />
        
        {/* Stars - small dots */}
        {[...Array(50)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
        
        {/* Bigger stars */}
        {[...Array(20)].map((_, i) => (
          <Star
            key={`bigstar-${i}`}
            className="absolute text-purple-300/30 animate-pulse"
            size={8 + Math.random() * 8}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
        
        {/* Sparkles */}
        {[...Array(15)].map((_, i) => (
          <Sparkles
            key={`sparkle-${i}`}
            className="absolute text-blue-300/20 animate-spin-slow"
            size={10 + Math.random() * 10}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${8 + Math.random() * 4}s`
            }}
          />
        ))}
        
        {/* Rockets - larger and moving */}
        {[...Array(7)].map((_, i) => (
          <Rocket
            key={`rocket-${i}`}
            className="absolute text-purple-400/20 animate-float-diagonal"
            size={24 + Math.random() * 16}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 5}s`,
              transform: `rotate(${45 + Math.random() * 45}deg)`
            }}
          />
        ))}
        
        {/* Distant dots */}
        {[...Array(100)].map((_, i) => (
          <div
            key={`dot-${i}`}
            className="absolute w-0.5 h-0.5 bg-gray-400/20 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`
            }}
          />
        ))}
        
        <div 
          className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"
        />
        <div 
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"
        />
      </div>

      {/* Navigation */}
      <nav className="fixed w-full bg-slate-950/80 backdrop-blur-xl z-50 border-b border-purple-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <button 
              onClick={scrollToTop}
              className="flex items-center space-x-3 group transition-transform hover:scale-105"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:shadow-purple-500/50 transition border border-purple-500/20 overflow-hidden">
                <img src={logo} alt="Prime Radiant Logo" className="w-full h-full object-contain" />
              </div>
              
            </button>
            
            <div className="hidden md:flex space-x-12">
              <a href="#services" className="text-gray-300 hover:text-purple-400 transition font-medium">Services</a>
              <a href="#industries" className="text-gray-300 hover:text-purple-400 transition font-medium">Industries</a>
              <a href="#benefits" className="text-gray-300 hover:text-purple-400 transition font-medium">Benefits</a>
              <a href="#ourWork" className="text-gray-300 hover:text-purple-400 transition font-medium">Our Work</a>
              <a href="#team" className="text-gray-300 hover:text-purple-400 transition font-medium">Team</a>
              <a href="#contact" className="text-gray-300 hover:text-purple-400 transition font-medium">Contact</a>
            </div>

            <button 
              className="md:hidden text-white p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-950/95 backdrop-blur-xl border-t border-purple-500/10">
            <div className="px-4 pt-2 pb-4 space-y-1">
              <a href="#services" className="block px-4 py-3 text-gray-300 hover:text-purple-400 hover:bg-purple-500/5 rounded-lg transition">Services</a>
              <a href="#industries" className="block px-4 py-3 text-gray-300 hover:text-purple-400 hover:bg-purple-500/5 rounded-lg transition">Industries</a>
              <a href="#benefits" className="block px-4 py-3 text-gray-300 hover:text-purple-400 hover:bg-purple-500/5 rounded-lg transition">Benefits</a>
              <a href="#team" className="block px-4 py-3 text-gray-300 hover:text-purple-400 hover:bg-purple-500/5 rounded-lg transition">Team</a>
              <a href="#contact" className="block px-4 py-3 text-gray-300 hover:text-purple-400 hover:bg-purple-500/5 rounded-lg transition">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative 
             pt-24 lg:pt-32 
             pb-8 lg:pb-20 
             px-4 min-h-[85vh] lg:min-h-screen 
             flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="space-y-8 max-w-4xl mx-auto text-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight" >
                Prime Radiant
                <div className="relative inline-block ml-4">
                  <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                    Softwares
                  </span>
                  <svg className="absolute -bottom-5 left-0 w-full h-4" viewBox="0 0 300 12" preserveAspectRatio="none">
                    <path
                      d="M0,6 Q75,2 150,6 T300,6"
                      fill="none"
                      stroke="url(#paint-gradient)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="paint-stroke"
                    />
                    <defs>
                      <linearGradient id="paint-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#a855f7" />
                        <stop offset="50%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#3b82f6" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 font-light">
                Transforming Instagram Businesses into Digital Powerhouses
              </p>
            </div>

            <p className="text-md text-gray-500 leading-relaxed">
              We build stunning websites and mobile apps for fashion brands, automotive, skincare businesses, and more. 
              Professional solutions with WhatsApp integration, email systems, 3D product viewer, Augmented Reality (AR) and AI chatbots.
            </p>

            <div className="relative w-full max-w-6xl mx-auto rounded-3xl border-2 border-purple-500/30 bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-sm overflow-hidden group hover:border-purple-500/50 transition">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 group-hover:from-purple-500/20 group-hover:to-blue-500/20 transition" />
            <img 
              src={showcaseHero} 
              alt="Showcase" 
              className="w-full h-auto aspect-[16/9]" // adjust 16/9 to your image's actual ratio
            />
          </div>
            
            <a 
              href="#contact" 
              className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold text-lg rounded-2xl hover:from-purple-700 hover:to-blue-700 transition transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 group"
            >
              Get Your Website/App Now 
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

{/* Services Section */}
<motion.section 
  id="services" 
  ref={servicesRef} 
  className="relative py-8 px-4"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true}}
>
  <div className="max-w-7xl mx-auto">
    {/* Heading */}
    <motion.div 
      className="text-center mb-16 space-y-4"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: false, amount: 0.2 }}
    >
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white">
        Services
      </h2>
      <p className="text-gray-500 text-lg max-w-2xl mx-auto">
        Everything you need to take your business online and scale it efficiently
      </p>
    </motion.div>
    
    {/* Cards */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((service, index) => {
        const { scale, offset } = getCardSize(index);
        return (
          <motion.div
            key={index}
            className={`animate-card group relative ${scale} ${offset}`}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            viewport={{ once: false, amount: 0.2 }}
          >
            <div className="relative bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-purple-500/20 h-full overflow-hidden hover:scale-100">
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color}`} />
              
              <div className="relative w-full h-48 rounded-2xl bg-slate-900/50 mb-6 flex items-center justify-center overflow-hidden">
                {index === 1 && service.modelUrl ? (
                <model-viewer
                  src={service.modelUrl}
                  alt={service.title}
                  camera-controls
                  auto-rotate
                  rotation-per-second="30deg"
                  shadow-intensity="1"
                  style={{ width: "100%", height: "100%", background: "transparent" }}
                ></model-viewer>
              ) : (
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-contain"
                />
              )}
              </div>
              
              <div className={`text-transparent bg-gradient-to-r ${service.color} bg-clip-text mb-4 group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-black text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-400 group-hover:to-blue-400 transition">
                {service.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
            </div>
          </motion.div>
        )
      })}
    </div>
  </div>
</motion.section>


      {/* Quote Section */}
      <section className="relative py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="relative bg-orange-500/35 text-white p-6 sm:p-8 rounded-tl-3xl rounded-br-3xl border border-orange-500">            
            {/* Top-left quote mark */}
            <span className="absolute top-2 left-5 text-4xl sm:text-5xl text-orange-500 font-serif opacity-80">“</span>
            {/* Quote text */}
            <blockquote className="relative text-center text-base sm:text-lg md:text-xl leading-relaxed font-medium z-10">
              When digital transformation is done right, it's like a caterpillar turning into a butterfly, but when done wrong, all you have is a really fast caterpillar
            </blockquote>
            {/* Bottom-right quote mark */}
            <span className="absolute bottom-8 right-5 text-4xl sm:text-5xl text-orange-500 font-serif opacity-80">”</span>
            {/* Author */}
            <p className="mt-4 text-sm sm:text-base md:text-lg text-orange-400 font-semibold text-center">
              ~ George Westerman
            </p>
          </div>
        </div>
      </section>

{/* Industries Section */}
<motion.section 
  id="industries" 
  ref={industriesRef} 
  className="relative py-8 px-4"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true}}
>
  <div className="max-w-7xl mx-auto">
    {/* Heading */}
    <motion.div 
      className="text-center mb-16 space-y-4"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: false, amount: 0.2 }}
    >
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white">
        Industries We Serve
      </h2>
      <p className="text-gray-500 text-lg">
        Specialized solutions for Instagram-based businesses
      </p>
    </motion.div>
    
    {/* Cards */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {industries.map((industry, index) => {
        const { scale, offset } = getCardSize(index);
        return (
          <motion.div
            key={index}
            className={`animate-card group relative ${scale} ${offset}`}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            viewport={{ once: false, amount: 0.2 }}
          >
            <div className="relative bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20 h-full overflow-hidden hover:animate-shake">
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${industry.color}`} />
              
              <div className="relative w-60 h-40 mx-auto rounded-2xl bg-slate-900/50 mb-6 flex items-center justify-center overflow-hidden border border-purple-500/10">
                <img src={industry.image} alt={industry.name} className="w-full h-full object-contain" />
              </div>
              
              <h3 className="text-xl font-bold text-white text-center group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-400 group-hover:to-blue-400 transition">
                {industry.name}
              </h3>
            </div>
          </motion.div>
        )
      })} 
    <div className="col-span-full flex justify-center mt-6">
    <span className="text-white text-xl font-avenir-italic">
      And many more...
    </span>  
    </div>  
    </div>
  </div>
</motion.section>


      {/* Quote Section */}
      <section className="relative py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="relative bg-orange-500/35 text-white p-6 sm:p-8 rounded-tl-3xl rounded-br-3xl border border-orange-500">            
            {/* Top-left quote mark */}
            <span className="absolute top-2 left-5 text-4xl sm:text-5xl text-orange-500 font-serif opacity-80">“</span>
            {/* Quote text */}
            <blockquote className="relative text-center text-base sm:text-lg md:text-xl leading-relaxed font-medium z-10">
              Websites promote you <span className="text-orange-400">24/7</span>: No employee will do that.
            </blockquote>
            {/* Bottom-right quote mark */}
            <span className="absolute bottom-8 right-5 text-4xl sm:text-5xl text-orange-500 font-serif opacity-80">”</span>
            {/* Author */}
            <p className="mt-4 text-sm sm:text-base md:text-lg text-orange-400 font-semibold text-center">
              ~ Paul Cookson
            </p>
          </div>
        </div>
      </section>

{/* Why You Need This / Benefits Section */}
<motion.section 
  id="benefits" 
  ref={benefitsRef} 
  className="relative py-8 px-4"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true}}
>
  <div className="max-w-7xl mx-auto">
    {/* Heading */}
    <motion.div 
      className="text-center mb-16 space-y-4"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: false, amount: 0.2 }}
    >
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white">
        Benefits
      </h2>
      <p className="text-gray-500 text-lg">
        The tools that separate growing businesses from stagnant ones
      </p>
    </motion.div>
    
    {/* Cards */}
    <div className="grid md:grid-cols-3 gap-8">
      {[
        {
          image: benefitsGrowth,
          title: 'Reach More Customers and Sales',
          description: 'Your customers are online. A professional website and mobile app put your business where your audience is—accessible 24/7. No more missed opportunities.',
          color: 'from-purple-500 to-blue-500',                    
        },
        {
          image: benefitsCommunication,
          title: 'Automate Customer Communication',
          description: 'WhatsApp integration and AI chatbots respond instantly to inquiries, book appointments, and answer questions—even while you sleep. Focus on running your business, not answering repetitive messages.',
          color: 'from-green-500 to-teal-500'
        },
        {
          image: benefitsTrust,
          title: 'Build Trust & Credibility',
          description: 'Professional email systems and a polished online presence separate serious businesses from hobbyists. Show customers you\'re legitimate, established, and here to stay.',
          color: 'from-pink-500 to-orange-500'
        }
      ].map((item, index) => (
        <motion.div
          key={index}
          className="animate-card group relative"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: index * 0.2 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <div className="relative bg-slate-900/50 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20 h-full overflow-hidden hover:animate-bounce">
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color}`} />
            
            <div className="relative w-full h-40 rounded-2xl bg-slate-900/50 mb-6 flex items-center justify-center overflow-hidden">
              <img src={item.image} className="w-full h-full object-contain" />
            </div>
            
            <h3 className="text-2xl font-black text-white mb-4">
              {item.title}
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</motion.section>

      {/* Quote Section */}
      <section className="relative py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="relative bg-orange-500/35 text-white p-6 sm:p-8 rounded-tl-3xl rounded-br-3xl border border-orange-500">            
            {/* Top-left quote mark */}
            <span className="absolute top-2 left-5 text-4xl sm:text-5xl text-orange-500 font-serif opacity-80">“</span>
            {/* Quote text */}
            <blockquote className="relative text-center text-base sm:text-lg md:text-xl leading-relaxed font-medium z-10">
              The future of commerce is about creating experiences, not just selling products.
            </blockquote>
            {/* Bottom-right quote mark */}
            <span className="absolute bottom-8 right-5 text-4xl sm:text-5xl text-orange-500 font-serif opacity-80">”</span>
            {/* Author */}
            <p className="mt-4 text-sm sm:text-base md:text-lg text-orange-400 font-semibold text-center">
              ~ Brian Chesky
            </p>
          </div>
        </div>
      </section>

  {/* Product Showcase Section */}
  <section id="ourWork" ref={ourWorkRef} className="relative py-8 px-4">
    <div className="max-w-7xl mx-auto">
      {/* Main Heading */}
      <motion.div 
        className="text-center mb-10 space-y-4"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white">
          See What We Build
        </h2>
        <p className="text-gray-500 text-lg">
          Interactive product cards that convert browsers into buyers
        </p>
      </motion.div>

      {/* --- Mini Section 1: 3D View --- */}
      <motion.div className="mb-12">
        <h3 className="text-2xl font-bold text-white mb-3 px-5">Immersive 3D View</h3>
        <p className="text-gray-400 text-sm mb-6 px-5 flex flex-col md:flex-row md:flex-wrap md:gap-x-8 md:gap-y-2 space-y-2 md:space-y-0">
          {[
            "Rotate and zoom products in full 3D",
            "Explore every angle before making a decision",
            "Engaging experience that increases confidence in purchase",
          ].map((text, idx) => (
            <span key={idx} className="flex items-center md:w-auto">
              <span className="inline-flex items-center justify-center w-5 h-5 min-w-[20px] min-h-[20px] bg-green-600 rounded-md mr-2 flex-shrink-0">
              <Check size={12} className="text-white" />
              </span>
              {text}
            </span>
          ))}
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 p-5">
          {threeDProducts.map((product, index) => (
            <motion.div
              key={product.id}
              className="h-[350px]"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: false, amount: 0.2 }}
            >
              <ThreeDProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* --- Mini Section 2: AR with Carousel --- */}
      <motion.div className="mb-12">
        <h3 className="text-2xl font-bold text-white mb-3 px-5">Augmented Reality (AR)</h3>
        <p className="text-gray-400 text-sm mb-6 px-5 flex flex-col md:flex-row md:flex-wrap md:gap-x-8 md:gap-y-2 space-y-2 md:space-y-0">
          {[
            "Place products in your room for realistic preview",
            "Snap items to floor or tabletop for accuracy",
            "Rotate, drag and zoom products in full 3D",
            "Quickly switch between related products using thumbnails (On Android)",
            "Multi-product placement with interactive controls (Coming Soon)",
          ].map((text, idx) => (
            <span key={idx} className="flex items-center md:w-auto">
              <span className="inline-flex items-center justify-center w-5 h-5 min-w-[20px] min-h-[20px] bg-green-600 rounded-md mr-2 flex-shrink-0">
              <Check size={12} className="text-white" />
              </span>
              {text}
            </span>
          ))}
        </p>
        <span className="block w-full p-5 text-white font-avenir-italic" font-avenir italic >Click "Place in your room" to experience Augmented Reality</span>

        {/* AR Product Grid */}
        <div className="p-5">
          <ProductGridAR />
        </div>
      </motion.div>

      {/* --- Mini Section 3: Modern Product Cards --- */}
      <motion.div>
        <h3 className="text-2xl font-bold text-white mb-3 px-5">Modern Product Cards</h3>
        <p className="text-gray-400 text-sm mb-6 px-5 flex flex-col md:flex-row md:flex-wrap md:gap-x-8 md:gap-y-2 space-y-2 md:space-y-0">
          {[
            "Engaging, interactive cards designed for conversion",
            "Support rotatable, particle, flipping, morphing effects",
            "Fully responsive for desktop and mobile experiences",
          ].map((text, idx) => (
            <span key={idx} className="flex items-center md:w-auto">
              <span className="inline-flex items-center justify-center w-5 h-5 min-w-[20px] min-h-[20px] bg-green-600 rounded-md mr-2 flex-shrink-0">
              <Check size={12} className="text-white" />
              </span>
              {text}
            </span>
          ))}
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-18 p-5 ">
          {showcaseProducts.map((product, index) => (
            <div
              key={product.id} 
              className="w-full"             
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              viewport={{ once: false, amount: 0.2 }}
            >
              {product.type === 'rotatable' && <RotatableShoeCard product={product} />}
              {product.type === 'particle' && <ParticleAnimationCard product={product} />}
              {product.type === 'bouncing' && <BouncingBallCard product={product} />}
              {product.type === 'minimize' && <MinimizeMaximizeCard product={product} />}
              {product.type === 'flip' && <FlipCard product={product} />}
              {product.type === 'morphing' && <MorphingShapeCard product={product} />}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>

  {/* Quote Section */}
      <section className="relative py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="relative bg-orange-500/35 text-white p-6 sm:p-8 rounded-tl-3xl rounded-br-3xl border border-orange-500">            
            {/* Top-left quote mark */}
            <span className="absolute top-2 left-5 text-4xl sm:text-5xl text-orange-500 font-serif opacity-80">“</span>
            {/* Quote text */}
            <blockquote className="relative text-center text-base sm:text-lg md:text-xl leading-relaxed font-medium z-10">
              Creativity is seeing what others see and thinking what no one else ever thought.
            </blockquote>
            {/* Bottom-right quote mark */}
            <span className="absolute bottom-8 right-5 text-4xl sm:text-5xl text-orange-500 font-serif opacity-80">”</span>
            {/* Author */}
            <p className="mt-4 text-sm sm:text-base md:text-lg text-orange-400 font-semibold text-center">
              ~ Albert Einestein
            </p>
          </div>
        </div>
      </section>

  {/* Team Section */}
 < motion.section
  id="team"
  className="relative py-8 px-4"
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true}}
>
  <div className="max-w-7xl mx-auto">
    <motion.div
      className="text-center mb-16"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: false, amount: 0.2 }}
    >
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">
        Our Team
      </h2>
    </motion.div>
    
    <motion.div
      className="max-w-lg mx-auto"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      viewport={{ once: false, amount: 0.2 }}
    >
      <div className="relative bg-slate-900/50 backdrop-blur-sm border-2 border-purple-500/30 rounded-3xl p-10 text-center group hover:border-purple-500/50 transition-all hover:shadow-2xl hover:shadow-purple-500/20">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 rounded-3xl group-hover:from-purple-500/10 group-hover:to-blue-500/10 transition" />
        
        <motion.div
          className="relative w-56 h-56 mx-auto mb-8 rounded-full border-4 border-purple-500/40 bg-gradient-to-br from-purple-900/30 to-blue-900/30 flex items-center justify-center overflow-hidden group-hover:border-purple-500/60 transition group-hover:scale-105 transform"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <img src={ceoPhoto} alt="Nelly Kemunto" className="w-full h-full object-contain" />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition" />
        </motion.div>
        
        <motion.h3
          className="text-3xl font-black text-white mb-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          Nelly Kemunto
        </motion.h3>
        
        <motion.p
          className="text-purple-400 font-bold mb-6 text-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          Senior Engineer
        </motion.p>
        
        <motion.p
          className="text-gray-500 text-sm leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          Leading a talented team of developers dedicated to transforming your business vision into powerful digital solutions.
        </motion.p>
      </div>
    </motion.div>
  </div>
</motion.section>

      {/* Quote Section */}
      <section className="relative py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="relative bg-orange-500/35 text-white p-6 sm:p-8 rounded-tl-3xl rounded-br-3xl border border-orange-500">            
            {/* Top-left quote mark */}
            <span className="absolute top-2 left-5 text-4xl sm:text-5xl text-orange-500 font-serif opacity-80">“</span>
            {/* Quote text */}
            <blockquote className="relative text-center text-base sm:text-lg md:text-xl leading-relaxed font-medium z-10">
              Alone we can do so little; together we can do so much
            </blockquote>
            {/* Bottom-right quote mark */}
            <span className="absolute bottom-8 right-5 text-4xl sm:text-5xl text-orange-500 font-serif opacity-80">”</span>
            {/* Author */}
            <p className="mt-4 text-sm sm:text-base md:text-lg text-orange-400 font-semibold text-center">
              ~ Helen Keller
            </p>
          </div>
        </div>
      </section>

  {/*Contact Section*/}
  <motion.section
    id="contact"
    className="relative py-8 px-4"
    initial={{ opacity: 0, y: 80 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
  >
    <div className="max-w-4xl mx-auto">
      {/* Heading */}
      <motion.div
        className="text-center mb-16 space-y-4"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: false, amount: 0.2 }}
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white">
          Let's Build Together
        </h2>
        <p className="text-gray-500 text-sm">
          Ready to take your business online? Send us a message and we'll get back to you within 24 hours.
        </p>
      </motion.div>

      {/* Contact Form (Formspree Integrated) */}
      <FormspreeForm />
    </div>
  </motion.section>

      {/* Footer */}
      <footer className="relative bg-slate-950 border-t border-purple-500/10 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12 text-center md:text-center">
            <div className="md:mx-auto">
              <h3 className="text-white font-black text-xl mb-4">Prime Radiant Softwares</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Building digital solutions for modern businesses across Kenya and beyond.
              </p>
              </div>
            
            
            <div className="md:mx-auto">
              <h3 className="text-white font-black text-xl mb-4">Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-center md:justify-start text-gray-500 hover:text-purple-400 transition">
                  <Mail className="w-5 h-5 mr-3 text-purple-400" />
                  <span className="text-sm">primeradiantsoftwares@gmail.com</span>
                </div>
                <div className="flex items-center justify-center md:justify-start text-gray-500 hover:text-purple-400 transition">
                  <Phone className="w-5 h-5 mr-3 text-purple-400" />
                  <span className="text-sm">+254 713 512 700</span>
                </div>
              </div>
            </div>
            
            <div className="md:mx-auto">
              <h3 className="text-white font-black text-xl mb-4">Address</h3>
              <div className="flex items-start justify-center md:justify-start text-gray-500">
                <MapPin className="w-5 h-5 mr-3 text-purple-400 mt-1 flex-shrink-0" />
                <div className="text-sm leading-relaxed">
                  <p>P.O Box 2989 - 00100</p>
                  <p>Nairobi, Kenya</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-purple-500/10 pt-8 text-center text-gray-600 text-sm">
            <p>&copy; 2025 Prime Radiant Softwares. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Whatsapp */}
      <FloatingWhatsApp />
    </div>
  );
}