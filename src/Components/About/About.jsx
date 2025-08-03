import React from "react";
import "./About.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import profile_img from "../../assets/about_profile.svg";

const About = () => {
  return (
    <div className="about">
      <div className="about-title">
        <h1>About me</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="about-sections">
        <div className="about-left">
            <img src={profile_img} alt="" />
        </div>
        <div className="about-right">
            <div className="about-para">
                <p>I am a passionate web developer with hands-on experience in front-end technologies.</p>
                <p>I enjoy building interactive and responsive user interfaces using React, HTML, and CSS.</p>
            </div>
            <div className="about-skills">
                <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}}/></div>
                <div className="about-skill"><p>JavaScript</p><hr style={{width:"70%"}}/></div>
                <div className="about-skill"><p>React JS</p><hr style={{width:"60%"}}/></div>
                <div className="about-skill"><p>Express JS</p><hr style={{width:"50%"}}/></div>
            </div>
        </div>
      </div>
      <div className="about-acheivements">
        <div className="about-acheivement">
            <h1>10+</h1>
            <p>YEARS OF EXPERIENCE</p>
        </div>
        <div className="about-acheivement">
            <h1>90+</h1>
            <p>PROJECTS COMPLETED</p>
        </div>
        <div className="about-acheivement">
            <h1>15+</h1>
            <p>HAPPY CLIENTS</p>
        </div>
      </div>
    </div>
  );
};

export default About;
