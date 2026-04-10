// Converts an image URL to base64 JPEG with white background
export async function imageToBase64(src: string): Promise<{ base64: string; width: number; height: number } | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const maxDim = 150;
      let w = img.naturalWidth;
      let h = img.naturalHeight;
      if (w > maxDim || h > maxDim) {
        const ratio = w / h;
        if (w > h) { w = maxDim; h = maxDim / ratio; }
        else { h = maxDim; w = maxDim * ratio; }
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, w, h);
      try {
        resolve({
          base64: canvas.toDataURL('image/jpeg', 0.35),
          width: canvas.width,
          height: canvas.height,
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

// Map of field values to their image paths
export function getImagePath(field: string, value: string | undefined): string | null {
  if (!value) return null;

  const map: Record<string, Record<string, string>> = {
    treeType: {
      SAFE: '/imgs/00-TreeType/01-SafeTree/01_opt.webp',
      BEAR: '/imgs/00-TreeType/02-BearTrap/01_opt.webp',
      PERFORMANCE: '/imgs/00-TreeType/03-Performance/01_opt.webp',
      CLASSIC: '/imgs/00-TreeType/04-Classic/01_opt.webp',
    },
    saddleBuild: {
      'Full Leather': '/imgs/01-SaddleBuild/01-FullLeather_opt.webp',
      'Hybrid': '/imgs/01-SaddleBuild/02-Hybrid_opt.webp',
      'Full Neoprene': '/imgs/01-SaddleBuild/03-FullNeoprene_opt.webp',
    },
    skirtStyle: {
      'Square': '/imgs/03-SkirtStyle/01-square_opt.webp',
      '45°': '/imgs/03-SkirtStyle/02-45 degress_opt.webp',
      'Square Rounded': '/imgs/03-SkirtStyle/03-SquareRounded_opt.webp',
      'Rounded': '/imgs/03-SkirtStyle/04-Rounded_opt.webp',
      'Relief': '/imgs/03-SkirtStyle/05-Relief_opt.webp',
    },
    cantleStyle: {
      'Cheyenne Roll': '/imgs/04-CantleStyle/01-Cheyenne Roll_opt.webp',
      'Pencil Roll': '/imgs/04-CantleStyle/02-PencilRoll_opt.webp',
      'Silver Laced': '/imgs/04-CantleStyle/03-Silver lace_opt.webp',
    },
    fenderStyle: {
      '45°': '/imgs/05-FendersStyle/01-45Degrees_opt.webp',
      'Square': '/imgs/05-FendersStyle/02-Square_opt.webp',
      'Round': '/imgs/05-FendersStyle/03-Round_opt.webp',
    },
    jockeySeat: {
      'Round': '/imgs/06-JockeySeat/01-Round_opt.webp',
      'Rounded': '/imgs/06-JockeySeat/02-Rounded_opt.webp',
      'Square': '/imgs/06-JockeySeat/03-Square_opt.webp',
      '45°': '/imgs/06-JockeySeat/04-45Degrees_opt.webp',
    },
    seatStyle: {
      'Inlay': '/imgs/07-Seat Style/01-Inlay_opt.webp',
      'Hard': '/imgs/07-Seat Style/02-Hard_opt.webp',
      'Padded Smooth': '/imgs/07-Seat Style/03-padded smoth_opt.webp',
      'Stitched': '/imgs/07-Seat Style/04-stitched_opt.webp',
    },
    liningType: {
      'Suede': '/imgs/14-LiningType/01_suede_opt.webp',
      'Fleece': '/imgs/14-LiningType/02_Fleece_opt.webp',
    },
    backCinch: {
      'No Back Cinch': '/imgs/18-BackCinchOptions/01-No Back Cinch.webp',
      'Full Back Cinch': '/imgs/18-BackCinchOptions/03-Full Back Cinch_opt.webp',
    },
    backSkirt: {
      'Spinal Relief': '/imgs/20-BackSkirt/01 Spinal-Relief_opt.webp',
      'Regular': '/imgs/20-BackSkirt/02-Regular_opt.webp',
    },
    stirrups: {
      'Wood Chestnut': '/imgs/19-StirrupsOptions/02-Wood Chestnut_opt.webp',
      'Wood Latego': '/imgs/19-StirrupsOptions/03-Wood Latego_opt.webp',
      'Wood Black': '/imgs/19-StirrupsOptions/04-Wood Black_opt.webp',
      'Aluminium Black': '/imgs/19-StirrupsOptions/05-Aluminium Black_opt.webp',
      'Aluminium Chocolate': '/imgs/19-StirrupsOptions/06-Aluminium Chocolate_opt.webp',
    },
    buckstitching: {
      'Single Buckstitch': '/imgs/17-BuckStitchingStyle/01-Single Buckstich_opt.webp',
      'Double Buckstitch': '/imgs/17-BuckStitchingStyle/02-Double Buckstich_opt.webp',
      'X Buckstitch': '/imgs/17-BuckStitchingStyle/05-X Buckstich_opt.webp',
    },
    studs: {
      'Single Studs': '/imgs/17.2-Studs/01-Studs/01-SingleStuds_web.webp',
      'Double Studs': '/imgs/17.2-Studs/01-Studs/02-DoubleStuds_web.webp',
      'Single Buckstitching Studs': '/imgs/17.2-Studs/01-Studs/03-SingleBuckstitchingStuds_web.webp',
      'Double Buckstitching Studs': '/imgs/17.2-Studs/01-Studs/04-DoubleBuckstitchingStuds_web.webp',
    },
    studsColors: {
      'Copper': '/imgs/17.2-Studs/02-StudsColors/01-Copper_web.webp',
      'Silver': '/imgs/17.2-Studs/02-StudsColors/02-Silver_web.webp',
    },
  };

  return map[field]?.[value] ?? null;
}
