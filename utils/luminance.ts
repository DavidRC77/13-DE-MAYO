/**
 * Detecta la luminancia promedio de una imagen y retorna si es clara (true) u oscura (false)
 * Retorna true si el fondo es claro (texto oscuro), false si es oscuro (texto blanco)
 */
export async function detectImageLuminance(imageUrl: string): Promise<boolean> {
  return new Promise((resolve) => {
    try {
      const img = new Image();
      img.crossOrigin = "Anonymous";
      
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(true);
            return;
          }

          canvas.width = img.width;
          canvas.height = img.height;
          ctx.drawImage(img, 0, 0);

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imageData.data;

          let r = 0, g = 0, b = 0;
          for (let i = 0; i < data.length; i += 4) {
            r += data[i];
            g += data[i + 1];
            b += data[i + 2];
          }

          const pixelCount = data.length / 4;
          r = Math.floor(r / pixelCount);
          g = Math.floor(g / pixelCount);
          b = Math.floor(b / pixelCount);

          // Calcular luminancia usando fórmula estándar
          const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          
          // Si luminancia > 0.5, es claro (retornar true para texto oscuro)
          resolve(luminance > 0.5);
        } catch {
          resolve(true);
        }
      };

      img.onerror = () => {
        resolve(true);
      };

      img.src = imageUrl;
    } catch {
      resolve(true);
    }
  });
}

/**
 * Detecta múltiples imágenes y retorna el color predominante
 */
export async function detectTextColorForImage(imageUrl: string): Promise<"dark" | "light"> {
  const isLight = await detectImageLuminance(imageUrl);
  return isLight ? "dark" : "light";
}
