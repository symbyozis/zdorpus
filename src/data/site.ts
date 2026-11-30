import clinic from './clinic.json';
export { clinic };
export const path = (slug = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + slug;
const digits = clinic.phone.replace(/\D/g, '');
export const tel = 'tel:+' + digits;
export const chat = (message: string) => 'https://wa.me/' + digits + '?text=' + encodeURIComponent(message);
export const routes = [
  ['', 'Главная'], ['services/', 'Услуги'], ['doctors/', 'Врачи'],
  ['call-doctor/', 'Врач на дом'], ['about/', 'О клинике'], ['contacts/', 'Контакты'], ['uzi/', 'УЗИ'],
  ['uzi/serdtsa/', 'УЗИ сердца'], ['analizy/', 'Лабораторные анализы']
] as const;
