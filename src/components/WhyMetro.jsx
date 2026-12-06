export default function WhyMetro() {
  const features = [
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="20" fill="#E3F0FF"/>
          <path d="M12 20L17 25L28 14" stroke="#0057B8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Quality Assured',
      desc: 'All products are quality checked before dispatch',
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="20" fill="#E3F0FF"/>
          <rect x="10" y="16" width="20" height="12" rx="2" stroke="#0057B8" strokeWidth="2"/>
          <path d="M14 16V14C14 11.79 16.69 10 20 10C23.31 10 26 11.79 26 14V16" stroke="#0057B8" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: 'Secure Payment',
      desc: 'Your transactions are always safe with us',
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="20" fill="#E3F0FF"/>
          <path d="M20 10C15.03 10 11 14.03 11 19C11 25.5 20 31 20 31C20 31 29 25.5 29 19C29 14.03 24.97 10 20 10Z" stroke="#0057B8" strokeWidth="2"/>
          <circle cx="20" cy="19" r="3" stroke="#0057B8" strokeWidth="2"/>
        </svg>
      ),
      title: 'Wide Coverage',
      desc: 'Delivering across all major cities of Pakistan',
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="20" fill="#E3F0FF"/>
          <path d="M13 20H27M13 15H27M13 25H22" stroke="#0057B8" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title: 'Easy Returns',
      desc: 'Hassle-free returns within 7 days of delivery',
    },
  ];

  return (
    <div style={{ background: '#f5f5f5', padding: '32px 16px' }}>
      <h2 style={{
        textAlign: 'center',
        fontFamily: "'PT Sans', sans-serif",
        fontSize: '22px',
        fontWeight: 700,
        color: '#222',
        marginBottom: '24px',
      }}>
        Why Metro Online?
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '16px',
        maxWidth: '1100px',
        margin: '0 auto',
      }}>
        {features.map((f, i) => (
          <div key={i} style={{
            background: '#fff',
            borderRadius: '8px',
            padding: '24px 16px',
            textAlign: 'center',
            boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
              {f.icon}
            </div>
            <div style={{
              fontFamily: "'PT Sans', sans-serif",
              fontWeight: 700,
              fontSize: '15px',
              color: '#222',
              marginBottom: '6px',
            }}>{f.title}</div>
            <div style={{
              fontFamily: "'PT Sans', sans-serif",
              fontSize: '13px',
              color: '#666',
              lineHeight: '1.4',
            }}>{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
