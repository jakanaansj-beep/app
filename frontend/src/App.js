import { useEffect, useRef, useState } from 'react';
import '@/App.css';
import Lenis from '@studio-freight/lenis';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Phone, MapPin, Facebook, Instagram, Clock, ChefHat } from 'lucide-react';

const App = () => {
  const lenisRef = useRef();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element && lenisRef.current) {
      lenisRef.current.scrollTo(element, { offset: -80 });
    }
  };

  return (
    <div className="App bg-background min-h-screen">
      <Navigation scrollToSection={scrollToSection} />
      <Hero scrollToSection={scrollToSection} />
      <About />
      <Signature />
      <Menu />
      <Gallery />
      <Contact />
      <Footer scrollToSection={scrollToSection} />
    </div>
  );
};

const Navigation = ({ scrollToSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 w-full z-50 transition-all duration-300 border-b border-white/5 bg-background/80 backdrop-blur-xl"
      data-testid="navigation"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
        <div className="text-2xl font-heading font-bold tracking-tight" data-testid="brand-logo">
          <span className="text-primary">JAC</span> <span className="text-foreground">Dining</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('about')} className="text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-200" data-testid="nav-about">About</button>
          <button onClick={() => scrollToSection('menu')} className="text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-200" data-testid="nav-menu">Menu</button>
          <button onClick={() => scrollToSection('contact')} className="text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-200" data-testid="nav-contact">Contact</button>
          <a href="https://wa.me/94777265597" target="_blank" rel="noopener noreferrer" className="bg-primary text-white hover:bg-[#c94e1b] transition-all duration-300 rounded-full px-6 py-2 text-sm uppercase tracking-widest font-bold shadow-[0_0_20px_rgba(227,93,37,0.3)] hover:shadow-[0_0_30px_rgba(227,93,37,0.5)]" data-testid="nav-reserve-btn">Reserve</a>
        </div>
      </div>
    </motion.nav>
  );
};

