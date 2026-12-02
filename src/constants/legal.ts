/**
 * Контакт владельца сайта и приложения.
 *
 * Публикуются ФИО и email. Адрес для корреспонденции по решению
 * владельца не публикуется; формально 149-ФЗ просит также адрес
 * для юридически значимых сообщений.
 */
export const LEGAL = {
  ownerName: 'Смирнов Александр Сергеевич',
  ownerEmail: 'a-s-smirnoff@yandex.ru',
  siteUrl: 'https://lexi.casa',
  appUrl: 'https://app.lexi.casa',
  updatedAt: '01.12.2026',
};

export const isLegalConfigured =
  Boolean(LEGAL.ownerName) && LEGAL.ownerEmail.includes('@');
