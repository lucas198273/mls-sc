"use client";

import { useState, useEffect,  useCallback } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  Menu,
  X,
  ShoppingCart,
  Search,
  Heart,
  
  User,
  Truck,
  ShieldCheck,
  RefreshCcw,
} from "lucide-react";

import { useCart } from "../../../context/CartContext";
import { useAuth } from "../../../context/AuthContext";

const categories = [
  "Malas",
  "Mochilas",
  "Kits",
  "Acessórios",
  "Promoções",
];

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const { user, loading, signOut } = useAuth();

  const { totalItemsCount } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);

  const [search, setSearch] = useState("");

  const [mobileSearch, setMobileSearch] =
    useState(false);

  const [scrolled, setScrolled] =
    useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      menuOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow =
        "auto";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);

    setMobileSearch(false);
  }, [location.pathname]);



 

  const submitSearch =
    useCallback(
      (e: any) => {
        e.preventDefault();

        if (!search.trim()) return;

        navigate(
          `/catalogo?search=${encodeURIComponent(
            search
          )}`
        );

        setSearch("");
      },
      [search]
    );

  async function logout() {
    await signOut();

    navigate("/");
  }

  if (loading) return null;

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-[999]">

        {/* TOPO PRETO */}

        <div className="bg-black h-[42px] hidden lg:flex items-center">

          <div className="max-w-7xl mx-auto w-full px-5 flex justify-between">

            <div className="flex items-center gap-2 text-white text-sm">

              <Truck
                size={16}
                className="text-orange-500"
              />

              Frete grátis para todo Brasil

            </div>

            <div className="flex items-center gap-2 text-white text-sm">

              <ShieldCheck
                size={16}
                className="text-orange-500"
              />

              Até 10x sem juros

            </div>

            <div className="flex items-center gap-2 text-white text-sm">

              <RefreshCcw
                size={16}
                className="text-orange-500"
              />

              Troca em até 7 dias

            </div>

          </div>

        </div>

        {/* HEADER */}

        <motion.div
          initial={{
            y: -100,
            opacity: 0,
          }}
          animate={{
            y: 0,
            opacity: 1,
          }}
          transition={{
            duration: .6
          }}
          className={`

          transition-all
          duration-500

          ${
            scrolled
              ? `
            bg-[#07111E]/90
            backdrop-blur-xl
            shadow-2xl
            `
              : `
            bg-gradient-to-r
            from-[#07111E]
            via-[#08203B]
            to-[#07111E]
            `
          }

          `}
        >

          <div className="max-w-7xl mx-auto px-6">

            <div className="h-[88px] flex items-center justify-between">

              {/* LOGO */}

              <Link
                to="/"
                className="shrink-0"
              >
                <div>

                  <h1 className="text-[38px] font-bold tracking-[7px] text-white">

                    VOYAGE

                  </h1>

                  <p className="text-orange-500 tracking-[8px] text-xs">

                    MALAS

                  </p>

                </div>

              </Link>

              {/* MENU DESKTOP */}

              <div className="hidden lg:flex gap-12">

                {categories.map(
                  (item) => (

                    <button
                      key={item}
                      onClick={() =>
                        navigate(
                          `/catalogo?category=${item}`
                        )
                      }
                      className="
                      text-white
                      font-semibold
                      hover:text-orange-500
                      duration-300
                      "
                    >
                      {item}
                    </button>

                  )
                )}
              </div>

              {/* AÇÕES */}

              <div className="hidden lg:flex items-center gap-5">

                <button
                  onClick={() =>
                    setMobileSearch(
                      !mobileSearch
                    )
                  }
                  className="headerIcon"
                >
                  <Search size={22}/>
                </button>

                <button
                  className="headerIcon"
                >
                  <User size={22}/>
                </button>

                <button
                  onClick={() =>
                    navigate(
                      "/favoritos"
                    )
                  }
                  className="headerIcon"
                >
                  <Heart size={22}/>
                </button>

                <button
                  onClick={() =>
                    navigate(
                      "/carrinho"
                    )
                  }
                  className="relative headerIcon"
                >

                  <ShoppingCart
                    size={24}
                  />

                  {totalItemsCount >
                    0 && (
                    <motion.div
                      initial={{
                        scale:0
                      }}
                      animate={{
                        scale:1
                      }}
                      className="
                      absolute
                      -top-2
                      -right-2

                      h-5
                      min-w-5

                      bg-orange-500
                      rounded-full

                      text-xs
                      text-white

                      flex
                      items-center
                      justify-center
                      "
                    >
                      {
                        totalItemsCount
                      }
                    </motion.div>
                  )}

                </button>

              </div>

              {/* MOBILE */}

              <div className="lg:hidden flex items-center gap-4">

                <button
                onClick={()=>
                setMobileSearch(
                !mobileSearch
                )}
                >

                <Search/>

                </button>

                <button
                onClick={()=>
                setMenuOpen(
                !menuOpen
                )}
                >

                {
                menuOpen ?
                <X/> :
                <Menu/>
                }

                </button>

              </div>

            </div>

            {/* SEARCH */}

            <AnimatePresence>

              {mobileSearch && (

                <motion.div
                  initial={{
                    opacity:0,
                    height:0
                  }}
                  animate={{
                    opacity:1,
                    height:"auto"
                  }}
                  exit={{
                    opacity:0,
                    height:0
                  }}
                  className="pb-6"
                >

                  <form
                    onSubmit={
                      submitSearch
                    }
                  >

                    <div className="relative">

                      <input
                        value={search}
                        onChange={(e)=>
                        setSearch(
                        e.target.value
                        )}
                        placeholder="Buscar produtos..."
                        className="

                        h-[52px]
                        w-full

                        rounded-full

                        bg-white/10
                        border
                        border-orange-500/20

                        pl-14
                        text-white

                        outline-none

                        focus:ring-2
                        focus:ring-orange-500
                        "
                      />

                      <Search
                        size={18}
                        className="
                        absolute
                        left-5
                        top-1/2
                        -translate-y-1/2
                        text-orange-500
                        "
                      />

                    </div>

                  </form>

                </motion.div>

              )}

            </AnimatePresence>

          </div>

        </motion.div>

      </header>

      {/* MENU MOBILE */}

      <AnimatePresence>

        {menuOpen && (

          <>

            <motion.div
              initial={{
                opacity:0
              }}
              animate={{
                opacity:1
              }}
              exit={{
                opacity:0
              }}
              onClick={()=>
              setMenuOpen(false)}
              className="
              fixed
              inset-0
              bg-black/70
              z-[998]
              "
            />

            <motion.div
              initial={{
                x:400
              }}
              animate={{
                x:0
              }}
              exit={{
                x:400
              }}
              className="
              fixed
              right-0
              top-0
              h-screen
              w-[300px]

              bg-[#07111E]

              z-[999]
              p-6
              "
            >

              <div className="space-y-6">

                <button
                onClick={()=>
                navigate("/")
                }
                className="mobileItem"
                >
                Início
                </button>

                <button
                onClick={()=>
                navigate("/catalogo")
                }
                className="mobileItem"
                >
                Catálogo
                </button>

                <button
                onClick={()=>
                navigate("/favoritos")
                }
                className="mobileItem"
                >
                Favoritos
                </button>

                <button
                onClick={()=>
                navigate("/meus-pedidos")
                }
                className="mobileItem"
                >
                Pedidos
                </button>

                {user ? (

                  <button
                  onClick={logout}
                  className="mobileItem"
                  >

                  Sair

                  </button>

                ) : (

                  <button
                  onClick={()=>
                  navigate(
                  "/login"
                  )}
                  className="
                  w-full
                  h-12

                  bg-orange-500
                  rounded-xl

                  text-black
                  font-bold
                  "
                  >

                  Entrar

                  </button>

                )}

              </div>

            </motion.div>

          </>

        )}

      </AnimatePresence>

      <div className="h-[130px]"/>

      <style>
        {`

        .headerIcon{

        color:white;

        transition:.3s;

        }

        .headerIcon:hover{

        color:#ff7a00;
        transform:translateY(-2px);

        }

        .mobileItem{

        width:100%;
        color:white;
        text-align:left;
        padding:14px;

        border-radius:12px;

        transition:.3s;
        }

        .mobileItem:hover{

        background:#10253e;
        color:#ff7a00;

        }

        `}
      </style>

    </>
  );
}