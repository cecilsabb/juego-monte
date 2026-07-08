# 🎮 Juego Online - Desafío Monte Puntano

Juego educativo online basado en el Mazo de Cartas de Villa de Merlo.

## 🚀 Inicio Rápido

### Requisitos
- Node.js 18+
- npm o yarn

### Instalación

```bash
cd juego-online
npm install
```

### Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
juego-online/
├── src/
│   ├── pages/
│   │   ├── index.tsx           # Home
│   │   ├── dashboard.tsx        # Panel principal del jugador
│   │   ├── auth/
│   │   │   ├── login.tsx
│   │   │   └── register.tsx
│   │   └── cartas/
│   │       ├── 1-explorador.tsx
│   │       ├── 2-auditor.tsx
│   │       ├── 3-perspectiva.tsx
│   │       ├── 4-movimiento.tsx
│   │       └── 5-guardian.tsx
│   ├── components/
│   │   └── (próximamente)
│   ├── lib/
│   │   └── gameStore.ts        # Zustand store
│   └── styles/
│       └── globals.css
├── package.json
└── next.config.js
```

## 🎯 Próximos Pasos

- [ ] Backend API (Node.js/Express)
- [ ] Base de datos (MongoDB)
- [ ] Editor de dibujo integrado
- [ ] Sistema de validación de docentes
- [ ] Upload de videos
- [ ] Sistema de badges y puntos

## 🛠️ Stack Tecnológico

- **Frontend**: Next.js 14 + React 18
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Drawing**: Fabric.js (próximamente)
- **Backend**: Node.js/Express (próximamente)
- **Database**: MongoDB (próximamente)

## 📝 Licencia

MIT
