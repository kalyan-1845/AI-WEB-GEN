import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, Leaf, Droplets, Wind, Sun, 
  MapPin, Phone, Mail, Share2, MessageCircle, Send, Link,
  ArrowRight, ShieldCheck, Globe, Moon, Sun as SunIcon, CheckCircle, ArrowUp, Keyboard
} from 'lucide-react';

// Scroll Progress Bar
const ProgressBar = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(scroll);
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '4px',
      backgroundColor: 'transparent', zIndex: 9999
    }}>
      <div style={{
        height: '100%', width: `${scrollProgress * 100}%`,
        background: 'linear-gradient(90deg, var(--primary-light), var(--primary))',
        transition: 'width 0.1s'
      }}></div>
    </div>
  )
}

// Back to Top Button
const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  if (!isVisible) return null;

  return (
    <button 
      onClick={scrollToTop}
      style={{
        position: 'fixed', bottom: '2rem', right: '2rem',
        backgroundColor: 'var(--primary)', color: 'white',
        width: '50px', height: '50px', borderRadius: '50%',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        boxShadow: 'var(--shadow-lg)', border: 'none', cursor: 'pointer', zIndex: 1000,
        transition: 'var(--transition)'
      }}
      className="back-to-top"
      aria-label="Back to top"
    >
      <ArrowUp size={24} />
    </button>
  );
}

// Keyboard Shortcut Hint
const KeyboardHint = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="keyboard-shortcut-hint">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
        <strong style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Keyboard size={14} /> Shortcuts</strong>
        <X size={14} style={{ cursor: 'pointer' }} onClick={() => setIsVisible(false)} />
      </div>
      <span><kbd style={{ backgroundColor: 'var(--surface-alt)', padding: '2px 5px', borderRadius: '3px', fontSize: '0.7rem' }}>Shift</kbd> + <kbd style={{ backgroundColor: 'var(--surface-alt)', padding: '2px 5px', borderRadius: '3px', fontSize: '0.7rem' }}>D</kbd> : Dark Mode</span>
      <span><kbd style={{ backgroundColor: 'var(--surface-alt)', padding: '2px 5px', borderRadius: '3px', fontSize: '0.7rem' }}>Shift</kbd> + <kbd style={{ backgroundColor: 'var(--surface-alt)', padding: '2px 5px', borderRadius: '3px', fontSize: '0.7rem' }}>H</kbd> : Home</span>
      <span><kbd style={{ backgroundColor: 'var(--surface-alt)', padding: '2px 5px', borderRadius: '3px', fontSize: '0.7rem' }}>Shift</kbd> + <kbd style={{ backgroundColor: 'var(--surface-alt)', padding: '2px 5px', borderRadius: '3px', fontSize: '0.7rem' }}>C</kbd> : Contact</span>
    </div>
  );
}

