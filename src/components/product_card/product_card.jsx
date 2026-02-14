export default function Product_card({product}){
    return(
        <div className="border p-4 rounded shadow">
            <img
                src={product.image}
                alt={product.title}
            />

            <h2>{product.title}</h2>

            <p>{product.price}$</p>
        </div>
    )
}