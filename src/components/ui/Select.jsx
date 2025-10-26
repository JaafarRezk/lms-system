import React from "react";

export const Select = ({ name, defaultValue, children, onChange }) => (
  <select
    name={name}
    defaultValue={defaultValue}
    onChange={onChange}
    className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
  >
    {children}
  </select>
);

export const SelectItem = ({ value, children }) => (
  <option value={value}>{children}</option>
);

export const SelectTrigger = ({ children, className = "" }) => (
  <div className={`w-full ${className}`}>{children}</div>
);

export const SelectValue = ({ placeholder }) => (
  <span className="text-gray-500">{placeholder}</span>
);

export const SelectContent = ({ children }) => (
  <div className="absolute z-50 bg-white border rounded-md mt-1 w-full">{children}</div>
);
