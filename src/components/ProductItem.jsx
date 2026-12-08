function ProductItem (props){
    return (
        <div className="border border-black/30 w-fit py-2 px-2 bg-blue-300 ">
            <img src= {props.productImg} />
            <h3>{props.productName}</h3>
            <span>$ {props.price}</span>
        </div>
    )
}

export default ProductItem;