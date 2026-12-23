import React, { useState } from 'react';
import { Layout, Server, Smartphone, Database, Cloud, Cpu, ArrowRight } from 'lucide-react';
import { TECH_STACK_CATEGORIES, type TechCategory } from '../../data/techStack';
import { TechnologyBadge } from '../ui';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { SpotlightCard } from '../ui/motion/SpotlightCard';

const ARCHITECTURE_FLOW_CONNECTIONS: Record<
  string,
  { connectedTo: string[]; summary: string }
> = {
  frontend: {
    connectedTo: ['backend', 'cloud'],
    summary: 'Web portals & ERP consoles communicate with typed REST/WebSocket APIs and edge-cached deployments.',
  },
  backend: {
    connectedTo: ['frontend', 'mobile', 'database', 'cloud', 'iot'],
    summary: 'Core API & BullMQ worker layer coordinating auth, multi-tenant routing, database transactions, and device telemetry.',
  },
  mobile: {
    connectedTo: ['backend', 'iot'],
    summary: 'Cross-platform React Native apps for gym members, trainers, and institutional portals with QR/NFC flows.',
  },
  database: {
    connectedTo: ['backend', 'cloud'],
    summary: 'Isolated PostgreSQL, MongoDB, and Redis layers enforcing tenant segregation and queue persistence.',
  },
  cloud: {
    connectedTo: ['frontend', 'backend', 'database'],
    summary: 'Containerized deployments, Vercel edge delivery, CI/CD pipelines, and environment-scoped secrets.',
  },
  iot: {
    connectedTo: ['backend', 'mobile'],
    summary: 'ESP32 hardware controllers, MQTT brokers, RFID/NFC access gates, and WhatsApp Business API webhooks.',
  },
};

const renderCategoryIcon = (name: TechCategory['iconName'], color = '#2563EB') => {
  switch (name) {
    case 'layout':
      return <Layout size={18} color={color} />;
    case 'server':
      return <Server size={18} color={color} />;
    case 'smartphone':
      return <Smartphone size={18} color={color} />;
    case 'database':
      return <Database size={18} color={color} />;
    case 'cloud':
      return <Cloud size={18} color={color} />;
    case 'cpu':
      return <Cpu size={18} color={color} />;
  }
};

export const TechnologyStack: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [selectedLayerId, setSelectedLayerId] = useState<string>('backend');

  const activeConnection =
    ARCHITECTURE_FLOW_CONNECTIONS[selectedLayerId] || ARCHITECTURE_FLOW_CONNECTIONS.backend;
  const activeCategory =
    TECH_STACK_CATEGORIES.find((c) => c.id === selectedLayerId) || TECH_STACK_CATEGORIES[0];

  return (
    <section
      id="tech-stack"
      className="section-light-white bg-tech-grid-light ncg-pad-y"
      style={{ borderBottom: '1px solid #E2E8F0' }}
    >
      <div
        ref={ref}
        className={`container reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <div style={{ maxWidth: '680px', marginBottom: '2.25rem' }}>
          <div className="ncg-eyebrow-light">
            <span className="ncg-eyebrow-dot" /> Technology Stack
          </div>
          <h2 style={{ fontSize: 'var(--text-section)', color: '#071A3A', marginBottom: '0.6rem' }}>
            Core Technologies Across{' '}
            <span className="ncg-gradient-text-light">Every Layer</span>
          </h2>
          <p style={{ color: '#475569', fontSize: 'var(--text-body-lg)', lineHeight: 1.65 }}>
            Select any architectural layer below to inspect how our frontend, backend, mobile, database, cloud, and
            hardware systems work together.
          </p>
        </div>

        {/* Interactive Dark Command Deck Contrasting Clean White Surface */}
        <div className="arch-flow-panel" aria-label="Interactive software architecture layer map">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.5rem',
              marginBottom: '0.95rem',
            }}
          >
            <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#38BDF8', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Interactive Layer Flow • Click a Layer to Inspect Connections
            </div>
            <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontFamily: 'var(--font-mono)' }}>
              Active: {activeCategory.title}
            </div>
          </div>

          <div className="arch-flow-nodes" role="tablist" aria-label="Architecture layers">
            {TECH_STACK_CATEGORIES.map((cat) => {
              const isSelected = cat.id === selectedLayerId;
              const isConnected = activeConnection.connectedTo.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedLayerId(cat.id)}
                  className={`arch-flow-node ${isSelected ? 'is-selected' : isConnected ? 'is-connected' : ''}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.28rem' }}>
                    {renderCategoryIcon(cat.iconName, isSelected ? '#22D3EE' : isConnected ? '#93C5FD' : '#64748B')}
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: isSelected ? '#FFFFFF' : '#E2E8F0' }}>
                      {cat.title}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.67rem', color: isSelected ? '#BAE6FD' : isConnected ? '#93C5FD' : '#94A3B8' }}>
                    {isSelected ? 'Selected Layer' : isConnected ? 'Connected' : 'Standby'}
                  </div>
                </button>
              );
            })}
          </div>

          <div
            key={selectedLayerId}
            className="motion-tab-panel"
            style={{
              marginTop: '0.95rem',
              paddingTop: '0.85rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.55rem',
              fontSize: '0.84rem',
              color: '#CBD5E1',
              lineHeight: 1.5,
            }}
          >
            <ArrowRight size={15} color="#22D3EE" style={{ flexShrink: 0 }} />
            <span>
              <strong style={{ color: '#FFFFFF' }}>{activeCategory.title}:</strong> {activeConnection.summary}
            </span>
          </div>
        </div>

        {/* Categorized Light Spotlight Stack Grid */}
        <div className="tech-categories-grid">
          {TECH_STACK_CATEGORIES.map((category) => {
            const isSelected = category.id === selectedLayerId;
            const isHighlighted = isSelected || activeConnection.connectedTo.includes(category.id);
            return (
              <SpotlightCard
                key={category.id}
                tone="light"
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => setSelectedLayerId(category.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedLayerId(category.id);
                  }
                }}
                style={{
                  padding: '1.45rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  cursor: 'pointer',
                  borderColor: isSelected ? '#2563EB' : isHighlighted ? 'rgba(37, 99, 235, 0.36)' : '#E2E8F0',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '11px',
                      background: isSelected ? 'rgba(37, 99, 235, 0.14)' : '#EFF6FF',
                      border: '1px solid rgba(37, 99, 235, 0.2)',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {renderCategoryIcon(category.iconName, '#2563EB')}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.04rem', color: '#071A3A', margin: 0 }}>
                      {category.title}
                    </h3>
                    <div style={{ fontSize: '0.76rem', color: '#64748B' }}>
                      {category.subtitle}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {category.items.map((tech) => (
                    <TechnologyBadge
                      key={tech}
                      label={tech}
                      style={{ padding: '0.32rem 0.72rem', fontSize: '0.78rem' }}
                    />
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
