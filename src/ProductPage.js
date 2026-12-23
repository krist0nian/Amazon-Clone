import React from 'react'
import "./ProductPage.css"
import StarIcon from '@mui/icons-material/Star';
import { useStateValue } from "./StateProvider";

const ProductPage = ({ id, title, image, price, rating, details }) => {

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
    <div className="product__page">
         <img src={image} alt={title} />
            <div className="product__summary">
                <div className="product__info">
                    <h2>{title}</h2>
                    <h3 className="product__price">
                    <small>$</small>
                    <strong>{price}</strong>
                    </h3>
                <div className="product__rating">
                    {Array(rating)
                    .fill()
                    .map((__, i) => (
                    <p><StarIcon /></p>
                    ))}
                </div>
                <div className="product__details">
                    <p>{details}</p>
                </div>
            </div>
            <button onClick={addToBasket}>Add to Basket</button>
        </div>
    </div> 
  )
}

export default ProductPage
