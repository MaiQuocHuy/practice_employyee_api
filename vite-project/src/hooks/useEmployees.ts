import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import employeeApi from "../api/employeeApi";
import type {
  EmployeeCreateRequest,
  EmployeeUpdateRequest,
} from "../types/employee";

const keys = {
  all: ["employees"] as const,
  detail: (id: number) => ["employees", id] as const,
};

export function useEmployees() {
  return useQuery({ queryKey: keys.all, queryFn: employeeApi.list });
}

export function useEmployee(id: number | undefined) {
  return useQuery({
    queryKey: id ? keys.detail(id) : ["employees", "null"],
    queryFn: () => employeeApi.get(id!),
    enabled: !!id,
  });
}

export function useCreateEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: EmployeeCreateRequest) => employeeApi.create(payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.all }),
  });
}

export function useUpdateEmployee(id: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: EmployeeUpdateRequest) =>
      employeeApi.update(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: keys.all });
      qc.invalidateQueries({ queryKey: keys.detail(id) });
    },
  });
}

export function useDeleteEmployee() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => employeeApi.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.all }),
  });
}
