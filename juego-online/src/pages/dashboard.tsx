import React, { useState } from 'react';
import Link from 'next/link';

export default function Dashboard() {
  const [userLevel, setUserLevel] = useState(1);

  const cartas = [
    {
      numero: 1,
      titulo: 'EL EXPLORADOR SENSORIAL',
      descripcion: 'Recolecta tesoros de identidad',
      emoji: '👁️',
      ruta: '/cartas/1-explorador',
      completada: true,
    },
    {
      numero: 2,
      titulo: 'EL AUDITOR DEL ALGORITMO',
      descripcion: 'Cuestiona las creaciones de IA',
      emoji: '🔍',
      ruta: '/cartas/2-auditor',
      completada: userLevel >= 2,
    },
    {
      numero: 3,
      titulo: 'MAESTRO DE LA PERSPECTIVA',
      descripcion: 'Dibuja con perspectiva atmosférica',
      emoji: '📐',
      ruta: '/cartas/3-perspectiva',
      completada: userLevel >= 3,
    },
    {
      numero: 4,
      titulo: 'TRADUCTOR DE MOVIMIENTO',
      descripcion: 'Crea una danza de tu arte',
      emoji: '💃',
      ruta: '/cartas/4-movimiento',
      completada: userLevel >= 4,
    },
    {
      numero: 5,
      titulo: 'GUARDIÁN DE LA RAÍZ',
      descripcion: 'Presenta tu obra a la comunidad',
      emoji: '🏆',
      ruta: '/cartas/5-guardian',
      completada: userLevel >= 5,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-monte-horizonte to-monte-arena">
      {/* Header */}
      <header className="bg-monte-cardón text-white shadow-lg">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">🎮 Mi Desafío</h1>
            <p className="text-lg">Nivel {userLevel} de 5</p>
          </div>
          <button className="bg-monte-tierra text-white font-bold px-6 py-2 rounded hover:bg-monte-arena transition">
            👤 Perfil
          </button>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white shadow">
        <div className="container mx-auto px-4 py-6">
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-monte-cardón h-4 rounded-full transition-all"
              style={{ width: `${(userLevel / 5) * 100}%` }}
            />
          </div>
          <p className="text-center mt-2 text-gray-600">Progreso: {Math.round((userLevel / 5) * 100)}%</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cartas.map((carta) => (
            <div
              key={carta.numero}
              className={`rounded-lg shadow-lg overflow-hidden transition transform hover:scale-105 ${
                carta.completada ? 'bg-white' : 'bg-gray-100 opacity-60'
              }`}
            >
              <div className="bg-gradient-to-r from-monte-cardón to-monte-tierra p-6 text-white">
                <div className="text-5xl mb-3">{carta.emoji}</div>
                <h3 className="text-xl font-bold mb-2">Carta {carta.numero}</h3>
                <p className="text-sm font-semibold">{carta.titulo}</p>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">{carta.descripcion}</p>
                {carta.completada ? (
                  <Link
                    href={carta.ruta}
                    className="block w-full bg-monte-cardón text-white font-bold py-3 text-center rounded hover:bg-monte-tierra transition"
                  >
                    Continuar →
                  </Link>
                ) : (
                  <button
                    disabled
                    className="w-full bg-gray-300 text-gray-500 font-bold py-3 rounded cursor-not-allowed"
                  >
                    🔒 Bloqueada
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Bitácora Digital */}
      <section className="bg-white shadow-lg mt-12">
        <div className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-monte-cardón mb-6">📔 Mi Bitácora Digital</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-monte-horizonte rounded-lg p-4 text-center">
              <div className="text-4xl mb-2">📸</div>
              <p className="font-bold">3 Fotos</p>
              <p className="text-sm text-gray-600">Tesoros subidos</p>
            </div>
            <div className="bg-monte-horizonte rounded-lg p-4 text-center">
              <div className="text-4xl mb-2">🎨</div>
              <p className="font-bold">1 Dibujo</p>
              <p className="text-sm text-gray-600">Obras creadas</p>
            </div>
            <div className="bg-monte-horizonte rounded-lg p-4 text-center">
              <div className="text-4xl mb-2">📝</div>
              <p className="font-bold">2 Reflexiones</p>
              <p className="text-sm text-gray-600">Apuntes guardados</p>
            </div>
            <div className="bg-monte-horizonte rounded-lg p-4 text-center">
              <div className="text-4xl mb-2">🏅</div>
              <p className="font-bold">1 Badge</p>
              <p className="text-sm text-gray-600">Logros obtenidos</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
