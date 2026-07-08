import React, { useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function CartaExploradora() {
  const [tesoros, setTesoros] = useState<string[]>([]);
  const [dibujoURL, setDibujoURL] = useState<string | null>(null);
  const [reflexion, setReflexion] = useState('');

  const handleTesoro = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setTesoros([...tesoros, url]);
      toast.success('Tesoro añadido');
    }
  };

  const handleSubmit = async () => {
    if (tesoros.length < 3) {
      toast.error('Necesitas al menos 3 tesoros');
      return;
    }
    if (!reflexion.trim()) {
      toast.error('Completa tu reflexión');
      return;
    }
    // TODO: Enviar a backend
    toast.success('¡Carta 1 completada! Desbloquea Carta 2');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-monte-horizonte to-monte-arena">
      {/* Header */}
      <header className="bg-monte-cardón text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <Link href="/dashboard" className="text-white hover:text-monte-arena">
            ← Volver
          </Link>
          <h1 className="text-3xl font-bold mt-2">👁️ Carta 1: El Explorador Sensorial</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-3xl mx-auto">
          {/* Instructions */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-monte-cardón mb-4">Instrucciones</h2>
            <p className="text-gray-700 mb-4">
              Estás en el entorno de Villa de Merlo. Tu mirada es tu herramienta más poderosa.
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700">
              <li>Sube fotos de tres "Tesoros de Identidad" del monte puntano</li>
              <li>Describe los colores reales que observaste</li>
              <li>Completa tu reflexión en la bitácora</li>
            </ol>
          </section>

          {/* Tesoros Upload */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-monte-cardón mb-4">📸 Mis Tesoros ({tesoros.length}/3)</h3>
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              {tesoros.map((url, i) => (
                <div key={i} className="relative">
                  <img src={url} alt={`Tesoro ${i + 1}`} className="w-full h-40 object-cover rounded-lg" />
                  <button
                    onClick={() => setTesoros(tesoros.filter((_, idx) => idx !== i))}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <label className="block">
              <input
                type="file"
                accept="image/*"
                onChange={handleTesoro}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-monte-cardón file:text-white hover:file:bg-monte-tierra"
              />
            </label>
          </section>

          {/* Reflexión */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-monte-cardón mb-4">📝 Reflexión en Bitácora</h3>
            <textarea
              value={reflexion}
              onChange={(e) => setReflexion(e.target.value)}
              placeholder="Describe los colores que viste, las líneas del horizonte, las sierras..."
              className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-monte-cardón focus:border-transparent"
            />
          </section>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="w-full bg-monte-cardón text-white font-bold py-4 rounded-lg hover:bg-monte-tierra transition"
          >
            ✅ Enviar Carta 1
          </button>
        </div>
      </main>
    </div>
  );
}
