import React from "react";

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Ops Console</h1>

      <div className="grid grid-cols-3 gap-4 mt-4">
        <div>Records: 1,245,802</div>
        <div>Queue: 12,842</div>
        <div>Verified: 94.2%</div>
      </div>
    </div>
  );
}