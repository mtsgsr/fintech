import { NavLink } from "react-router-dom";
import { ISale } from "../context/DataContext";

const SalesItem = ({ sale }: { sale: ISale }) => {
  return (
    <div className="sale box">
      <NavLink to={`/sales/${sale.id}`} style={{ fontFamily: "monospace" }}>
        {sale.id}
      </NavLink>
      <div>{sale.customerName}</div>
      <div>
        {sale.amount.toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
        })}
      </div>
    </div>
  );
};

export default SalesItem;
