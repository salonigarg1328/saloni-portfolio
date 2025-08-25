import "./Aboutcontentstyle.css"
import React from 'react'
import {Link} from "react-router-dom"
import React1 from "../assets/react1.jpg"
import React2 from "../assets/react2.jpg"


const Aboutcontent = () => {
  return (
    <div className="about">
        <div className="left">
            <h1>Who Am I?</h1>
            <h3>I’m a passionate and detail-oriented Software Developer with 
          hands-on experience in web development, frontend design, and database management.
          Skilled in technologies like React.js, Node.js, JavaScript, HTML/CSS,
           and SQL, I enjoy building modern, user-friendly applications and solving real-world problems through code.</h3>
            
        </div>

        <div className="right">
            <div className="img-container">
                <div className="img-stack top">
                    <img src={React1} className="img" alt=""true/>
                </div>
                <div className="img-stack bottom">
                    <img src={React2} className="img" alt=""true/>
                </div>

            </div>
        </div>
    </div>
  )
}

export default Aboutcontent