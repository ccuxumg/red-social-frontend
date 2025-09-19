import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/login.css';
import logoPng from '../assets/logo_red.png';

interface LoginForm {
  email: string;
  password: string;
}

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (data: LoginForm) => {
    try {
      const res = await axios.post('http://localhost:3900/api/login', data);
      if (res.data.status === 'success' && res.data.token) {
        localStorage.setItem('token', res.data.token);
        navigate('/dashboard');
      } else {
        setErrorMsg(res.data.message || 'Error de autenticación');
      }
    } catch (error: any) {
      setErrorMsg(error.response?.data?.message || 'Contraseña o email incorrectos');
    }
  };

  return (
    <div className="login-background">
      {/* Branding superior */}
      <div className="login-brand">
        <img src={logoPng} alt="Logo Red Social" />
        <h1>Red Social</h1>
      </div>

      {/* Card con el formulario */}
      <div className="login-card" role="form" aria-labelledby="login-title">
        <h2 id="login-title">Iniciar sesión</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Label oculto para accesibilidad */}
          <label htmlFor="email" className="visually-hidden">Correo electrónico</label>
          <input
            id="email"
            type="email"
            placeholder="Email"
            aria-label="Correo electrónico"
            className="login-input"
            {...register('email', { required: 'Email requerido' })}
          />
          {errors.email && <p className="login-error">{errors.email.message}</p>}

          <label htmlFor="password" className="visually-hidden">Contraseña</label>
          <input
            id="password"
            type="password"
            placeholder="Contraseña"
            aria-label="Contraseña"
            className="login-input"
            {...register('password', { required: 'Contraseña requerida' })}
          />
          {errors.password && <p className="login-error">{errors.password.message}</p>}

          {errorMsg && <p className="login-error">{errorMsg}</p>}

          <button
            type="submit"
            className="login-button"
            aria-label="Entrar a la aplicación"
          >
            Entrar
          </button>
        </form>

        <p className="login-footer">
          ¿No tienes cuenta?{" "}
          <a href="/register" aria-label="Ir a la página de registro">
            Regístrate
          </a>
        </p>
      </div>
    </div>
  );
}
