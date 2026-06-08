import "./App.css";
import data from "./data.json";
import vpnjson from "./datavpn.json";
import { Vpn } from "./component/Vpn/Vpn";
import { Paragraph } from "./component/Paragraphs/Paragraph";
import { ProductCard } from "./component/ProductCard/ProductCard";

function App() {
  const colors = ["red", "blue", "green", "yellow"];
  return (
    <>
      <ProductCard />
      <ul style={{ display: "flex", gap: 30 }}>
        {data.map((item, index) => {
          return (
            <li
              style={{
                padding: 20,
                backgroundColor: colors[index % colors.length],
                width: 200,
              }}
              key={item.id}
            >
              <p>{item.label}</p>
              <p>prcantage: {item.percentage}%</p>
            </li>
          );
        })}
      </ul>
      <Vpn test={vpnjson} />
      <Paragraph />
    </>
  );
}

export default App;
