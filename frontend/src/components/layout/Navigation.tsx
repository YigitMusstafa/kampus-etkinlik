import { startTransition } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

// Menü oturuma göre: giriş yapılmamışsa Giriş ve Kayıt, yapılmışsa Yönetim + ad + Çıkış
const guestMenu = [
  { to: "/", label: "Ana Sayfa" },
  { to: "/events", label: "Etkinlikler" },
  { to: "/login", label: "Giriş" },
  { to: "/register", label: "Kayıt" },
];

const userMenu = [
  { to: "/", label: "Ana Sayfa" },
  { to: "/events", label: "Etkinlikler" },
  { to: "/admin", label: "Yönetim" },
];

// NavLink açık sayfaya kendisi aria-current="page" ekler; CSS zaten boyuyor.
// end: onsuz "/" her adresle eşleşir, Ana Sayfa hep aktif görünür.
function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const menu = user ? userMenu : guestMenu;

  function handleLogout() {
    navigate("/");
    // Router adres değişimini transition içinde yapar. Çıkış da aynı transition'da
    // olmazsa korumalı sayfa önce "kullanıcı yok" görür ve /login'e yönlendirir.
    startTransition(() => logout()); // token silinir, ad kaybolur
  }

  return (
    <nav>
      {menu.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.to === "/"}>
          {item.label}
        </NavLink>
      ))}
      {user && (
        <p className="oturum">
          <span>{user.name}</span>
          <button type="button" onClick={handleLogout}>Çıkış</button>
        </p>
      )}
    </nav>
  );
}

export default Navigation;
