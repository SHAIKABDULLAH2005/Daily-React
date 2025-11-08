import { useState } from "react";

function BillingSystem() {
  const prices = {
    apple: 100,
    mango: 80,
    banana: 50,
    orange: 60,
    grapes: 120,
  };

  const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState("");
  const [total, setTotal] = useState(0);
  const [delivery, setDelivery] = useState(0);
  const [finalAmount, setFinalAmount] = useState(0);
  const [message, setMessage] = useState("");

  const handleCalculate = (e) => {
    e.preventDefault();

    const lowerItem = item.toLowerCase();
    if (!prices[lowerItem]) {
      setMessage("Item not available in our list!");
      setTotal(0);
      setDelivery(0);
      setFinalAmount(0);
      return;
    }

    const itemPrice = prices[lowerItem];
    const totalPrice = itemPrice * quantity;
    const deliveryCharge = totalPrice > 500 ? 0 : 50;
    const final = totalPrice + deliveryCharge;

    setTotal(totalPrice);
    setDelivery(deliveryCharge);
    setFinalAmount(final);
    setMessage("");
  };

  return (
    <div className="billing-container">
      <h2>Simple Billing / Cart System</h2>
      <form onSubmit={handleCalculate}>
        <label className="form-label">Item Name:</label>
        <input
          type="text"
          className="form-input"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          placeholder="e.g., apple"
          required
        />

        <label className="form-label">Quantity:</label>
        <input
          type="number"
          className="form-input"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />

        <button type="submit" className="form-button">
          Calculate Bill
        </button>
      </form>

      {message && <p className="error">{message}</p>}

      {total > 0 && (
        <div className="bill-output">
          <p><strong>Item:</strong> {item} × {quantity}</p>
          <p><strong>Total:</strong> ₹{total}</p>
          <p><strong>Delivery:</strong> ₹{delivery}</p>
          <h3><strong>Final Amount:</strong> ₹{finalAmount}</h3>
        </div>
      )}
    </div>
  );
}

export default BillingSystem;
