import MenuItem from "./menu-item";
import "./styles.css";

export default function TreeView({ menus = [] }) {
  return (
    <div className="tree-view-container">
      <MenuItem list={menus} />
    </div>
  );
}