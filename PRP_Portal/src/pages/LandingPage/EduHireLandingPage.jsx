import React from "react";
import { Link } from "react-router-dom";
import { Briefcase, CheckCircle2, ArrowRight, Mail, Send, Share2 } from "lucide-react";
import "./EduHireLandingPage.css";

import heroIllustration from "./assets/images/hero-illustration.jpg";
import avatarGroup from "./assets/images/avatar-group.jpg";
import testimonialSarah from "./assets/images/testimonial-sarah.jpg";
import testimonialDavid from "./assets/images/testimonial-david.jpg";

import iconCandidates from "./assets/icons/icon-candidates.jpg";
import iconInstitutions from "./assets/icons/icon-institutions.jpg";
import arrowLeft from "./assets/icons/arrow-left.jpg";
import arrowRight from "./assets/icons/arrow-right.jpg";
import logoGoogle from "./assets/icons/logo-google.jpg";
import logoAstra from "./assets/icons/logo-astra.jpg";
import logoDeepseek from "./assets/icons/logo-deepseek.jpg";
import logoGemini from "./assets/icons/logo-gemini.jpg";
import logoGradio from "./assets/icons/logo-gradio.jpg";
import logoPrism from "./assets/icons/logo-prism.jpg";

const EduHireLandingPage = () => {
  const solutions = [
    {
      icon: iconCandidates,
      title: "For Candidates",
      description:
        "Accelerate your career growth with AI-powered job matching and direct access to top-tier hiring managers across the globe.",
      features: ["Personalized Job Alerts", "AI Resume Optimization"],
      accent: "purple",
      cta: "Get Started",
    },
    {
      icon: null,
      title: "For Employers",
      description:
        "Build a sustainable talent pipeline with automated screening and high-precision sourcing tools designed for modern recruitment.",
      features: ["Instant Talent Sourcing", "Hiring Analytics Dashboard"],
      accent: "purple",
      cta: "Start Hiring",
    },
    {
      icon: iconInstitutions,
      title: "For Institutions",
      description:
        "Streamline placement tracking and strengthen industry partnerships with a centralized hub for student success and alumni engagement.",
      features: ["Placement Success Metrics", "Corporate Network Access"],
      accent: "pink",
      cta: "Partner with Us",
    },
  ];

  const stats = [
    { value: "500k+", label: "Jobs Posted Annually" },
    { value: "10k+", label: "Hiring Partners" },
    { value: "95%", label: "Placement Rate" },
  ];

  const testimonials = [
    {
      headerImg: testimonialSarah,
      alt: "Sarah Chen, Product Designer at Aura Systems",
      quote:
        '"ConnectHire transformed my job search. The AI matching felt intuitive, and within two weeks, I was interviewed and hired by my dream company in fintech. The process was seamless."',
    },
    {
      headerImg: testimonialDavid,
      alt: "David Miller, Talent Director at Zenith Capital",
      quote:
        '"The quality of candidates on ConnectHire is unmatched. We reduced our time-to-hire by 40% and have found some of our most productive team members through their automated screening."',
    },
  ];

  const logos = [
    { src: logoGoogle, alt: "Google" },
    { src: logoAstra, alt: "Astra" },
    { src: logoDeepseek, alt: "DeepSeek" },
    { src: logoGemini, alt: "Gemini" },
    { src: logoGradio, alt: "gradio" },
    { src: logoPrism, alt: "Prism" },
  ];

  const footerColumns = [
    {
      title: "COMPANY",
      links: ["About Us", "Success Stories", "Partner Program", "Careers"],
    },
    {
      title: "SUPPORT",
      links: [
        "Contact Support",
        "Privacy Policy",
        "Terms of Service",
        "Cookie Policy",
      ],
    },
  ];

  return (
    <div className="eh-page">
      {/* Navbar */}
      <header className="eh-navbar">
        <span className="eh-logo">EduHire</span>
        <nav className="eh-nav-links">
          <Link to="/login" className="eh-link-muted">
            Log In
          </Link>
          <Link to="/register" className="eh-btn eh-btn-primary">
            Get Started
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <div className="eh-hero">
        <div className="eh-hero-grid">
          <div className="eh-hero-content">
            <div className="eh-badge">
              <span className="eh-badge-dot" />
              NOW POWERED BY AI 2.0
            </div>

            <h1 className="eh-heading">
              Bridging <span className="eh-accent">Ambition</span> with
              Opportunity.
            </h1>

            <p className="eh-subtext">
              Empowering the next generation of talent by connecting
              high-performing candidates with industry-leading organizations
              through AI-driven matching.
            </p>

            <div className="eh-avatar-row">
              <img
                src={avatarGroup}
                alt="Avatars of 5000+ professionals hired"
                className="eh-avatar-group-img"
              />
              <p className="eh-avatar-text">
                Join 50k+ professionals hired this month
              </p>
            </div>
          </div>

          <div className="eh-hero-illustration-wrap">
            <img
              src={heroIllustration}
              alt="Team collaborating around a table"
              className="eh-hero-illustration"
            />
          </div>
        </div>
      </div>

      {/* Logo strip */}
      <div className="eh-logo-strip">
        <p className="eh-logo-strip-label">TRUSTED BY INDUSTRY LEADERS</p>
        <div className="eh-logo-carousel">
          <button type="button" aria-label="Previous" className="eh-arrow-btn">
            <img src={arrowLeft} alt="" className="eh-arrow-icon" />
          </button>

          <div className="eh-logo-list">
            {logos.map((logo) => (
              <img
                key={logo.alt}
                src={logo.src}
                alt={logo.alt}
                className="eh-logo-img"
              />
            ))}
          </div>

          <button type="button" aria-label="Next" className="eh-arrow-btn">
            <img src={arrowRight} alt="" className="eh-arrow-icon" />
          </button>
        </div>
      </div>

      {/* Tailored solutions */}
      <div className="eh-solutions">
        <div className="eh-solutions-header">
          <h2 className="eh-solutions-title">Tailored Solutions for Everyone</h2>
          <p className="eh-solutions-subtitle">
            Seamlessly connecting talent, growth, and institutional excellence
            with a modern, human-centric approach.
          </p>
        </div>

        <div className="eh-solutions-grid">
          {solutions.map((item) => (
            <div key={item.title} className="eh-solution-card">
              {item.icon ? (
                <img
                  src={item.icon}
                  alt={`${item.title} icon`}
                  className="eh-solution-icon"
                />
              ) : (
                <div className="eh-solution-icon-fallback">
                  <Briefcase size={24} color="#7c3aed" />
                </div>
              )}
              <h3 className="eh-solution-title">{item.title}</h3>
              <p className="eh-solution-desc">{item.description}</p>
              <ul className="eh-feature-list">
                {item.features.map((feature) => (
                  <li key={feature} className="eh-feature-item">
                    <CheckCircle2
                      size={16}
                      className={`eh-check-icon eh-check-${item.accent}`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#learn-more"
                className={`eh-cta-link eh-cta-${item.accent}`}
              >
                {item.cta}
                <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Stats banner */}
      <div className="eh-stats-section">
        <div className="eh-stats-banner">
          <div className="eh-stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="eh-stat">
                <p className="eh-stat-value">{stat.value}</p>
                <p className="eh-stat-label">{stat.label}</p>
                <div className="eh-stat-divider" />
              </div>
            ))}
          </div>
        </div>
      </div>
     

      {/* Testimonials */}
      <div className="eh-testimonials">
        <div className="eh-testimonials-header">
          <p className="eh-eyebrow">SUCCESS STORIES</p>
          <h2 className="eh-testimonials-title">
            Voices from our thriving community
          </h2>
        </div>

        <div className="eh-testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.alt} className="eh-testimonial-card">
              <img
                src={t.headerImg}
                alt={t.alt}
                className="eh-testimonial-header-img"
              />
              <p className="eh-testimonial-quote">{t.quote}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="eh-cta-section">
        <div className="eh-cta-banner">
          <h2 className="eh-cta-title">
            Ready to build your professional future?
          </h2>
          <p className="eh-cta-subtitle">
            Join thousands of professionals and companies who have already
            found their perfect match through ConnectHire.
          </p>
          <div className="eh-cta-buttons">
            <Link to="/register" className="eh-btn eh-btn-white">
              Find Your Next Role
            </Link>
            <Link to="/register" className="eh-btn eh-btn-outline">
              Hire Top Talent
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="eh-footer">
        <div className="eh-footer-grid">
          <div>
            <p className="eh-footer-brand">ConnectHire</p>
            <p className="eh-footer-desc">
              The leading platform for professional placements and talent
              acquisition. Connecting ambition with industry excellence.
            </p>
            <div className="eh-social-row">
              <span className="eh-social-icon">
                <Share2 size={16} />
              </span>
              <span className="eh-social-icon">
                <Mail size={16} />
              </span>
            </div>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="eh-footer-col-title">{col.title}</p>
              <ul className="eh-footer-links">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="eh-footer-link">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="eh-footer-col-title">NEWSLETTER</p>
            <p className="eh-newsletter-desc">
              Get the latest career opportunities delivered to your inbox.
            </p>
            <div className="eh-newsletter-form">
              <input
                type="email"
                placeholder="Email address"
                className="eh-newsletter-input"
              />
              <button
                type="button"
                aria-label="Subscribe"
                className="eh-newsletter-btn"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
          
        </div>

        <div className="eh-footer-bottom">
          <p>© 2024 ConnectHire. Empowering professional futures across the globe.</p>
          <div className="eh-footer-bottom-links">
            <a href="#">Status</a>
            <a href="#">Sitemap</a>
            <a href="#">Security</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EduHireLandingPage;
