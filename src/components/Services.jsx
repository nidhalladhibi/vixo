import React, { useState } from 'react';
import { Container, Row, Col } from "react-bootstrap";
import { 
  Code, 
  TrendingUp, 
  Tool, 
  Target,
  Users,
  Zap,
  Clock,
  Award,
  CheckCircle,
  ArrowRight,
  PenTool,
  Headphones
} from "react-feather";

const styles = {
  section: {
    padding: '100px 0',
    backgroundColor: '#f8fafc',
    position: 'relative',
  },
  title: {
    fontSize: '3rem',
    fontWeight: '800',
    color: '#1e293b',
    marginBottom: '1rem',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: '1.1rem',
    color: '#64748b',
    textAlign: 'center',
    maxWidth: '600px',
    margin: '0 auto 60px',
    lineHeight: '1.6',
  },
  serviceCard: {
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    padding: '40px 30px',
    textAlign: 'center',
    height: '100%',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    border: '1px solid #e2e8f0',
    position: 'relative',
    overflow: 'hidden',
  },
  serviceCardHover: {
    transform: 'translateY(-15px)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
    borderColor: 'transparent',
  },
  iconWrapper: {
    width: '80px',
    height: '80px',
    borderRadius: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 25px',
    position: 'relative',
  },
  serviceTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '15px',
  },
  serviceDescription: {
    fontSize: '0.95rem',
    color: '#64748b',
    lineHeight: '1.6',
    marginBottom: '25px',
  },
  featureList: {
    textAlign: 'left',
    marginBottom: '25px',
  },
  featureItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '12px',
    fontSize: '0.9rem',
    color: '#475569',
  },
  priceTag: {
    fontSize: '1.8rem',
    fontWeight: '700',
    color: '#3b82f6',
    marginBottom: '20px',
  },
  pricePeriod: {
    fontSize: '0.9rem',
    color: '#64748b',
    fontWeight: 'normal',
  },
  ctaButton: {
    backgroundColor: 'transparent',
    border: '2px solid #3b82f6',
    color: '#3b82f6',
    padding: '12px 30px',
    borderRadius: '50px',
    fontWeight: '600',
    transition: 'all 0.3s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
  },
  ctaButtonHover: {
    backgroundColor: '#3b82f6',
    color: '#ffffff',
    transform: 'translateY(-2px)',
    boxShadow: '0 10px 20px rgba(59, 130, 246, 0.2)',
  },
  badge: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    backgroundColor: '#10b981',
    color: '#ffffff',
    padding: '5px 15px',
    borderRadius: '20px',
    fontSize: '0.8rem',
    fontWeight: '600',
  },
  tabNavigation: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '50px',
    flexWrap: 'wrap',
  },
  tabButton: {
    backgroundColor: '#e2e8f0',
    border: 'none',
    padding: '12px 30px',
    borderRadius: '50px',
    fontWeight: '600',
    color: '#64748b',
    transition: 'all 0.3s ease',
  },
  tabButtonActive: {
    backgroundColor: '#3b82f6',
    color: '#ffffff',
    boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)',
  },
  statCard: {
    backgroundColor: '#ffffff',
    borderRadius: '15px',
    padding: '30px',
    textAlign: 'center',
    marginTop: '50px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
  },
  statNumber: {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: '#3b82f6',
    marginBottom: '5px',
  },
  statLabel: {
    fontSize: '1rem',
    color: '#64748b',
  },
  gradientBg: {
    position: 'absolute',
    top: '0',
    left: '0',
    right: '0',
    height: '300px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    opacity: '0.05',
    zIndex: '0',
  },
};

