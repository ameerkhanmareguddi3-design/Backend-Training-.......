import "./Cart.css";
import { Link } from "react-router-dom";

function Cart({ cart, setCart }) {

  const removeItem = (index) => {

    const updatedCart = cart.filter(
      (item, i) => i !== index
    );

    setCart(updatedCart);

  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  return (

    <div className="cart-container">

      <h1>Shopping Cart 🛒</h1>

      <h2>Total Items: {cart.length}</h2>

      <h2>Total Price: ₹{totalPrice}</h2>

      {
        cart.map((item, index) => (

          <div className="cart-card" key={index}>

            <img src={item.image} alt="" />

            <div>

              <h3>{item.name}</h3>

              <p>₹{item.price}</p>

              <button onClick={() => removeItem(index)}>
                Remove
              </button>
                <Link to="/checkout">

                    <button className="checkout-btn">
                      Checkout
                    </button>

                  </Link>


            </div>

          </div>

        ))
      }

    </div>

  );
}

export default Cart;