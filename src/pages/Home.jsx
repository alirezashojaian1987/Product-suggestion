import { useEffect,useState } from "react";
import Product_list from "../components/List/Product_list";
import Filter_bar from "../components/Filter/Filter_bar";
import Search_bar from "../components/Search_bar/Search_bar";
import Cart from "../components/Cart/Cart";
import useDebounce from "../hooks/use_debounce";

export default function Home(){
    const [products,set_products]=useState([]);
    const [selected_category,set_sel_cat]=useState("all");
    const [min_price,set_min]=useState(0);
    const [max_price,set_max]=useState(1000);
    const [search,set_search]=useState("");
    const [cart,set_cart]=useState([]);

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
    const deb_search=useDebounce(search,500);
    const filtered_products=products.filter((product)=>{
        const match_cat=selected_category==="all" || product.category===selected_category;

        const match_price=product.price>=min_price && product.price<=max_price;

        const match_search=product.title.toLowerCase().includes(deb_search.toLowerCase());

        return match_cat && match_price && match_search;
    });

    const add_to_cart=(product)=>{
        set_cart((prev_cart)=>{
            const existing=prev_cart.find(item=>item.id===product.id);
            if (existing){
                return prev_cart.map(item=>item.id===product.id?{...item,quantity:item.quantity+1}:item);
            }

            return [...prev_cart,{...product,quantity:1}];
        });
    }

    const remove_from_cart=(id)=>{
            set_cart((prev_cart)=>prev_cart.map(item=>item.id===id?{...item,quantity:item.quantity-1}:item).filter(item=>item.quantity>0)
        );
    };
    
    return(
        <div>
            <div className="header_bar">
                <h1>Products suggestion</h1>
                <p>Total products:{filtered_products.length}</p>
            </div>

            <div className="container">
                <Search_bar
                    search={search}
                    set_search={set_search}
                />

                <Filter_bar
                    categories={categories}
                    selected_category={selected_category}
                    set_sel_cat={set_sel_cat}
                    min_price={min_price}
                    set_min={set_min}
                    max_price={max_price}
                    set_max={set_max}
                />

                <Product_list
                    products={filtered_products}
                    add_to_cart={add_to_cart}
                />

                <Cart
                    cart={cart}
                    add_to_cart={add_to_cart}
                    remove_from_cart={remove_from_cart}
                />
            </div>
        </div>
    );
}