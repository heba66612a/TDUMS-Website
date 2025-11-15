import React, { useEffect, useState } from "react";
import CountUp from "react-countup";



export default function StatsSection() {
const [stats, setStats] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/data/stats.json")
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("خطأ في تحميل البيانات:", err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="stats-section">
      <div className="overlay"></div>
      

      <div className="content">
        <h2 className="title">احصائيات عن البرنامج</h2>

        <div className="stats-container">
          {loading ? (
            <p className="loading">جاري التحميل...</p>
          ) : (
            stats.map((item) => (
              <div key={item.id} className="stat-card">
                <h3 className="stat-value">
                  <CountUp end={item.value} duration={6} separator="," />
                </h3>
                <div className="divider"></div>
                <p className="stat-title">{item.title}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
