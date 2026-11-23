import React from "react";
import { useParams } from "react-router-dom";
import { useData } from "../context/DataContext";
import Loading from "../components/Loading";

const loadingStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const Sale = () => {
  const { id } = useParams();
  const { getSaleById, loading } = useData();
  const data = id ? getSaleById(id) : null;

  if (loading === true)
    return (
      <div style={loadingStyle} className="mb">
        <Loading />
      </div>
    );
  if (data === null) return null;
  return (
    <div>
      <div className="box mb" style={{ fontFamily: "monospace" }}>
        ID: {data.id}
      </div>
      <div className="box mb">Customer: {data.customerName}</div>
      <div className="box mb">
        Amount:{" "}
        {data.amount.toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
        })}
      </div>
      <div className="box mb">Status: {data.status}</div>
      <div className="box mb">Payment: {data.paymentMethod}</div>
    </div>
  );
};

export default Sale;
