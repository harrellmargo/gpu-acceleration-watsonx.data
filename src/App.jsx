import './App.css'
import {
  Flash,
  Money,
  Collaborate,
  Rocket,
  CheckmarkOutline,
  DataVis_1,
  ChartLineData,
  Chip,
  CloudDataOps,
  Analytics,
  DataBase,
  Partnership,
  ChevronDown,
  ChevronUp,
  Checkmark,
  User,
  Chat,
  Idea
} from '@carbon/icons-react'
import { useState, useEffect } from 'react'

function App() {
  const [openAccordion, setOpenAccordion] = useState(0)
  const [showStickyCTA, setShowStickyCTA] = useState(false)
  const [animatedNumbers, setAnimatedNumbers] = useState({
    speed: 0,
    cost: 0,
    data: 0
  })

  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? -1 : index)
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Sticky CTA on scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowStickyCTA(window.scrollY > 800);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animate numbers when in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateNumber('speed', 25, 1500);
            animateNumber('cost', 80, 1500);
            animateNumber('data', 3, 1000);
          }
        });
      },
      { threshold: 0.5 }
    );

    const resultsSection = document.getElementById('results');
    if (resultsSection) {
      observer.observe(resultsSection);
    }

    return () => observer.disconnect();
  }, []);

  const animateNumber = (key, target, duration) => {
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      setAnimatedNumbers(prev => ({ ...prev, [key]: Math.floor(current) }));
    }, duration / steps);
  };

  return (
    <div className="app">
      {/* Sticky CTA Bar */}
      <div className={`sticky-cta ${showStickyCTA ? 'visible' : ''}`}>
        <div className="sticky-cta-content">
          <span className="sticky-cta-text">Ready to experience breakthrough GPU acceleration?</span>
          <a href="https://your.feedback.ibm.com/jfe/form/SV_cT4Vefokb2T13ro?Q_CHL=qr" target="_blank" rel="noopener noreferrer" className="cta-button">Join Preview →</a>
        </div>
      </div>

      {/* Hero Section with Animated Background */}
      <section id="overview" className="hero-section">
        <div className="hero-background"></div>
        <div className="hero-content">
          <h1>GPU acceleration for<br />IBM watsonx.data Presto C++</h1>
          <p className="subtitle">Private Technical Preview</p>
          <p className="hero-subheadline">Be among the first to experience breakthrough GPU acceleration</p>
          <div className="cta-buttons" style={{ marginTop: '2rem' }}>
            <a href="https://your.feedback.ibm.com/jfe/form/SV_cT4Vefokb2T13ro?Q_CHL=qr" target="_blank" rel="noopener noreferrer" className="cta-button pulse">Join Preview Now →</a>
            <a href="https://www.ibm.com/new/announcements/technical-preview-of-gpu-acceleration-for-presto-c-in-watsonx-data" target="_blank" rel="noopener noreferrer" className="cta-button secondary hero-secondary">Read announcement →</a>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <nav className="nav-tabs">
        <div className="nav-container">
          <button onClick={() => scrollToSection('features')} className="nav-tab active">Overview</button>
          <button onClick={() => scrollToSection('use-cases')} className="nav-tab">Features</button>
          <button onClick={() => scrollToSection('case-studies')} className="nav-tab">Case studies</button>
          <button onClick={() => scrollToSection('how-it-works')} className="nav-tab">Resources</button>
          <button onClick={() => scrollToSection('get-started')} className="nav-tab">Get Started</button>
        </div>
      </nav>

      {/* Problem Statement Section */}
      <section id="features" className="problem-section">
        <p className="section-label">OVERVIEW</p>
        <h2>Data is scaling faster than compute can keep up</h2>
        <p className="intro">Current CPU-only query engine approaches are coming up short in</p>
        
        <div className="problem-grid">
          <div className="problem-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <Flash size={48} style={{ color: 'var(--ibm-blue)', flexShrink: 0 }} />
              <h3>Performance</h3>
            </div>
            <h4>Slow performance and high latency</h4>
            <p>Complex, data-intensive queries suffer from slow performance and high latency, and systems struggle to support growing numbers of users and workloads.</p>
          </div>
          
          <div className="problem-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <Money size={48} style={{ color: 'var(--ibm-blue)', flexShrink: 0 }} />
              <h3>Cost</h3>
            </div>
            <h4>Exploding infrastructure cost</h4>
            <p>As data volumes grow, organizations must add more compute to maintain performance, driving up the cost per query. This results in inefficient scaling and disproportionate infrastructure spend.</p>
          </div>
          
          <div className="problem-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <Collaborate size={48} style={{ color: 'var(--ibm-blue)', flexShrink: 0 }} />
              <h3>Complexity</h3>
            </div>
            <h4>Fragmentation, operational complexity and increased risk</h4>
            <p>Improving performance often requires costly modernization efforts, including moving data across systems or rewriting to new engines</p>
          </div>
        </div>
        
        <p style={{ textAlign: 'center', marginTop: '3rem', fontSize: '1.2rem', color: 'var(--ibm-blue)' }}>
          a <strong>new approach</strong> is needed....one that delivers price-performance without disruption
        </p>
      </section>

      {/* Solution Overview Section */}
      <section id="use-cases" className="solution-section">
        <p className="section-label">FEATURES</p>
        <h2>GPU-acceleration for IBM watsonx.data Presto C++</h2>
        <p className="solution-intro">
          IBM is introducing GPU-accelerated query processing in watsonx.data, now in private technical preview. Built on the Presto C++ engine and co-engineered with NVIDIA, this capability uses a vectorized execution layer (Velox) to offload compute-intensive operations to GPUs—delivering faster queries and improved price-performance directly within the platform.
        </p>
        
        <div className="solution-grid">
          <div className="solution-card">
            <Partnership size={48} style={{ color: 'var(--ibm-blue)', marginBottom: '1rem' }} />
            <h3>IBM + NVIDIA, Co-Engineered Performance</h3>
            <p>Full-stack optimization across software and hardware—delivering breakthrough speed and price-performance not achievable with CPUs alone.</p>
          </div>
          
          <div className="solution-card">
            <CheckmarkOutline size={48} style={{ color: 'var(--ibm-blue)', marginBottom: '1rem' }} />
            <h3>Zero Disruption to Existing Environments</h3>
            <p>No data movement, no rewrites—accelerate query processing directly within existing watsonx.data environments.</p>
          </div>
          
          <div className="solution-card">
            <Rocket size={48} style={{ color: 'var(--ibm-blue)', marginBottom: '1rem' }} />
            <h3>Increased Throughput at Scale</h3>
            <p>Run more queries and support more users. Simultaneously scale workloads with GPU acceleration—delivering higher throughput without trade-offs.</p>
          </div>
          
          <div className="solution-card">
            <ChartLineData size={48} style={{ color: 'var(--ibm-blue)', marginBottom: '1rem' }} />
            <h3>Proven Early, Delivering Real Impact</h3>
            <p>Validated with early clients and internal deployments—showing significant gains in performance and cost efficiency.</p>
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section id="case-studies" className="case-study-section slide-in">
        <div className="case-study-container">
          <div className="case-study-content">
            <p className="section-label">CASE STUDIES</p>
            <h2>Real-World Impact: Nestlé</h2>
            <p className="case-study-quote">
              "Working with IBM and NVIDIA, early results show we can refresh global operations data <span className="highlight">in minutes</span> at reduced cost—making a capability that can be turned into <span className="highlight">tangible business impact</span> in areas such as manufacturing or warehousing."
            </p>
            <p className="case-study-author">— Chris Wright, Chief Information and Digital Officer of Nestlé</p>
            
            <div className="case-study-metrics">
              <div className="metric-card">
                <h3>Order-to-Cash Data Mart</h3>
                <p>Updates 3 min vs 15 min</p>
              </div>
              <div className="metric-card">
                <h3>83% Cost Savings</h3>
                <p>Comparing CPU vs GPU performance</p>
              </div>
            </div>
            
            <a href="https://newsroom.ibm.com/2026-03-16-ibm-and-nvidia-announce-expanded-collaboration-at-gtc-2026-to-advance-ai-for-the-enterprise" target="_blank" rel="noopener noreferrer" className="cta-button">
              Read More
            </a>
          </div>
          
          <div className="case-study-image">
            <img src="/ibm-watsonx-architecture.png" alt="IBM watsonx.data architecture diagram showing data engines (Presto, Velox, Spark), NVIDIA cuDF, open formats (Iceberg, Parquet), NVIDIA A100, and IBM Storage Scale" />
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="results" className="results-section slide-in">
        <p className="section-label">RESULTS</p>
        <h2>IBM as client zero, with partner NVIDIA</h2>
        
        <div className="results-layout">
          <div className="results-left">
            <div className="results-text">
              <h3>By the numbers</h3>
            </div>
            
            <div className="results-stats-column">
              <div className="result-card">
                <div className="result-number">{animatedNumbers.speed}x</div>
                <div className="result-label">Faster queries runtime</div>
                <div className="result-description">reduced from 45 min to less than 2 min</div>
              </div>
              
              <div className="result-card">
                <div className="result-number">{animatedNumbers.cost}%</div>
                <div className="result-label">Estimated cost savings</div>
                <div className="result-description">due to reduced runtime</div>
              </div>
              
              <div className="result-card">
                <div className="result-number">{animatedNumbers.data}x</div>
                <div className="result-label">Increase in data considered</div>
                <div className="result-description">from 30 days to historical</div>
              </div>
            </div>
          </div>
          
          <div className="results-video">
            <div className="video-container">
              <video controls width="100%" style={{ borderRadius: '4px', maxWidth: '100%' }}>
                <source src="/demo-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section - Accordion Style */}
      <section id="how-it-works" className="how-it-works-section">
        <p className="section-label">RESOURCES</p>
        <h2>How it works</h2>
        <p className="section-intro">
          GPU acceleration for Presto C++ enables compute-intensive parts of SQL queries—such as joins, aggregations, filtering, and data decoding—to run on GPUs instead of CPUs.
        </p>
        
        <div className="how-it-works-container">
          <div className="accordion-section">
            {/* Accordion Item 1 */}
            <div className="accordion-item">
              <button
                className={`accordion-header ${openAccordion === 0 ? 'active' : ''}`}
                onClick={() => toggleAccordion(0)}
              >
                <span>Modernizes the Query Engine</span>
                {openAccordion === 0 ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              {openAccordion === 0 && (
                <div className="accordion-content">
                  <p>Presto C++ via Velox replaces legacy Java workers with high-performance C++ workers, enabling faster, more efficient query processing through vectorized execution, expression evaluation, and connector integration.</p>
                </div>
              )}
            </div>

            {/* Accordion Item 2 */}
            <div className="accordion-item">
              <button
                className={`accordion-header ${openAccordion === 1 ? 'active' : ''}`}
                onClick={() => toggleAccordion(1)}
              >
                <span>Accelerates Analytics with GPUs</span>
                {openAccordion === 1 ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              {openAccordion === 1 && (
                <div className="accordion-content">
                  <p>GPU-accelerated processing offloads intensive analytical workloads for massively parallel execution, speeding up complex queries while improving CPU efficiency and price-performance at scale.</p>
                </div>
              )}
            </div>

            {/* Accordion Item 3 */}
            <div className="accordion-item">
              <button
                className={`accordion-header ${openAccordion === 2 ? 'active' : ''}`}
                onClick={() => toggleAccordion(2)}
              >
                <span>Enables Open, Modular Innovation</span>
                {openAccordion === 2 ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              {openAccordion === 2 && (
                <div className="accordion-content">
                  <p>Velox's open, composable architecture provides reusable components for vectors, connectors, expression evaluation, and serialization, reducing duplication and enabling seamless integration across diverse data environments.</p>
                </div>
              )}
            </div>
          </div>

          <div className="video-section">
            <div className="video-container">
              <video controls width="100%" style={{ borderRadius: '4px', maxWidth: '100%' }}>
                <source src="/technical-demo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Trial Program Section */}
      <section className="benefits-section slide-in">
        <p className="section-label">TRIAL PROGRAM</p>
        <h2>What we offer you · What we ask of you</h2>
        
        <div className="trial-program-grid">
          <div className="trial-column">
            <h3 className="trial-column-header">WHAT WE OFFER</h3>
            
            <div className="trial-item">
              <Rocket size={32} style={{ color: 'var(--ibm-blue)', flexShrink: 0 }} />
              <div className="trial-item-content">
                <h4>A dedicated preview environment</h4>
                <p>SaaS on AWS, on-prem remote, or your own cloud</p>
              </div>
            </div>
            
            <div className="trial-item">
              <User size={32} style={{ color: 'var(--ibm-blue)', flexShrink: 0 }} />
              <div className="trial-item-content">
                <h4>Client advocate + engineering access</h4>
                <p>Dedicated Slack channel, direct line to the build team</p>
              </div>
            </div>
            
            <div className="trial-item">
              <ChartLineData size={32} style={{ color: 'var(--ibm-blue)', flexShrink: 0 }} />
              <div className="trial-item-content">
                <h4>Your own CFO grade receipts</h4>
                <p>Price-Performance, and Cost against your current platform, on your workloads</p>
              </div>
            </div>
            
            <div className="trial-item">
              <CheckmarkOutline size={32} style={{ color: 'var(--ibm-blue)', flexShrink: 0 }} />
              <div className="trial-item-content">
                <h4>Masking tool that preserves distribution</h4>
                <p>Ship with the preview — no prerequisite workstream</p>
              </div>
            </div>
          </div>
          
          <div className="trial-column">
            <h3 className="trial-column-header">WHAT WE ASK</h3>
            
            <div className="trial-item">
              <Chat size={32} style={{ color: 'var(--ibm-blue)', flexShrink: 0 }} />
              <div className="trial-item-content">
                <h4>4–8 weeks of your team's time</h4>
                <p>Onboarding, mid-feedback, closing sessions</p>
              </div>
            </div>
            
            <div className="trial-item">
              <DataBase size={32} style={{ color: 'var(--ibm-blue)', flexShrink: 0 }} />
              <div className="trial-item-content">
                <h4>Anonymized queries + representative data</h4>
                <p>Under governance controls you define</p>
              </div>
            </div>
            
            <div className="trial-item">
              <Idea size={32} style={{ color: 'var(--ibm-blue)', flexShrink: 0 }} />
              <div className="trial-item-content">
                <h4>Your candid feedback — the hard kind</h4>
                <p>What works, what doesn't, what's missing</p>
              </div>
            </div>
            
            <div className="trial-item">
              <Partnership size={32} style={{ color: 'var(--ibm-blue)', flexShrink: 0 }} />
              <div className="trial-item-content">
                <h4>Option to be a named reference</h4>
                <p>If — and only if — the preview meets your bar</p>
              </div>
            </div>
          </div>
        </div>
        
      </section>

      {/* Combined CTA Section */}
      <section id="get-started" className="cta-section">
        <p className="section-label">GET STARTED</p>
        <h2>Join the Private Technical Preview</h2>
        <p style={{ marginBottom: '2rem' }}>GPU acceleration for IBM watsonx.data Presto C++</p>
        
        <div className="cta-buttons">
          <a href="https://your.feedback.ibm.com/jfe/form/SV_cT4Vefokb2T13ro?Q_CHL=qr" target="_blank" rel="noopener noreferrer" className="cta-button pulse">Join Preview Now →</a>
          <a href="https://www.ibm.com/new/announcements/technical-preview-of-gpu-acceleration-for-presto-c-in-watsonx-data" target="_blank" rel="noopener noreferrer" className="cta-button secondary">Read announcement →</a>
        </div>
      </section>
    </div>
  )
}

export default App

// Made with Bob
