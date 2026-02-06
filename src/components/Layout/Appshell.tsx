
import { Outlet } from "react-router-dom";

export default function AppShell() {
  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <div style={{ width: '200px', background: '#f4f4f4', padding: '20px' }}>
        <h2>Navigation</h2>
        <p>Dashboard</p>
        <p>Inventory</p>
        <p>Products</p>
        <p>Sales</p>
      </div>
      <div style={{ flex: 1, padding: '20px' }}>
        <h1 style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>Application Header</h1>
        <Outlet />
      </div>
    </div>
  );
}