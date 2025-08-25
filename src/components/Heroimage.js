import "./Heroimagestyle.css";
import React from 'react'
import introimg from "../assets/introimg.jpg"
import {Link} from "react-router-dom";
const Heroimage = () => {
  return (
    <div className="hero">
      <div className="mask">
        <img className="intro-img" src={introimg} alt="introimg" />
      </div>
      <div className="content">
        <p>HI ,I'M SALONI GARG</p>
        <h1>Aspiring Full-Stack Developer | Problem Solver | Tech Enthusiast</h1>
        
        <div>
          <Link to="/Project" className="btn">Projects
          </Link>
          <Link to="/Contact" className="btn btn-light">Contact
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Heroimage