import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';

export default function Header() {
  return (
    <AppBar position="static" color="inherit" elevation={1}>
      <Toolbar>
        <Box display="flex" alignItems="center">
          <InstagramIcon color="primary" sx={{ fontSize: 32, mr: 1 }} />
          <Typography variant="h6" fontWeight={700} color="primary">
            Red Social
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
