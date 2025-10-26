import React from "react";

// الغلاف الخارجي
export const Avatar = ({ children, className }) => (
  <div className={`rounded-full overflow-hidden ${className}`}>{children}</div>
);

// الصورة الفعلية
export const AvatarImage = ({ src, alt }) => (
  <img src={src} alt={alt || "avatar"} className="w-full h-full object-cover" />
);

// fallback في حال عدم وجود صورة
export const AvatarFallback = ({ children }) => (
  <div className="flex items-center justify-center w-full h-full bg-gray-200 text-gray-700">
    {children}
  </div>
);
