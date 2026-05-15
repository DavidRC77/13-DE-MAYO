"use client";

import React, { useState, useEffect } from "react";
import { detectTextColorForImage } from "@/utils/luminance";

type ImageCarouselProps = {
  imagenes: string[] | undefined | null;
  nombre: string;
  edad?: string | null;
};

export default function ImageCarousel({
  imagenes,
  nombre,
  edad,
}: ImageCarouselProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [textColor, setTextColor] = useState<"dark" | "light">("dark");

  const images = imagenes && imagenes.length > 0 ? imagenes : ["data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23f0f0f0' width='400' height='400'/%3E%3Ccircle cx='200' cy='150' r='60' fill='%23d0d0d0'/%3E%3Cpath d='M100 300 Q200 250 300 300' fill='%23d0d0d0'/%3E%3Ctext x='200' y='370' text-anchor='middle' font-size='20' fill='%23999'%3ESin imagen%3C/text%3E%3C/svg%3E"];
  const currentImage = images[currentImageIndex];

  useEffect(() => {
    // Detectar color de texto para la imagen actual
    detectTextColorForImage(currentImage).then(setTextColor);
  }, [currentImage]);

  useEffect(() => {
    if (!isHovering || images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 2500); // Cambiar imagen cada 2.5 segundos

    return () => clearInterval(interval);
  }, [isHovering, images.length]);

  const handleMouseEnter = () => {
    if (images.length > 1) {
      setIsHovering(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setCurrentImageIndex(0);
  };

  return (
    <div
      className="relative w-full h-full rounded-xl overflow-hidden group bg-gray-200 border-2 border-transparent transition-all duration-300 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-300"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Imagen */}
      <img
        src={currentImage}
        alt={nombre}
        className="w-full h-full object-cover transition-opacity duration-300"
        onError={(e) => {
          // Si falla cargar la imagen, usar placeholder SVG
          (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23f0f0f0' width='400' height='400'/%3E%3Ccircle cx='200' cy='150' r='60' fill='%23d0d0d0'/%3E%3Cpath d='M100 300 Q200 250 300 300' fill='%23d0d0d0'/%3E%3Ctext x='200' y='370' text-anchor='middle' font-size='20' fill='%23999'%3EImagen no disponible%3C/text%3E%3C/svg%3E";
        }}
      />

      {/* Overlay con gradiente para mejorar legibilidad del texto */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />

      {/* Nombre y Edad - Tarjeta Semitransparente */}
      <div
        className={`absolute bottom-4 left-4 right-4 p-3 rounded-lg backdrop-blur-sm transition-all duration-300 ${
          textColor === "dark"
            ? "text-gray-900 bg-white/70 hover:bg-white/85"
            : "text-white bg-black/40 hover:bg-black/55"
        }`}
      >
        <h3 className="text-lg font-bold truncate">{nombre}</h3>
        {edad && <p className="text-sm opacity-90">{edad} años</p>}
      </div>

      {/* Indicadores de imágenes (puntos) */}
      {images.length > 1 && (
        <div className="absolute top-3 right-3 flex gap-1.5">
          {images.map((_, idx) => (
            <div
              key={idx}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentImageIndex
                  ? `${
                      textColor === "dark"
                        ? "bg-gray-900"
                        : "bg-white"
                    } w-6`
                  : `${
                      textColor === "dark"
                        ? "bg-gray-600"
                        : "bg-white/60"
                    }`
              }`}
            />
          ))}
        </div>
      )}

      {/* Indicador de carrusel activo */}
      {images.length > 1 && isHovering && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
          <p
            className={`text-sm font-medium ${
              textColor === "dark"
                ? "text-gray-900"
                : "text-white"
            } bg-black/30 px-2 py-1 rounded`}
          >
            {currentImageIndex + 1} / {images.length}
          </p>
        </div>
      )}
    </div>
  );
}
