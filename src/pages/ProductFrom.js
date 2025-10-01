import { useForm } from "react-hook-form";
import { Button, Form } from "react-bootstrap";

function ProductForm({ initialValues = {}, onSubmit }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({ defaultValues: initialValues });

  // Actualizar valores cuando cambian los initialValues (para editar)
  useEffect(() => {
    reset(initialValues);
  }, [initialValues, reset]);

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Form.Group className="mb-3">
        <Form.Label>Nombre</Form.Label>
        <Form.Control
          type="text"
          {...register("nombre", { required: "El nombre es obligatorio" })}
          isInvalid={errors.nombre}
        />
        <Form.Control.Feedback type="invalid">
          {errors.nombre?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Precio</Form.Label>
        <Form.Control
          type="number"
          {...register("precio", {
            required: "El precio es obligatorio",
            min: { value: 1, message: "Debe ser mayor a 0" },
          })}
          isInvalid={errors.precio}
        />
        <Form.Control.Feedback type="invalid">
          {errors.precio?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Stock</Form.Label>
        <Form.Control
          type="number"
          {...register("stock", {
            required: "El stock es obligatorio",
            min: { value: 0, message: "No puede ser negativo" },
          })}
          isInvalid={errors.stock}
        />
        <Form.Control.Feedback type="invalid">
          {errors.stock?.message}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Descripción</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          {...register("descripcion")}
        />
      </Form.Group>

      <Button type="submit" variant="primary">
        Guardar
      </Button>
    </Form>
  );
}

export default ProductForm;
