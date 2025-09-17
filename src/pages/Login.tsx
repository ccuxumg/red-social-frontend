import { useForm } from 'react-hook-form';
import { TextField, Button, Box, Typography, Container, Paper } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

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
    <Container maxWidth="xs">
      <Paper elevation={3} sx={{ p: 4, mt: 8, borderRadius: 3 }}>
        <Box display="flex" flexDirection="column" alignItems="center">
          <InstagramIcon color="primary" sx={{ fontSize: 48, mb: 2 }} />
          <Typography variant="h5" fontWeight={700} mb={2}>Iniciar sesión</Typography>
          <form onSubmit={handleSubmit(onSubmit)} style={{ width: '100%' }}>
            <TextField
              label="Email"
              fullWidth
              margin="normal"
              {...register('email', { required: 'Email requerido' })}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
            <TextField
              label="Contraseña"
              type="password"
              fullWidth
              margin="normal"
              {...register('password', { required: 'Contraseña requerida' })}
              error={!!errors.password}
              helperText={errors.password?.message}
            />
            {errorMsg && <Typography color="error" mt={1}>{errorMsg}</Typography>}
            <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
              Entrar
            </Button>
          </form>
          <Typography mt={2} fontSize={14}>
            ¿No tienes cuenta? <a href="/register">Regístrate</a>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
