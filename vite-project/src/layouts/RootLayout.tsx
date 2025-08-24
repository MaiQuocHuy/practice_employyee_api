import { Layout, Menu, theme } from "antd";
import { Link, Outlet, useLocation } from "react-router-dom";
import { UserOutlined } from "@ant-design/icons";
import { useMemo } from "react";

const { Header, Content, Footer, Sider } = Layout;

export default function RootLayout() {
  const location = useLocation();
  const selectedKeys = useMemo(() => {
    if (location.pathname.startsWith("/employees")) return ["employees"];
    return [];
  }, [location.pathname]);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider breakpoint="lg" collapsedWidth="0">
        <div style={{ color: "#fff", padding: 16, fontWeight: 600 }}>
          HR Admin
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={selectedKeys}
          items={[
            {
              key: "employees",
              icon: <UserOutlined />,
              label: <Link to="/employees">Employees</Link>,
            },
          ]}
        />
      </Sider>
      <Layout>
        <Header style={{ background: colorBgContainer, padding: "0 24px" }}>
          <h2 style={{ margin: 0 }}>Employee Management</h2>
        </Header>
        <Content style={{ margin: "24px" }}>
          <div
            style={{
              padding: 24,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet />
          </div>
        </Content>
        <Footer style={{ textAlign: "center" }}>
          © {new Date().getFullYear()} HR System
        </Footer>
      </Layout>
    </Layout>
  );
}
