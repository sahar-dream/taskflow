  import { MdOutlineTaskAlt } from "react-icons/md";
  
   
  const featurs = [
   { name: "FREE", id: 1,price:'$0',description:[{icon:MdOutlineTaskAlt,text1:"Add and delete unlimited tasks"
    ,text2:"Local storage"
    ,
    text3:"Light & Dark mode",}]},
   {  name:"PRO", id: 2,price:'$10',description:[{icon:MdOutlineTaskAlt,text1:"Cloud sync across multiple devices"
,text2:"Sub-tasks and recurring tasks"
,text3:"Attachements (files..)",}] },
   {  name:"TEAM", id: 3,price:'$15',description:[{icon:MdOutlineTaskAlt,text1:"Assign task to specific users",text2:"Shared lists with team members",
    text3:"Progress tracking"}] },
  
 ];
 
 export default function Pricing(){
  
    const featur = featurs.map(featur =>

      
        <li key={featur.id} id="pricing" >
            <div className="part1">
             <h3>{featur.name}</h3>   
                <h2>{featur.price} <span>/per month</span></h2>
                
           <a href="#">    <button className="subscribe">SUBSCRIBE</button></a> 
              
            </div>
              
            <div className="part2">
              <hr></hr>
            <h3>Features</h3>
           <ul>
        {featur.description.map((item, index) => (
          <li key={index} className="part2list">
         <p>   <item.icon className="icon" /> 
            {item.text1}</p>
        <p>   <item.icon className="icon"/> 
            {item.text2}</p>
          <p> <item.icon className="icon" /> 
            {item.text3}</p>
          </li>
        ))}
      </ul>
      </div>
           
        </li>);
    return(<div className="pricing"  >
        <h3 className="title">Choose Your Best Plan</h3>
        <ul id="subscribe"  > {featur}</ul>
       
    </div>);
 }