import React from 'react';

export default function ProjectsPage() {
  const styles: { [key: string]: React.CSSProperties } = {
    /* ================= HERO SECTION ================= */
    container: {
      backgroundColor: '#0c0c0c',
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '"Helvetica Neue", Arial, sans-serif',
      color: '#ffffff',
      padding: '40px',
      position: 'relative',
      overflow: 'hidden',
    },
    contentWrapper: {
      display: 'flex',
      width: '100%',
      maxWidth: '1400px',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    /* LEFT COLUMN */
    leftColumn: {
      display: 'flex',
      flexDirection: 'column',
      maxWidth: '520px',
      zIndex: 5,
    },

    /* PROJECT CARD */
    projectCard: {
  backgroundColor: '#111',
  borderRadius: '20px',
  overflow: 'hidden',
  cursor: 'pointer',
  boxShadow: '0 30px 80px rgba(0,0,0,0.7)',
  maxWidth: '520px',   // ⬅ increased
},
projectImage: {
  width: '100%',
  height: '300px',     // ⬅ increased
  objectFit: 'cover',
  filter: 'grayscale(100%) contrast(110%)',
},

    cardContent: {
      padding: '22px',
    },
    projectTitle: {
  fontSize: '30px',    // ⬅ bigger
  fontWeight: '400',
  marginBottom: '14px',
},
projectDesc: {
  fontSize: '15.5px',  // ⬅ slightly bigger
  lineHeight: '1.7',
  color: '#ccc',
  marginBottom: '18px',
},

    techStack: {
      fontSize: '13px',
      color: '#777',
    },

    /* RIGHT COLUMN */
    rightColumn: {
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    },
    skewWrapper: {
  transform: 'rotate(-32deg) skewX(12deg)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  position: 'relative', // ⬅ IMPORTANT
},

    bigWord: {
      fontFamily: 'Impact, "Arial Black", sans-serif',
      fontSize: '100px',
      lineHeight: '0.82',
      textTransform: 'uppercase',
      background:
        'linear-gradient(to bottom, #ffffff 10%, #999 60%, #444 100%)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent',
      whiteSpace: 'nowrap',
    },
    smallVertical: {
      fontFamily: 'Impact, "Arial Black", sans-serif',
      fontSize: '24px',
      transform: 'rotate(-90deg)',
      marginRight: '14px',
      background: 'linear-gradient(to bottom, #bbb, #666)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent',
    },
    lastRow: {
      display: 'flex',
      alignItems: 'flex-end',
      marginTop: '-6px',
    },

    /* ================= MORE PROJECTS ================= */
    gallerySection: {
      backgroundColor: '#0c0c0c',
      padding: '100px 40px',
    },
    galleryWrapper: {
      maxWidth: '1400px',
      margin: '0 auto',
    },
    galleryTitle: {
      fontSize: '48px',
      fontWeight: '300',
      marginBottom: '12px',
    },
    gallerySub: {
      color: '#aaa',
      marginBottom: '50px',
    },
    ssRow: {
  display: 'flex',
  alignItems: 'center',
  gap: '80px',
  marginBottom: '140px',
},

ssImageWrapper: {
  flex: 1,
},

ssImage: {
  width: '100%',
  height: '420px',
  objectFit: 'cover',
  borderRadius: '22px',
  filter: 'grayscale(100%)',
  transition: 'all 0.5s ease',
},

ssContent: {
  flex: 1,
  maxWidth: '520px',
},

ssTitle: {
  fontSize: '40px',   // ⬅ BIGGER TEXT
  fontWeight: '300',
  marginBottom: '18px',
  color:'#fff'
},

ssDesc: {
  fontSize: '18px',   // ⬅ BIGGER BODY TEXT
  lineHeight: '1.8',
  color: '#ccc',
},
gitButtonWrapper: {
  position: 'absolute',
  right: '-90px',     // ⬅ pushes button to right side of 3D text
  top: '50%',
  transform: 'translateY(-50%)',
},

gitButton: {
  width: '64px',
  height: '64px',
  borderRadius: '50%',
  backgroundColor: '#111',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: '1px solid rgba(255,255,255,0.2)',
  cursor: 'pointer',
  transition: 'all 0.35s ease',
},

gitIcon: {
  width: '28px',
  height: '28px',
  filter: 'invert(1)', // ⬅ makes logo white
},
techRow: {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '14px',
},

techStackInline: {
  fontSize: '13px',
  color: '#777',
  whiteSpace: 'nowrap',
},

liveMiniButton: {
  padding: '6px 14px',
  borderRadius: '16px',
  border: '1px solid rgba(255,255,255,0.35)',
  backgroundColor: 'transparent',
  color: '#ffffff',
  fontSize: '12px',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  whiteSpace: 'nowrap',
},




  };

  return (
    <div style={{ backgroundColor: '#0c0c0c' }}>
      {/* ========== HERO SECTION ========== */}
      <div style={styles.container}>
        <div style={styles.contentWrapper}>
          <div style={styles.leftColumn}>
            <a
              href="https://skill-sharing-network01.web.app/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div style={styles.projectCard}>
                <img
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
                  alt="Community Skill Sharing Network"
                  style={styles.projectImage}
                />
                <div style={styles.cardContent}>
                  <h2 style={styles.projectTitle}>
                    Community Skill Sharing Network
                  </h2>
                  <p style={styles.projectDesc}>
                    A platform where users can share knowledge, learn new skills,
                    and connect with like-minded individuals.
                  </p>
                  <div style={styles.techRow}>
  <div style={styles.techStackInline}>
    React · MongoDB · Java · Full-Stack Website
  </div>

  <a
    href="https://skill-sharing-network01.web.app/"
    target="_blank"
    rel="noopener noreferrer"
    style={{ textDecoration: 'none' }}
  >
    <div
      style={styles.liveMiniButton}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#ffffff';
        e.currentTarget.style.color = '#000000';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
        e.currentTarget.style.color = '#ffffff';
      }}
    >
      Live
    </div>
  </a>
</div>

                </div>
              </div>
            </a>
          </div>

          <div style={styles.rightColumn}>
            <div style={styles.skewWrapper}>
               <a
  href="https://github.com/HARIHARAN2327/skill-sharing-network"
  target="_blank"
  rel="noopener noreferrer"
  style={styles.gitButtonWrapper}
>
  <div
    style={styles.gitButton}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'scale(1.12)';
      e.currentTarget.style.backgroundColor = '#ffffff';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'scale(1)';
      e.currentTarget.style.backgroundColor = '#111';
    }}
  >
    <img
      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"
      alt="GitHub"
      style={styles.gitIcon}
    />
  </div>
