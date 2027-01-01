function OrderList({orders}){
    return(

    <div className="max-w-4xl mx-auto mt-7">

      {orders.length > 0 && (

        <>

          <h3 className="text-3xl font-bold mb-3">
            All Orders ({orders.length})
          </h3>

          <div className="grid gap-3">

            {orders.map((order) => (

              <div
                key={order.id}
                className="bg-white p-5 rounded-xl shadow border-l-4 border-orange-500"
              >

                <h3 className="font-bold text-lg">
                  Order #{order.id}
                </h3>

                <p>Customer: {order.name}</p>

                <p>Size: {order.size}</p>

                <p>
                  Toppings: {order.toppings.join(", ") || "None"}
                </p>

                <p>Quantity: {order.quantity}</p>

              </div>

            ))}

          </div>

        </>

      )}

    </div>

  );
}

export default OrderList;
