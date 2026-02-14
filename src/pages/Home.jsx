import { useEffect,useState } from "react";
import Product_list from "../components/List/Product_list"

export default function Home(){
    const [products,set_products]=useState([]);
    useEffect(()=>{
        fetch("https://fakestoreapi.com/products")
            .then((res)=>res.json())
            .then((data)=>{
                console.log(data);
                set_products(data);
            })
            .catch((err)=>console.error("Error getting the products",err));
    },[]);
    
    return(
        <div>
            <h1 className="text-2xl font-bold">Products suggestion</h1>
            <p>Total products:{products.length}</p>
            <Product_list products={products}/>
        </div>
    );
}