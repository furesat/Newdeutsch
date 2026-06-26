// Profil avatarını küçültüp data URL'e çevirir. Büyük fotoğrafların Dexie +
// Supabase yedeğini şişirmemesi için kare kırpar, en fazla `max` piksele indirir
// ve JPEG olarak sıkıştırır.
// URL.createObjectURL kullanılır; FileReader.readAsDataURL'in aksine dosyayı
// belleğe base64 olarak almaz ve ana iş parçacığını bloke etmez.
export async function fileToAvatarDataUrl(file: File, max = 256, quality = 0.82): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Görsel yüklenemedi'));
      el.src = objectUrl;
    });

    const side = Math.min(img.naturalWidth, img.naturalHeight) || max;
    const target = Math.min(max, side);
    const canvas = document.createElement('canvas');
    canvas.width = target;
    canvas.height = target;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      // Canvas yoksa FileReader ile ham data URL olarak geri dön.
      return await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error ?? new Error('Dosya okunamadı'));
        reader.readAsDataURL(file);
      });
    }
    const sx = (img.naturalWidth - side) / 2;
    const sy = (img.naturalHeight - side) / 2;
    ctx.drawImage(img, sx, sy, side, side, 0, 0, target, target);
    return canvas.toDataURL('image/jpeg', quality);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