function Services() {
  const [hoverStates, setHoverStates] = useState({});
  const [activeTab, setActiveTab] = useState('all');

  const services = [
    {
      id: 'web',
      icon: <Code size={32} />,
      title: "Web Creation",
      description: "Professional websites with modern design, responsive layouts, and optimal performance.",
      color: '#3b82f6',
      features: [
        "Custom Design & Development",
        "Mobile Responsive",
        "SEO Optimized",
        "Fast Loading Speed",
        "CMS Integration",
      ],
      price: "From 1000 D",
      popular: true,
    },
    {
      id: 'marketing',
      icon: <TrendingUp size={32} />,
      title: "Digital Marketing",
      description: "Comprehensive marketing strategies to boost your online presence and drive conversions.",
      color: '#10b981',
      features: [
        "SEO Optimization",
        "Social Media Marketing",
        "Email Campaigns",
        "Content Strategy",
        "Analytics & Reporting",
      ],
      price: "From 499D/mo",
    },
    {
      id: 'ads',
      icon: <Target size={32} />,
      title: "Targeted Advertising",
      description: "Precision-targeted ad campaigns that reach your ideal audience across all platforms.",
      color: '#8b5cf6',
      features: [
        "Google Ads Management",
        "Social Media Ads",
        "Retargeting Campaigns",
        "Conversion Tracking",
        "A/B Testing",
      ],
      price: "From 799D/mo",
    },
    {
      id: 'maintenance',
      icon: <Tool size={32} />,
      title: "Maintenance & Support",
      description: "Reliable ongoing support, updates, and maintenance to keep your business running smoothly.",
      color: '#f59e0b',
      features: [
        "24/7 Technical Support",
        "Regular Updates",
        "Security Monitoring",
        "Backup Solutions",
        "Performance Optimization",
      ],
      price: "From 299D/mo",
    },
    {
      id: 'ecommerce',
      icon: <ShoppingCart size={32} />,
      title: "E-commerce Solutions",
      description: "Complete online store solutions with secure payment integration and inventory management.",
      color: '#ef4444',
      features: [
        "Online Store Setup",
        "Payment Gateway Integration",
        "Inventory Management",
        "Shipping Solutions",
        "Sales Analytics",
      ],
      price: "From 1000D",
    },
    {
      id: 'branding',
      icon: <PenTool size={32} />,
      title: "Branding & Design",
      description: "Create a strong brand identity with professional logos, graphics, and marketing materials.",
      color: '#ec4899',
      features: [
        "Logo Design",
        "Brand Guidelines",
        "Marketing Materials",
        "Packaging Design",
        "Visual Identity",
      ],
      price: "From 699D",
    },
  ];

  const serviceCategories = [
    { id: 'all', label: 'All Services' },
    { id: 'development', label: 'Development' },
    { id: 'marketing', label: 'Marketing' },
    { id: 'design', label: 'Design' },
    { id: 'support', label: 'Support' },
  ];

  const stats = [
    { number: "223+", label: "Projects Completed", icon: <Award size={24} /> },
    { number: "98%", label: "Client Satisfaction", icon: <CheckCircle size={24} /> },
    { number: "24/7", label: "Support Available", icon: <Clock size={24} /> },
    { number: "50+", label: "Team Experts", icon: <Users size={24} /> },
  ];

  const filteredServices = services.filter(service => {
    if (activeTab === 'all') return true;
    if (activeTab === 'development') return ['web', 'ecommerce'].includes(service.id);
    if (activeTab === 'marketing') return ['marketing', 'ads'].includes(service.id);
    if (activeTab === 'design') return ['branding'].includes(service.id);
    if (activeTab === 'support') return ['maintenance'].includes(service.id);
    return true;
  });

  return (
    <section id="services" style={styles.section}>
      <div style={styles.gradientBg}></div>
      
      <Container style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div className="text-center mb-5">
          <span style={{
            backgroundColor: '#3b82f6',
            color: '#ffffff',
            padding: '8px 20px',
            borderRadius: '20px',
            fontSize: '0.9rem',
            fontWeight: '600',
            display: 'inline-block',
            marginBottom: '20px',
          }}>
            <Zap size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            Our Premium Services
          </span>
          
          <h2 style={styles.title}>
            Transform Your Business with
            <span style={{ color: '#3b82f6', display: 'block' }}>Our Expert Services</span>
          </h2>
          
          <p style={styles.subtitle}>
            We offer comprehensive digital solutions designed to elevate your business 
            and drive measurable results across all digital channels.
          </p>
        </div>

        {/* Tab Navigation */}
        <div style={styles.tabNavigation}>
          {serviceCategories.map((category) => (
            <button
              key={category.id}
              style={{
                ...styles.tabButton,
                ...(activeTab === category.id ? styles.tabButtonActive : {})
              }}
              onClick={() => setActiveTab(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <Row className="g-4">
          {filteredServices.map((service, index) => (
            <Col lg={4} md={6} key={service.id}>
              <div
                style={{
                  ...styles.serviceCard,
                  ...(hoverStates[service.id] ? styles.serviceCardHover : {})
                }}
                onMouseEnter={() => setHoverStates({...hoverStates, [service.id]: true})}
                onMouseLeave={() => setHoverStates({...hoverStates, [service.id]: false})}
              >
                {service.popular && (
                  <div style={styles.badge}>
                    <TrendingUp size={14} style={{ marginRight: '5px', verticalAlign: 'middle' }} />
                    Most Popular
                  </div>
                )}
                
                <div style={{...styles.iconWrapper, backgroundColor: `${service.color}15`}}>
                  <div style={{ color: service.color }}>
                    {service.icon}
                  </div>
                </div>
                
                <h3 style={styles.serviceTitle}>{service.title}</h3>
                
                <p style={styles.serviceDescription}>{service.description}</p>
                
                <div style={styles.featureList}>
                  {service.features.map((feature, idx) => (
                    <div key={idx} style={styles.featureItem}>
                      <CheckCircle size={16} color={service.color} />
                      {feature}
                    </div>
                  ))}
                </div>
                
                <div style={styles.priceTag}>
                  {service.price}
                  <span style={styles.pricePeriod}></span>
                </div>
                
                <a
                  href="#contact"
                  style={{
                    ...styles.ctaButton,
                    borderColor: service.color,
                    color: service.color,
                    ...(hoverStates[`btn-${service.id}`] ? {
                      ...styles.ctaButtonHover,
                      backgroundColor: service.color,
                    } : {})
                  }}
                  onMouseEnter={() => setHoverStates({...hoverStates, [`btn-${service.id}`]: true})}
                  onMouseLeave={() => setHoverStates({...hoverStates, [`btn-${service.id}`]: false})}
                >
                  Get Started
                  <ArrowRight size={16} />
                </a>
              </div>
            </Col>
          ))}
        </Row>

        {/* Stats Section */}
        <Row className="g-4 mt-5">
          {stats.map((stat, index) => (
            <Col md={3} sm={6} key={index}>
              <div style={styles.statCard}>
                <div style={{ color: '#3b82f6', marginBottom: '15px' }}>
                  {stat.icon}
                </div>
                <div style={styles.statNumber}>{stat.number}</div>
                <div style={styles.statLabel}>{stat.label}</div>
              </div>
            </Col>
          ))}
        </Row>

        {/* CTA Section */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '20px',
          padding: '60px',
          marginTop: '80px',
          textAlign: 'center',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.05)',
          border: '1px solid #e2e8f0',
        }}>
          <div style={{ color: '#3b82f6', fontSize: '4rem', marginBottom: '20px' }}>
            <Headphones size={64} />
          </div>
          
          <h3 style={{ fontSize: '2rem', fontWeight: '700', color: '#1e293b', marginBottom: '20px' }}>
            Need a Custom Solution?
          </h3>
          
          <p style={{ fontSize: '1.1rem', color: '#64748b', maxWidth: '600px', margin: '0 auto 30px' }}>
            Our team is ready to create a tailored solution that perfectly fits your business needs.
          </p>
          
          <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">
            <button
              style={{
                backgroundColor: '#3b82f6',
                border: 'none',
                color: '#ffffff',
                padding: '15px 40px',
                borderRadius: '50px',
                fontWeight: '600',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease',
                ...(hoverStates.cta ? {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 15px 30px rgba(59, 130, 246, 0.3)',
                } : {})
              }}
              onMouseEnter={() => setHoverStates({...hoverStates, cta: true})}
              onMouseLeave={() => setHoverStates({...hoverStates, cta: false})}
            >
              Schedule a Free Consultation
            </button>
            
            <button
              style={{
                backgroundColor: 'transparent',
                border: '2px solid #3b82f6',
                color: '#3b82f6',
                padding: '15px 40px',
                borderRadius: '50px',
                fontWeight: '600',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease',
              }}
            >
              View Case Studies
            </button>
          </div>
        </div>
      </Container>

      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .service-card {
            animation: fadeInUp 0.6s ease-out;
            animation-fill-mode: both;
          }
          
          @media (max-width: 768px) {
            .section {
              padding: 60px 0 !important;
            }
            
            .title {
              font-size: 2rem !important;
            }
            
            .stat-card {
              margin-top: 20px !important;
            }
            
            .cta-section {
              padding: 30px !important;
            }
          }
        `}
      </style>
    </section>
  );
}

// ShoppingCart SVG component (using react-feather ShoppingCart)
const ShoppingCart = ({ size, color }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={color || "currentColor"} 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <circle cx="9" cy="21" r="1"></circle>
    <circle cx="20" cy="21" r="1"></circle>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
  </svg>
);

export default Services;