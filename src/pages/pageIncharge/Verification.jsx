import { useEffect, useState } from "react";
import axios from "../../api/axios";
import { CheckCircle, Trash2, XCircle } from "lucide-react";

const Verification = () => {
  /**
   * data = {
   *   [user_id]: {
   *     distributor_name,
   *     donations: [{ user_id, amount }],
   *     distributions: [{ distribution_id, total_amount, date }]
   *   }
   * }
   */
  const [data, setData] = useState({});
  const [confirmAction, setConfirmAction] = useState(null);
  // confirmAction = { type: "donation" | "distribution", id, action }

  /* ===========================
     FETCH + GROUP DATA
  =========================== */
  const fetchPending = async () => {
    const res = await axios.get("/verify/pending");

    const grouped = {};

    // 🔹 DONATIONS (user-based)
    res.data.donations.forEach((d) => {
      if (!grouped[d.user_id]) {
        grouped[d.user_id] = {
          distributor_name: d.distributor_name,
          donations: [],
          distributions: [],
        };
      }
      grouped[d.user_id].donations.push(d);
    });

    // 🔹 DISTRIBUTIONS (row-based)
    res.data.distributions.forEach((d) => {
      if (!grouped[d.distributor_id]) {
        grouped[d.distributor_id] = {
          distributor_name: d.distributor_name,
          donations: [],
          distributions: [],
        };
      }
      grouped[d.distributor_id].distributions.push(d);
    });

    setData(grouped);
  };

  useEffect(() => {
    fetchPending();
  }, []);

  /* ===========================
     API CALLS
  =========================== */
  const confirmVerifyDonation = async (user_id) => {
    await axios.put(`/verify/donation/${user_id}`);
    setConfirmAction(null);
    fetchPending();
  };

  const confirmVerifyDistribution = async (id) => {
    await axios.put(`/verify/distribution/${id}`);
    setConfirmAction(null);
    fetchPending();
  };

  const confirmDeleteDistribution = async (id) => {
    await axios.delete(`/verify/distribution/${id}`);
    setConfirmAction(null);
    fetchPending();
  };

  /* ===========================
     TOTAL AMOUNT
  =========================== */
  const getTotalAmount = (d) => {
    const donationSum = d.donations.reduce(
      (sum, x) => sum + Number(x.amount),
      0
    );
    const distributionSum = d.distributions.reduce(
      (sum, x) => sum + Number(x.total_amount),
      0
    );
    return donationSum + distributionSum;
  };

  /* ===========================
     UI HELPERS
  =========================== */
  const isConfirming = (type, id) =>
    confirmAction?.type === type && confirmAction?.id === id;

  return (
    <div className="px-2 py-4 space-y-4">
      <h1 className="text-2xl font-semibold">Pending Verifications</h1>

      {Object.entries(data).length === 0 && (
        <p className="text-gray-500">No pending verifications 🎉</p>
      )}

      {Object.entries(data).map(([userId, d]) => (
        <div
          key={userId}
          className="bg-white rounded-xl shadow-md p-6 space-y-4"
        >
          {/* HEADER */}
          <div className="flex justify-between items-center border-b pb-3">
            <h2 className="text-lg font-semibold">
              {d.distributor_name}
            </h2>
            <span className="text-sm font-medium text-gray-700">
              Total Pending: ₹{getTotalAmount(d)}
            </span>
          </div>

          {/* DONATIONS */}
          {d.donations.length > 0 && (
            <section>
              <h3 className="font-medium mb-2 text-gray-700">Donations</h3>

              {d.donations.map((p) => (
                <div
                  key={p.user_id}
                  className="flex justify-between items-center border rounded-lg p-3 mb-2 hover:bg-gray-50"
                >
                  <div className="text-sm">
                    ₹{p.amount}
                  </div>

                  {!isConfirming("donation", p.user_id) ? (
                    <button
                      onClick={() =>
                        setConfirmAction({
                          type: "donation",
                          id: p.user_id,
                          action: "verify",
                        })
                      }
                      className="text-green-600 hover:text-green-700 flex items-center gap-1"
                    >
                      <CheckCircle size={18} />
                      Verify
                    </button>
                  ) : (
                    <div className="flex gap-3">
                      <button
                        onClick={() => confirmVerifyDonation(p.user_id)}
                        className="text-green-700 font-medium"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => setConfirmAction(null)}
                        className="text-gray-500"
                      >
                        <XCircle size={18} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* DISTRIBUTIONS */}
          {d.distributions.length > 0 && (
            <section>
              <h3 className="font-medium mb-2 text-gray-700">
                Distributions
              </h3>

              {d.distributions.map((p) => (
                <div
                  key={p.distribution_id}
                  className="flex justify-between items-center border rounded-lg p-3 mb-2 hover:bg-gray-50"
                >
                  <div className="text-sm">
                    ₹{p.total_amount} •{" "}
                    {new Date(p.date).toLocaleDateString()}
                  </div>

                  {!isConfirming("distribution", p.distribution_id) ? (
                    <div className="flex gap-3">
                      <button
                        onClick={() =>
                          setConfirmAction({
                            type: "distribution",
                            id: p.distribution_id,
                            action: "verify",
                          })
                        }
                        className="text-green-600 hover:text-green-700 flex items-center gap-1"
                      >
                        <CheckCircle size={18} />
                        Verify
                      </button>

                      <button
                        onClick={() =>
                          setConfirmAction({
                            type: "distribution",
                            id: p.distribution_id,
                            action: "delete",
                          })
                        }
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-3">
                      <button
                        onClick={() =>
                          confirmAction.action === "verify"
                            ? confirmVerifyDistribution(p.distribution_id)
                            : confirmDeleteDistribution(p.distribution_id)
                        }
                        className="text-green-700 font-medium"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => setConfirmAction(null)}
                        className="text-gray-500"
                      >
                        <XCircle size={18} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}
        </div>
      ))}
    </div>
  );
};

export default Verification;