// Fade in on scroll wrapper
function FadeInSection(props) {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const currentRef = domRef.current;
    if (!currentRef) return;
    
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisible(entry.isIntersecting);
          observer.unobserve(currentRef); // only trigger once
        }
      });
    }, {
      root: null,
      rootMargin: "0px",
      threshold: 0.15
    });
    
    observer.observe(currentRef);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fade-in-section ${isVisible ? 'is-visible' : ''}`}
      ref={domRef}
    >
      {props.children}
    </div>
  );
}

const Navbar = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#" className="logo">
          <Leaf size={28} /> EcoFuture
        </a>
        
        <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
          <a href="#about" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>About Us</a>
          <a href="#services" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Initiatives</a>
          <a href="#news" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>News</a>
          <a href="#gallery" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Gallery</a>
          <a href="#contact" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          
          <button 
            onClick={toggleTheme} 
            className="btn btn-outline" 
            style={{ padding: '0.5rem', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', justifyContent: 'center' }}
            aria-label="Toggle Dark Mode"
          >
            {theme === 'light' ? <Moon size={20} /> : <SunIcon size={20} />}
          </button>
        </div>

        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <FadeInSection>
            <div style={{ display: 'inline-block', position: 'relative' }} className="animate-float">
              <Leaf size={48} color="var(--primary)" style={{ marginBottom: '1rem' }} />
            </div>
            <br />
            <span className="hero-tagline">Sustainable Future</span>
            <h1>Preserving Earth for Next Generations</h1>
            <p>
              Join our global movement to protect marine life, restore forests, and 
              promote renewable energy. Together, we can make a difference.
            </p>
            <div className="hero-btns">
              <a href="#contact" className="btn btn-primary">
                Get Involved <ArrowRight size={20} />
              </a>
              <a href="#about" className="btn btn-outline">
                Learn More
              </a>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <FadeInSection>
          <h2 className="section-title">About EcoFuture</h2>
          <div className="grid grid-2">
            <div className="about-image">
              <img 
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Nature conservation" 
                className="animate-zoom"
              />
            </div>
            <div className="about-content">
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Our Mission</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
                Founded in 2020, EcoFuture is dedicated to solving the most pressing environmental 
                challenges of our time. We believe in actionable change, scientific research, and 
                community empowerment.
              </p>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                Our dedicated team of scientists, volunteers, and activists work tirelessly across 
                the globe to implement sustainable practices and protect biodiversity.
              </p>
              
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-number">10M+</div>
                  <div style={{ color: 'var(--text-muted)' }}>Trees Planted</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">50+</div>
                  <div style={{ color: 'var(--text-muted)' }}>Countries Active</div>
                </div>
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

const Services = () => {
  const initiatives = [
    {
      icon: <Droplets size={32} />,
      title: 'Ocean Conservation',
      description: 'Removing plastics from our oceans and protecting endangered marine species.'
    },
    {
      icon: <Leaf size={32} />,
      title: 'Reforestation',
      description: 'Restoring degraded forests to combat climate change and support wildlife.'
    },
    {
      icon: <Sun size={32} />,
      title: 'Renewable Energy',
      description: 'Promoting solar and wind energy solutions in developing communities.'
    },
    {
      icon: <Globe size={32} />,
      title: 'Climate Education',
      description: 'Educating the youth about sustainability and environmental protection.'
    },
    {
      icon: <ShieldCheck size={32} />,
      title: 'Policy Advocacy',
      description: 'Working with governments to enact strict environmental protection laws.'
    },
    {
      icon: <Wind size={32} />,
      title: 'Air Quality',
      description: 'Monitoring and reducing industrial emissions in urban centers.'
    }
  ];

  return (
    <section id="services" className="section" style={{ backgroundColor: 'var(--surface-alt)' }}>
      <div className="container">
        <FadeInSection>
          <h2 className="section-title">Our Key Initiatives</h2>
          <div className="grid grid-3">
            {initiatives.map((init, index) => (
              <div className="service-card" key={index}>
                <div className="service-icon animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                  {init.icon}
                </div>
                <h3>{init.title}</h3>
                <p>{init.description}</p>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

const News = () => {
  const articles = [
    {
      img: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      date: "Oct 15, 2026",
      title: "New Global Agreement on Ocean Plastics Reached",
      desc: "World leaders have agreed on a comprehensive framework to reduce plastic waste in our oceans by 80% over the next decade."
    },
    {
      img: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      date: "Sep 28, 2026",
      title: "Reforestation Success: 1 Million Trees Planted in Amazon",
      desc: "Our latest joint initiative in Brazil has successfully planted over 1 million native trees, restoring a critical biodiversity hotspot."
    },
    {
      img: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      date: "Aug 10, 2026",
      title: "Breakthrough in Efficient Solar Energy Storage",
      desc: "A new development in battery technology allows for longer, cheaper storage of solar energy for rural communities."
    }
  ];

  return (
    <section id="news" className="section">
      <div className="container">
        <FadeInSection>
          <h2 className="section-title">Latest Environmental News</h2>
          <div className="grid grid-3">
            {articles.map((article, i) => (
              <div key={i} style={{ backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', transition: 'transform 0.3s' }} className="news-card">
                <div style={{ overflow: 'hidden', height: '200px' }}>
                  <img src={article.img} alt={article.title} className="animate-zoom" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600' }}>{article.date}</span>
                  <h3 style={{ margin: '0.5rem 0', fontSize: '1.25rem' }}>{article.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{article.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', title: 'Clean Beaches' },
    { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', title: 'Forest Protection' },
    { url: 'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', title: 'Wildlife Rescue' },
    { url: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', title: 'Wind Farms' }
  ];

  return (
    <section id="gallery" className="section" style={{ backgroundColor: 'var(--surface-alt)' }}>
      <div className="container">
        <FadeInSection>
          <h2 className="section-title">Our Impact in Action</h2>
          <div className="gallery-grid">
            {images.map((img, i) => (
              <div className="gallery-item" key={i}>
                <img src={img.url} alt={img.title} className="animate-zoom" style={{ animationDelay: `${i * 1.5}s` }} />
                <div className="gallery-overlay">
                  <div className="gallery-info">
                    <h4>{img.title}</h4>
                    <p>EcoFuture Project</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      e.target.reset();
    }, 4000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <FadeInSection>
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-container">
            <div className="contact-info">
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Let's Build a Better World</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                Whether you want to volunteer, donate, or just learn more about our 
                initiatives, we'd love to hear from you.
              </p>
              
              <div className="contact-item">
                <div className="contact-icon animate-float">
                  <MapPin size={24} />
                </div>
                <div className="contact-text">
                  <h4>Our Headquarters</h4>
                  <p>123 Green Avenue, Eco City, EC 90210</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon animate-float" style={{ animationDelay: '0.2s' }}>
                  <Phone size={24} />
                </div>
                <div className="contact-text">
                  <h4>Call Us</h4>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon animate-float" style={{ animationDelay: '0.4s' }}>
                  <Mail size={24} />
                </div>
                <div className="contact-text">
                  <h4>Email Us</h4>
                  <p>contact@ecofuture.org</p>
                </div>
              </div>
            </div>
            
            <div className="contact-form-wrapper">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" className="form-control" placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" className="form-control" placeholder="john@example.com" required />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea className="form-control" placeholder="How can we help?" required></textarea>
                </div>
                
                {submitted ? (
                  <div style={{ padding: '1rem', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '500' }}>
                    <CheckCircle size={20} /> Thank you! Your message has been sent.
                  </div>
                ) : (
                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Send Message
                  </button>
                )}
              </form>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <FadeInSection>
          <div className="footer-grid">
            <div className="footer-about">
              <a href="#" className="logo">
                <Leaf size={24} /> EcoFuture
              </a>
              <p>
                Dedicated to preserving our planet through actionable environmental 
                initiatives, community education, and sustainable policy advocacy.
              </p>
              <div className="social-links">
                <a href="#" className="social-link"><MessageCircle size={20} /></a>
                <a href="#" className="social-link"><Share2 size={20} /></a>
                <a href="#" className="social-link"><Send size={20} /></a>
                <a href="#" className="social-link"><Link size={20} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="footer-heading">Quick Links</h4>
              <div className="footer-links">
                <a href="#home">Home</a>
                <a href="#about">About Us</a>
                <a href="#services">Initiatives</a>
                <a href="#news">News</a>
                <a href="#gallery">Gallery</a>
                <a href="#contact">Contact</a>
              </div>
            </div>
            
            <div>
              <h4 className="footer-heading">Initiatives</h4>
              <div className="footer-links">
                <a href="#">Ocean Cleanups</a>
                <a href="#">Tree Planting</a>
                <a href="#">Solar Projects</a>
                <a href="#">Education</a>
              </div>
            </div>
            
            <div>
              <h4 className="footer-heading">Legal</h4>
              <div className="footer-links">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Cookie Policy</a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} EcoFuture NGO. All rights reserved. Built as an AI Web Generation Task.
          </div>
        </FadeInSection>
      </div>
    </footer>
  );
};

function App() {
  const [theme, setTheme] = useState('light');
  
  // Theme logic
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Keyboard Shortcuts Logic
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Avoid triggering when typing in inputs/textareas
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

      if (e.shiftKey) {
        if (e.key.toLowerCase() === 'd') {
          e.preventDefault();
          toggleTheme();
        } else if (e.key.toLowerCase() === 'h') {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (e.key.toLowerCase() === 'c') {
          e.preventDefault();
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []); // Empty dependency array is fine since toggleTheme relies on state setter `prev => ...`

  return (
    <>
      <ProgressBar />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Services />
      <News />
      <Gallery />
      <Contact />
      <Footer />
      <BackToTop />
      <KeyboardHint />
    </>
  );
}

export default App;
