import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/client";

interface LoginErrors {
  email?: string;
  password?: string;
}

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<LoginErrors>({});
  const [serverError, setServerError] = useState(""); // backend'in cevabı, formun üstünde
  const [submitting, setSubmitting] = useState(false); // istek sürerken buton kilitli

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // 1. vizedeki alan kontrolleri
    const found: LoginErrors = {};
    if (!email.includes("@")) found.email = "Geçerli bir e-posta girin.";
    if (password.length < 6) found.password = "Şifre en az 6 karakter olmalı.";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // 2. geçtiyse API
    setSubmitting(true);
    setServerError("");
    try {
      await login(email, password);
      navigate("/admin"); // 3. başarılıysa yönetim sayfası
    } catch (err) {
      // 4. hata: hangisinin yanlış olduğu söylenmez
      setServerError(axios.isAxiosError(err) && err.response?.status === 401
        ? "E-posta ya da şifre hatalı." : getErrorMessage(err));
      setSubmitting(false);
    }
  }

  return (
    <>
      {serverError && <p className="hata-kutusu" role="alert">{serverError}</p>}

      <form noValidate onSubmit={handleSubmit}>
        <p>
          <label htmlFor="email">E-posta</label>
          <input type="email" id="email" name="email"
            value={email} onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errors.email ? true : undefined} />
          <span className="hata">{errors.email}</span>
        </p>

        <p>
          <label htmlFor="password">Şifre</label>
          <input type="password" id="password" name="password"
            value={password} onChange={(e) => setPassword(e.target.value)}
            aria-invalid={errors.password ? true : undefined} />
          <span className="hata">{errors.password}</span>
        </p>

        <button type="submit" disabled={submitting}>
          {submitting ? "Giriş yapılıyor…" : "Giriş yap"}
        </button>
      </form>

      <p className="butonlar">
        <Link to="/forgot-password">Şifremi unuttum</Link>
        <Link to="/register">Hesabın yok mu? Kayıt ol</Link>
      </p>
    </>
  );
}

export default LoginPage;
