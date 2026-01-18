import React, { useState } from "react";
import s from "./ChangeColor.module.css";
import color from "../../assets/color";

const ChangeColor = () => {
  const [currentColor, setCurrentColor] = useState("white");
  const handleChangeColor = (color) => {
    setCurrentColor(color);
  };
  return (
    <section style={{ backgroundColor: currentColor }}>
      <div>
        <h2>Current color: {currentColor}</h2>
        <ul>
          {color.map((item) => (
            <li
              onClick={() => handleChangeColor(item.color)}
              className={s.item}
              key={item.id}
            >
              {item.color}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ChangeColor;
