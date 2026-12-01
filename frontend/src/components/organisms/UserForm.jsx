import TextInput from "../atoms/TextInput";

const UserForm = ({
  formUsuario,
  cambiarUsuario,
  guardarUsuario,
  cancelarUsuario,
  errorUsuario,
}) => {
  return (
    <form className="admin-form" onSubmit={guardarUsuario}>
      <h3>{formUsuario.id ? "Editar usuario" : "Nuevo usuario"}</h3>

      {errorUsuario && <p className="form-error">{errorUsuario}</p>}

      <div className="form-grid">
        <TextInput
          id="run"
          name="run"
          label="RUN"
          placeholder="Ej: 19011022K"
          value={formUsuario.run}
          onChange={cambiarUsuario}
          required
        />

        <TextInput
          id="name"
          name="name"
          label="Nombre"
          placeholder="Nombre del usuario"
          value={formUsuario.name}
          onChange={cambiarUsuario}
          required
        />

        <TextInput
          id="lastname"
          name="lastname"
          label="Apellidos"
          placeholder="Apellidos del usuario"
          value={formUsuario.lastname}
          onChange={cambiarUsuario}
          required
        />

        <TextInput
          id="email"
          name="email"
          label="Correo electrónico"
          type="email"
          placeholder="usuario@gmail.com"
          value={formUsuario.email}
          onChange={cambiarUsuario}
          required
        />

        <TextInput
          id="birthdate"
          name="birthdate"
          label="Fecha de nacimiento"
          type="date"
          value={formUsuario.birthdate}
          onChange={cambiarUsuario}
        />

        <div className="form-field">
          <label htmlFor="role">Tipo de usuario</label>
          <select
            id="role"
            name="role"
            value={formUsuario.role}
            onChange={cambiarUsuario}
            required
          >
            <option value="">Seleccionar perfil</option>
            <option value="Administrador">Administrador</option>
            <option value="Cliente">Cliente</option>
          </select>
        </div>

        <TextInput
          id="region"
          name="region"
          label="Región"
          placeholder="Región"
          value={formUsuario.region}
          onChange={cambiarUsuario}
          required
        />

        <TextInput
          id="commune"
          name="commune"
          label="Comuna"
          placeholder="Comuna"
          value={formUsuario.commune}
          onChange={cambiarUsuario}
          required
        />

        <TextInput
          id="address"
          name="address"
          label="Dirección"
          placeholder="Dirección completa"
          value={formUsuario.address}
          onChange={cambiarUsuario}
          required
        />
      </div>

      <div className="form-actions">
        <button type="button" className="secondary" onClick={cancelarUsuario}>
          Cancelar
        </button>

        <button type="submit" className="primary">
          {formUsuario.id ? "Guardar cambios" : "Guardar usuario"}
        </button>
      </div>
    </form>
  );
};

export default UserForm;
