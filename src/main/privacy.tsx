import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
import BottomBar from '../menu/bottombar';
import SEO from '../components/SEO';

function Privacy() {
  const navigate = useNavigate();

  const isPWA = window.matchMedia('(display-mode: standalone)').matches;
  const isMobile = window.innerWidth <= 768;

  const linkStyle = { color: '#FFFFFF', textDecoration: 'underline', overflowWrap: 'anywhere' as const };

  const sections: { title: string; content: React.ReactNode }[] = [
    {
      title: 'Information We Collect',
      content: `We collect minimal information necessary to provide our services. This may include:

Account information: Name, email address, and password when you create an account.

Usage data: Anonymous analytics such as pages visited, features used, and general device information (device type, operating system, browser).

User-generated content: Any data you voluntarily enter into the app (e.g., saved items, preferences, form submissions).

We do not collect sensitive personal information such as Social Security numbers, financial account details, or precise geolocation unless explicitly required by the app's functionality and disclosed to you.`
    },
    {
      title: 'How We Use Your Information',
      content: `We use collected information to:

- Provide and maintain the app's core functionality
- Authenticate your identity and secure your account
- Send transactional communications (password resets, account confirmations)
- Improve app performance and fix bugs
- Respond to support requests

We do not sell, rent, or share your personal information with third parties for marketing purposes.`
    },
    {
      title: 'Third-Party Services',
      content: `Our apps may use the following third-party services that have their own privacy policies:

Supabase: Database and authentication infrastructure. Data is stored securely with row-level security and encryption at rest.

OneSignal: Push notification delivery. Receives device tokens to send notifications you have opted into.

Stripe: Payment processing (where applicable). Payment information is handled directly by Stripe and never stored on our servers.

Netlify/Vercel: Hosting and deployment. Standard server logs may be collected.

We encourage you to review the privacy policies of these services.`
    },
    {
      title: 'Data Storage and Security',
      content: `Your data is stored on secure, encrypted servers provided by Supabase (powered by AWS). We implement industry-standard security measures including:

- Encrypted data transmission (HTTPS/TLS)
- Encrypted data at rest
- Row-level security policies on all database tables
- Secure authentication with hashed passwords
- Regular security updates and dependency monitoring

While we take reasonable measures to protect your data, no method of electronic transmission or storage is 100% secure.`
    },
    {
      title: 'Text Messaging (SMS)',
      content: `We collect mobile phone numbers that customers give us when they book an appointment with, or contact, a business that uses our field-service office software. We use these numbers only to send the text messages the customer asked for, such as job confirmations, technician on-the-way notices, estimate and invoice links, and replies to questions.

No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.

Reply STOP to any text to opt out, or HELP for help. See our Terms and Conditions and the Text message consent page for details.`
    },
    {
      title: 'Google user data',
      content: <>{`A business that uses our office software, Elevated Dispatch, can connect its Google Business Profile. The business owner chooses this, and Google asks them to approve it. Elevated Sitez is a product of App Catalyst LLC, so Google's approval screen says App Catalyst. We ask for the business.manage permission.

What we use: the listing name, address, hours, rating, reviews and posts.

What we do with it: we show it in the business's own office and on its own website. When someone the business allows presses the button, we also send their review replies, posts and hours to Google. That is the only use. We do not sell it, use it for ads, share it with data brokers or use it to train AI models. People do not read it, except to fix a problem the business asks us to look at, or if the law requires it.

App Catalyst LLC's use and transfer of information received from Google APIs to any other app will adhere to the `}<a href="https://developers.google.com/terms/api-services-user-data-policy" style={linkStyle}>Google API Services User Data Policy</a>{`, including the Limited Use requirements.

How to disconnect: press Disconnect in the office. You can also remove our access at any time at `}<a href="https://myaccount.google.com/permissions" style={linkStyle}>myaccount.google.com/permissions</a>{`. When you disconnect in the office, we cancel our access and delete the saved sign-in key and listing details. Hours or ratings already on your website stay until you change them, or you can ask us to delete them.`}</>
    },
    {
      title: 'Your Rights',
      content: `You have the right to:

- Access the personal data we hold about you
- Request correction of inaccurate data
- Request deletion of your account and associated data
- Export your data in a portable format
- Opt out of non-essential communications

To exercise any of these rights, contact us at chase@appcatalyst.org. We will respond within 30 days.`
    },
    {
      title: 'Cookies and Tracking',
      content: `Our web apps may use essential cookies for authentication and session management. We do not use tracking cookies for advertising purposes.

If analytics are implemented, we use privacy-respecting, anonymous usage data to understand how the app is used and improve the experience.`
    },
    {
      title: 'Children\'s Privacy',
      content: `Some of our apps are designed for general audiences, while others require users to be 18 or older. None of our apps are directed at children under the age of 13, and we do not knowingly collect personal information from children under 13. If you believe a child under 13 has provided us with personal data, please contact us and we will promptly delete it.`
    },
    {
      title: 'Changes to This Policy',
      content: `We may update this privacy policy from time to time. Changes will be posted on this page with an updated effective date. Continued use of the app after changes constitutes acceptance of the updated policy.`
    },
    {
      title: 'Contact',
      content: `If you have questions about this privacy policy or how your data is handled, contact us at:

chase@appcatalyst.org

AppCatalyst
Chase Kellis`
    }
  ];

  return (
    <>
    <SEO
      title="Privacy Policy"
      description="AppCatalyst privacy policy. Learn how we collect, use, and protect your data across our applications."
      path="/privacy"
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
      {/* Header */}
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
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#FFFFFF';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#333333';
          }}
        >
          ← Home
        </button>

        <h1 style={{
          fontSize: '28px',
          fontWeight: '800',
          margin: 0,
          color: '#FFFFFF'
        }}>
          Privacy
        </h1>
      </header>

      {/* Hero Section */}
      <div style={{
        textAlign: 'center',
        marginBottom: '60px',
        padding: '40px 20px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '20px'
        }}>
          <Shield size={48} strokeWidth={1.5} color="#FFFFFF" />
        </div>
        <h2 style={{
          fontSize: isMobile ? '32px' : '48px',
          fontWeight: '800',
          margin: '0 0 20px 0',
          color: '#FFFFFF',
          letterSpacing: '-1px',
          lineHeight: '1.2'
        }}>
          Privacy Policy
        </h2>
        <p style={{
          fontSize: isMobile ? '16px' : '18px',
          color: '#999999',
          maxWidth: '700px',
          margin: '0 auto',
          lineHeight: '1.6'
        }}>
          How AppCatalyst apps handle your data
        </p>
        <p style={{
          fontSize: '13px',
          color: '#666666',
          marginTop: '12px'
        }}>
          Effective Date: December 29, 2026
        </p>
      </div>

      {/* Intro */}
      <div style={{
        maxWidth: '800px',
        margin: '0 auto 40px auto'
      }}>
        <p style={{
          fontSize: '15px',
          color: '#CCCCCC',
          lineHeight: '1.8',
          textAlign: 'center',
          maxWidth: '700px',
          margin: '0 auto'
        }}>
          This privacy policy applies to all applications developed and published by AppCatalyst, including but not limited to UniTeam, CardChase, RemedyGo, and any other apps listed on our portfolio. Your privacy matters to us and we are committed to being transparent about how we handle your data.
        </p>
      </div>

      {/* Policy Sections */}
      <div style={{
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        {sections.map((section, index) => (
          <div
            key={index}
            style={{
              backgroundColor: '#0A0A0A',
              border: '1px solid #222222',
              borderRadius: '12px',
              marginBottom: '16px',
              padding: '24px',
              transition: 'all 0.3s ease'
            }}
          >
            <h3 style={{
              fontSize: isMobile ? '18px' : '20px',
              fontWeight: '700',
              color: '#FFFFFF',
              margin: '0 0 16px 0'
            }}>
              {section.title}
            </h3>
            <p style={{
              fontSize: '15px',
              color: '#CCCCCC',
              lineHeight: '1.8',
              margin: 0,
              whiteSpace: 'pre-line'
            }}>
              {section.content}
            </p>
          </div>
        ))}
      </div>

      {/* CSAE Policy Link */}
      <div style={{
        maxWidth: '800px',
        margin: '40px auto 0 auto'
      }}>
        <button
          onClick={() => navigate('/csae-policy')}
          style={{
            width: '100%',
            backgroundColor: '#0A0A0A',
            border: '1px solid #222222',
            borderRadius: '12px',
            padding: '24px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#22c55e';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#222222';
          }}
        >
          <div style={{ textAlign: 'left' }}>
            <h3 style={{
              fontSize: isMobile ? '16px' : '18px',
              fontWeight: '700',
              color: '#FFFFFF',
              margin: '0 0 6px 0'
            }}>
              Child Safety Standards (CSAE Policy)
            </h3>
            <p style={{
              fontSize: '14px',
              color: '#999999',
              margin: 0
            }}>
              Our standards against child sexual abuse and exploitation
            </p>
          </div>
          <span style={{ color: '#666666', fontSize: '20px', flexShrink: 0, marginLeft: '16px' }}>&#8594;</span>
        </button>
      </div>

      <BottomBar activeTab="projects" />
    </div>
    </>
  );
}

export default Privacy;
