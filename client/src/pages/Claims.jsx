import { useEffect, useState } from "react";
import API from "../services/api";

function Claims() {
  const [claims, setClaims] =
    useState([]);

  useEffect(() => {
    fetchClaims();
  }, []);

  const fetchClaims = async () => {
    try {
      const res = await API.get(
        "/claims"
      );

      setClaims(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
      }}
    >
      <h1>Claim Requests</h1>

      {claims.length === 0 ? (
        <p>No Claims Found</p>
      ) : (
        claims.map((claim) => (
          <div
            key={claim._id}
            style={{
              border:
                "1px solid #ccc",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "10px",
            }}
          >
            <h3>
              {claim.item?.title}
            </h3>

            <p>
              Requested By:
              {" "}
              {claim.user?.name}
            </p>

            <p>
              Status:
              {" "}
              {claim.status}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Claims;