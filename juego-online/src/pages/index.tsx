import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-monte-horizonte to-monte-arena">
      {/* Header */}
      <header className="bg-monte-cardón text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold">🎮 Desafío Monte Puntano</h1>
          <p className="text-lg mt-2">Juego educativo online - Villa de Merlo</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <section className="text-center mb-12">
            <h2 className="text-3xl font-bold text-monte-cardón mb-4">
              Bienvenido al Juego
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Explora, crea, danza y comparte tu visión de Villa de Merlo
            </p>
          </section>

          {/* Login/Register Buttons */}
          <section className="grid md:grid-cols-2 gap-6 mb-12">
            <Link
              href="/auth/login"
              className="bg-white border-2 border-monte-cardón text-monte-cardón font-bold py-4 px-6 rounded-lg text-center hover:bg-monte-cardón hover:text-white transition"
            >
              🔐 Iniciar Sesión
            </Link>
            <Link
              href="/auth/register"
              className="bg-monte-cardón text-white font-bold py-4 px-6 rounded-lg text-center hover:bg-monte-tierra transition"
            >
              ✍️ Registrarse
            </Link>
          </section>

          {/* Game Info */}
          <section className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h3 className="text-2xl font-bold text-monte-cardón mb-6">Las 5 Cartas de Desafío</h3>
            <div className="grid md:grid-cols-5 gap-4">
              {[
                { num: 1, title: 'Explorador Sensorial', icon: '👁️' },
                { num: 2, title: 'Auditor del Algoritmo', icon: '🔍' },
                { num: 3, title: 'Maestro Perspectiva', icon: '📐' },
                { num: 4, title: 'Traductor Movimiento', icon: '💃' },
                { num: 5, title: 'Guardián Raíz', icon: '🏆' },
              ].map((carta) => (
                <div key={carta.num} className="bg-monte-horizonte rounded-lg p-4 text-center">
                  <div className="text-4xl mb-2">{carta.icon}</div>
                  <h4 className="font-bold text-monte-cardón mb-1">Carta {carta.num}</h4>
                  <p className="text-sm text-gray-700">{carta.title}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Features */}
          <section className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-bold text-monte-cardón mb-6">Características</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-2xl mr-4">📸</span>
                <span className="text-gray-700">Sube fotos de tus "Tesoros de Identidad"</span>
              </li>
              <li className="flex items-start">
                <span className="text-2xl mr-4">🎨</span>
                <span className="text-gray-700">Dibuja con herramientas profesionales integradas</span>
              </li>
              <li className="flex items-start">
                <span className="text-2xl mr-4">🎬</span>
                <span className="text-gray-700">Sube videos de tu danza y presentación</span>
              </li>
              <li className="flex items-start">
                <span className="text-2xl mr-4">👥</span>
                <span className="text-gray-700">Colabora con tus compañeros y pares</span>
              </li>
              <li className="flex items-start">
                <span className="text-2xl mr-4">🏅</span>
                <span className="text-gray-700">Gana badges y demuestra tu progreso</span>
              </li>
            </ul>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-monte-cardón text-white text-center py-6 mt-12">
        <p>&copy; 2026 Desafío Monte Puntano - Villa de Merlo</p>
      </footer>
    </div>
  );
}
