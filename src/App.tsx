import { Layout, Menu } from 'antd'
import { Link, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import About from './pages/About'
import Songs from './pages/Demo'
import Web from './pages/Web'
import './App.css'

const { Sider, Content } = Layout

function App() {
  const location = useLocation()
  const selectedKey = location.pathname.replace('/', '') || 'about'

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        width={220}
        style={{
          background: '#000',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          height: '100vh',
        }}
      >
        <div className="logo" style={{ height: 48, margin: 12, color: '#f7df1e', textAlign: 'center', fontWeight: 700 }}>
          My Site
        </div>
        <Menu theme="dark" mode="inline" selectedKeys={[selectedKey]} style={{ background: '#000' }}>
          <Menu.Item key="about">
            <Link to="/about">About</Link>
          </Menu.Item>
          <Menu.Item key="songs">
            <Link to="/songs">Songs</Link>
          </Menu.Item>
          <Menu.Item key="web">
            <Link to="/web">Web</Link>
          </Menu.Item>
        </Menu>
      </Sider>
      <Layout style={{ marginLeft: 220 }}>
        <Content style={{ margin: 16, minHeight: '100vh' }}>
          <Routes>
            <Route path="/" element={<Navigate to="/about" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/songs" element={<Songs />} />
            <Route path="/web" element={<Web />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  )
}

export default App
