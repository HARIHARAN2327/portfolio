import React from 'react';

export default function FirstClimbExact() {
  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      backgroundColor: '#0c0c0c',
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '"Helvetica Neue", Arial, sans-serif',
      color: '#ffffff',
      overflow: 'hidden',
      padding: '40px',
      position: 'relative',
    },
    contentWrapper: {
      display: 'flex',
      width: '100%',
      maxWidth: '1400px',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'relative',
    },
    leftColumn: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      zIndex: 10,
      maxWidth: '500px',
    },
    indexNumber: {
      fontSize: '14px',
      fontWeight: '500',
      marginBottom: '15px',
      letterSpacing: '1px',
      color: '#fff',
    },
    heading: {
      fontSize: '85px',
      lineHeight: '0.85',
      fontWeight: '500',
      letterSpacing: '-2px',
      marginBottom: '180px',
      color: '#fff',
    },
    subHeading: {
      fontSize: '32px',
      fontWeight: '400',
      color: '#666',
      lineHeight: '1.1',
      marginBottom: '40px',
    },
    descriptionBlock: {
      fontSize: '14px',
      lineHeight: '1.5',
      color: '#fff',
      maxWidth: '320px',
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      color: '#fff',
    },
    logoContainer: {
      position: 'absolute',
      top: '20px',
      right: '20px',
      width: '80px',
      height: '80px',
      borderRadius: '12px',
      backgroundColor: 'transparent',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    rightColumn: {
      position: 'relative',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flex: 1,
    },
    skewWrapper: {
      transform: 'rotate(-33deg) skewX(12deg)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      transformOrigin: 'center center',
    },
    bigWord: {
      fontFamily: 'Impact, "Arial Black", sans-serif',
      fontSize: '100px',
      lineHeight: '0.82',
      textTransform: 'uppercase',
      color: 'transparent',
      background:
        'linear-gradient(to bottom, #ffffff 10%, #999999 60%, #444444 100%)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      whiteSpace: 'nowrap',
      letterSpacing: '-1px',
    },
    nowRow: {
      display: 'flex',
      alignItems: 'flex-start',
    },
    itsText: {
      fontFamily: 'Impact, "Arial Black", sans-serif',
      fontSize: '30px',
      marginLeft: '5px',
      marginTop: '10px',
      background: 'linear-gradient(to bottom, #ffffff 0%, #aaa 100%)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent',
    },
    lastRow: {
      display: 'flex',
      alignItems: 'flex-end',
      marginTop: '-5px',
      marginRight: '-5px',
    },
    verticalAnd: {
      fontFamily: 'Impact, "Arial Black", sans-serif',
      fontSize: '24px',
      transform: 'rotate(-90deg)',
      transformOrigin: 'bottom right',
      marginBottom: '20px',
      marginRight: '15px',
      background: 'linear-gradient(to bottom, #bbb 0%, #666 100%)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent',
    },
  };

  return (
    <div style={styles.container}>
      {/* MOBILE ONLY FIXES */}
      <style>{`
        @media (max-width: 768px) {
          .cw { flex-direction: column; gap: 60px; }
          .lc { max-width: 100%; text-align: center; }
          .hd { font-size: 48px; margin-bottom: 60px; }
          .sh { font-size: 22px; }
          .db { max-width: 100%; }
          .rw { width: 100%; }
          .sw { transform: none; align-items: center; }
          .bw { font-size: 52px; line-height: 0.9; text-align: center; }
          .nr { justify-content: center; }
          .it { font-size: 22px; margin-top: 6px; }
          .lr { justify-content: center; }
          .va { transform: none; margin: 0 8px 0 0; font-size: 18px; }
        }
      `}</style>

      <div style={styles.logoContainer}>
        <a
          href="https://skct.edu.in/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ width: '100%', height: '100%' }}
        >
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcZ5P6BgU-br7TtW7NH3z8BqyvC0sEH51GsA&s"
            alt="SKCT"
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </a>
      </div>

      <div style={styles.contentWrapper} className="cw">
        <div style={styles.leftColumn} className="lc">
          <div style={styles.indexNumber}>3rd Year</div>

          <h1 style={styles.heading} className="hd">
            B.E CSE<br />AI & ML
          </h1>

          <h2 style={styles.subHeading} className="sh">
            Passionate and have knowledge in <br />
            Full stack and Machine Learning.
          </h2>

          <div style={styles.descriptionBlock} className="db">
            <span style={styles.label}>Time to know about me :</span>
            <p style={{ margin: 0, color: '#ccc' }}>
              I’m Hariharan, a student engineer from Mannargudi. An ordinary boy
              with unimaginable dreams, guided by three C’s:
              <br />
              Concentration - Consistency - Career.
            </p>
          </div>
        </div>

        <div style={styles.rightColumn} className="rw">
          <div style={styles.skewWrapper} className="sw">
            <div style={styles.nowRow} className="nr">
              <div style={styles.bigWord} className="bw">NOW</div>
              <div style={styles.itsText} className="it">I'M</div>
            </div>

            <div style={styles.bigWord} className="bw">STUDYING</div>
            <div style={styles.bigWord} className="bw">AT</div>
            <div style={styles.bigWord} className="bw">SRI KRISHNA</div>
            <div style={styles.bigWord} className="bw">COLLEGE</div>

            <div style={styles.lastRow} className="lr">
              <div style={styles.verticalAnd} className="va">OF</div>
              <div style={styles.bigWord} className="bw">TECHNOLOGY</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
