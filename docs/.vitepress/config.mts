import { defineConfig } from 'vitepress'

const repo = 'https://github.com/32-Enterprise/Worker'

export default defineConfig({
  lang: 'ru-RU',
  title: 'M32 Worker',
  description: 'Документация M32: продажа VPN-подписок для Remnawave. Бот в Telegram, кабинет и админка.',
  base: '/Worker-docs/',
  cleanUrls: true,
  lastUpdated: true,
  appearance: true,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/Worker-docs/logo.svg' }],
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'M32 Worker',
    nav: [
      { text: 'Начало', link: '/guide/' },
      { text: 'Настройка', link: '/setup/panel' },
      { text: 'Переезд', link: '/migrate/' },
      { text: 'Обслуживание', link: '/ops/update' },
      { text: 'Разработчикам', link: '/dev/architecture' },
    ],
    sidebar: [
      {
        text: 'Начало',
        items: [
          { text: 'Что такое M32', link: '/guide/' },
          { text: 'Установка', link: '/guide/install' },
          { text: 'Первый запуск', link: '/guide/first-run' },
        ],
      },
      {
        text: 'Настройка',
        items: [
          { text: 'Панель Remnawave', link: '/setup/panel' },
          { text: 'Тарифы и пробный период', link: '/setup/plans' },
          { text: 'Кассы', link: '/setup/payments' },
          { text: 'Автоплатёж', link: '/setup/recurring' },
          { text: 'Тексты и языки', link: '/setup/texts' },
          { text: 'Уведомления', link: '/setup/notify' },
          { text: 'Команда и права', link: '/setup/team' },
          { text: 'Рост и удержание', link: '/setup/growth' },
        ],
      },
      {
        text: 'Абоненты',
        items: [
          { text: 'Бот в Telegram', link: '/users/bot' },
          { text: 'Кабинет и Mini App', link: '/users/cabinet' },
        ],
      },
      {
        text: 'Переезд',
        items: [
          { text: 'Обзор', link: '/migrate/' },
          { text: 'Из панели Remnawave', link: '/migrate/panel' },
          { text: 'Из Bedolaga и remnashop', link: '/migrate/bots' },
        ],
      },
      {
        text: 'Обслуживание',
        items: [
          { text: 'Обновление', link: '/ops/update' },
          { text: 'Бэкап и восстановление', link: '/ops/backup' },
          { text: 'Команды worker', link: '/ops/cli' },
          { text: 'Коды ошибок', link: '/ops/errors' },
        ],
      },
      {
        text: 'Разработчикам',
        items: [
          { text: 'Архитектура', link: '/dev/architecture' },
          { text: 'Новая касса', link: '/dev/add-gateway' },
          { text: 'Выпуск релизов', link: '/dev/release' },
          { text: 'Безопасность', link: '/dev/security' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: repo },
      { icon: 'telegram', link: 'https://t.me/+ZUQKZrLu4F83NTYy' },
    ],
    editLink: {
      pattern: 'https://github.com/32-Enterprise/Worker-docs/edit/main/docs/:path',
      text: 'Поправить страницу',
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Поиск', buttonAriaLabel: 'Поиск' },
          modal: {
            noResultsText: 'Ничего не нашлось',
            resetButtonTitle: 'Сбросить',
            footer: { selectText: 'открыть', navigateText: 'выбрать', closeText: 'закрыть' },
          },
        },
      },
    },
    outline: { level: [2, 3], label: 'На странице' },
    docFooter: { prev: 'Назад', next: 'Дальше' },
    lastUpdated: { text: 'Обновлено' },
    returnToTopLabel: 'Наверх',
    sidebarMenuLabel: 'Разделы',
    darkModeSwitchLabel: 'Тема',
    lightModeSwitchTitle: 'Светлая тема',
    darkModeSwitchTitle: 'Тёмная тема',
    langMenuLabel: 'Язык',
    notFound: {
      title: 'Такой страницы нет',
      quote: 'Возможно, её переименовали. Поиск сверху найдёт нужное.',
      linkText: 'На главную',
    },
    footer: {
      message: 'MIT. Открытый код на GitHub.',
      copyright: '© 32-Enterprise',
    },
  },
})
