import SalesGraph from "../components/SalesGraph";
import { useData } from "../context/DataContext";

const Summary = () => {
  const { data } = useData();

  if (data === null) return null;
  return (
    <section>
      <div className="summary flex mb">
        <div className="box">
          <h2>Sales</h2>
          <span>
            {data
              .filter(item => item.status !== "failed")
              .reduce((acc, item) => acc + item.amount, 0)
              .toLocaleString("en-US", { style: "currency", currency: "USD" })}
          </span>
        </div>
        <div className="box">
          <h2>Paid</h2>
          <span>
            {data
              .filter(item => item.status === "paid")
              .reduce((acc, item) => acc + item.amount, 0)
              .toLocaleString("en-US", { style: "currency", currency: "USD" })}
          </span>
        </div>
        <div className="box">
          <h2>Processing</h2>
          <span>
            {data
              .filter(item => item.status === "processing")
              .reduce((acc, item) => acc + item.amount, 0)
              .toLocaleString("en-US", { style: "currency", currency: "USD" })}
          </span>
        </div>
      </div>
      <div className="box mb">
        <SalesGraph data={data} />
      </div>
    </section>
  );
};

export default Summary;
