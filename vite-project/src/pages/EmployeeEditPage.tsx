import { Card, Spin, message } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { useEmployee, useUpdateEmployee } from "../hooks/useEmployees";
import type { EmployeeUpdateRequest } from "../types/employee";

export default function EmployeeEditPage() {
  const { id } = useParams();
  const employeeId = Number(id);
  const { data, isLoading } = useEmployee(employeeId);
  const update = useUpdateEmployee(employeeId);
  const navigate = useNavigate();

  if (isLoading) return <Spin />;
  if (!data) return <div>Not found</div>;

  return (
    <Card title={`Edit Employee #${data.id}`}>
      <EmployeeForm
        mode="update"
        initial={data}
        loading={update.isPending}
        onSubmit={async (vals) => {
          try {
            await update.mutateAsync(vals as EmployeeUpdateRequest);
            message.success("Updated");
            navigate(`/employees/${data.id}`);
          } catch (e) {
            const err = e as Error;
            message.error(err.message);
          }
        }}
      />
    </Card>
  );
}
