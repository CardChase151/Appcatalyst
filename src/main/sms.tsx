import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import BottomBar from '../menu/bottombar';
import SEO from '../components/SEO';

function Sms() {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);

  const isPWA = window.matchMedia('(display-mode: standalone)').matches;
  const isMobile = window.innerWidth <= 768;

  const cardStyle: React.CSSProperties = {
    backgroundColor: '#0A0A0A',
    border: '1px solid #222222',
    borderRadius: '12px',
    marginBottom: '16px',
    padding: '24px'
  };
  const headingStyle: React.CSSProperties = {
    fontSize: isMobile ? '18px' : '20px',
    fontWeight: '700',
    color: '#FFFFFF',
    margin: '0 0 16px 0'
  };
  const textStyle: React.CSSProperties = {
    fontSize: '15px',
    color: '#CCCCCC',
    lineHeight: '1.8',
    margin: 0
  };
  const inputStyle: React.CSSProperties = {
    width: '100%',
    boxSizing: 'border-box',
    backgroundColor: '#000000',
    color: '#FFFFFF',
    border: '1px solid #333333',
    borderRadius: '12px',
    padding: '12px 14px',
    fontSize: '15px',
    marginBottom: '14px'
  };
  const linkStyle: React.CSSProperties = {
    color: '#FFFFFF',
    textDecoration: 'underline',
    cursor: 'pointer',
    background: 'none',
    border: 'none',
    padding: 0,
    fontSize: 'inherit'
  };

  return (
    <>
    <SEO
      title="Text Message Consent"
      description="How customers opt in to receive text messages from businesses that use App Catalyst field-service software."
      path="/sms"
    />
    <div style={{
      backgroundColor: '#000000',
      minHeight: '100vh',
      color: '#FFFFFF',
      padding: '20px',
      paddingTop: isPWA ? 'max(env(safe-area-inset-top), 20px)' : '20px',
      paddingBottom: '120px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '40px'
      }}>
        <button
          onClick={() => navigate('/')}
          style={{
            backgroundColor: '#000000',
            color: '#FFFFFF',
            border: '1px solid #333333',
            padding: '8px 16px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#FFFFFF'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#333333'; }}
        >
          &larr; Home
        </button>
        <h1 style={{ fontSize: '28px', fontWeight: '800', margin: 0, color: '#FFFFFF' }}>
          Text Messages
        </h1>
      </header>

      <div style={{ textAlign: 'center', marginBottom: '60px', padding: '40px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <MessageSquare size={48} strokeWidth={1.5} color="#FFFFFF" />
        </div>
        <h2 style={{
          fontSize: isMobile ? '32px' : '48px',
          fontWeight: '800',
          margin: '0 0 20px 0',
          color: '#FFFFFF',
          letterSpacing: '-1px',
          lineHeight: '1.2'
        }}>
          Text message consent
        </h2>
        <p style={{
          fontSize: isMobile ? '16px' : '18px',
          color: '#999999',
          maxWidth: '700px',
          margin: '0 auto',
          lineHeight: '1.6'
        }}>
          How customers opt in to texts from businesses that use App Catalyst software
        </p>
        <p style={{ fontSize: '13px', color: '#666666', marginTop: '12px' }}>
          Effective Date: November 28, 2026
        </p>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={cardStyle}>
          <h3 style={headingStyle}>Sample booking form</h3>
          <p style={{ ...textStyle, marginBottom: '20px' }}>
            Customers who book an appointment with a business that uses our field-service office software see a form like this. The checkbox is unchecked by default and the customer must check it to receive text messages.
          </p>
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Full name" aria-label="Full name" style={inputStyle} />
            <input type="tel" placeholder="Mobile phone number" aria-label="Mobile phone number" style={inputStyle} />
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', cursor: 'pointer', marginBottom: '16px' }}>
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                style={{ marginTop: '6px', width: '18px', height: '18px', flexShrink: 0 }}
              />
              <span style={{ ...textStyle, fontSize: '14px' }}>
                I agree to receive text messages from [Business name] about my appointment, estimates and invoices. Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase.{' '}
                <button type="button" onClick={() => navigate('/privacy')} style={linkStyle}>Privacy Policy</button>
                {' '}and{' '}
                <button type="button" onClick={() => navigate('/terms')} style={linkStyle}>Terms</button>.
              </span>
            </label>
            <button
              type="submit"
              style={{
                backgroundColor: '#FFFFFF',
                color: '#000000',
                border: '1px solid #FFFFFF',
                padding: '12px 24px',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              Book appointment
            </button>
          </form>
        </div>

        <div style={cardStyle}>
          <h3 style={headingStyle}>Other ways to opt in</h3>
          <p style={textStyle}>
            Customers can also opt in verbally when they call the business and agree to receive text messages, and by texting the business first. In every case the customer receives only the messages they asked for, and can reply STOP at any time to opt out or HELP for help.
          </p>
        </div>

        <div style={cardStyle}>
          <h3 style={headingStyle}>Questions</h3>
          <p style={textStyle}>
            Contact chase@appcatalyst.org. See our Privacy Policy and Terms and Conditions for full details.
          </p>
        </div>
      </div>

      <BottomBar activeTab="projects" />
    </div>
    </>
  );
}

export default Sms;
