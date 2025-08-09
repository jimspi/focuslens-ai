import Layout from '../components/Layout';
import Link from 'next/link';

export default function Home(){
  return (
    <Layout>
      <section className="hero">
        <div>
          <span className="badge">Your AI that actually looks</span>
          <h1 style={{fontSize:48,margin:'12px 0'}}>Upload a photo or video. Get instant insights, verification, and smarter next steps.</h1>
          <p style={{color:'var(--muted)',fontSize:18}}>FocusLens AI analyzes what you see—plus your short note—to summarize, verify, recommend, and price-check. It learns your style over time.</p>
          <div style={{display:'flex',gap:12,marginTop:16}}>
            <Link className="btn btn-primary" href="/dashboard">Try it free</Link>
            <a className="btn" href="#pricing">See pricing</a>
          </div>
        </div>
        <div>
          <div className="card">
            <h3>How it works</h3>
            <ol>
              <li><strong>Snap or paste</strong> a photo/video + add a one-line note.</li>
              <li><strong>AI analyzes</strong> content + your note together.</li>
              <li><strong>Get summaries, verification, recommendations</strong>, and optional price checks.</li>
              <li><strong>It learns your taste</strong> with every upload.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid-3">
          <div className="card"><h3>Visual + Context</h3><p>We fuse the pixels with your prompt, so results match what you actually care about.</p></div>
          <div className="card"><h3>Personalized</h3><p>A lightweight profile adapts to you—budget, brands, aesthetics, goals.</p></div>
          <div className="card"><h3>Actionable</h3><p>We give next steps, not fluff—what to fix, what to buy, and why.</p></div>
        </div>
      </section>

      <section id="pricing" className="section">
        <h2 style={{fontSize:36}}>Simple pricing</h2>
        <p style={{color:'var(--muted)'}}>Start free. Upgrade when you’re using it daily.</p>
        <div className="pricing">
          <div className="card">
            <h3>Free</h3>
            <p>10 analyses / month</p>
            <h2>$0</h2>
            <a className="btn btn-primary" href="/dashboard">Get started</a>
          </div>
          <div className="card">
            <h3>Pro</h3>
            <p>200 analyses / month, priority queue, price-check</p>
            <h2>$15 / mo</h2>
            <a className="btn btn-primary" href="/dashboard">Go Pro</a>
          </div>
          <div className="card">
            <h3>Business</h3>
            <p>Team workspace, API, SSO</p>
            <h2>Contact</h2>
            <a className="btn btn-primary" href="/dashboard">Talk to us</a>
          </div>
        </div>
      </section>
    </Layout>
  )
}
