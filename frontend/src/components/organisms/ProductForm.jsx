import Input from "../atoms/TextInput";

const ProductForm = ({
  formProducto,
  cambiarProducto,
  guardarProducto,
  cancelarProducto,
}) => {
  const manejarCambio = (e) => {
    const { name, value } = e.target;

    cambiarProducto({
      ...formProducto,
      [name]: value,
    });
  };

  const validarFormulario = () => {
    if (!formProducto.code?.trim() || formProducto.code.trim().length < 3) {
      return "El código es requerido y debe tener al menos 3 caracteres.";
    }

    if (!formProducto.name?.trim() || formProducto.name.length > 100) {
      return "El nombre es requerido y admite máximo 100 caracteres.";
    }

    if ((formProducto.description || "").length > 500) {
      return "La descripción admite máximo 500 caracteres.";
    }

    if (
      formProducto.price === "" ||
      Number(formProducto.price) < 0 ||
      !Number.isFinite(Number(formProducto.price))
    ) {
      return "El precio debe ser un número mayor o igual a 0.";
    }

    if (
      formProducto.stock === "" ||
      !Number.isInteger(Number(formProducto.stock)) ||
      Number(formProducto.stock) < 0
    ) {
      return "El stock debe ser un entero mayor o igual a 0.";
    }

    if (
      formProducto.criticalStock !== "" &&
      formProducto.criticalStock !== undefined &&
      (!Number.isInteger(Number(formProducto.criticalStock)) ||
        Number(formProducto.criticalStock) < 0)
    ) {
      return "El stock crítico debe ser un entero mayor o igual a 0.";
    }

    if (!formProducto.category) {
      return "Selecciona una categoría.";
    }

    return "";
  };

  const manejarEnvio = (e) => {
    e.preventDefault();

    const error = validarFormulario();

    if (error) {
      alert(error);
      return;
    }

    guardarProducto(e);
  };

  return (
    <form className="admin-form" onSubmit={manejarEnvio}>
      <input type="hidden" name="id" value={formProducto.id || ""} />

      <h3>{formProducto.id ? "Editar producto" : "Nuevo producto"}</h3>

      <div className="form-grid">
        <Input
          id="code"
          name="code"
          label="Código"
          placeholder="Ej: SKN001"
          value={formProducto.code || ""}
          onChange={manejarCambio}
          required
          minLength={3}
        />

        <Input
          id="name"
          name="name"
          label="Nombre del producto"
          placeholder="Nombre del producto"
          value={formProducto.name || ""}
          onChange={manejarCambio}
          required
        />

        <div className="campo wide">
          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            name="description"
            placeholder="Descripción del producto"
            value={formProducto.description || ""}
            onChange={manejarCambio}
            maxLength={500}
            rows={3}
          />
        </div>

        <Input
          id="price"
          name="price"
          label="Precio"
          type="number"
          placeholder="Ej: 4990"
          value={formProducto.price ?? ""}
          onChange={manejarCambio}
          required
        />

        <Input
          id="stock"
          name="stock"
          label="Stock"
          type="number"
          placeholder="Cantidad disponible"
          value={formProducto.stock ?? ""}
          onChange={manejarCambio}
          required
        />

        <Input
          id="criticalStock"
          name="criticalStock"
          label="Stock crítico"
          type="number"
          placeholder="Ej: 3"
          value={formProducto.criticalStock ?? ""}
          onChange={manejarCambio}
        />

        <Input
          id="category"
          name="category"
          label="Categoría"
          placeholder="Ej: Skin Care"
          value={formProducto.category || ""}
          onChange={manejarCambio}
          required
        />

        <Input
          id="image"
          name="image"
          label="Imagen del producto"
          placeholder="URL de la imagen"
          value={formProducto.image || ""}
          onChange={manejarCambio}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="primary">
          {formProducto.id ? "Guardar cambios" : "Crear producto"}
        </button>

        <button type="button" className="secondary" onClick={cancelarProducto}>
          Cancelar
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
