import {Outlet} from 'react-router-dom'
import Header from './Header';
import Footer from './Footer'
import { useEffect,useState } from 'react';
import { DataContextProvider } from '../context/context';
import AddCart2 from './AddCart2';
import CartItems from './CartItems';
function Layout(){
    

    const [data,setData] = useState([]);
    const [addCart,setAddCart] = useState([]);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(()=>{
        async function getData(){
            const response = await fetch("https://fakestoreapi.com/products");
            const data = await response.json();

            
            setData(data);
            
        }
        getData();
        
    },[])


    function addToCart(products){
        setAddCart(prev => [...prev,products])
    }

    return(
        <DataContextProvider value={{data,setAddCart,addCart,addToCart,isOpen,setIsOpen}}>
              <Header/>
              <Outlet/>
              <Footer/>     

              <AddCart2/>
              <CartItems/>
        </DataContextProvider>
    )
}

export default Layout;
