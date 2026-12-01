const AdminHeader = ({ titulo, sesion }) => {
  return (
    <header className="admin-header">
      <div>
        <p className="eyebrow">Panel de control</p>
        <h1>{titulo}</h1>
      </div>

      <span className="session-badge">
        {sesion ? `${sesion.email} · ${sesion.role}` : ""}
      </span>
    </header>
  );
};

export default AdminHeader;
