import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
 
   
export default function Footer(){
      
    return(
        <div className="footer"  ><ul>
           <li><p className="contact">Contact Info:</p></li> 
           <li className="phone"><FaPhone className="icon"/>
            <p>+123 456 7890</p></li>
            
            <li className="phone"><MdEmail className="icon"/>
            <p>user@example.com</p></li>
            
            </ul>
            <ul className="social-media">
                <li><a href="https://www.facebook.com/?locale=fr_FR"><FaFacebookF className="icon"/></a></li>
                <li><a href="https://www.instagram.com/"><FaInstagram className="icon"/></a></li>
                <li><a href="https://x.com/">< FaXTwitter className="icon"/></a></li>
            </ul>
            </div>
    );
}