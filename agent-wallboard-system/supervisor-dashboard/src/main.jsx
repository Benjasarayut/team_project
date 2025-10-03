import { useState } from 'react';

function App() {
  const [code, setCode] = useState('');

  const ping = async () => {
    const res = await fetch('http://localhost:3001/health');
    const json = await res.json();
    alert(`Backend: ${json.status}`);
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Supervisor Dashboard</h1>
      <p>Login with Supervisor Code</p>
      <input
        placeholder="SP001"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        style={{ padding: 8, marginRight: 8 }}
      />
      <button onClick={ping}>Health Check</button>
    </div>
  );
}

export default App;
