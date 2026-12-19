import React, { useState } from 'react';
import { Layout, Server, Smartphone, Database, Cloud, Cpu, ArrowRight } from 'lucide-react';
import { TECH_STACK_CATEGORIES, type TechCategory } from '../../data/techStack';
import { TechnologyBadge } from '../ui';
import { useScrollReveal } from '../../hooks/useScrollReveal';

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

const renderCategoryIcon = (name: TechCategory['iconName'], color = 'var(--color-primary)') => {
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
      style={{
        padding: 'var(--space-section-y) 0',
        background: 'var(--bg-page)',
        borderBottom: '1px solid var(--border-color)',
      }}
    >
      <div
        ref={ref}
        className={`container reveal-ready ${isVisible ? 'is-visible' : ''}`}
      >
        <div style={{ maxWidth: '680px', marginBottom: '2rem' }}>
          <div
            style={{
              color: 'var(--color-primary)',
              fontWeight: 700,
              fontSize: 'var(--text-label)',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: '0.5rem',
            }}
          >
            Technology Stack &amp; Architecture
          </div>
          <h2 style={{ fontSize: 'var(--text-section)', color: 'var(--color-navy)', marginBottom: '0.5rem' }}>
            Core Technologies Across Every Layer
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-lg)', lineHeight: 1.6 }}>
            Select any layer below to see how our frontend, backend, mobile, database, cloud, and IoT systems connect.
          </p>
        </div>

        {/* Compact Interactive Architecture Connection Visualizer */}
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
                    {renderCategoryIcon(cat.iconName, isSelected ? '#00D2FF' : isConnected ? '#93C5FD' : '#64748B')}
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
              fontSize: '0.82rem',
              color: '#CBD5E1',
              lineHeight: 1.5,
            }}
          >
            <ArrowRight size={15} color="#00D2FF" style={{ flexShrink: 0 }} />
            <span>
              <strong style={{ color: '#FFFFFF' }}>{activeCategory.title}:</strong> {activeConnection.summary}
            </span>
          </div>
        </div>

        {/* Categorized Stack Grid */}
        <div className="tech-categories-grid">
          {TECH_STACK_CATEGORIES.map((category) => {
            const isHighlighted =
              category.id === selectedLayerId || activeConnection.connectedTo.includes(category.id);
            return (
              <div
                key={category.id}
                role="button"
                tabIndex={0}
                aria-pressed={category.id === selectedLayerId}
                onClick={() => setSelectedLayerId(category.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedLayerId(category.id);
                  }
                }}
                className={`card-service tech-category-card ${isHighlighted ? 'is-highlighted' : ''}`}
                style={{ padding: '1.4rem', justifyContent: 'flex-start', gap: '0.9rem', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--color-primary-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {renderCategoryIcon(category.iconName)}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.02rem', color: 'var(--color-navy)', margin: 0 }}>
                      {category.title}
                    </h3>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      {category.subtitle}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {category.items.map((tech) => (
                    <TechnologyBadge
                      key={tech}
                      label={tech}
                      style={{ padding: '0.32rem 0.72rem', fontSize: '0.78rem', background: 'var(--bg-page)' }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
