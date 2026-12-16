import { useState, useEffect } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

const ClaimsPanel = ({ itemId, itemStatus }) => {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actioningId, setActioningId] = useState(null);

  useEffect(() => {
    const fetchClaims = async () => {
      try {
        const { data } = await api.get(`/claims/${itemId}`);
        setClaims(data);
      } catch {
        toast.error("Failed to load claims");
      } finally {
        setLoading(false);
      }
    };
    fetchClaims();
  }, [itemId]);

  //   const handleAction = async (claimId, action) => {
  //     setActioningId(claimId);
  //     try {
  //       await api.put(`/claims/${claimId}/${action}`);
  //       setClaims((prev) =>
  //         prev.map((c) =>
  //           c._id === claimId
  //             ? { ...c, status: action === "approve" ? "approved" : "rejected" }
  //             : c,
  //         ),
  //       );
  //       toast.success(
  //         `Claim ${action === "approve" ? "approved" : "rejected"} successfully`,
  //       );
  //     } catch (err) {
  //       toast.error(err.response?.data?.message || "Action failed");
  //     } finally {
  //       setActioningId(null);
  //     }
  //   };
  const handleAction = async (claimId, action) => {
    const label = action === "approve" ? "approve" : "reject";
    const confirmed = window.confirm(
      `Are you sure you want to ${label} this claim? This action cannot be undone.`,
    );
    if (!confirmed) return;

    setActioningId(claimId);
    try {
      await api.put(`/claims/${claimId}/${action}`);
      setClaims((prev) =>
        prev.map((c) =>
          c._id === claimId
            ? { ...c, status: action === "approve" ? "approved" : "rejected" }
            : c,
        ),
      );
      // toast.success(`Claim ${label}d successfully`);
      toast.success(`Claim ${action === 'approve' ? 'approved' : 'rejected'} successfully`);
      if (action === "approve") {
        setTimeout(() => {
          toast("An email has been sent to the claimant. Ask them to check spam if not received.", {
            duration: 5000,
          });
        }, 1000);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Action failed");
    } finally {
      setActioningId(null);
    }
  };

  if (loading)
    return (
      <div className="claims-panel mt-3 pt-3 border-t border-gray-100">
        <div className="animate-pulse h-4 bg-gray-100 rounded w-1/3" />
      </div>
    );

  if (claims.length === 0)
    return (
      <div className="claims-panel mt-3 pt-3 border-t border-gray-100">
        <p className="text-xs text-gray-400 italic">No claims yet</p>
      </div>
    );

  return (
    <div className="claims-panel mt-3 pt-3 border-t border-gray-100">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
        Claims · {claims.length}
      </p>

      <div className="flex flex-col gap-2">
        {claims.map((claim) => (
          <div key={claim._id} className="claims-row">
            {/* Claimant info */}
            <div className="flex items-center gap-2.5">
              <div className="claim-avatar">
                {claim.claimedBy?.name?.[0]?.toUpperCase() ?? "?"}
              </div>
              <div>
                <p className="text-xs font-medium text-gray-800">
                  {claim.claimedBy?.name}
                </p>
                <p className="text-xs text-gray-400">
                  {claim.claimedBy?.email}
                </p>
              </div>
            </div>

            {/* Status or action buttons */}
            <div className="claim-actions">
              {claim.status === "pending" && itemStatus !== "resolved" ? (
                <div className="claim-action-buttons">
                  <button
                    onClick={() => handleAction(claim._id, "approve")}
                    disabled={actioningId === claim._id}
                    className="claim-action-button is-approve disabled:opacity-50"
                  >
                    {actioningId === claim._id ? "..." : "Approve"}
                  </button>
                  <button
                    onClick={() => handleAction(claim._id, "reject")}
                    disabled={actioningId === claim._id}
                    className="claim-action-button is-reject disabled:opacity-50"
                  >
                    {actioningId === claim._id ? "..." : "Reject"}
                  </button>
                </div>
              ) : (
                <span
                  className={`claim-status ${
                    claim.status === "approved"
                      ? "bg-green-50 text-green-700 border border-green-100"
                      : claim.status === "rejected"
                        ? "bg-red-50 text-red-600 border border-red-100"
                        : "bg-amber-50 text-amber-600 border border-amber-100"
                  }`}
                >
                  {claim.status}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClaimsPanel;
