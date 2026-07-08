import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

interface IUser {
  nombre: string;
  email: string;
  password: string;
  rol: 'estudiante' | 'docente';
  nivel: number;
  puntos: number;
  badges: string[];
  inventario: {
    tesorosIdentidad: string[];
    colores: string[];
  };
  bitacora: {
    reflexiones: string[];
    dibujos: string[];
    videos: string[];
  };
  createdAt: Date;
  comparePassword: (password: string) => Promise<boolean>;
}

const userSchema = new mongoose.Schema<IUser>(
  {
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    rol: { type: String, enum: ['estudiante', 'docente'], default: 'estudiante' },
    nivel: { type: Number, default: 1 },
    puntos: { type: Number, default: 0 },
    badges: { type: [String], default: [] },
    inventario: {
      tesorosIdentidad: [String],
      colores: [String],
    },
    bitacora: {
      reflexiones: [String],
      dibujos: [String],
      videos: [String],
    },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error as Error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function (password: string) {
  return await bcrypt.compare(password, this.password);
};

export const User = mongoose.model<IUser>('User', userSchema);
