import React from 'react'
import "./Home.css";
import Product from "./Product";
import HeroSlider from './HeroSlider';
import { Products } from "./Products"

function Home() {
    const rows = [
    Products.slice(0, 4),
    Products.slice(4, 9),
    Products.slice(9, 12),
  ];

  return (
    <div className="home">
      <div className="home__container">
        <HeroSlider />

      {rows.map((row, rowIndex) => (
          <div className={`home__row home__row--${rowIndex + 1}`} key={rowIndex}>
            {row.map((product) => (
              <Product key={product.id} {...product} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
