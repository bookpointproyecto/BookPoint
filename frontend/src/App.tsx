import { Routes, Route } from "react-router";
import LayoutPrincipal from "./Paginas/Layout/LayoutPrincipal";
import "./App.css";

import LibroDetalle from "./Paginas/LibroDetalle/LibroDetalle";
import Login from "./Paginas/Login/Login";
import Register from "./Paginas/Register/Register";

import Listas from "./Paginas/Listas/Listas";
import Reviews from "./Paginas/Reviews/Reviews";

import ListasFiltro from "./Paginas/ListasFiltro/ListasFiltro";
import FormularioLista from "./Paginas/FormularioLista/FormularioLista";
import RutaProtegida from "./Componentes/UI/RutaProtegida";
import ColeccionesInicioCompletas from "./Paginas/ColeccionesFiltros/ColeccionesFiltros";
import Ajustes from "./Paginas/Ajustes/Ajustes";
import Red from "./Paginas/Red/Red";
import { Toaster } from "sonner";
import { useRestablecerScroll } from "./Hooks/useRestablecerScroll";

import PaginaPrincipal from "./Paginas/Principal/PaginaPrincipal";
import Explorar from "./Paginas/Explorar/Explorar";
import Biblioteca from "./Paginas/Biblioteca/Biblioteca";
import Libros from "./Paginas/Libros/Libros";
import LibroFiltros from "./Paginas/LibroFiltros/LibroFiltros";
import ReviewsPopulares from "./Paginas/ReviewsPopulares/ReviewsPopulares";
import UsuariosPopulares from "./Paginas/UsuariosPopulares/UsuariosPopulares";

import { CheckCircle2, CircleX } from "lucide-react";
import { useTheme } from "./Contexto/ThemeContext";

function App() {
  useRestablecerScroll();
  const { theme } = useTheme();
  return (
    <>
      <Toaster
        theme={theme}
        position="top-center"
        offset={{ top: "70px" }}
        duration={2500}
        icons={{
          success: <CheckCircle2 size={22} />,
          error: <CircleX size={22} />,
        }}
        toastOptions={{
          classNames: {
            toast: "toast-personalizado",
            icon: "toast-icono",
            title: "toast-titulo",
            description: "toast-descripcion",
          },
        }}
      />
      <Routes>
        <Route element={<LayoutPrincipal />}>
          <Route index element={<PaginaPrincipal />} />

          <Route path="/explorar" element={<Explorar />} />

          <Route
            path="/detalle/:id"
            element={<LibroDetalle editar={false} />}
          />
          <Route
            path="/detalle/:id/editar"
            element={<LibroDetalle editar={true} />}
          />
          <Route
            path="/colecciones/:tipo"
            element={<ColeccionesInicioCompletas />}
          />
          <Route path="/reviews/populares" element={<ReviewsPopulares />} />
          <Route path="/usuarios/populares" element={<UsuariosPopulares />} />

          <Route path="/biblioteca/:nombreUsuario" element={<Biblioteca />}>
            <Route index element={<Libros />} />
            <Route path="libros" element={<Libros />} />
            <Route path="listas" element={<Listas />} />
            <Route path="reviews" element={<Reviews />} />
            <Route path="libroFiltros" element={<LibroFiltros />} />
            <Route path="listas/:id" element={<ListasFiltro />} />
            <Route path="red" element={<Red />} />
            <Route element={<RutaProtegida />}>
              <Route
                path="formularioLista"
                element={<FormularioLista modo="crear" />}
              />
              <Route
                path="formularioLista/:idLista"
                element={<FormularioLista modo="editar" />}
              />
            </Route>
          </Route>

          <Route path="/ajustes" element={<Ajustes />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Register />} />
      </Routes>
    </>
  );
}

export default App;
