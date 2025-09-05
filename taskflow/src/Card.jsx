  
  import { FaTasks } from "react-icons/fa";
  import { RiTeamLine } from "react-icons/ri";
  import { IoIosNotificationsOutline } from "react-icons/io";
  import { GiProgression } from "react-icons/gi";

  const featurs = [
   { icon:FaTasks , name: "Smart Task Management", id: 1,text:'Orgnize your tasks effortlessly,set priorities,and track your progress step by step' },
   { icon: RiTeamLine ,name:"Team Collaboration", id: 2,text:'Share tasks with your team and work together seamlrssly,no matter where you are' },
   { icon: IoIosNotificationsOutline , name:"Smart Reminders", id: 3,text:'Get timely alerts so you never forget an important task again' },
   { icon: GiProgression, name:"Track Your Progress", id: 4,text:'Visualize your achievements and see how close you are to reaching your goals' },
 ];
 export default function Card(){
       
     const featur = featurs.map(featur =>

      
        <li key={featur.id}  >
<div className="card">
        <featur.icon className="icon"/>  
<h3 className="name">{featur.name}</h3> 
<p>{featur.text}</p> 
</div>
        </li>
     );
 

    return(
        <div className="featur" 
     >
<ul  >
   {featur} 
</ul>
        </div>
    ); 
}