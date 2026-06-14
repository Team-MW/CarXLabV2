// Client-side image processor

const loadImage = (src: string): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
};

export async function processCarImage(
  file: File,
  onProgress?: (progress: number) => void
): Promise<Blob> {
  if (typeof window === "undefined") {
    throw new Error("processCarImage can only be run in the browser.");
  }

  // 1. Dynamic import of background removal to prevent Next.js SSR build issues
  const { removeBackground } = await import("@imgly/background-removal");

  // 2. Remove background
  const transparentBlob = await removeBackground(file, {
    progress: (key: string, current: number, total: number) => {
      if (onProgress && total > 0) {
        const pct = Math.round((current / total) * 100);
        onProgress(pct);
      }
    },
    model: "isnet_quint8", // Quantized 8-bit model for 2x faster download and execution
  });

  // 3. Load both transparent car image and the garage background
  const carUrl = URL.createObjectURL(transparentBlob);
  
  try {
    const [carImg, bgImg] = await Promise.all([
      loadImage(carUrl),
      loadImage("/Carxlab.png")
    ]);

    // 4. Initialize Canvas
    const canvas = document.createElement("canvas");
    canvas.width = bgImg.width;
    canvas.height = bgImg.height;
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      throw new Error("Could not get 2D context from canvas");
    }

    // 5. Draw background garage
    ctx.drawImage(bgImg, 0, 0);

    // 6. Calculate dimensions & positioning for the car
    // Car should be 65% of garage background width
    const carWidth = bgImg.width * 0.65;
    const scale = carWidth / carImg.width;
    const carHeight = carImg.height * scale;

    // Centered horizontally
    const carX = (bgImg.width - carWidth) / 2;
    // Positioned vertically at 94% of the bottom
    const carY = (bgImg.height * 0.94) - carHeight;

    // 7. Configure realistic drop shadow under the car wheels
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
    ctx.shadowBlur = 40;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 15;

    // 8. Draw car (with shadow applied to transparent boundary)
    ctx.drawImage(carImg, carX, carY, carWidth, carHeight);
    ctx.restore();

    // 9. Export final image as JPEG with 90% quality
    return new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error("Canvas toBlob returned null"));
          }
        },
        "image/jpeg",
        0.9
      );
    });
  } finally {
    // Clean up object URL
    URL.revokeObjectURL(carUrl);
  }
}
