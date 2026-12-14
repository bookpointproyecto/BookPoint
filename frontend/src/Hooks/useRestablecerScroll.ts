import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router";

export function useRestablecerScroll() {
  const { pathname } = useLocation();
  const tipoNavegacion = useNavigationType();

  useEffect(() => {
    if (tipoNavegacion === "POP") return;

    window.scrollTo(0, 0);
  }, [tipoNavegacion, pathname]);
}
