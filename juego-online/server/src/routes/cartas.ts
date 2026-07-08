import express, { Request, Response } from 'express';
import { authenticate } from '../middleware/auth.js';
import { CartaSubmission } from '../models/CartaSubmission.js';
import { User } from '../models/User.js';

const router = express.Router();

// Submit carta
router.post('/submit', authenticate, async (req: Request, res: Response) => {
  try {
    const { numeroCAarta, contenido } = req.body;

    const submission = new CartaSubmission({
      userId: (req as any).userId,
      numeroCAarta,
      contenido,
      estado: 'pendiente',
    });

    await submission.save();

    res.status(201).json({
      message: 'Carta enviada para revisión',
      submission,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error enviando carta' });
  }
});

// Get submissions for approval (docente only)
router.get('/pendientes', authenticate, async (req: Request, res: Response) => {
  try {
    const user = await User.findById((req as any).userId);

    if (user?.rol !== 'docente') {
      return res.status(403).json({ error: 'Solo docentes pueden ver pendientes' });
    }

    const submissions = await CartaSubmission.find({ estado: 'pendiente' }).populate('userId');

    res.json({
      total: submissions.length,
      submissions,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error obteniendo pendientes' });
  }
});

// Approve or reject carta (docente only)
router.post('/revisar', authenticate, async (req: Request, res: Response) => {
  try {
    const { submissionId, estado, feedback } = req.body;
    const docente = await User.findById((req as any).userId);

    if (docente?.rol !== 'docente') {
      return res.status(403).json({ error: 'Solo docentes pueden revisar' });
    }

    const submission = await CartaSubmission.findByIdAndUpdate(
      submissionId,
      {
        estado,
        feedback,
        fechaAprobacion: new Date(),
      },
      { new: true }
    );

    if (estado === 'aprobada') {
      const estudiante = await User.findById(submission?.userId);
      if (estudiante && submission) {
        if (estudiante.nivel === submission.numeroCAarta) {
          estudiante.nivel += 1;
          estudiante.puntos += 100;
        }
        await estudiante.save();
      }
    }

    res.json({
      message: `Carta ${estado}`,
      submission,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error revisando carta' });
  }
});

// Get user's submissions
router.get('/mis-entregas', authenticate, async (req: Request, res: Response) => {
  try {
    const submissions = await CartaSubmission.find({ userId: (req as any).userId });
    res.json({ submissions });
  } catch (error) {
    res.status(500).json({ error: 'Error obteniendo entregas' });
  }
});

export default router;
