import express, { Request, Response } from 'express';
import multer from 'multer';
import { authenticate } from '../middleware/auth.js';
import { uploadToCloudinary } from '../utils/cloudinary.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Upload foto
router.post('/foto', authenticate, upload.single('file'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No hay archivo' });
    }

    const url = await uploadToCloudinary(req.file.buffer, 'fotos');

    res.json({
      message: 'Foto subida',
      url,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error subiendo foto' });
  }
});

// Upload dibujo
router.post('/dibujo', authenticate, upload.single('file'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No hay archivo' });
    }

    const url = await uploadToCloudinary(req.file.buffer, 'dibujos');

    res.json({
      message: 'Dibujo subido',
      url,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error subiendo dibujo' });
  }
});

// Upload video
router.post('/video', authenticate, upload.single('file'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No hay archivo' });
    }

    const url = await uploadToCloudinary(req.file.buffer, 'videos');

    res.json({
      message: 'Video subido',
      url,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error subiendo video' });
  }
});

export default router;
