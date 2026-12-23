import React from 'react'
import "./Home.css";
import Product from "./Product";
import HeroSlider from './HeroSlider';

function Home() {
  return (
    <div className="home">
      <div className="home__container">
        <HeroSlider />

        <div className="home__row">
          <Product 
            title='CAP Rubber Hex Dumbbell Set with Rack | 100-1,200 lbs | Multiple Styles'
            price={149.99} 
            image="https://m.media-amazon.com/images/I/91ad9Hn3TWL._AC_AIweblab1392912,T4_FMavif_SF679,679_PQ70_.jpg?aicid=detailPage-mediaBlock"
            rating={3} />
          <Product 
            title ="Cosori TurboBlaze Air Fryer, 9-in-1, 6 Qt, PFAS-Free Ceramic Coating" 
            price={119.99}
            rating={3}
            image="https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/8126AwSQZBL._AC_SL1500_.jpg" />
          <Product 
            title ="Keurig K-Duo Gen 2 Hot & Iced Single Serve & Carafe Coffee Maker, Black" 
            price={219.99}
            rating={4}
            image="https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/717849a6v+L._AC_SL1500_.jpg" />
          <Product 
            title ="Nike mens Court Vision Lo Nn Shoes" 
            price={89.99}
            rating={4}
            image="https://m.media-amazon.com/images/I/61XvgRf1KBL._AC_UL320_.jpg" />
        </div>

        <div className="home__row">
          <Product 
            title="Amazfit Bip 6 Smartwatch, 46mm, GPS, 14 Day Battery, No Subscription" 
            price={89.99} 
            image="https://m.media-amazon.com/images/I/61UvVTN0IEL._AC_AIweblab1392912,T4_FMavif_SF679,679_PQ70_.jpg?aicid=detailPage-mediaBlock"
            rating={3}/>
          <Product 
            title="Amazon Echo (3rd Generation) Smart Speaker with Alexa, Charcoal Fabric" 
            price={119.99} 
            image="https://i.pinimg.com/736x/53/fd/07/53fd074455f3835b1e9594174855cc37.jpg"
            rating={5} />
          <Product 
            title="Goals: How to Get the Most Out of Your Life (Official Nightingale Conant Publication)" 
            price={19.99} 
            image="https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81zzAyQ0IjL._SL1500_.jpg"
            rating={4} />
          <Product 
            title="Sony WH-1000XM4C (M4 2nd Gen) Wireless Noise Cancelling Headphones, Black" 
            price={299.99} 
            image="https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61j8fZkKeoL._AC_SL1500_.jpg"
            rating={5} />
          <Product 
            title="New Apple iPad Pro (12.9-inch, Wi-Fi, 128GB) - Silver (4th Generation)" 
            price={599.99} 
            image="https://www.bhphotovideo.com/images/images2500x2500/apple_128gb_ipad_pro_wi_fi_1185490.jpg"
            rating={4} />
        </div>

        <div className="home__row">
          <Product
            title="Samsung LC49RG90SSUXEN 49' Curved LED Gaming Monitor"
            price={1094.99} 
            image="https://m.media-amazon.com/images/I/6193kGlq9MS._AC_SL1500_.jpg"
            rating={3}/>
          <Product
            title="Hisense 65inch E7 Cinema Series Hi-QLED Mini-LED 4K UHD Smart Fire TV (65E7SF, 2026 NEW)"
            price={699.99} 
            image="https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81YZXM3iQDL._AC_SL1500_.jpg"
            rating={3}/>
          <Product
            title="Alienware 16 Aurora Gaming Laptop, RTX 5050, Intel Core 7 240H"
            price={1399.99} 
            image="https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71oM7NX7+yL._AC_SL1500_.jpg"
            rating={3}/>
        </div>
      </div>
    </div>
  );
}

export default Home;
