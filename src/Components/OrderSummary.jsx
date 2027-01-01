function OrderSummary(props) {

  const handleSubmit = (e) => {

    e.preventDefault();

    props.setError("");
    props.setSuccess("");

    if (!props.name.trim()) {
      props.setError("Please enter your name");
      return;
    }

    if (!props.size) {
      props.setError("Please select pizza size");
      return;
    }

    const newOrder = {
      id: props.orders.length
        ? props.orders[props.orders.length - 1].id + 1
        : 1,

      name: props.name.trim(),
      size: props.size,
      toppings: [...props.toppings],
      quantity: props.quantity
    };

    const updatedOrders = [...props.orders, newOrder];

    props.setOrders(updatedOrders);

    localStorage.setItem(
      "orders",
      JSON.stringify(updatedOrders)
    );

    props.setSuccess(
      `Order #${newOrder.id} placed successfully for ${newOrder.name}!`
    );

    // Reset form

    props.setName("");
    props.setSize("");
    props.setToppings([]);
    props.setQuantity(1);

  };

  return (

    <div className="bg-orange-50 p-4 rounded-lg mt-6">

      <h2 className="text-xl font-bold mb-4">
        Order Summary
      </h2>

      <p>Customer: {props.name || "Not entered"}</p>

      <p>Size: {props.size || "Not selected"}</p>

      <p>
        Toppings: {
  Array.isArray(props.toppings)
    ? props.toppings.join(", ")
    : props.toppings || "Not selected"
}props.toppings.join(", ") || "None"
      </p>

      <p>Quantity: {props.quantity}</p>

      {props.error && (
        <p className="text-red-600 mt-3">
          {props.error}
        </p>
      )}

      {props.success && (
        <p className="text-green-600 mt-3 font-bold">
          {props.success}
        </p>
      )}

      <button
        onClick={handleSubmit}
        className="bg-orange-500 text-white px-6 py-2 rounded mt-4"
      >
        Place Order
      </button>

    </div>

  );
}

export default OrderSummary;