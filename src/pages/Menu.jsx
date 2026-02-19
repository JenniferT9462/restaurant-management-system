import React from "react";
import { useState, useEffect } from "react";
import supabase from "../services/supabaseClient";

export const Menu = () => {
  // Set state for menu_items
  const [menuItems, setMenuItems] = useState([]);

  // Fetching menu_items table in Supabase
  useEffect(() => {
    async function fetchMenu() {
      const { data, error } = await supabase.from("menu_items").select();
      if (error) {
        console.error("Error fetching menu.", error);
      } else {
        setMenuItems(data);
      }
    }

    fetchMenu();
  }, []);

  // Filter thru menuItems for each category
  const breakfastItems = menuItems.filter((item) => item.category === "Breakfast");
  const lunchItems = menuItems.filter((item) => item.category === "Lunch");
  const dinnerItems = menuItems.filter((item) => item.category === "Dinner");
  const drinkItems = menuItems.filter((item) => item.category === "Drinks");

  return (
    <div>
      {/* Breakfast */}
      <h2>Breakfast</h2>
      {breakfastItems.map((item) => (
        <div key={item.id} className="card" style={{ width: "18rem" }}>
          <img src={item.image_url} className="card-img-top" alt={item.name} />
          <div className="card-body">
            <h3 className="card-title">{item.name}</h3>
            <p className="card-text">${item.price}</p>
          </div>
        </div>
      ))}

      {/* Lunch */}
      <h2>Lunch</h2>
      {lunchItems.map((item) => (
        <div key={item.id} className="card" style={{ width: "18rem" }}>
          <img src={item.image_url} className="card-img-top" alt={item.name} />
          <div className="card-body">
            <h3 className="card-title">{item.name}</h3>
            <p className="card-text">${item.price}</p>
          </div>
        </div>
      ))}
      {/* Dinner */}
      <h2>Dinner</h2>
      {dinnerItems.map((item) => (
        <div key={item.id} className="card" style={{ width: "18rem" }}>
          <img src={item.image_url} className="card-img-top" alt={item.name} />
          <div className="card-body">
            <h3 className="card-title">{item.name}</h3>
            <p className="card-text">${item.price}</p>
          </div>
        </div>
      ))}
      {/* Drinks */}
      <h2>Drinks</h2>
      {drinkItems.map((item) => (
        <div key={item.id} className="card" style={{ width: "18rem" }}>
          <img src={item.image_url} className="card-img-top" alt={item.name} />
          <div className="card-body">
            <h3 className="card-title">{item.name}</h3>
            <p className="card-text">${item.price}</p>
          </div>
        </div>
      ))}

    </div>
  );
};
