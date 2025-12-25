import { useState } from "react";
import DistributionForm from "../common/DistributionForm";
import DonationForm from "../common/DonationForm";
import DistributorDashboard from "../common/Dashboard";
import Footer from "../pageDistributor/DistributorFooter";

export default function Distributor() {
  const [active, setActive] = useState("distribution");
  const [scannerLocked, setScannerLocked] = useState(false); // 🔒 SAME VARIABLE

  return (
    <div
      className="flex flex-col text-white text-center"
      style={{
        maxHeight: "calc(100vh - 128px)",
        minHeight: "calc(100vh - 128px)",
      }}
    >
      <div className="overflow-y-auto">
        {active === "distribution" && (
          <DistributionForm setScannerLocked={setScannerLocked} />
        )}

        {active === "donation" && <DonationForm />}
        {active === "dashboard" && <DistributorDashboard />}
      </div>

      <Footer
        active={active}
        setActive={setActive}
        scannerLocked={scannerLocked}
      />
    </div>
  );
}
