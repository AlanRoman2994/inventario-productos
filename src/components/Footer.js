import { Container } from "react-bootstrap";

function Footer() {
  return (
    <footer className="bg-dark text-light text-center py-3 mt-4">
      <Container>
        <p>© {new Date().getFullYear()} - Inventario de Productos</p>
      </Container>
    </footer>
  );
}

export default Footer;
