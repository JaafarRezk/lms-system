import { useQuery } from "@tanstack/react-query";
import { dashboardService } from "../services/dashboardService";

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ["currentUser"],
    queryFn: dashboardService.getCurrentUser,
  });
};

export const useCourses = (page = 1) => {
  return useQuery({
    queryKey: ["courses", page],
    queryFn: () => dashboardService.getCourses(page),
  });
};

export const useEnrollments = (page = 1) => {
  return useQuery({
    queryKey: ["enrollments", page],
    queryFn: () => dashboardService.getEnrollments(page),
  });
};

export const useSubmissions = (page = 1) => {
  return useQuery({
    queryKey: ["submissions", page],
    queryFn: () => dashboardService.getSubmissions(page),
  });
};
