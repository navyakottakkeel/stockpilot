import type { StockStatus } from "../StockStatus";

interface ProductCardProps {
    name:string;
    price:number;
    quantity : number;
    status : StockStatus;
}

const ProductCard = ({name, price, quantity, status}: ProductCardProps) => {

    return(
    <div>
        <h2>{name}</h2>
        <p>{price}</p>
        <p>{quantity}</p>
        <p>{status}</p>
    </div>
    );
}

export default ProductCard;