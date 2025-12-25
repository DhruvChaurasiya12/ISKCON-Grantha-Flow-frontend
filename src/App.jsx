import { useContext } from "react";
import { UserContext } from "./context/UserContext";

import Distributor from "./pages/user/Distributor";
import Header from "./pages/common/Header";
import { Navigate } from "react-router-dom";
import Incharge from "./pages/user/Incharge";
import TempleAdmin from "./pages/user/TempleAdmin";

export default function App() {
  const { user, loading } = useContext(UserContext);

  if (loading) return null;

  if (!user) return <Navigate to="/login" />;

  return (
    <>
      <Header />
      <div className="bg-linear-to-r from-indigo-50 to-purple-50 ">
        {user.role === "DISTRIBUTOR" && <Distributor />}
        {user.role === "INCHARGE" && <Incharge />}
        {user.role === "TEMPLE_ADMIN" && <TempleAdmin />}
      </div>
    </>
  );
}
