import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

export const alt = `${site.name} - ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '90px',
          background: '#0F0E0C',
          color: '#E8E4DE',
          fontFamily: 'Georgia, serif',
        }}
      >
        <div
          style={{
            fontSize: 26,
            letterSpacing: 8,
            textTransform: 'uppercase',
            color: '#C45D3E',
            marginBottom: 28,
          }}
        >
          {site.role}
        </div>
        <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
          {site.name}
        </div>
        <div style={{ fontSize: 32, color: '#9a938a', marginTop: 32, lineHeight: 1.4 }}>
          Scalable REST APIs, event-driven microservices,
        </div>
        <div style={{ fontSize: 32, color: '#9a938a', lineHeight: 1.4 }}>
          and AI-powered products on AWS.
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 56,
            fontSize: 24,
            color: '#6f6a63',
            letterSpacing: 2,
          }}
        >
          {site.socials.github.replace('https://', '')}
        </div>
      </div>
    ),
    size,
  );
}
