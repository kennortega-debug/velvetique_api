import { useState } from "react";

const formularioInicial = {
  id: "",
  run: "",
  name: "",
  lastname: "",
  email: "",
  birthdate: "",
  role: "",
  region: "",
  commune: "",
  address: "",
};

const validarUsuario = (usuario) => {
  const run = usuario.run.trim().toUpperCase();
  const email = usuario.email.trim().toLowerCase();

  if (!/^[0-9]{6,8}[0-9K]$/.test(run)) {
    return "El RUN debe tener entre 7 y 9 caracteres, sin puntos ni guión.";
  }

  if (!usuario.name.trim() || usuario.name.trim().length > 50) {
    return "El nombre es requerido y admite máximo 50 caracteres.";
  }

  if (!usuario.lastname.trim() || usuario.lastname.trim().length > 100) {
    return "Los apellidos son requeridos y admiten máximo 100 caracteres.";
  }

  if (
    !/^[^\s@]+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/.test(email) ||
    email.length > 100
  ) {
    return "Usa un correo @duoc.cl, @profesor.duoc.cl o @gmail.com de máximo 100 caracteres.";
  }

  if (!usuario.role || !usuario.region.trim() || !usuario.commune.trim()) {
    return "Completa el tipo de usuario, región y comuna.";
  }

  if (!usuario.address.trim() || usuario.address.trim().length > 300) {
    return "La dirección es requerida y admite máximo 300 caracteres.";
  }

  return "";
};

const useUserManagement = (usuarios, persistirUsuarios) => {
  const [formUsuario, setFormUsuario] = useState(formularioInicial);
  const [errorUsuario, setErrorUsuario] = useState("");

  // Preparar formulario para crear un usuario
  const nuevoUsuario = () => {
    setFormUsuario({ ...formularioInicial });
    setErrorUsuario("");
  };

  // Cargar información de un usuario para editar
  const editarUsuario = (id) => {
    const usuario = usuarios.find((item) => item.id === id);

    if (!usuario) return;

    setFormUsuario({
      ...formularioInicial,
      ...usuario,
    });

    setErrorUsuario("");
  };

  // Cancelar formulario
  const cancelarUsuario = () => {
    setFormUsuario({ ...formularioInicial });
    setErrorUsuario("");
  };

  // Actualizar campos del formulario
  const cambiarUsuario = (event) => {
    const { name, value } = event.target;

    setFormUsuario((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrorUsuario("");
  };

  // Guardar usuario nuevo o actualizar uno existente
  const guardarUsuario = (event) => {
    event.preventDefault();

    const error = validarUsuario(formUsuario);

    if (error) {
      setErrorUsuario(error);
      return false;
    }

    const usuarioGuardado = {
      ...formUsuario,
      id: formUsuario.id || `u-${Date.now()}`,
      run: formUsuario.run.trim().toUpperCase(),
      name: formUsuario.name.trim(),
      lastname: formUsuario.lastname.trim(),
      email: formUsuario.email.trim().toLowerCase(),
      birthdate: String(formUsuario.birthdate || "").trim(),
      role: formUsuario.role,
      region: formUsuario.region.trim(),
      commune: formUsuario.commune.trim(),
      address: formUsuario.address.trim(),
    };

    const indice = usuarios.findIndex((item) => item.id === usuarioGuardado.id);

    let usuariosActualizados;

    if (indice === -1) {
      usuariosActualizados = [...usuarios, usuarioGuardado];
    } else {
      usuariosActualizados = usuarios.map((item) =>
        item.id === usuarioGuardado.id ? usuarioGuardado : item,
      );
    }

    persistirUsuarios(usuariosActualizados);

    cancelarUsuario();

    return true;
  };

  // Eliminar usuario
  const eliminarUsuario = (id) => {
    const usuariosActualizados = usuarios.filter(
      (usuario) => usuario.id !== id,
    );

    persistirUsuarios(usuariosActualizados);
  };

  return {
    formUsuario,
    errorUsuario,
    nuevoUsuario,
    editarUsuario,
    cancelarUsuario,
    cambiarUsuario,
    guardarUsuario,
    eliminarUsuario,
  };
};

export default useUserManagement;
