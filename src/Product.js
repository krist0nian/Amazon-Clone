import React from 'react'
import "./Product.css"
import StarIcon from '@mui/icons-material/Star';
import { useStateValue } from "./StateProvider";
import { Link } from 'react-router-dom';

function Product({ id, title, image, price, rating }) {
    const [{ basket }, dispatch] = useStateValue();

    const addToBasket = () => {
        // dispatch the item into the data layer
        dispatch({
            type: "ADD_TO_BASKET",
            item: {
                cartItemId: crypto.randomUUID(),
                id: id,
                title: title,
                image: image,
                price: price,
                rating: rating,
},
        });
    }

  return (
    <div className="product">
        <div className="product__info">
            <p>{title}</p>
            <p className="product__price">
                <small>$</small>
                <strong>{price}</strong>
            </p>
            <div className="product__rating">
                {Array(rating)
                .fill()
                .map((__, i) => (
                <p><StarIcon /></p>
                ))}
            </div>
        </div>
        <Link to={`/product/${id}`}>
        <img src={image} alt={title} />
        </Link>
        <button onClick={addToBasket}>Add to Basket</button>
    </div>
  )
}

export default Product
