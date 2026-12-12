
import React from "react";
import "./NonVeg.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";

import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

function NonVeg() {

  const nonVegItems = [
    { id: 21, name: "Chicken", price: 220, quantity: "500g", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500" },
    { id: 22, name: "Mutton", price: 450, quantity: "500g", image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500" },
    { id: 23, name: "Chicken Breast", price: 260, quantity: "500g", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500" },
    { id: 24, name: "Chicken Wings", price: 190, quantity: "500g", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500" },
    { id: 25, name: "Chicken Drumsticks", price: 240, quantity: "500g", image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500" },
    { id: 26, name: "Boneless Chicken", price: 280, quantity: "500g", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500" },
    { id: 27, name: "Country Chicken", price: 380, quantity: "500g", image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500" },
    { id: 28, name: "Fish", price: 180, quantity: "500g", image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500" },
    { id: 29, name: "Salmon Fish", price: 550, quantity: "500g", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500" },
    { id: 30, name: "Prawns", price: 350, quantity: "500g", image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500" },
    { id: 31, name: "Crab", price: 300, quantity: "500g", image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=500" },
    { id: 32, name: "Squid", price: 320, quantity: "500g", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" },
    { id: 33, name: "Eggs", price: 75, quantity: "12 Pieces", image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500" },
    { id: 34, name: "Duck Meat", price: 400, quantity: "500g", image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=500" },
    { id: 35, name: "Turkey Meat", price: 420, quantity: "500g", image: "https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=500" },
    { id: 36, name: "Chicken Liver", price: 120, quantity: "500g", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=500" },
    { id: 37, name: "Mutton Keema", price: 480, quantity: "500g", image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500" },
    { id: 38, name: "Fish Fillet", price: 280, quantity: "500g", image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500" },
    { id: 39, name: "Chicken Sausage", price: 180, quantity: "250g", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500" },
    { id: 40, name: "Bacon", price: 350, quantity: "250g", image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500" }
  ];

  let dispatch = useDispatch();

  return (
    <div className="veg-container">

      <ToastContainer position="top-center" autoClose={5000} />

      <div className="veg-grid">

        {nonVegItems.map((item) => (

          <div className="veg-card" key={item.id}>

            <div className="veg-image">

              <img src={item.image} alt={item.name} />

              <span className="fresh-badge">Fresh</span>

            </div>

            <div className="veg-details">

              <h3>{item.name}</h3>

              <p>{item.quantity}</p>

              <div className="veg-footer">

                <h3>₹{item.price}</h3>

                <button
                  onClick={() => {
                    dispatch(addToCart(item));
                    toast.success(
                      `Product ${item.name} added to cart successfully!`
                    );
                  }}
                >
                  Add to Cart
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default NonVeg;
