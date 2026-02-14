import { useEffect,useState } from "react";
import Product_list from "../components/List/Product_list"
import Filter_bar from "../components/Filter/Filter_bar"

export default function Home(){
    const [products,set_products]=useState([]);
    const [selected_category,set_sel_cat]=useState("all");
    useEffect(()=>{
        fetch("https://fakestoreapi.com/products")
            .then((res)=>res.json())
            .then((data)=>{
                console.log(data);
                set_products(data);
            })
            .catch((err)=>console.error("Error getting the products",err));
    },[]);

    const categories=["all",...new Set(products.map(p=>p.category))];
    const filtered_products=selected_category==="all" ? products : products.filter(p=>p.category===selected_category);
    
    return(
        <div>
            <h1 className="text-2xl font-bold">Products suggestion</h1>
            <p>Total products:{filtered_products.length}</p>

            <Filter_bar
                categories={categories}
                selected_category={selected_category}
                set_sel_cat={set_sel_cat}
            />

            <Product_list products={filtered_products}/>
        </div>
    );
}