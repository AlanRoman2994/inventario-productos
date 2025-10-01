import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { getProducts, deleteProduct } from "../api/products";
import { Link } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    fetchProducts(); // refrescar lista
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <Container className="mt-4">
      <h1 className="mb-4">Inventario de Productos</h1>
      <Button as={Link} to="/crear" variant="success" className="mb-4">
        + Agregar Producto
      </Button>

      <Row>
        {products.map((prod) => (
          <Col key={prod.id} md={4} sm={6} xs={12} className="mb-3">
            <Card>
              <Card.Body>
                <Card.Title>{prod.nombre}</Card.Title>
                <Card.Text>
                  <strong>Precio:</strong> ${prod.precio} <br />
                  <strong>Stock:</strong> {prod.stock} <br />
                  {prod.descripcion}
                </Card.Text>
                <Button
                  as={Link}
                  to={`/detalle/${prod.id}`}
                  variant="primary"
                  className="me-2 mb-2"
                >
                  Ver
                </Button>
                <Button
                  as={Link}
                  to={`/editar/${prod.id}`}
                  variant="warning"
                  className="me-2 mb-2"
                >
                  Editar
                </Button>
                <Button
                  variant="danger"
                  className="mb-2"
                  onClick={() => handleDelete(prod.id)}
                >
                  Eliminar
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Home;
