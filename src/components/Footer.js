import "./Footerstyle.css"
import React from 'react'
import {FaHome, FaPhone, FaMailBulk, FaGithub, FaTwitter, FaLinkedin} from "react-icons/fa";

const Footer = () => {
  return (
    <div className="footer">
        <div className="footer-container">
            <div className="left">
                <div className="location">
                    <FaHome size={20} style={{color: "#fff",marginRight: "2rem"}}/>
                    <div>
                        <p>Gandhi Nagar</p>
                        <p>Muzzafarnagar</p>
                    </div>
                    <div className="phone"> 
                        <h4><FaPhone size={20} style={{color: "#fff",marginRight: "2rem"}}/>
                     7078502802</h4>
                    </div>
                    <div className="email"> 
                        <h4><FaMailBulk size={20} style={{color: "#fff",marginRight: "2rem"}}/>
                     gargsaloni247@gmail.com</h4>
                    </div>
                </div>
            </div>

            <div className="right">
                <h4>Let's Connect</h4>
                <p>Stay updated and explore my work:</p>
                <div className="social">
                     <FaGithub size={30} style={{color: "#fff",marginRight: "1rem"}}/>  
                     <FaLinkedin size={30} style={{color: "#fff",marginRight: "1rem"}}/>  
                     <FaTwitter size={30} style={{color: "#fff",marginRight: "1rem"}}/>    
                     
                </div>
            </div>

        </div>
    </div>
  )
}

export default Footer