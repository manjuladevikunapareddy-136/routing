import "./Cart.css";

function Cart(props) {
  const cart = props.cart || [];
  const removeFromCart =
    props.removeFromCart;
  const increaseQuantity =
    props.increaseQuantity;
  const decreaseQuantity =
    props.decreaseQuantity;

  const total = cart.reduce(
    (sum, item) => {
      const price = Number(
        String(item?.price || 0)
          .replace("₹", "")
      );

      return (
        sum +
        price *
          (item?.quantity || 1)
      );
    },
    0
  );

  return (
    <section className="cart-section">
      <h2 className="cart-title">
        🛒 Pizza Cart
      </h2>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h3>Your Cart is Empty</h3>
          <p>
            Add some delicious
            pizzas 🍕
          </p>
        </div>
      ) : (
        <div className="cart-container">

          <div className="cart-items">

            {cart.map(
              (item, index) => (
                <div
                  className="cart-item"
                  key={index}
                >
                  <img
                    className="cart-image"
                    src={
                      item?.image ||
                      ""
                    }
                    alt={
                      item?.name ||
                      "pizza"
                    }
                  />

                  <div className="cart-details">

                    <h3>
                      {item?.name ||
                        "Pizza"}
                    </h3>

                    <p>
                      {item?.description ||
                        "No description"}
                    </p>

                    <div className="cart-price">
                      ₹
                      {String(
                        item?.price ||
                          0
                      ).replace(
                        "₹",
                        ""
                      )}
                    </div>

                    <div className="quantity-controls">

                      <button
                        onClick={() =>
                          decreaseQuantity?.(
                            index
                          )
                        }
                      >
                        -
                      </button>

                      <span>
                        {item?.quantity ||
                          1}
                      </span>

                      <button
                        onClick={() =>
                          increaseQuantity?.(
                            index
                          )
                        }
                      >
                        +
                      </button>

                    </div>

                    <button
                      className="remove-btn"
                      onClick={() =>
                        removeFromCart?.(
                          index
                        )
                      }
                    >
                      Remove
                    </button>

                  </div>
                </div>
              )
            )}

          </div>

          <div className="cart-summary">

            <h3>
              Order Summary
            </h3>

            <div className="summary-row">
              <span>
                Total Items
              </span>

              <span>
                {cart.reduce(
                  (
                    total,
                    item
                  ) =>
                    total +
                    (item?.quantity ||
                      1),
                  0
                )}
              </span>
            </div>

            <div className="summary-row">
              <span>
                Total Amount
              </span>

              <span>
                ₹{total}
              </span>
            </div>

            <button className="checkout-btn">
              Proceed to
              Checkout
            </button>

          </div>

        </div>
      )}
    </section>
  );
}

export default Cart;