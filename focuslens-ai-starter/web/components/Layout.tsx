import Link from 'next/link';
export default function Layout({children}:{children:React.ReactNode}) {
  return (
    <div className="container">
      <nav className="nav">
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <div style={{width:32,height:32,borderRadius:8,background:'linear-gradient(135deg,#2e6cff,#0ea5e9)'}} />
          <strong>FocusLens AI</strong>
        </div>
        <div style={{display:'flex',gap:12}}>
          <Link className="btn" href="#pricing">Pricing</Link>
          <Link className="btn" href="/dashboard">Dashboard</Link>
          <a className="btn btn-primary" href="/dashboard">Try it free</a>
        </div>
      </nav>
      {children}
      <footer className="footer">
        <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span>© {new Date().getFullYear()} FocusLens AI</span>
          <a href="https://vercel.com" target="_blank" rel="noreferrer">Deployed on Vercel</a>
        </div>
      </footer>
    </div>
  )
}
