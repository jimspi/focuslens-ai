import { useState } from 'react';

export default function UploadWidget({onAnalyze}:{onAnalyze:(payload:{url:string, note:string, type:'image'|'video'})=>void}){
  const [url,setUrl] = useState('');
  const [note,setNote] = useState('');
  const [type,setType] = useState<'image'|'video'>('image');

  return (
    <div className="card">
      <h3>Upload via URL (MVP)</h3>
      <p><small>Paste a public image/video URL for now. Mobile will upload later.</small></p>
      <div style={{display:'grid',gap:10}}>
        <label>Content type</label>
        <select value={type} onChange={e=>setType(e.target.value as any)}>
          <option value="image">Image</option>
          <option value="video">Video</option>
        </select>
        <label>File URL</label>
        <input placeholder="https://..." value={url} onChange={e=>setUrl(e.target.value)} />
        <label>Your brief narrative</label>
        <textarea rows={3} placeholder="What do you want me to verify / analyze / recommend?" value={note} onChange={e=>setNote(e.target.value)} />
        <button className="btn btn-primary" onClick={()=>onAnalyze({url, note, type})} disabled={!url || !note}>Analyze</button>
      </div>
    </div>
  )
}
