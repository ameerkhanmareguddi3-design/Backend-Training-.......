import "./Prodectdetails.css";

function ProductDetails() {

  return (

    <div className="details-container">

      <img
        src="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
        alt=""
      />

      <div className="details-content">

        <h1>Nike Shoes</h1>

        <h2>₹999</h2>

        <p>
          Best quality shoes for running and fashion.
        </p>

        <button>
          Buy Now
        </button>

      </div>

    </div>

  );
}

export default ProductDetails;