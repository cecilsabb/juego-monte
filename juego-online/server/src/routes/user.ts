import express, { Request, Response } from 'express';
import { authenticate } from '../middleware/auth.js';
import { User } from '../models/User.js';

const router = express.Router();

// Get user profile
router.get('/profile', authenticate, async (req: Request, res: Response) => {
  try {
    const user = await User.findById((req as any).userId);
    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({
      id: user._id,
      nombre: user.nombre,
      email: user.email,
      rol: user.rol,
      nivel: user.nivel,
      puntos: user.puntos,
      badges: user.badges,
      inventario: user.inventario,
      bitacora: user.bitacora,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error obteniendo perfil' });
  }
});

// Add to inventory
router.post('/inventario/tesoro', authenticate, async (req: Request, res: Response) => {
  try {
    const { foto, color } = req.body;
    const user = await User.findById((req as any).userId);

    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    if (foto) user.inventario.tesorosIdentidad.push(foto);
    if (color) user.inventario.colores.push(color);

    await user.save();

    res.json({
      message: 'Tesoro añadido',
      inventario: user.inventario,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error añadiendo tesoro' });
  }
});

// Add reflection to bitácora
router.post('/bitacora/reflexion', authenticate, async (req: Request, res: Response) => {
  try {
    const { reflexion } = req.body;
    const user = await User.findById((req as any).userId);

    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    user.bitacora.reflexiones.push(reflexion);
    await user.save();

    res.json({
      message: 'Reflexión guardada',
      bitacora: user.bitacora,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error guardando reflexión' });
  }
});

// Advance level (docente only)
router.post('/nivel/avanzar', authenticate, async (req: Request, res: Response) => {
  try {
    const user = await User.findById((req as any).userId);

    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    if (user.nivel < 5) {
      user.nivel += 1;
      user.puntos += 100;
      await user.save();
    }

    res.json({
      message: 'Nivel avanzado',
      nivel: user.nivel,
      puntos: user.puntos,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error avanzando nivel' });
  }
});

// Add badge
router.post('/badges/add', authenticate, async (req: Request, res: Response) => {
  try {
    const { badgeName } = req.body;
    const user = await User.findById((req as any).userId);

    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    if (!user.badges.includes(badgeName)) {
      user.badges.push(badgeName);
      await user.save();
    }

    res.json({
      message: 'Badge añadido',
      badges: user.badges,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error añadiendo badge' });
  }
});

export default router;
