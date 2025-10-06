import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Form } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom"; 
import { addProduct, updateProduct, getProduct } from "../api/products"; 

function ProductFrom() {
    const { id } = useParams(); 
    const navigate = useNavigate(); 
    const [initialValues, setInitialValues] = useState({});

  
    useEffect(() => {
        if (id) {
            getProduct(id).then(setInitialValues);
        }
    }, [id]);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({ defaultValues: initialValues });

    useEffect(() => {
        reset(initialValues);
    }, [initialValues, reset]);

    const handleFormSubmit = async (data) => {
        const formattedData = {
            ...data,
            precio: Number(data.precio),
            stock: Number(data.stock),
        };

        try {
            if (id) {
                
                await updateProduct(id, formattedData);
                alert("Producto actualizado con éxito!");
            } else {
                await addProduct(formattedData);
                alert("Producto agregado con éxito!");
            }
      
            navigate("/"); 
        } catch (error) {
            console.error("Error al guardar el producto:", error);
            alert("Hubo un error al guardar el producto.");
        }
    };

    return (
      
        <Form onSubmit={handleSubmit(handleFormSubmit)}>
            {/* ... Todo tu código de Form.Group va aquí ... */}
            
            <Form.Group className="mb-3">
                <Form.Label>Nombre</Form.Label>
                <Form.Control
                    type="text"
                    {...register("nombre", { required: "El nombre es obligatorio" })}
                    isInvalid={!!errors.nombre}
                    aria-invalid={!!errors.nombre}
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
                    isInvalid={!!errors.precio}
                    aria-invalid={!!errors.precio}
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
                    isInvalid={!!errors.stock}
                    aria-invalid={!!errors.stock}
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
                    {...register("descripcion", {
                        maxLength: { value: 500, message: "Máx. 500 caracteres" },
                    })}
                    isInvalid={!!errors.descripcion}
                    aria-invalid={!!errors.descripcion}
                />
                <Form.Control.Feedback type="invalid">
                    {errors.descripcion?.message}
                </Form.Control.Feedback>
            </Form.Group>

            <Button type="submit" variant="primary">
                {id ? "Actualizar Producto" : "Guardar Producto"}
            </Button>
        </Form>
    );
}

export default ProductFrom;