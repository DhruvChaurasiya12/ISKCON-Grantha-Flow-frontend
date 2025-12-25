import { useState } from "react";
import TempleFooter from "../pageTempleAdmin/TempleFooter";
import BookList from "../pageTempleAdmin/BookList";
import TempleIndividualStats from "../pageTempleAdmin/TempleIndividualStats";
import Dashboard from "../common/Dashboard";

export default function TempleAdmin() {
  const [active, setActive] = useState("booklist");

  return (
    <div
      className="flex flex-col text-black text-center"
      style={{
        maxHeight: "calc(100vh - 128px)",
        minHeight: "calc(100vh - 128px)",
      }}
    >
      <div className="overflow-y-auto">

        {active === "booklist" && <BookList />}
        {active === "dashboard" && <Dashboard />}
        {active === "individual-data" && <TempleIndividualStats />}
      </div>

      <TempleFooter active={active} setActive={setActive} />
    </div>
  );
}
