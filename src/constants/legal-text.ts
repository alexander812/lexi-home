import type { Locale } from './i18n';

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  list?: string[];
}

export interface LegalDocument {
  title: string;
  lead: string;
  sections: LegalSection[];
}

interface LegalDocuments {
  privacy: LegalDocument;
  terms: LegalDocument;
}

export const legalDocuments: Record<Locale, LegalDocuments> = {
  ru: {
    privacy: {
      title: 'Политика обработки персональных данных',
      lead: 'Как Lexi обрабатывает данные на сайте lexi.casa и в приложении.',
      sections: [
        {
          title: '1. Общие положения',
          paragraphs: [
            'Политика описывает, какие данные обрабатываются при использовании сайта lexi.casa и приложения Lexi, для чего они нужны и кому могут передаваться. Она подготовлена с учётом Федерального закона от 27.07.2006 № 152-ФЗ «О персональных данных».',
            'Оператор персональных данных — владелец сайта. Контакт для обращений публикуется на этой странице. Используя сайт и приложение, вы знакомитесь с этой Политикой. Там, где закон требует согласия, оно запрашивается отдельно.',
          ],
        },
        {
          title: '2. Какие данные обрабатываются на сайте',
          paragraphs: [
            'На лендинге нет форм регистрации, обратной связи, подписки и аналитических счётчиков. Сайт не устанавливает аналитические cookie и не передаёт события в сторонние системы аналитики.',
            'Выбранный язык интерфейса хранится локально в браузере (localStorage) и не позволяет идентифицировать человека. Хостинг может вести технические журналы с IP-адресом, датой и адресом запроса — это необходимо для работы и защиты сайта.',
            'Кнопки поддержки ведут в Telegram. Переписка в Telegram обрабатывается по правилам Telegram и настоящей Политике в части, относящейся к оператору.',
          ],
        },
        {
          title: '3. Данные в приложении',
          paragraphs: [
            'Приложение не требует создания аккаунта. Курсы, уроки, карточки, настройки и прогресс хранятся на устройстве пользователя. Резервную копию можно экспортировать и импортировать по желанию пользователя.',
            'Для перевода новых слов приложение обращается к стороннему сервису перевода и передаёт ему текст, который нужно перевести. В веб-версии проверка произношения может использовать распознавание речи браузера; в этом случае аудио может обрабатываться поставщиком браузера. В Android-приложении после загрузки модели распознавание работает офлайн.',
            'В приложении может использоваться аналитика для улучшения работы: идентификатор устройства и события использования. Текст карточек и введённые пользователем фразы в события аналитики не добавляются. Если аналитика в приложении отключена, этот раздел к ней не применяется.',
          ],
        },
        {
          title: '4. Цели и правовые основания',
          paragraphs: [
            'Данные обрабатываются, чтобы обеспечить работу сайта и приложения, сохранять прогресс, выполнять перевод и проверку произношения, отвечать на обращения в поддержку и защищать сервис от злоупотреблений.',
            'Правовые основания: согласие субъекта — для аналитики (если она включена), перевода, распознавания речи и обращений в поддержку; исполнение договора или законные интересы оператора — для работы сайта, безопасности и технических журналов. Специальные категории данных и биометрию для установления личности Lexi не обрабатывает.',
          ],
        },
        {
          title: '5. Кому передаются данные',
          paragraphs: [
            'Данные могут передаваться хостингу сайта, поставщикам перевода и распознавания речи, Telegram, поставщикам инфраструктуры и — если в приложении включена аналитика — сервису аналитики. Объём данных ограничен тем, что необходимо для соответствующей функции.',
            'Некоторые получатели находятся за пределами Российской Федерации: GitHub Pages — в США; Telegram — в ОАЭ; поставщики перевода могут находиться в США или ЕС. Если в приложении включена аналитика, страна и получатель указываются в настройках приложения и в этой Политике. Трансграничная передача осуществляется с соблюдением требований статьи 12 152-ФЗ; там, где требуется, оператор направляет отдельное уведомление в Роскомнадзор.',
          ],
        },
        {
          title: '6. Сроки хранения',
          paragraphs: [
            'Данные в приложении хранятся на устройстве до удаления пользователем, сброса данных или удаления приложения. Резервные копии хранятся там, куда их сохранил пользователь.',
            'Обращения в поддержку хранятся до завершения обращения и разумный срок после него. Технические журналы хостинга хранятся в сроки, установленные хостингом, и используются для безопасности и диагностики. Поставщики перевода, а при включённой аналитике — сервис аналитики, хранят данные по своим правилам; оператор не хранит тексты перевода на своих серверах.',
          ],
        },
        {
          title: '7. Права пользователя',
          paragraphs: [
            'Вы вправе запросить доступ к своим данным, их уточнение, блокирование или удаление, отозвать согласие и направить жалобу в Роскомнадзор. Для этого используйте контакт, указанный на этой странице.',
            'Оператор отвечает на обращения в сроки, установленные 152-ФЗ. После отзыва согласия обработка прекращается, а данные уничтожаются, если нет другого законного основания для их хранения.',
          ],
        },
        {
          title: '8. Cookie и локальное хранилище',
          paragraphs: [
            'Лендинг не использует аналитические или рекламные cookie. Для выбора языка используется localStorage; это функциональная настройка, которая не позволяет идентифицировать человека.',
            'В приложении данные также хранятся локально. Сторонние сервисы, на которые ведут ссылки (например, Telegram), могут устанавливать свои cookie и обрабатывать данные по собственным правилам.',
          ],
        },
        {
          title: '9. Безопасность',
          paragraphs: [
            'Оператор принимает правовые, организационные и технические меры для защиты данных: ограничение доступа, HTTPS, резервное копирование и контроль обновлений. При этом ни один способ передачи и хранения данных не гарантирует абсолютную безопасность.',
          ],
        },
        {
          title: '10. Дети',
          paragraphs: [
            'Сервис не предназначен для целенаправленного сбора данных детей. Если ребёнок пользуется приложением, согласие на обработку его данных в необходимой части даёт законный представитель. Для вопросов о данных детей используйте контакт ниже.',
          ],
        },
        {
          title: '11. Изменения',
          paragraphs: [
            'Политика может обновляться. Актуальная версия всегда доступна на этой странице; дата обновления указана внизу. При существенных изменениях оператор может дополнительно сообщить о них на сайте или в приложении.',
          ],
        },
      ],
    },
    terms: {
      title: 'Условия использования',
      lead: 'Правила использования сайта lexi.casa и приложения Lexi.',
      sections: [
        {
          title: '1. Общие положения',
          paragraphs: [
            'Сайт и приложение Lexi предоставляются бесплатно для личного изучения иностранных слов и выражений. Используя сайт или приложение, вы соглашаетесь с этими Условиями и Политикой обработки персональных данных.',
            'Если вы не согласны с Условиями, прекратите использование сайта и приложения.',
          ],
        },
        {
          title: '2. Лицензия',
          paragraphs: [
            'Оператор предоставляет вам простую (неисключительную) лицензию на использование приложения и его функций в личных некоммерческих целях. Вы не вправе перепродавать, распространять или предоставлять доступ к приложению третьим лицам как к своему продукту.',
          ],
        },
        {
          title: '3. Функции и ограничения',
          paragraphs: [
            'Приложение предоставляется «как есть». Перевод, распознавание речи и проверка произношения могут содержать ошибки и зависят от сторонних сервисов, браузера, устройства и качества связи.',
            'Lexi не гарантирует достижение конкретного уровня языка или результата обучения. Материалы носят образовательный характер и не заменяют занятия с преподавателем.',
          ],
        },
        {
          title: '4. Пользовательский контент',
          paragraphs: [
            'Вы можете создавать свои курсы, уроки, задания, карточки и тексты. Вы отвечаете за то, что такой контент не нарушает закон и права третьих лиц. Не загружайте и не вводите данные, которые не вправе использовать.',
          ],
        },
        {
          title: '5. Запрещённые действия',
          list: [
            'вмешиваться в работу сайта и приложения, обходить ограничения доступа и защиты;',
            'декомпилировать, модифицировать или распространять приложение без разрешения;',
            'использовать сервис для незаконных действий, спама, вредоносного кода или нарушения прав других лиц;',
            'выдавать Lexi за свой продукт или использовать его название и материалы без разрешения.',
          ],
        },
        {
          title: '6. Интеллектуальная собственность',
          paragraphs: [
            'Название Lexi, логотип, дизайн, тексты, видео и программный код принадлежат оператору или используются на законных основаниях. Условия не передают вам исключительные права на эти объекты.',
          ],
        },
        {
          title: '7. Сторонние сервисы',
          paragraphs: [
            'Приложение может использовать сторонние сервисы перевода, распознавания речи, аналитики и поддержки. Их работа регулируется собственными условиями и политиками. Оператор не отвечает за действия таких сервисов, но принимает разумные меры при их выборе.',
          ],
        },
        {
          title: '8. Ответственность',
          paragraphs: [
            'Оператор отвечает за работу сервиса в пределах, установленных законом. Он не возмещает косвенные убытки и упущенную выгоду, возникшие из-за использования или невозможности использования приложения. Права потребителя, предусмотренные законом, этими Условиями не ограничиваются.',
          ],
        },
        {
          title: '9. Изменения',
          paragraphs: [
            'Условия могут обновляться. Новая версия публикуется на этой странице; дата обновления указана внизу. Продолжение использования после изменений означает согласие с новой редакцией.',
          ],
        },
      ],
    },
  },
  en: {
    privacy: {
      title: 'Privacy policy',
      lead: 'How Lexi processes data on lexi.casa and in the app.',
      sections: [
        {
          title: '1. General',
          paragraphs: [
            'This policy explains what data is processed when you use the lexi.casa website and the Lexi app, why it is needed and who it may be shared with. It is prepared with regard to Russian Federal Law No. 152-FZ “On Personal Data”.',
            'The data controller is the owner of the site. The contact for requests is published on this page. By using the site and the app you acknowledge this policy. Where the law requires consent, it is requested separately.',
          ],
        },
        {
          title: '2. Data processed on the site',
          paragraphs: [
            'The landing page has no sign-up, contact, subscription or analytics forms. The site does not set analytics cookies and does not send events to third-party analytics systems.',
            'Your interface language is stored locally in your browser (localStorage) and does not identify you. The hosting provider may keep technical logs with your IP address, date and request URL for operation and security purposes.',
            'Support buttons lead to Telegram. Communication in Telegram is governed by Telegram’s rules and by this policy to the extent it relates to the controller.',
          ],
        },
        {
          title: '3. Data in the app',
          paragraphs: [
            'The app does not require an account. Courses, lessons, cards, settings and progress are stored on your device. You can export and import a backup at your discretion.',
            'To translate new words the app contacts a third-party translation service and sends the text to be translated. In the web version pronunciation checks may use browser speech recognition; in that case audio may be processed by the browser vendor. In the Android app speech recognition works offline after the model is downloaded.',
            'The app may use analytics to improve its operation: a device identifier and usage events. Card text and phrases entered by the user are not added to analytics events. If analytics is disabled in the app, this section does not apply to it.',
          ],
        },
        {
          title: '4. Purposes and legal bases',
          paragraphs: [
            'Data is processed to operate the site and app, save progress, provide translation and pronunciation checks, respond to support requests and protect the service from abuse.',
            'Legal bases: consent — for analytics (if enabled), translation, speech recognition and support requests; performance of a contract or the controller’s legitimate interests — for site operation, security and technical logs. Lexi does not process special categories of data or biometrics for identification.',
          ],
        },
        {
          title: '5. Recipients',
          paragraphs: [
            'Data may be shared with the site hosting provider, translation and speech recognition providers, Telegram, infrastructure providers and — if analytics is enabled in the app — the analytics service. The scope is limited to what is needed for the relevant function.',
            'Some recipients are outside Russia: GitHub Pages is in the USA; Telegram is in the UAE; translation providers may be in the USA or the EU. If analytics is enabled in the app, the country and recipient are stated in the app settings and in this policy. Cross-border transfer is carried out in compliance with Article 12 of Law No. 152-FZ; where required, the controller files a separate notice with Roskomnadzor.',
          ],
        },
        {
          title: '6. Retention',
          paragraphs: [
            'App data is stored on your device until you delete it, reset the data or uninstall the app. Backups are stored wherever you choose to save them.',
            'Support requests are kept until the request is resolved and for a reasonable period afterwards. Hosting logs are kept according to the hosting provider’s rules and used for security and diagnostics. Translation providers, and if analytics is enabled the analytics service, retain data under their own policies; the controller does not store translation texts on its servers.',
          ],
        },
        {
          title: '7. Your rights',
          paragraphs: [
            'You may request access to your data, correct, block or delete it, withdraw consent and lodge a complaint with Roskomnadzor. Use the contact published on this page.',
            'The controller responds within the periods set by Law No. 152-FZ. After consent is withdrawn, processing stops and data is destroyed unless another lawful basis applies.',
          ],
        },
        {
          title: '8. Cookies and local storage',
          paragraphs: [
            'The landing page does not use analytics or advertising cookies. Language selection uses localStorage; it is a functional setting that does not identify you.',
            'App data is also stored locally. Third-party services linked from the site (for example, Telegram) may set their own cookies and process data under their own rules.',
          ],
        },
        {
          title: '9. Security',
          paragraphs: [
            'The controller takes legal, organisational and technical measures to protect data: access control, HTTPS, backups and update control. However, no method of transmission or storage guarantees absolute security.',
          ],
        },
        {
          title: '10. Children',
          paragraphs: [
            'The service is not intended for targeted collection of children’s data. If a child uses the app, their legal representative gives consent to the necessary processing. Use the contact below for questions about children’s data.',
          ],
        },
        {
          title: '11. Changes',
          paragraphs: [
            'This policy may be updated. The current version is always available on this page; the update date is shown below. The controller may additionally announce material changes on the site or in the app.',
          ],
        },
      ],
    },
    terms: {
      title: 'Terms of use',
      lead: 'Rules for using the lexi.casa website and the Lexi app.',
      sections: [
        {
          title: '1. General',
          paragraphs: [
            'The Lexi website and app are provided free of charge for personal language learning. By using the site or the app you agree to these Terms and to the Privacy Policy.',
            'If you do not agree to the Terms, stop using the site and the app.',
          ],
        },
        {
          title: '2. Licence',
          paragraphs: [
            'The controller grants you a simple (non-exclusive) licence to use the app and its features for personal, non-commercial purposes. You may not resell, distribute or provide access to the app to third parties as your own product.',
          ],
        },
        {
          title: '3. Features and limitations',
          paragraphs: [
            'The app is provided “as is”. Translation, speech recognition and pronunciation checks may contain errors and depend on third-party services, the browser, the device and connection quality.',
            'Lexi does not guarantee a particular language level or learning outcome. The materials are educational and do not replace lessons with a teacher.',
          ],
        },
        {
          title: '4. User content',
          paragraphs: [
            'You may create your own courses, lessons, tasks, cards and texts. You are responsible for ensuring that such content does not violate the law or third-party rights. Do not upload or enter data you are not entitled to use.',
          ],
        },
        {
          title: '5. Prohibited actions',
          list: [
            'interfering with the site or app, bypassing access restrictions or protection;',
            'decompiling, modifying or distributing the app without permission;',
            'using the service for unlawful actions, spam, malware or violation of others’ rights;',
            'presenting Lexi as your own product or using its name and materials without permission.',
          ],
        },
        {
          title: '6. Intellectual property',
          paragraphs: [
            'The Lexi name, logo, design, texts, videos and software code belong to the controller or are used lawfully. These Terms do not transfer any exclusive rights to you.',
          ],
        },
        {
          title: '7. Third-party services',
          paragraphs: [
            'The app may use third-party translation, speech recognition, analytics and support services. Their operation is governed by their own terms and policies. The controller is not responsible for their actions but takes reasonable care in selecting them.',
          ],
        },
        {
          title: '8. Liability',
          paragraphs: [
            'The controller is liable for the service within the limits established by law. It does not compensate indirect losses or lost profits arising from use or inability to use the app. Consumer rights provided by law are not limited by these Terms.',
          ],
        },
        {
          title: '9. Changes',
          paragraphs: [
            'These Terms may be updated. The new version is published on this page; the update date is shown below. Continued use after changes constitutes acceptance of the new version.',
          ],
        },
      ],
    },
  },
};
