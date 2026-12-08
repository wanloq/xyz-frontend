import ProductItem from "./ProductItem";

function ProductList (){
    return (
        <>
            <div className="">
                <div className="flex flex-col justify-between text-center">
                    <h2 className="font-bold text-4xl">Our Products</h2>
                    <p>Find everything you need here!</p>
                </div>
                <div className="flex justify-between m-10">
                    <ProductItem 
                    productImg = "./src/assets/vite.svg"
                    productName= "Girly Handbag"
                    price= "1850"
                    />
                    <ProductItem 
                    productName= "Dell Latitude Laptop"
                    price= "1850"
                    />
                    <ProductItem 
                    productImg = "./src/assets/vite.svg"
                    productName= "Dell Latitude Laptop"
                    price= "1850"
                    />
                </div>
            </div>
        </>
    )
}

export default ProductList;


