// Gender values used by backend: MALE, FEMALE, OTHER
export type Gender = "MALE" | "FEMALE" | "OTHER";

export interface EmployeeDTO {
  id: number;
  fullName: string;
  email: string;
  dateOfBirth: string; // ISO date
  gender: Gender;
  phoneNumber: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeCreateRequest {
  fullName: string;
  email: string;
  password: string;
  dateOfBirth?: string;
  gender?: Gender;
  phoneNumber?: string;
  active?: boolean;
}

export interface EmployeeUpdateRequest {
  fullName?: string;
  dateOfBirth?: string;
  gender?: Gender;
  phoneNumber?: string;
  active?: boolean;
  password?: string; // optional update password
}
