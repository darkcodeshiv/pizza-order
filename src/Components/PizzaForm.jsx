import React from 'react'

const PizzaForm = ( {
    name,setName,
    size,setSize,
    toppings,setToppings,
    quantity,setQuantity
}) =>{

    const sizes= ["Small","Medium","Large"];

    const allToppings=[
        "Extra Cheese",
        "Onion",
        "Panner",
        "Capsicum"
    ];

    const handleTopping=(item)=>{

        if(toppings.includes(item)){
            setToppings(toppings.filter(t=>t!==item));
        }else{
            setToppings([...toppings,item]);
        }
    };


  return (
    <div>
       <h2 className="text-xl font-bold mb-4">
        Customize Your Pizza
      </h2>

      

      <label className="font-semibold">
        Customer Name
      </label>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full border p-2 rounded mb-4"
      />

      

      <h3 className="font-semibold mb-2">
        Select Pizza Size
      </h3>

      {sizes.map((item) => (
        <label key={item} className="block mb-2">

          <input
            type="radio"
            checked={size === item}
            onChange={() => setSize(item)}
            className="mr-2"
          />

          {item}

        </label>
      ))}

      

      <h3 className="font-semibold mt-4 mb-2">
        Select Toppings
      </h3>

      {allToppings.map((item) => (
        <label key={item} className="block mb-2">

          <input
            type="checkbox"
            checked={toppings.includes(item)}
            onChange={() => handleTopping(item)}
            className="mr-2"
          />

          {item}

        </label>
      ))}

      

      <h3 className="font-semibold mt-4 mb-2">
        Quantity
      </h3>

      <select
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="border p-2 rounded w-full"
      >

        {[1, 2, 3, 4, 5].map(num => (
          <option key={num} value={num}>
            {num}
          </option>
        ))}

      </select>

    </div>
  );
}

export default PizzaForm;
