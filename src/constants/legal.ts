/**
 * Реквизиты владельца сайта и приложения.
 *
 * TODO: заменить значения-заглушки на реальные данные физлица:
 * ФИО, адрес для корреспонденции и email. Публиковать домашний
 * адрес не обязательно — достаточно адреса, по которому можно
 * получить юридически значимую корреспонденцию.
 * Пока хотя бы одно поле не заполнено, юридические страницы
 * собираются с noindex и пометкой «черновик».
 */
export const LEGAL = {
  ownerName: '',
  ownerAddress: '',
  ownerEmail: 'a-s-smirnoff@yandex.ru',
  ownerInn: '',
  siteUrl: 'https://lexi.casa',
  appUrl: 'https://app.lexi.casa',
  updatedAt: '30.11.2026',
};

const isPlaceholder = (value: string): boolean => value.startsWith('Укажите') || value.trim() === '';

export const isLegalConfigured =
  !isPlaceholder(LEGAL.ownerName) && !isPlaceholder(LEGAL.ownerAddress) && LEGAL.ownerEmail.includes('@');
