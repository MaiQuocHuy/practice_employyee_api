import axios from "axios";
import type {
  EmployeeDTO,
  EmployeeCreateRequest,
  EmployeeUpdateRequest,
} from "../types/employee";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",
});

export const employeeApi = {
  list: async (): Promise<EmployeeDTO[]> => {
    const { data } = await api.get<EmployeeDTO[]>("/employees/");
    return data;
  },
  get: async (id: number): Promise<EmployeeDTO> => {
    const { data } = await api.get<EmployeeDTO>(`/employees/${id}`);
    return data;
  },
  create: async (payload: EmployeeCreateRequest): Promise<EmployeeDTO> => {
    const { data } = await api.post<EmployeeDTO>("/employees/", payload);
    return data;
  },
  update: async (
    id: number,
    payload: EmployeeUpdateRequest
  ): Promise<EmployeeDTO> => {
    const { data } = await api.put<EmployeeDTO>(`/employees/${id}`, payload);
    return data;
  },
  remove: async (id: number): Promise<void> => {
    await api.delete(`/employees/${id}`);
  },
};

export default employeeApi;
