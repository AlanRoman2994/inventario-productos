
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function ProductCard({ product, onDelete }) {
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title>{product.nombre}</Card.Title>
        <Card.Text>
          <strong>Precio:</strong> ${product.precio} <br />
          <strong>Stock:</strong> {product.stock} <br />
          {product.descripcion}
        </Card.Text>
        <Button
          as={Link}
          to={`/detalle/${product.id}`}
          variant="primary"
          className="me-2"
        >
          Ver detalle
        </Button>
        <Button
          as={Link}
          to={`/editar/${product.id}`}
          variant="warning"
          className="me-2"
        >
          Editar
        </Button>
        <Button
          variant="danger"
          onClick={() => onDelete(product.id)}
        >
          Eliminar
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
