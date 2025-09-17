import { Container, Typography, Paper, Box } from '@mui/material';

export default function Dashboard() {
  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 4, mt: 8, borderRadius: 3 }}>
        <Box display="flex" flexDirection="column" alignItems="center">
          <Typography variant="h3" fontWeight={700} mb={2} color="primary">
            Bienvenido a red social
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
