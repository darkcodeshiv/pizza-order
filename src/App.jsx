import{useState}from "react";
import PizzaForm from "./Components/PizzaForm";
import OrderSummary from "./Components/OrderSummary";
import OrderList from "./Components/OrderList";

function App(){
    
    const[name,setName]=useState("");
    const[size,setSize]=useState("");
    const[toppings,setToppings]=useState("");
    const[quantity,setQuantity]=useState("");

    const[error,setError]=useState("");
    const[success,setSuccess]=useState("");

    const[orders,setOrders]=useState(()=>{
        return JSON.parse(localStorage.getItem("orders")) ||[];
    });

    return(
        <div className="min-h-screen bg-orange-50 p-6">
             <h3 className="text-3xl font-bold text-center text-orange-600 mb-8">
        🍕 Custom Pizza Order
      </h3>

      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">

        <PizzaForm
          name={name}
          setName={setName}
          size={size}
          setSize={setSize}
          toppings={toppings}
          setToppings={setToppings}
          quantity={quantity}
          setQuantity={setQuantity}
        />

        <OrderSummary
          name={name}
          size={size}
          toppings={toppings}
          quantity={quantity}
          error={error}
          success={success}
          setError={setError}
          setSuccess={setSuccess}
          orders={orders}
          setOrders={setOrders}
          setName={setName}
          setSize={setSize}
          setToppings={setToppings}
          setQuantity={setQuantity}
          />

        </div>

        <OrderList orders={orders}/>

        </div>
    );
  }
  export default App;
