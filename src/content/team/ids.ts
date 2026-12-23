// Personel modülünün kimliği. İçerikten ayrı dosya: herkesin indirdiği kod personel derslerini çekmesin.
export const isTeamModuleId = (id: string): boolean => /^(en-|es-|de-)?eder-m\d{2}/.test(id);
