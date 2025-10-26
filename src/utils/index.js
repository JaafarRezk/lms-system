// تحويل اسم الصفحة إلى رابط
export const createPageUrl = (pageName) => {
  if (!pageName) return "/";
  return `/${pageName.toLowerCase()}`;
};
