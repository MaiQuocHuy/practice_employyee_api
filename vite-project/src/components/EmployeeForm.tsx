import { Button, Form, Input, DatePicker, Select, Switch } from "antd";
import dayjs, { Dayjs } from "dayjs";
import type {
  EmployeeCreateRequest,
  EmployeeDTO,
  EmployeeUpdateRequest,
  Gender,
} from "../types/employee";

export interface EmployeeFormValues {
  fullName: string;
  email?: string; // not editable on update
  password?: string;
  dateOfBirth?: Dayjs;
  gender?: Gender;
  phoneNumber?: string;
  active?: boolean;
}

export default function EmployeeForm({
  initial,
  loading,
  submitText = "Save",
  onSubmit,
  mode,
}: {
  initial?: EmployeeDTO;
  loading?: boolean;
  submitText?: string;
  mode: "create" | "update";
  onSubmit: (values: EmployeeCreateRequest | EmployeeUpdateRequest) => void;
}) {
  const [form] = Form.useForm<EmployeeFormValues>();

  return (
    <Form
      layout="vertical"
      form={form}
      validateMessages={{
        required: "${label} is required",
        types: { email: "Email is not valid" },
        string: {
          min: "${label} must be at least ${min} characters",
          max: "${label} must be at most ${max} characters",
        },
      }}
      initialValues={
        initial
          ? {
              fullName: initial.fullName,
              email: initial.email,
              dateOfBirth: initial.dateOfBirth
                ? dayjs(initial.dateOfBirth)
                : undefined,
              gender: initial.gender,
              phoneNumber: initial.phoneNumber,
              active: initial.active,
            }
          : { active: true }
      }
      onFinish={(vals: EmployeeFormValues) => {
        const payload: Partial<EmployeeCreateRequest & EmployeeUpdateRequest> =
          {
            fullName: vals.fullName.trim(),
            dateOfBirth: vals.dateOfBirth
              ? vals.dateOfBirth.format("YYYY-MM-DD")
              : undefined,
            gender: vals.gender,
            phoneNumber: vals.phoneNumber?.trim(),
            active: vals.active,
          };
        if (mode === "create") {
          payload.email = vals.email?.trim();
          payload.password = vals.password;
        } else if (vals.password) {
          payload.password = vals.password;
        }
        onSubmit(payload as EmployeeCreateRequest | EmployeeUpdateRequest);
      }}
    >
      <Form.Item
        name="fullName"
        label="Full Name"
        rules={[
          { required: true },
          { min: 4 },
          { max: 160 },
          {
            validator: (_, v) =>
              v && v.trim().length >= 4
                ? Promise.resolve()
                : Promise.reject(
                    new Error(
                      "Full Name must be at least 4 chars (excluding spaces)"
                    )
                  ),
          },
        ]}
      >
        <Input allowClear />
      </Form.Item>
      {mode === "create" && (
        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true }, { type: "email" }]}
        >
          <Input allowClear />
        </Form.Item>
      )}
      <Form.Item
        name="password"
        label="Password"
        rules={
          mode === "create" ? [{ required: true }, { min: 6 }] : [{ min: 6 }]
        }
      >
        <Input.Password allowClear />
      </Form.Item>
      <Form.Item name="dateOfBirth" label="Date of Birth">
        <DatePicker style={{ width: "100%" }} />
      </Form.Item>
      <Form.Item name="gender" label="Gender">
        <Select
          allowClear
          options={[
            { value: "MALE", label: "MALE" },
            { value: "FEMALE", label: "FEMALE" },
            { value: "OTHER", label: "OTHER" },
          ]}
        />
      </Form.Item>
      <Form.Item
        name="phoneNumber"
        label="Phone"
        rules={[
          { len: 10, message: "Must be 10 digits" },
          { pattern: /^\d{10}$/, message: "Phone must be 10 digits" },
        ]}
      >
        <Input allowClear />
      </Form.Item>
      <Form.Item name="active" label="Active" valuePropName="checked">
        <Switch />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" loading={loading}>
          {submitText}
        </Button>
      </Form.Item>
    </Form>
  );
}
