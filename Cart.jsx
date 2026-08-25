import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";


function Cart() {

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart
  } = useCart();


  // =========================
  // TOTAL PRICE
  // =========================

  const totalPrice = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );


  // =========================
  // EMPTY CART
  // =========================

  if (cart.length === 0) {

    return (

      <div className="empty-cart">

        <h1>
          Your Cart is Empty 🛒
        </h1>

        <p>
          Add some delicious products!
        </p>

        <Link
          to="/menu"
          className="btn"
        >
          Go to Menu ☕
        </Link>

      </div>

    );

  }


  // =========================
  // CART
  // =========================

  return (

    <div className="cart-page">

      <h1>
        Shopping Cart 🛒
      </h1>


      <div className="cart-container">

        {cart.map((item) => (

          <div
            className="cart-item"
            key={item.id}
          >


            {/* =====================
                PRODUCT IMAGE
            ====================== */}

            <div className="cart-image">

              <img
                src={item.image}
                alt={item.name}
              />

            </div>


            {/* =====================
                PRODUCT INFORMATION
            ====================== */}

            <div className="cart-info">

              <h2>
                {item.name}
              </h2>

              <p className="cart-category">
                {item.category}
              </p>

              <p className="cart-price">
                ${Number(item.price).toFixed(2)}
              </p>


              {/* =====================
                  QUANTITY
              ====================== */}

              <div className="quantity">

                <button
                  onClick={() =>
                    decreaseQuantity(item.id)
                  }
                >
                  −
                </button>


                <span>
                  {item.quantity}
                </span>


                <button
                  onClick={() =>
                    increaseQuantity(item.id)
                  }
                >
                  +
                </button>

              </div>


              {/* =====================
                  REMOVE
              ====================== */}

              <button
                className="remove-btn"
                onClick={() =>
                  removeFromCart(item.id)
                }
              >
                🗑️ Remove
              </button>

            </div>


            {/* =====================
                ITEM TOTAL
            ====================== */}

            <div className="cart-item-total">

              <strong>
                $
                {(
                  Number(item.price) *
                  item.quantity
                ).toFixed(2)}
              </strong>

            </div>


          </div>

        ))}

      </div>


      {/* =========================
          CART SUMMARY
      ========================= */}

      <div className="cart-summary">

        <h2>
          Cart Summary
        </h2>


        <div className="summary-row">

          <span>
            Items
          </span>

          <span>
            {cart.reduce(
              (total, item) =>
                total + item.quantity,
              0
            )}
          </span>

        </div>


        <div className="summary-row total">

          <span>
            Total
          </span>

          <strong>
            ${totalPrice.toFixed(2)}
          </strong>

        </div>


        {/* CHECKOUT */}

        <Link
          to="/checkout"
          className="checkout-btn"
        >
          Proceed to Checkout 💳
        </Link>


        {/* CONTINUE SHOPPING */}

        <Link
          to="/menu"
          className="continue-btn"
        >
          ← Continue Shopping
        </Link>

      </div>

    </div>

  );

}


export default Cart;