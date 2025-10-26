// src/components/CardStat.jsx
import React from "react";

export default function CardStat({ title, value }) {
  return (
    <div className="bg-white shadow-md p-5 rounded-xl">
      <h4 className="text-gray-600">{title}</h4>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}
