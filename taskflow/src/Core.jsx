 import Card from './Card.jsx'
  import Pricing from './Pricing.jsx'
   import Footer from './Footer.jsx'
   
   
   
 export default function Core(){
  
  
    return(
        <div className="body">
          <div className='animation'>
            <Card />
            <Pricing />
           <Footer />
           </div> 
        </div>
    );
}