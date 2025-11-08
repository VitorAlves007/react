import React, { useState } from "react";
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    FormatPainterOutlined,
    EyeInvisibleOutlined,
    FileSyncOutlined,
    FunctionOutlined,
} from "@ant-design/icons";
import { Button, Layout, Menu, theme } from "antd";
import CounterWithDecrement from "./components/CounterWithDecrement";
import TextSwitcher from "./components/TextSwitcher";
import VisibilityToggle from "./components/VisibilityToggle";
import ColorSwitcher from "./components/ColorSwitcher";

const { Header, Sider, Content } = Layout;

const menuItems = [
    {
        key: "1",
        icon: <FunctionOutlined />,
        label: "Counter",
        component: <CounterWithDecrement />,
    },
    {
        key: "2",
        icon: <FileSyncOutlined />,
        label: "Text Switcher",
        component: <TextSwitcher />,
    },
    {
        key: "3",
        icon: <EyeInvisibleOutlined />,
        label: "Visibility Toggle",
        component: <VisibilityToggle />,
    },
    {
        key: "4",
        icon: <FormatPainterOutlined />,
        label: "Color Switcher",
        component: <ColorSwitcher />,
    },
];

const App = () => {
    const [collapsed, setCollapsed] = useState(false);

    const [selectedKey, setSelectedKey] = useState("1");

    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    const renderContent = () => {
        const item = menuItems.find((i) => i.key === selectedKey);
        return item ? item.component : <HomeContent />;
    };

    return (
        <Layout style={{ minHeight: "100vh" }}>
            <Sider trigger={null} collapsible collapsed={collapsed}>
                <div className="demo-logo-vertical" />
                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[selectedKey]}
                    onClick={({ key }) => setSelectedKey(key)}
                    items={menuItems}
                />
            </Sider>
            <Layout>
                <Header style={{ padding: 0, background: colorBgContainer }}>
                    <Button
                        type="text"
                        icon={
                            collapsed ? (
                                <MenuUnfoldOutlined />
                            ) : (
                                <MenuFoldOutlined />
                            )
                        }
                        onClick={() => setCollapsed(!collapsed)}
                        style={{
                            fontSize: "16px",
                            width: 64,
                            height: 64,
                        }}
                    />
                </Header>
                <Content
                    style={{
                        margin: "24px 16px",
                        padding: 24,
                        minHeight: 280,
                        background: colorBgContainer,
                        borderRadius: borderRadiusLG,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                    }}
                >
                    {renderContent()}
                </Content>
            </Layout>
        </Layout>
    );
};

export default App;
