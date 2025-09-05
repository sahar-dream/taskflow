
import boy from './assets/boy.jpg';
  import girl from './assets/girl.webp';
  import girl2 from './assets/girl2.jpg';
  import { IoClose } from "react-icons/io5";

 const products = [
  { image: boy, name: "David", id: 1,comment:'This is so helpful for keeping my day organized!' },
  { image: girl,name:"Stephanie", id: 2,comment:'I finally stopped forgetting things thanks to this list' },
  { image: girl2, name:"Alona", id: 3,comment:'Love the simple design — very easy to use.' },
];
export default function Comments( {show,setcomment}){
    const listItems = products.map(product =>
         
    <li
      key={product.id}
      className="product-item"
    >
       
       <div>
      <img src={product.image} alt='profil photo'/>
     <div className='text'>
     <h4> {product.name}</h4>
      {product.comment}
      </div>
</div>
    </li>
  );
   
    return(
        <div className={show ? 'comment open':'comment'}>
          <IoClose className='close' onClick={() => setcomment(false)}/>
         <h3>Client Messages</h3>   
       <ul>
       
        {listItems}</ul>
         
           
        </div>
    );
 }