import { Button, Space, Table, Tag, Popconfirm, message } from "antd";
import { useNavigate } from "react-router-dom";
import { useDeleteEmployee, useEmployees } from "../hooks/useEmployees";
import type { EmployeeDTO } from "../types/employee";

export default function EmployeeListPage() {
  const { data, isLoading } = useEmployees();
  const del = useDeleteEmployee();
  const navigate = useNavigate();

  const handleDelete = async (id: number) => {
    try {
      await del.mutateAsync(id);
      message.success("Deleted");
    } catch (e) {
      const err = e as Error;
      message.error(err.message || "Delete failed");
    }
  };

  return (
    <Space direction="vertical" style={{ width: "100%" }} size="large">
      <Space style={{ justifyContent: "space-between", width: "100%" }}>
        <h3 style={{ margin: 0 }}>Employees</h3>
        <Button type="primary" onClick={() => navigate("/employees/new")}>
          New Employee
        </Button>
      </Space>
      <Table<EmployeeDTO>
        rowKey="id"
        loading={isLoading}
        dataSource={data}
        columns={[
          { title: "ID", dataIndex: "id", width: 70 },
          { title: "Full Name", dataIndex: "fullName" },
          { title: "Email", dataIndex: "email" },
          { title: "Phone", dataIndex: "phoneNumber" },
          { title: "Gender", dataIndex: "gender" },
          {
            title: "Active",
            dataIndex: "active",
            render: (v: boolean) =>
              v ? (
                <Tag color="green">Active</Tag>
              ) : (
                <Tag color="red">Inactive</Tag>
              ),
          },
          {
            title: "Actions",
            render: (_: unknown, r: EmployeeDTO) => (
              <Space>
                <Button
                  size="small"
                  onClick={() => navigate(`/employees/${r.id}`)}
                >
                  View
                </Button>
                <Button
                  size="small"
                  onClick={() => navigate(`/employees/${r.id}/edit`)}
                >
                  Edit
                </Button>
                <Popconfirm
                  title="Delete?"
                  onConfirm={() => handleDelete(r.id)}
                >
                  <Button danger size="small" loading={del.isPending}>
                    Delete
                  </Button>
                </Popconfirm>
              </Space>
            ),
          },
        ]}
      />
    </Space>
  );
}
