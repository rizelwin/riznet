'use client';

import { useState, useEffect } from 'react';

type StatusType = 'operational' | 'degraded' | 'down' | 'maintenance';

interface Service {
  id: string;
  name: string;
  status: StatusType;
  uptime: number;
  description: string;
}

interface Incident {
  id: string;
  title: string;
  status: 'resolved' | 'monitoring' | 'investigating';
  date: string;
  updates: { time: string; message: string }[];
}

const services: Service[] = [
  { id: 'api', name: 'Core API & Webhooks', status: 'operational', uptime: 99.99, description: 'REST & GraphQL endpoints' },
  { id: 'web', name: 'Web Application', status: 'operational', uptime: 99.98, description: 'Main dashboard and UI' },
  { id: 'db', name: 'Database Cluster', status: 'operational', uptime: 99.99, description: 'Primary & replica nodes' },
  { id: 'cdn', name: 'Global CDN & Edge', status: 'operational', uptime: 100.00, description: 'Asset delivery network' },
  { id: 'auth', name: 'Authentication Service', status: 'degraded', uptime: 98.50, description: 'SSO and OAuth providers' },
];

const incidents: Incident[] = [
  {
    id: 'inc-001',
    title: 'Elevated Error Rates in Authentication Service',
    status: 'monitoring',
    date: 'September 01, 2026',
    updates: [
      { time: '14:30 WIB', message: 'The issue has been identified and a fix is being deployed. We are monitoring the results.' },
      { time: '13:15 WIB', message: 'Our engineering team is investigating elevated 5xx error rates on the Auth endpoint.' },
    ],
  },
  {
    id: 'inc-002',
    title: 'Scheduled Maintenance: Database Upgrade',
    status: 'resolved',
    date: 'August 28, 2026',
    updates: [
      { time: '04:00 WIB', message: 'Maintenance completed successfully. All systems are back to normal.' },
      { time: '02:00 WIB', message: 'Maintenance window has started. Read-only mode is active.' },
    ],
  },
];

const statusConfig = {
  operational: { label: 'Operational', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', glow: 'glow-green' },
  degraded: { label: 'Degraded Performance', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30', glow: 'glow-yellow' },
  down: { label: 'Major Outage', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30', glow: 'glow-red' },
  maintenance: { label: 'Under Maintenance', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30', glow: 'glow-blue' },
};

export function StatusClient() {
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [activeTab, setActiveTab] = useState<'status' | 'incidents'>('status');

  useEffect(() => {
    const interval = setInterval(() => setLastUpdated(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const overallStatus: StatusType = services.some(s => s.status === 'down') ? 'down' : services.some(s => s.status === 'degraded') ? 'degraded' : 'operational';
  const config = statusConfig[overallStatus];

  return (
    <div className="status-page">

      <section className="status-hero">
        <div className="glass-container status-hero-card">
          <div className={`status-indicator-large ${config.glow}`}>
            <div className={`status-dot-large ${config.bg}`} />
          </div>
          <h1 className="status-hero-title">All Systems Operational</h1>
          <p className="status-hero-subtitle">
            Last updated: {lastUpdated.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB • Auto-refreshing
          </p>
        </div>
      </section>

      <section className="status-content">
        <div className="status-tabs">
          <button 
            className={`tab-btn ${activeTab === 'status' ? 'active' : ''}`}
            onClick={() => setActiveTab('status')}
          >
            Current Status
          </button>
          <button 
            className={`tab-btn ${activeTab === 'incidents' ? 'active' : ''}`}
            onClick={() => setActiveTab('incidents')}
          >
            Incident History
          </button>
        </div>

        {activeTab === 'status' ? (
          <div className="status-grid">
            {services.map(service => {
              const sConfig = statusConfig[service.status];
              return (
                <div key={service.id} className="service-card glass-panel">
                  <div className="service-header">
                    <div>
                      <h3 className="service-name">{service.name}</h3>
                      <p className="service-desc">{service.description}</p>
                    </div>
                    <span className={`service-status-badge ${sConfig.bg} ${sConfig.color} ${sConfig.border}`}>
                      {sConfig.label}
                    </span>
                  </div>
                  
                  <div className="uptime-section">
                    <div className="uptime-header">
                      <span className="uptime-label">90-Day Uptime</span>
                      <span className="uptime-value">{service.uptime}%</span>
                    </div>
                    <div className="uptime-bars">
                      {Array.from({ length: 90 }).map((_, i) => (
                        <div 
                          key={i} 
                          className={`uptime-bar ${service.uptime > 99.9 ? 'bar-good' : service.uptime > 99 ? 'bar-degraded' : 'bar-down'}`}
                          style={{ height: `${Math.random() * 40 + 60}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="incidents-list">
            {incidents.map(incident => (
              <div key={incident.id} className="incident-card glass-panel">
                <div className="incident-header">
                  <h3 className="incident-title">{incident.title}</h3>
                  <span className={`incident-status ${incident.status === 'resolved' ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {incident.status.toUpperCase()}
                  </span>
                </div>
                <p className="incident-date">{incident.date}</p>
                
                <div className="incident-timeline">
                  {incident.updates.map((update, idx) => (
                    <div key={idx} className="timeline-item">
                      <div className="timeline-dot" />
                      <div className="timeline-content">
                        <span className="timeline-time">{update.time}</span>
                        <p className="timeline-message">{update.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}