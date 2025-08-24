import { Card, message } from "antd";
import { useNavigate } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { useCreateEmployee } from "../hooks/useEmployees";
import type { EmployeeCreateRequest } from "../types/employee";

export default function EmployeeCreatePage() {
  const create = useCreateEmployee();
  const navigate = useNavigate();
  return (
    <Card title="Create Employee">
      <EmployeeForm
        mode="create"
        loading={create.isPending}
        onSubmit={async (vals) => {
          try {
            await create.mutateAsync(vals as EmployeeCreateRequest);
            message.success("Created");
            navigate("/employees");
          } catch (e) {
            const err = e as Error;
            message.error(err.message);
          }
        }}
      />
    </Card>
  );
}
