# Red Social Frontend

Este proyecto es el frontend de una red social desarrollado con React, Vite, TypeScript y SWC para alto rendimiento.

## Tecnologías principales
- React
- Vite
- TypeScript
- SWC
- Axios (llamadas a la API)
- React Router DOM (enrutamiento)
- React Hook Form (manejo de formularios)
- JWT Decode (manejo de tokens)
- MUI (Material UI para la interfaz)

## Funcionalidades implementadas
- **Registro de usuarios:** Formulario moderno, validación y conexión con la API REST.
- **Login de usuarios:** Validación, manejo de errores y almacenamiento seguro del token JWT.
- **Redirección tras login:** El usuario es dirigido automáticamente al dashboard si el login es exitoso.
- **Dashboard/Bienvenida:** Página protegida que muestra "Bienvenido a red social" solo si el usuario está autenticado.
- **Rutas protegidas:** Uso de un componente `ProtectedRoute` para asegurar que solo usuarios autenticados accedan al dashboard.
- **Manejo de sesión:** El token JWT se guarda en localStorage y se verifica en cada acceso a rutas protegidas.
- **Diseño moderno:** Inspirado en Instagram, usando MUI para una interfaz limpia y atractiva.
- **Mensajes de error:** Se muestran mensajes claros si el login falla por credenciales incorrectas.

## Objetivo
Conectar con la API REST del backend para:
- Registro de usuarios
- Login de usuarios
- Manejo de autenticación JWT
- Rutas protegidas
- Navegación y formularios modernos

## Primeros pasos
1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## Estructura recomendada
- `/src/pages` para las páginas principales (Login, Register, Dashboard, etc.)
- `/src/components` para componentes reutilizables (Header, ProtectedRoute)
- `/src/services` para la lógica de conexión con la API

## Personalización
Puedes modificar los estilos y la estructura según tus necesidades. El proyecto está listo para conectarse con el backend y manejar la autenticación JWT.

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