</a>
              <div style={styles.bigWord}>COMMUNITY</div>
              <div style={styles.bigWord}>SKILL</div>
              <div style={styles.bigWord}>SHARING</div>
              <div style={styles.lastRow}>
                <div style={styles.smallVertical}>OF</div>
                <div style={styles.bigWord}>NETWORK</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      

      {/* ========== MORE PROJECTS SECTION ========== */}
      <div style={styles.gallerySection}>
  <div style={styles.galleryWrapper}>

    {[
      {
        img: 'https://i.ibb.co/Kjf2DMNH/6.png',
        title: 'Login Page',
      },
      {
        
        img: 'https://i.ibb.co/1G0yH4V4/1.png',
        title: 'Home Page',
      },
      {
        img: 'https://i.ibb.co/YFT0qyKX/2.png',
        title: 'Jobs Page',
      },
      {
        
        img: 'https://i.ibb.co/wFRfLWmS/3.png',
        title: 'Add Skill Page',
      },
      {
        img: 'https://i.ibb.co/GvBJt18Q/4.png',
        title: 'Skill List Page',
      },
      {
        img: 'https://i.ibb.co/XfF5VGw1/5.png',
        title: 'Sessions Page',
      }
    ].map((item, i) => (
      <div
        key={i}
        style={{
          ...styles.ssRow,
          flexDirection: i % 2 === 0 ? 'row' : 'row-reverse', // ⬅ alternate layout
        }}
      >
        {/* LEFT / RIGHT IMAGE */}
        <div style={styles.ssImageWrapper}>
          <img
            src={`${item.img}?auto=format&fit=crop&w=1400&q=80`}
            alt={item.title}
            style={styles.ssImage}
            onMouseOver={(e) =>
              (e.currentTarget.style.filter = 'grayscale(0%)')
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.filter = 'grayscale(100%)')
            }
          />
        </div>

        {/* TEXT COLUMN */}
        <div style={styles.ssContent}>
          <h2 style={styles.ssTitle}>{item.title}</h2>
        </div>
      </div>
    ))}

  </div>
</div>

    </div>
  );
}
