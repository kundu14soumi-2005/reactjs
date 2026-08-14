import React from "react";
import CountryFlag from "react-country-flag";
import "./VisitorStats.css";

const visitors = [
  { country: "India", code: "IN", count: 18784 },
  { country: "Japan", code: "JP", count: 58 },
  { country: "USA", code: "US", count: 1355 },
  { country: "Ireland", code: "IE", count: 33 },
  { country: "Canada", code: "CA", count: 136 },
  { country: "Germany", code: "DE", count: 31 },
];

const VisitorStats = () => {
  return (
    <div className="visitor-box">
      <h2>Visitor Statistics</h2>
      <ul>
        {visitors.map((v, index) => (
          <li key={index} className="visitor-item">
            <CountryFlag countryCode={v.code} svg style={{ width: "30px", height: "20px", marginRight: "10px" }} />
            <span className="country">{v.country}</span>
            <span className="count">{v.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default VisitorStats;
