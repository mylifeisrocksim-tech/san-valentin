"use client"
import { useState, useRef } from "react";

const frases = [
  "Desde que pude compartir tiempo contigo lo he disfrutado tanto 💖",
  "Desde reir juntos hasta hablar de cosas bonitas ✨",
  "Contigo todo tiene sentido 🌸",
  "Gracias por estar en mi vida 💕",
  "Siento una conexión unica contigo 💫",
  "No sabía que alguien podía significar tanto ❤️",
  "Me encanta coincidir contigo en tantas cosas y en cualquier momento 💌",
  "Cada dia eres mi persona favorita 💘",
  "Eres mi mundo, mi todo bb ☺️",
  "❤️ FELIZ SAN VALENTIN MI ALISON ❤️"

];

export default function Home() {
  const [index, setIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleClick = () => {
    setIndex((prev) => (prev + 1) % frases.length);

    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play();
    }
  };

  return (
    <div className="container" onClick={handleClick}>

      {/* Música */}
      <audio ref={audioRef} loop>
        <source src="/musica.mp3" type="audio/mp3" />
      </audio>

      {/* Corazones flotando */}
      <div className="hearts">
        {[...Array(25)].map((_, i) => (
          <span
            key={i}
            style={{
              left: Math.random() * 100 + "%",
              animationDuration: 8 + Math.random() * 12 + "s"
            }}
          >
            ❤️
          </span>
        ))}
      </div>

      {/* Imagen capi.png */}
      <img src="/capi.png" className="capi capi1" alt="imagen decorativa" />
      <img src="/capi.png" className="capi capi2" alt="imagen decorativa" />

      {/* Caja romántica */}
      <div className="glass">
        <h1>💘 Feliz San Valentín 💘</h1>
        <p key={index} className="mensaje">
          {frases[index]}
        </p>
        <small>(toca la pantalla ✨)</small>
      </div>

      <style jsx>{`
        .container {
          height: 100vh;
          background: linear-gradient(135deg, #ff9a9e, #fad0c4);
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
          position: relative;
          cursor: pointer;
        }

        /* Caja blur */
        .glass {
          backdrop-filter: blur(25px);
          background: rgba(255, 255, 255, 0.15);
          padding: 50px;
          border-radius: 25px;
          text-align: center;
          color: white;
          box-shadow: 0 20px 50px rgba(0,0,0,0.2);
          z-index: 10;
          animation: fadeIn 1s ease;
        }

        h1 {
          font-size: 2.2rem;
          margin-bottom: 20px;
        }

        .mensaje {
          font-size: 1.4rem;
          animation: aparecer 0.6s ease;
        }

        small {
          opacity: 0.7;
        }

        /* Corazones */
        .hearts span {
          position: absolute;
          top: 100%;
          font-size: 22px;
          animation: float linear infinite;
          opacity: 0.4;
          filter: blur(1px);
        }

        @keyframes float {
          from { transform: translateY(0); }
          to { transform: translateY(-120vh); }
        }

        /* Imagen capi */
        .capi {
          position: absolute;
          width: 150px;
          opacity: 0.8;
          animation: mover 6s infinite alternate ease-in-out;
        }

        .capi1 {
          bottom: 10%;
          left: 5%;
        }

        .capi2 {
          bottom: 5%;
          right: 5%;
        }

        @keyframes mover {
          from { transform: translateX(0px); }
          to { transform: translateX(40px); }
        }

        @keyframes aparecer {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
