import "./App.css";
import ProductCard from "./components/ProductCard";

function App() {
  const appName: string = "Stockpilot";
  const total: number = 120;
  const isReady: boolean = true;
  return (
    <div>
      <h1>{appName}</h1>
      <p>Total : {total}</p>
      <p>isReady : {isReady ? "Ready" : "NotReady"}</p>
      <ProductCard
        name="Laptop"
        price={50000}
        quantity={10}
        status="In Stock"
      />
    </div>
  );
}

export default App;