const Hero = ({ scrollToSection }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);

  return (
    <section className="relative h-screen w-full overflow-hidden" data-testid="hero-section">
      <motion.div
        style={{ y }}
        className="absolute inset-0 w-full h-full"
      >
        <div className="absolute inset-0 bg-hero-gradient z-10" />
        <img
          src="https://images.unsplash.com/photo-1697378149850-0910bce142b7?q=85&w=1920&auto=format&fit=crop"
          alt="Authentic Jaffna Cuisine"
          className="w-full h-full object-cover"
          data-testid="hero-image"
        />
      </motion.div>
      <div className="relative z-20 h-full flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9] text-white mb-6" data-testid="hero-title">
              Taste of <span className="text-primary">Jaffna</span>
              <br />
              Soul in Every Spice
            </h1>
            <p className="text-lg md:text-xl font-normal leading-relaxed text-neutral-300 max-w-2xl mx-auto mb-10" data-testid="hero-subtitle">
              Authentic Tamil cuisine crafted with tradition, passion, and the bold flavors of Northern Sri Lanka
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button onClick={() => scrollToSection('menu')} className="bg-primary text-white hover:bg-[#c94e1b] transition-all duration-300 rounded-full px-8 py-4 text-sm uppercase tracking-widest font-bold shadow-[0_0_20px_rgba(227,93,37,0.3)] hover:shadow-[0_0_30px_rgba(227,93,37,0.5)]" data-testid="hero-menu-btn">View Menu</button>
              <button onClick={() => scrollToSection('contact')} className="bg-transparent border border-white/20 text-white hover:border-white hover:bg-white/5 transition-all duration-300 rounded-full px-8 py-4 text-sm uppercase tracking-widest" data-testid="hero-visit-btn">Visit Us</button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-24 md:py-32 relative" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-spice-glow" />
              <img
                src="https://images.unsplash.com/photo-1767277680127-dc94441d576c?q=85&w=1920&auto=format&fit=crop"
                alt="JAC Dining Interior"
                className="w-full h-[500px] object-cover rounded-sm relative z-10"
                data-testid="about-image"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6" data-testid="about-title">
              Where <span className="text-secondary">Heritage</span> Meets Flavor
            </h2>
            <p className="text-lg md:text-xl font-normal leading-relaxed text-neutral-300 mb-6" data-testid="about-description">
              Born from the vibrant streets of Jaffna, our kitchen carries the soul of Tamil tradition. Every dish tells a story of spices carefully selected, recipes passed through generations, and the warmth of home-cooked meals.
            </p>
            <p className="text-lg md:text-xl font-normal leading-relaxed text-neutral-300 mb-8">
              We don't just serve food. We serve memories, culture, and the authentic taste of Northern Sri Lanka.
            </p>
            <div className="flex items-center gap-4">
              <ChefHat className="text-primary w-12 h-12" />
              <div>
                <p className="text-sm uppercase tracking-widest text-secondary font-medium">Since 2020</p>
                <p className="text-base text-neutral-400">Authentic Jaffna Cuisine</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Signature = () => {
  const dishes = [
    {
      name: 'Jaffna Crab Curry',
      description: 'Fresh crab simmered in aromatic spices and coconut milk',
      image: 'https://images.unsplash.com/photo-1588594907301-823478af8be5?q=85&w=800&auto=format&fit=crop',
    },
    {
      name: 'Mutton Kola Urundai',
      description: 'Spiced meatballs in rich, dark gravy with traditional herbs',
      image: 'https://images.unsplash.com/photo-1682482003623-dffa06015e35?q=85&w=800&auto=format&fit=crop',
    },
    {
      name: 'Seafood Kothu',
      description: 'Chopped roti tossed with prawns, squid, and Jaffna spices',
      image: 'https://images.unsplash.com/photo-1751967247928-803e50d1d777?q=85&w=800&auto=format&fit=crop',
    },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-24 md:py-32 bg-[#0A0A0A]" data-testid="signature-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4" data-testid="signature-title">
            Our <span className="text-primary">Signature</span> Dishes
          </h2>
          <p className="text-lg md:text-xl font-normal leading-relaxed text-neutral-300 max-w-2xl mx-auto">
            Celebrated flavors that define the Jaffna culinary experience
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group relative overflow-hidden"
              data-testid={`signature-dish-${index}`}
            >
              <div className="relative h-[400px] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl md:text-3xl font-semibold tracking-normal text-white mb-2">{dish.name}</h3>
                <p className="text-sm md:text-base font-light leading-relaxed text-neutral-400">{dish.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Menu = () => {
  const menuData = {
    'Soups': [
      { name: 'Mutton Soup', price: '550' },
      { name: 'Chicken Soup', price: '450' },
      { name: 'Prawn Soup', price: '650' },
      { name: 'Fish Soup', price: '550' },
    ],
    'Appetizers': [
      { name: 'Mutton Rolls', price: '450' },
      { name: 'Chicken Rolls', price: '350' },
      { name: 'Egg Rolls', price: '250' },
      { name: 'Vegetable Samosa', price: '200' },
      { name: 'Fish Cutlet', price: '300' },
      { name: 'Chicken Wings', price: '400' },
    ],
    'Fresh Juice': [
      { name: 'Orange Juice', price: '300' },
      { name: 'Watermelon Juice', price: '250' },
      { name: 'Pineapple Juice', price: '250' },
      { name: 'Lime Juice', price: '200' },
      { name: 'Passion Fruit Juice', price: '350' },
    ],
    'Milk Shakes': [
      { name: 'Vanilla Shake', price: '350' },
      { name: 'Chocolate Shake', price: '350' },
      { name: 'Strawberry Shake', price: '350' },
      { name: 'Mango Shake', price: '350' },
      { name: 'Avocado Shake', price: '400' },
    ],
    'Hot Beverages': [
      { name: 'Ceylon Tea', price: '150' },
      { name: 'Milk Tea', price: '200' },
      { name: 'Coffee', price: '250' },
      { name: 'Cappuccino', price: '350' },
    ],
    'Soft Drinks': [
      { name: 'Coca-Cola', price: '150' },
      { name: 'Sprite', price: '150' },
      { name: 'Fanta', price: '150' },
      { name: 'Bottled Water', price: '100' },
    ],
  };

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="menu" className="py-24 md:py-32" data-testid="menu-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4" data-testid="menu-title">
            Our <span className="text-secondary">Menu</span>
          </h2>
          <p className="text-lg md:text-xl font-normal leading-relaxed text-neutral-300 max-w-2xl mx-auto">
            Explore the rich flavors of authentic Jaffna cuisine
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          {Object.entries(menuData).map(([category, items], catIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: catIndex * 0.1 }}
              data-testid={`menu-category-${catIndex}`}
            >
              <h3 className="text-2xl md:text-3xl font-semibold tracking-normal mb-6 text-primary border-b border-border pb-3">{category}</h3>
              <div className="space-y-4">
                {items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-start group" data-testid={`menu-item-${catIndex}-${idx}`}>
                    <span className="text-base md:text-lg text-neutral-300 group-hover:text-white transition-colors duration-200">{item.name}</span>
                    <span className="text-base md:text-lg text-secondary font-medium ml-4">Rs. {item.price}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    'https://images.unsplash.com/photo-1743525699873-b0f0911e3211?q=85&w=1920&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1697378149850-0910bce142b7?q=85&w=1920&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1767277680127-dc94441d576c?q=85&w=1920&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1588594907301-823478af8be5?q=85&w=800&auto=format&fit=crop',
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-24 md:py-32 bg-[#0A0A0A]" data-testid="gallery-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4" data-testid="gallery-title">
            Experience <span className="text-primary">JAC Dining</span>
          </h2>
          <p className="text-lg md:text-xl font-normal leading-relaxed text-neutral-300 max-w-2xl mx-auto">
            A glimpse into our culinary world
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="md:col-span-8 h-[400px] overflow-hidden"
            data-testid="gallery-image-0"
          >
            <img src={images[0]} alt="Gallery" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-4 h-[400px] overflow-hidden"
            data-testid="gallery-image-1"
          >
            <img src={images[1]} alt="Gallery" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-4 h-[400px] overflow-hidden"
            data-testid="gallery-image-2"
          >
            <img src={images[2]} alt="Gallery" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-8 h-[400px] overflow-hidden"
            data-testid="gallery-image-3"
          >
            <img src={images[3]} alt="Gallery" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="contact" className="py-24 md:py-32" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6" data-testid="contact-title">
              Visit <span className="text-primary">Us</span> Today
            </h2>
            <p className="text-lg md:text-xl font-normal leading-relaxed text-neutral-300 mb-12">
              Experience the authentic taste of Jaffna in the heart of the city. We're open and ready to serve you.
            </p>
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4" data-testid="contact-address">
                <MapPin className="text-primary w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm uppercase tracking-widest text-secondary font-medium mb-1">Location</p>
                  <p className="text-lg text-neutral-300">814, Hospital Road, Jaffna</p>
                </div>
              </div>
              <div className="flex items-start gap-4" data-testid="contact-phone">
                <Phone className="text-primary w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm uppercase tracking-widest text-secondary font-medium mb-1">Phone</p>
                  <p className="text-lg text-neutral-300">021 222 2223</p>
                  <p className="text-lg text-neutral-300">077 726 5597</p>
                </div>
              </div>
              <div className="flex items-start gap-4" data-testid="contact-hours">
                <Clock className="text-primary w-6 h-6 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm uppercase tracking-widest text-secondary font-medium mb-1">Hours</p>
                  <p className="text-lg text-neutral-300">Daily: 11:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>
            <a href="https://wa.me/94777265597" target="_blank" rel="noopener noreferrer" className="inline-block bg-primary text-white hover:bg-[#c94e1b] transition-all duration-300 rounded-full px-8 py-4 text-sm uppercase tracking-widest font-bold shadow-[0_0_20px_rgba(227,93,37,0.3)] hover:shadow-[0_0_30px_rgba(227,93,37,0.5)]" data-testid="contact-whatsapp-btn">
              Reserve via WhatsApp
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="h-[500px] w-full overflow-hidden rounded-sm"
            data-testid="contact-map"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15753.123456789!2d80.0123456!3d9.6612345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMzknNDAuNCJOIDgwwrAwMCc0NC40IkU!5e0!3m2!1sen!2slk!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="JAC Dining Location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ scrollToSection }) => {
  return (
    <footer className="border-t border-border bg-[#0A0A0A] py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          <div>
            <div className="text-2xl font-heading font-bold tracking-tight mb-4">
              <span className="text-primary">JAC</span> <span className="text-foreground">Dining</span>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Authentic Jaffna cuisine served with passion and tradition since 2020.
            </p>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest text-secondary font-medium mb-4">Quick Links</h4>
            <div className="space-y-2">
              <button onClick={() => scrollToSection('about')} className="block text-sm text-neutral-400 hover:text-white transition-colors" data-testid="footer-about">About</button>
              <button onClick={() => scrollToSection('menu')} className="block text-sm text-neutral-400 hover:text-white transition-colors" data-testid="footer-menu">Menu</button>
              <button onClick={() => scrollToSection('contact')} className="block text-sm text-neutral-400 hover:text-white transition-colors" data-testid="footer-contact">Contact</button>
            </div>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest text-secondary font-medium mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="text-neutral-400 hover:text-primary transition-colors" data-testid="footer-facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-neutral-400 hover:text-primary transition-colors" data-testid="footer-instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-border pt-8 text-center">
          <p className="text-sm text-neutral-400">
            © {new Date().getFullYear()} JAC Dining. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default App;