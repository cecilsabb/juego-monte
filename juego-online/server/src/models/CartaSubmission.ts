import mongoose from 'mongoose';

interface ICartaSubmission {
  userId: string;
  numeroCAarta: number;
  estado: 'pendiente' | 'aprobada' | 'rechazada';
  contenido: {
    fotos?: string[];
    texto?: string;
    dibujo?: string;
    video?: string;
    reflexion?: string;
  };
  feedback?: string;
  fechaSubmit: Date;
  fechaAprobacion?: Date;
}

const cartaSubmissionSchema = new mongoose.Schema<ICartaSubmission>(
  {
    userId: { type: String, required: true },
    numeroCAarta: { type: Number, required: true },
    estado: { type: String, enum: ['pendiente', 'aprobada', 'rechazada'], default: 'pendiente' },
    contenido: {
      fotos: [String],
      texto: String,
      dibujo: String,
      video: String,
      reflexion: String,
    },
    feedback: String,
    fechaSubmit: { type: Date, default: Date.now },
    fechaAprobacion: Date,
  },
  { timestamps: true }
);

export const CartaSubmission = mongoose.model<ICartaSubmission>(
  'CartaSubmission',
  cartaSubmissionSchema
);
