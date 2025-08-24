import { Card, Descriptions, Spin } from "antd";
import { useParams, Link } from "react-router-dom";
import { useEmployee } from "../hooks/useEmployees";

export default function EmployeeDetailPage() {
  const { id } = useParams();
  const employeeId = Number(id);
  const { data, isLoading } = useEmployee(employeeId);
  if (isLoading) return <Spin />;
  if (!data) return <div>Not found</div>;
  return (
    <Card
      title={`Employee #${data.id}`}
      extra={<Link to={`/employees/${data.id}/edit`}>Edit</Link>}
    >
      <Descriptions bordered column={1} size="small">
        <Descriptions.Item label="Full Name">{data.fullName}</Descriptions.Item>
        <Descriptions.Item label="Email">{data.email}</Descriptions.Item>
        <Descriptions.Item label="Phone">{data.phoneNumber}</Descriptions.Item>
        <Descriptions.Item label="Gender">{data.gender}</Descriptions.Item>
        <Descriptions.Item label="Active">
          {data.active ? "Yes" : "No"}
        </Descriptions.Item>
        <Descriptions.Item label="Created At">
          {data.createdAt}
        </Descriptions.Item>
        <Descriptions.Item label="Updated At">
          {data.updatedAt}
        </Descriptions.Item>
      </Descriptions>
    </Card>
  );
}
