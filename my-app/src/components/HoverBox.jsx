import { useState } from "react";

function HoverBox() {
  const [color, setColor] = useState("blue");

  return (
    <div
      style={{
        width: "200px",
        height: "200px",
        backgroundColor: color,
      }}
      onMouseEnter={() => setColor("red")}
      onMouseLeave={() => setColor("blue")}
    ></div>
  );
}

export default HoverBox;