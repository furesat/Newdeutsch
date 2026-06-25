// ⭐ A1 Bitirme — Can-Do öz değerlendirmesi (Modül 14 kaynaklı).
export interface CanDoItem {
  id: string;
  label: string;
  moduleRef: string; // ilgili modül(ler)
}

export const CAN_DO: CanDoItem[] = [
  { id: 'cd1', label: 'Selamlaşıp kendimi tanıtabilirim, kişisel bilgi verebilirim.', moduleRef: 'M1–2' },
  { id: 'cd2', label: 'Ailemi ve insanları tarif edebilirim.', moduleRef: 'M3' },
  { id: 'cd3', label: 'Saati söyleyip günlük rutinimi anlatabilirim.', moduleRef: 'M4' },
  { id: 'cd4', label: 'Restoranda sipariş verip hesap isteyebilirim.', moduleRef: 'M5' },
  { id: 'cd5', label: 'Markette/mağazada alışveriş yapıp ödeyebilirim.', moduleRef: 'M6' },
  { id: 'cd6', label: 'Evimi/odamı tarif edip kira hakkında konuşabilirim.', moduleRef: 'M7' },
  { id: 'cd7', label: 'Şehirde yön sorup tarif edebilir, ulaşımı kullanabilirim.', moduleRef: 'M8' },
  { id: 'cd8', label: 'Hobilerimi anlatıp birini davet edebilirim.', moduleRef: 'M9' },
  { id: 'cd9', label: '"Avusturya\'da okumak istiyorum" diyebilir, işimi anlatabilirim.', moduleRef: 'M10' },
  { id: 'cd10', label: 'Neremin ağrıdığını söyleyip doktordan randevu alabilirim.', moduleRef: 'M11' },
  { id: 'cd11', label: 'Hava durumunu anlatıp havaya göre giyinebilirim.', moduleRef: 'M12' },
  { id: 'cd12', label: "Geçmiş bir geziyi Perfekt'le anlatabilirim.", moduleRef: 'M13' },
  { id: 'cd13', label: 'A1 sınavının dört bölümünü prova ettim.', moduleRef: 'M14' },
];
