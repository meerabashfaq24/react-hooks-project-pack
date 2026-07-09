import { useState } from "react";
import data from "../data";
import "./accordion.css";

function Accordion() {
  const [selected, setSelected] = useState(null);

  function handleClick(id) {
    setSelected(selected === id ? null : id);
  }

  return (
    <div className="accordion">
      <h1>Accordion</h1>

      {data.map((item) => (
        <div className="item" key={item.id}>
          <div
            className="title"
            onClick={() => handleClick(item.id)}
          >
            <h3>{item.question}</h3>
            <span>{selected === item.id ? "-" : "+"}</span>
          </div>

          {selected === item.id && (
            <div className="content">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Accordion;