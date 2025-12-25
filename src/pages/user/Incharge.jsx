import { useState } from "react";
import Verification from "../pageIncharge/Verification";
import InchargeFooter from "../pageIncharge/InchargeFooter";
import DistributionForm from "../common/DistributionForm";
import DonationForm from "../common/DonationForm";
import ManageBookPrices from "../pageIncharge/ManageBookPrices";
import DistributorDashboard from "../common/Dashboard";

export default function Incharge() {
  const [active, setActive] = useState("verification");
  const [scannerLocked, setScannerLocked] = useState(false); // 🔒 NEW

  return (
    <div
      className="flex flex-col text-black text-center"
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
        {active === "verification" && <Verification />}
        {active === "manage-books" && <ManageBookPrices />}
        {active === "dashboard" && <DistributorDashboard />}
      </div>

      <InchargeFooter
        active={active}
        setActive={setActive}
        scannerLocked={scannerLocked}
      />
    </div>
  );
}
