import TreeView from "./components/tree-view";
import menus from "./data";

function App() {
  return (
    <div>
      <TreeView menus={menus} />
    </div>
  );
}

export default App;