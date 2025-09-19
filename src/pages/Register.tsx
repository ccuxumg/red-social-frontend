import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/register.css';
import logoPng from '../assets/logo_red.png';
import bgImage from '../assets/login-bg.jpeg'; // la misma que en login

interface RegisterForm {
  name: string;
  surname: string;
  nick: string;
  email: string;
  password: string;
}

export default function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>();
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();

  const onSubmit = async (data: RegisterForm) => {
    try {
      const res = await axios.post('http://localhost:3900/api/register', data);
      setSuccessMsg('Registro exitoso, ahora puedes iniciar sesión');
      setErrorMsg('');
    } catch (error: any) {
      setErrorMsg(error.response?.data?.message || 'Error en el registro');
      setSuccessMsg('');
    }
  };

  return (
    <div className="register-background">
      {/* Contenedor principal dividido */}
      <div className="register-container">
        
        {/* Lado izquierdo: Imagen */}
        <div className="register-image">
          <img src={bgImage} alt="Background" />
          <div className="register-overlay">
            <h2>Captura tus momentos,<br />crea recuerdos</h2>
          </div>
        </div>

        {/* Lado derecho: Formulario */}
        <div className="register-form">
          <div className="register-brand">
            <img src={logoPng} alt="Logo" />
            <h1>Red Social</h1>
          </div>

          <h2>Crear cuenta</h2>
          <form onSubmit={handleSubmit(onSubmit)}>
            <input
              type="text"
              placeholder="Nombre"
              {...register('name', { required: 'Nombre requerido' })}
            />
            {errors.name && <p className="error">{errors.name.message}</p>}

            <input
              type="text"
              placeholder="Apellido"
              {...register('surname')}
            />

            <input
              type="text"
              placeholder="Nick"
              {...register('nick', { required: 'Nick requerido' })}
            />
            {errors.nick && <p className="error">{errors.nick.message}</p>}

            <input
              type="email"
              placeholder="Email"
              {...register('email', { required: 'Email requerido' })}
            />
            {errors.email && <p className="error">{errors.email.message}</p>}

            <input
              type="password"
              placeholder="Contraseña"
              {...register('password', { required: 'Contraseña requerida' })}
            />
            {errors.password && <p className="error">{errors.password.message}</p>}

            {errorMsg && <p className="error">{errorMsg}</p>}
            {successMsg && <p className="success">{successMsg}</p>}

            <button type="submit" className="register-button">Registrarse</button>
          </form>

          <p className="register-footer">
            ¿Ya tienes cuenta? <a href="/login">Inicia sesión</a>
          </p>
        </div>
      </div>
    </div>
  );
}
