import React from "react";
import "./Banner.css";

function Banner() {
  return (
    <div className="banner">
      <h2 className="conference-title">
        2nd International Conference
      </h2>
      <h1 className="conference-name">
        INTERNATIONAL CONFERENCE ON ADVANCES IN CHEMICAL AND MATERIALS SCIENCES (ACMS-2026)
      </h1>
      <div className="conference-date">
        <span className="calendar-icon">📅</span> April 12 - 14, 2026
      </div>
    </div>
  );
}

export default Banner;
