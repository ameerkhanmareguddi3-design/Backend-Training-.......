import "./Checkout.css";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // Simulate order placement logic
    navigate("/success");
  };

  return (

    <div className="checkout-container">

      <form className="checkout-form" onSubmit={handlePlaceOrder}>

        <h1>Checkout</h1>

        <input
          type="text"
          placeholder="Enter Full Name"
        />

        <input
          type="text"
          placeholder="Enter Address"
        />

        <input
          type="text"
          placeholder="Enter Phone Number"
        />

        <button type="submit">
          Place Order
        </button>

                

      </form>
               <Link to="/Checkout">

  <button className="checkout-btn">
    Checkout
  </button>

</Link>
              

    </div>

  );
}

export default Checkout;