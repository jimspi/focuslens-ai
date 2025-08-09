import { useState } from 'react';
import Layout from '../components/Layout';
import UploadWidget from '../components/UploadWidget';

type Result = {
  summary: string;
  recommendations: string[];
  verification: string;
  price_check?: string;
  user_model?: any;
};

export default function Dashboard(){
  const [results, setResults] = useState<Result|null>(null);
  const [loading, setLoading] = useState(false);
  async function onAnalyze(payload:{url:string, note:string, type:'image'|'video'}){
    setLoading(true);
    try {
      const r = await fetch('/api/analyze', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });
      const j = await r.json();
      setResults(j);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout>
      <div className="section" style={{display:'grid', gap:20}}>
        <UploadWidget onAnalyze={onAnalyze} />
        {loading && <div className="card"><p>Analyzing…</p></div>}
        {results && (
          <div className="card">
            <h3>Results</h3>
            <p><strong>Summary:</strong> {results.summary}</p>
            <p><strong>Verification:</strong> {results.verification}</p>
            <div>
              <strong>Recommendations:</strong>
              <ul>{results.recommendations.map((x,i)=><li key={i}>{x}</li>)}</ul>
            </div>
            {results.price_check && <p><strong>Price check:</strong> {results.price_check}</p>}
            {results.user_model && (
              <div style={{marginTop:12}}>
                <strong>Your model snapshot:</strong>
                <pre style={{whiteSpace:'pre-wrap'}}>{JSON.stringify(results.user_model, null, 2)}</pre>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  )
}
