import React from "react";

export const Button = ({ children, onClick, variant = "primary", size = "default", className = "", ...props }) => {
  let base = "rounded px-4 py-2 font-medium transition-colors ";

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-100",
  };

  const sizes = {
    default: "text-sm",
    icon: "p-2",
  };

  return (
    <button
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
