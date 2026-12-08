function ItemCard() {
    const price = 1500;
    const rate = 10;
    const discount = (price, rate) => price - (price * (rate/100)) ;
    return (
        <div className="border border-black/30 w-fit py-8 px-8 bg-blue-300 m-10">
            <p>Dell Laptop</p>
            <span>${price}</span>
            <h2>Discount ({rate}%): <span className="font-bold text-lg text-blue-500">{discount(price, rate)}</span></h2>
        </div>
    )
}

export default ItemCard;