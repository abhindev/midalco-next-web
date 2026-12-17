import { ImageResponse } from 'next/og';

export const alt = 'MIDALCO · uPVC Windows & Doors in Wayanad';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#f4f1ea',
          color: '#111111',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(17,17,17,0.16)',
            paddingBottom: '24px',
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '0.28em' }}>MIDALCO</div>
          <div style={{ fontSize: 18, color: '#1226ff', letterSpacing: '0.14em' }}>
            UPVC WINDOWS & DOORS · WAYANAD
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 740 }}>
            <div style={{ fontSize: 66, fontWeight: 600, lineHeight: 1.02, letterSpacing: '-0.04em' }}>
              Windows and doors, measured for your space.
            </div>
            <div style={{ fontSize: 24, color: '#333333', marginTop: 24, lineHeight: 1.4 }}>
              PlastOne sliding, casement, and combination systems specified and fitted to each opening.
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              width: 240,
              height: 220,
              border: '2px solid #111111',
              padding: 14,
              backgroundColor: '#f4f1ea',
            }}
          >
            <div
              style={{
                display: 'flex',
                width: '50%',
                height: '100%',
                border: '1.5px solid #6b6f73',
                marginRight: 8,
              }}
            />
            <div
              style={{
                display: 'flex',
                width: '50%',
                height: '100%',
                border: '2px solid #1226ff',
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(17,17,17,0.16)',
            paddingTop: '20px',
            fontSize: 18,
            color: '#6b6f73',
            letterSpacing: '0.12em',
          }}
        >
          <div>PLASTONE SERIES · T-62 · P-60 · T-60 · P-55 · P-39</div>
          <div>WAYANAD · KERALA</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
