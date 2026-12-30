import { useState } from 'react';
import './App.css';

const COLORS = { GREEN: '#2e7d32', YELLOW: '#f9a825', RED: '#c62828' }
function HealthCard({ d }){
  return(
    <div style={{border:'1px solid #555', borderRadius: 8, padding: 16, marginTop: 16, maxWidth: 420}}>
    <span style={{background: COLORS[d.health], color: '#fff', padding:'4px 14px', borderRadius: 12, fontWeight: 600}}>
      {d.health}
    </span>
    <p>{d.completedStories} of {d.totalStories} stories done ({d.completionRate}%)</p>
    <p>Blocked: {d.blockedStories} Remiaining: {d.remainingStories}</p>
    {d.riskReasons.length===0
    ? <p>No risks detected</p>
     : <ul>{d.riskReasons.map((r,i)=> <li key={i}>{r}</li>)}</ul>}
    </div>
  )
}
export default function App() {
  const [sprintId, setSprintId] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const load = () => {
    setError(null);

    fetch(`http://localhost:8081/metrics/sprint/${sprintId}/health`)
      .then((r) => {
        if (!r.ok) {
          throw new Error(`HTTP ${r.status}`);
        }
        return r.json();
      })
      .then((result) => setData(result))
      .catch((e) => setError(e.message));
  };

  return (
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
      <h1>DeliveryLens</h1>

      <input
        type="number"
        value={sprintId}
        onChange={(e) => setSprintId(e.target.value)}
      />

      <button onClick={load}>Check Health</button>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {data && <HealthCard d={data}/>
      }
    </div>
  );
}
