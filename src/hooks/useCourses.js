import { useQuery } from "@tanstack/react-query";
import { courseService } from "../services/courseService";

// Hook لجلب قائمة الكورسات مع pagination
export const useCourses = (page = 1) => {
  return useQuery({
    queryKey: ["courses", page], // المفتاح يعتمد على الصفحة
    queryFn: () => courseService.getCourses(page), // الدالة التي تجلب البيانات من API
    keepPreviousData: true, // يبقي البيانات القديمة أثناء التحميل للصفحة الجديدة
    staleTime: 5 * 60 * 1000, // 5 دقائق قبل أن تصبح البيانات قديمة
  });
};

// Hook لجلب كورس واحد حسب id
export const useCourse = (courseId) => {
  return useQuery({
    queryKey: ["course", courseId], // المفتاح يعتمد على معرف الكورس
    queryFn: () => courseService.getCourse(courseId), // الدالة التي تجلب الكورس
    enabled: !!courseId, // لن تعمل إلا إذا كان courseId موجود
    staleTime: 5 * 60 * 1000,
  });
};

