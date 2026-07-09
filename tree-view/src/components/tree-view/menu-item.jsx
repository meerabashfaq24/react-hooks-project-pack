import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

export default function MenuItem({ list = [] }) {
  const [displayCurrentChildren, setDisplayCurrentChildren] = useState({});

  function handleToggleChildren(label) {
    setDisplayCurrentChildren({
      ...displayCurrentChildren,
      [label]: !displayCurrentChildren[label],
    });
  }

  return (
    <ul className="menu-list-container">
      {list.map((item) => (
        <li key={item.label}>
          <div className="menu-item">
            <p>{item.label}</p>

            {item.children ? (
              <span onClick={() => handleToggleChildren(item.label)}>
                {displayCurrentChildren[item.label] ? (
                  <FaMinus color="#fff" />
                ) : (
                  <FaPlus color="#fff" />
                )}
              </span>
            ) : null}
          </div>

          {item.children && displayCurrentChildren[item.label] ? (
            <MenuItem list={item.children} />
          ) : null}
        </li>
      ))}
    </ul>
  );
}