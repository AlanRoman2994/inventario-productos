import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProduct } from "../api/products";
import { Container, Card, Button } from "react-bootstrap";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProduct(id).then(setProduct);
  }, [id]);

  if (!product) return <p>Cargando...</p>;

  return (
    <Container className="mt-4">
      <Card>
        <Card.Body>
          <Card.Title>{product.nombre}</Card.Title>
          <Card.Text>
            <strong>Precio:</strong> ${product.precio} <br />
            <strong>Stock:</strong> {product.stock} <br />
            <strong>Descripción:</strong> {product.descripcion}
          </Card.Text>
          <Button as={Link} to="/" variant="secondary">
            Volver
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default ProductDetail;
