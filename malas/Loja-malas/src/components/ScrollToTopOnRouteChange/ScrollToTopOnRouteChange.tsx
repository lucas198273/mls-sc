import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTopOnRouteChange() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    // 🔥 versão à prova de erro
    document.documentElement.scrollTo({
      top: 0,
      behavior: "auto",
    });

    // fallback (caso algum container interfira)
    document.body.scrollTop = 0;
  }, [pathname, search]);

  return null;
}