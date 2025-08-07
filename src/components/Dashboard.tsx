import StatCard from "./StatCard";
import DashChart from "./DashChart";
import DataTable from "./DataTable";

export default function Dashboard() {
  const stats = [
    { title: "Total Revenue", amount: "$24,000", perc: "+8%" },
    { title: "New Clients", amount: "150", perc: "+12%" },
    { title: "Growth Rate", amount: "8%", perc: "+5%" },
    { title: "Progress in Projects", amount: "12", perc: "-2%" },
  ];
  return (
    <div className="mt-6 ml-7 w-full">
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      <div>
        <h2 className="text-xl my-6 font-semibold">Overview</h2>
        <div className="flex">
          {stats.map((stat, index) => {
            const color = stat.perc.startsWith("+") ? "green" : "red";
            return (
              <StatCard
                key={index}
                title={stat.title}
                amount={stat.amount}
                perc={stat.perc}
                percColor={color}
              />
            );
          })}
        </div>
        <h3 className="mt-8 text-xl my-6 font-semibold">Analytics</h3>
        <div className="flex w-full">
          <DashChart />
          <div className="mt-10 ml-4">
            <h4 className="text-lg font-semibold">Monthly Sales Trends</h4>
            <p className="opacity-65 mt-2">
              Analyse sales performance over the past year.
            </p>
          </div>
        </div>
        <h4 className="mt-8 text-xl my-6 font-semibold">Projects</h4>
        <div className="flex w-full">
          <DataTable/>
        </div>
      </div>
    </div>
  );
}
