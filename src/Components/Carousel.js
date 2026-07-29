import "./../Style/carousel.css";
const Carousel = () => {
  return (
    <div className="carousel">
      <div className="carousel__container">
       <div>
  <h2>🍔 Welcome to FoodHub</h2>
  <p>Delicious food delivered to your doorstep</p>
</div>
        <div className="">
          <button className="carousel__arrow">
            <img src="/images/left.png" alt="hj"></img>
          </button>
          <button className="carousel__arrow">
            <img src="/images/right.png" alt="hj"></img>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Carousel;
