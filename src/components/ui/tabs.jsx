import React, { useState, Children, cloneElement } from "react";

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue);

  return React.Children.map(children, (child) => {
    // إذا كان child هو TabsList أو TabsContent
    if (
      child.type.displayName === "TabsList" ||
      child.type.displayName === "TabsContent"
    ) {
      return React.cloneElement(child, { active, setActive });
    }
    return child;
  });
}

export function TabsList({ children, active, setActive }) {
  return (
    <div className="flex border-b mb-4">
      {React.Children.map(children, (child) => {
        if (child.type.displayName === "TabsTrigger") {
          return React.cloneElement(child, { active, setActive });
        }
        return child;
      })}
    </div>
  );
}
TabsList.displayName = "TabsList";

export function TabsTrigger({ value, active, setActive, children }) {
  const isActive = active === value;
  return (
    <button
      onClick={() => setActive(value)}
      className={`px-4 py-2 text-sm font-medium ${
        isActive ? "border-b-2 border-blue-500 text-blue-600" : "text-gray-500"
      }`}
    >
      {children}
    </button>
  );
}
TabsTrigger.displayName = "TabsTrigger";

export function TabsContent({ value, active, children }) {
  return active === value ? <div>{children}</div> : null;
}
TabsContent.displayName = "TabsContent";
