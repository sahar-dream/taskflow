import { MdInsertComment } from "react-icons/md";

import logo from './assets/logo.jpg';
import { useState ,useEffect } from "react";
import Comments from "./Comments";
 export default function TopSection(){
    const [show,setcomment]=useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);
    useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

    return(
        <div className='topsection'>
            <ul>
                <li className='first'>
             <img src={logo} alt='logo' />  
            <h2>TaskFlow</h2>
                </li>
                <li className="commenticon"><MdInsertComment onClick={()=>{setcomment(!show);
                    console.log("Clicked!"); 
    
                }} /></li>
                <li><p>Organize your tasks,boost your productivity!</p></li>
                <li><a href='#subscribe'><button>Get Started</button></a></li>
                </ul>
                {isMobile && (
  <Comments show={show} setcomment={setcomment} />
)}
        </div>
    );
} 