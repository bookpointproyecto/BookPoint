import Footer from "./Footer";
import BarraMenu from "../../Componentes/Menu/BarraMenu";
import { Outlet } from "react-router";
import styles from "./LayoutPrincipal.module.css";

function LayoutPrincipal() {
  return (
    <main className={styles.contenedor}>
      <BarraMenu />
      <div className={styles.contenido}>
        <Outlet />
      </div>
      <Footer />
    </main>
  );
}

export default LayoutPrincipal;
