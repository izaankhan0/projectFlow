import NavBar from "@/components/NavBar";
import SideBar from "@/components/SideBar";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  return (
    <div className="bg-[#101a23] pb-20">
      <NavBar />
      <div className="flex">
        <SideBar />
        <Dashboard />
      </div>
    </div>
  );
}
