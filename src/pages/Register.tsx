import { useForm } from 'react-hook-form';
import { TextField, Button, Box, Typography, Container, Paper } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import axios from 'axios';
import { useState } from 'react';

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
    <Container maxWidth="xs">
      <Paper elevation={3} sx={{ p: 4, mt: 8, borderRadius: 3 }}>
        <Box display="flex" flexDirection="column" alignItems="center">
          <InstagramIcon color="primary" sx={{ fontSize: 48, mb: 2 }} />
          <Typography variant="h5" fontWeight={700} mb={2}>Registrarse</Typography>
          <form onSubmit={handleSubmit(onSubmit)} style={{ width: '100%' }}>
            <TextField
              label="Nombre"
              fullWidth
              margin="normal"
              {...register('name', { required: 'Nombre requerido' })}
              error={!!errors.name}
              helperText={errors.name?.message}
            />
            <TextField
              label="Apellido"
              fullWidth
              margin="normal"
              {...register('surname')}
            />
            <TextField
              label="Nick"
              fullWidth
              margin="normal"
              {...register('nick', { required: 'Nick requerido' })}
              error={!!errors.nick}
              helperText={errors.nick?.message}
            />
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
            {successMsg && <Typography color="primary" mt={1}>{successMsg}</Typography>}
            <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
              Registrarse
            </Button>
          </form>
          <Typography mt={2} fontSize={14}>
            ¿Ya tienes cuenta? <a href="/login">Inicia sesión</a>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
