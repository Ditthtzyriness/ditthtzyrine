import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'DITTH — Engineering Digital Experiences.';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          backgroundColor: '#171916',
          color: '#F1F0E8'
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: 24,
            letterSpacing: 6,
            color: '#A2A88D'
          }}
        >
          INDEPENDENT SOFTWARE DEVELOPER
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', fontSize: 84 }}>Engineering Digital Experiences.</div>
          <div style={{ display: 'flex', fontSize: 28, color: '#92958C' }}>
            DITTH — ditthtzyrine.my.id
          </div>
        </div>
        <div style={{ display: 'flex', width: 120, height: 6, backgroundColor: '#A2A88D' }} />
      </div>
    ),
    size
  );
}
