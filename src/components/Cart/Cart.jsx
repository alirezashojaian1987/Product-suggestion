import styles from './Cart.module.scss';

export default function Cart({cart,add_to_cart,remove_from_cart}){
    const total=cart.reduce((sum,product)=>sum+product.price*product.quantity,0);
    return(
        <div className={styles.cart}>
            <h2 className={styles.heading}>Shopping Cart</h2>

            {cart.length===0 && (<p className={styles.empty}>Cart is empty</p>)}

            {cart.map(item=>(
                <div key={item.id} className={styles.item}>
                    <div>
                        <p className={styles.title}>{item.title}</p>
                        <p>Price: ${item.price}</p>
                        <p>Quantity: {item.quantity}</p>
                    </div>

                    <div className={styles.actions}>
                        <button onClick={()=>add_to_cart(item)} className={styles.add_btn}>+</button>
                        <button onClick={()=>remove_from_cart(item.id)} className={styles.rmv_btn}>-</button>
                    </div>
                </div>
            ))}

            {cart.length>0 && (
                <h3 className={styles.total}>
                    Total: ${total.toFixed(2)}
                </h3>
            )}
        </div>
    );
}