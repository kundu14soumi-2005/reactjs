import React from "react";
import "./Resume.css";

function Resume() {
  return (
    <div className="resume">
      <div className="header">
        <img src="/Photo.jpg" alt="Photo" className="Photo-img" />
        <h2>Soumi Kundu</h2>
        <p>Email: kundu14soumi@gmail.com | Phone: +91 9832437722</p>
        <p>
          LinkedIn:{" "}
          <a href="https://www.linkedin.com/in/soumi-kundu-a6689a276" target="_blank" rel="noreferrer">
            soumi-kundu
          </a>
        </p>
        <p>Berhampore, Murshidabad, India</p>
      </div>

      <div className="section">
        <h3>Objective</h3>
        <p>
          Motivated B.Tech CSE (Data Science) student seeking internship in Mern Stack Web Development.
        </p>
      </div>

      <div className="section">
        <h3>Education</h3>
        <ul>
          <li>Brainware University - B.Tech CSE (Data Science), SGPA 8.59</li>
          <li>Higher Secondary (WBCHSE) - 69.4%</li>
          <li>Secondary (WBBSE) - 86.4%</li>
        </ul>
      </div>

      <div className="section">
        <h3>Technical Skills</h3>
        <p>C, Python, SQL, Machine Learning, Data Analysis with Power BI</p>
        <p>Mern Stack Web Development</p>
      </div>

      <div className="section">
        <h3>Internship</h3>
        <p>Intelligent Cloud Based Full - Stack Apps with AI Integration (July-Ongoing 2026)</p>
        <p>Data Analytics with Power BI at Techno Exponent (Jan–Apr 2026)</p>
      </div>

      <div className="section">
        <h3>Projects</h3>
        <ul>
          <li>Student Academic Performance Analysis</li>
          <li>IoT Fire Detection Alarm System using Arduino</li>
          <li>Predictive Analytics for House Prices (ML + Power BI)</li>
        </ul>
      </div>

      <div className="section">
        <h3>Achievements</h3>
        <p>AI Samsung Innovation Campus, IITM Pravartak, Entrepreneurship Foundation</p>
      </div>

      <div className="section">
        <h3>Languages</h3>
        <p>Bengali, English, Hindi</p>
      </div>

      <div className="section">
        <h3>Hobbies</h3>
        <p>Drawing, Dancing, Travelling, Cooking</p>
      </div>
    </div>
  );
}

export default Resume;
