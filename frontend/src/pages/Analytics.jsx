import { useEffect, useState } from "react";

export default function Analytics() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/analytics")
      .then(res => res.json())
      .then(setData)
      .catch(console.error);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Top User Queries</h2>

      {data.length === 0 && <p>No analytics data yet.</p>}

      {data.map(item => (
        <div key={item._id}>
          <b>{item._id}</b> — {item.count}
        </div>
      ))}
    </div>
  );
}
