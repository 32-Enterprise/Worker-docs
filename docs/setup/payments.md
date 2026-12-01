---
title: "Кассы"
description: "32 кассы M32 Worker, их ключи, адрес уведомлений, общие настройки и ручное подтверждение платежей."
---

# Кассы

Абонент платит на баланс через кассу, покупка идёт с баланса. Касса зачисляет деньги только после подтверждённого
уведомления, повторное уведомление ничего не удваивает.

## Как включить кассу

Все кассы выключены по умолчанию. Раздел «Кассы» видит только владелец.

1. Откройте карточку кассы, блок «Настройки кассы и ключи», и заполните ключи из кабинета кассы.
2. Подтвердите каждое изменение кнопкой «Да» в Telegram: ключи и всё, что ведёт деньги, меняются только так.
3. В кабинете кассы укажите адрес уведомлений `https://bot.example.com/pay/<касса>`, например
   `https://bot.example.com/pay/yookassa`.
4. Нажмите «Включить». Пока ключи не заполнены, кнопка недоступна, рядом подсказка «Сначала заполните ключи».

В карточке кассы видно её состояние, заполнены ли ключи, последний оплаченный платёж и сколько платежей ждут оплаты.

::: tip
Секретные ключи хранятся в базе зашифрованными и в админке видны только как последние 4 символа.
:::

## Общие настройки каждой кассы

| Настройка | Что значит |
|---|---|
| `<касса>.enabled` | показывать ли кассу абонентам |
| `<касса>.title` | название кассы для абонента |
| `<касса>.sort` | порядок в списке касс, меньше значит выше |
| `<касса>.min` | минимальная сумма пополнения в копейках, 0 без предела |
| `<касса>.max` | максимальная сумма пополнения в копейках, 0 без предела |
| `<касса>.return_url` | у большинства касс: куда вернуть абонента после оплаты, `{payment}` заменится номером платежа. Пусто: обратно в бота |

Название и порядок меняются сразу, остальное через «Да» владельца.

## Общие настройки оплаты

Раздел «Настройки», группа `pay`.

| Настройка | Что значит | По умолчанию |
|---|---|---|
| `pay.presets` | готовые суммы пополнения в рублях через запятую | `100,250,500,1000` |
| `pay.pending_hours` | через сколько часов неоплаченный платёж считается истёкшим | 24 |
| `stars.rate` | сколько копеек стоит одна звезда Telegram | 150 |
| `stars.subscription` | автоплатёж звёздами раз в 30 дней | выключено |

Кроме готовых сумм абонент может ввести свою («✏️ Своя сумма»).

## Список касс

| Касса | Что принимает | Ключи |
|---|---|---|
| Ручной перевод (`manual`) | перевод по реквизитам, админ подтверждает | `manual.details` |
| Telegram Stars (`stars`) | звёзды, автоплатёж | `stars.rate` |
| ЮKassa (`yookassa`) | карты, СБП, автоплатёж | `yookassa.shop_id`, `yookassa.secret_key` |
| CryptoBot (`cryptobot`) | крипта в Telegram | `cryptobot.token`, `cryptobot.assets` |
| Platega (`platega`) | СБП, карты | `platega.merchant_id`, `platega.secret`, `platega.method` |
| Heleket (`heleket`) | крипта, счёт в рублях | `heleket.merchant`, `heleket.api_key` |
| ЮMoney (`yoomoney`) | кошелёк ЮMoney, карты | `yoomoney.wallet`, `yoomoney.notification_secret`, `yoomoney.token` |
| FreeKassa (`freekassa`) | карты, СБП, кошельки | `freekassa.shop_id`, `freekassa.secret1`, `freekassa.secret2`, `freekassa.api_key` |
| WATA (`wata`) | карты, СБП | `wata.token` |
| Cryptomus (`cryptomus`) | крипта, счёт в рублях | `cryptomus.merchant_id`, `cryptomus.api_key` |
| Robokassa (`robokassa`) | карты, СБП | `robokassa.login`, `robokassa.password1`, `robokassa.password2`, `robokassa.hash` |
| Lava (`lava`) | карты, СБП | `lava.shop_id`, `lava.secret_key`, `lava.hook_key` |
| CloudPayments (`cloudpayments`) | карты, автоплатёж | `cloudpayments.public_id`, `cloudpayments.api_secret` |
| PayPalych (`paypalych`) | карты, СБП | `paypalych.token`, `paypalych.shop_id` |
| Tribute (`tribute`) | донат через Telegram | `tribute.api_key`, `tribute.link` |
| MulenPay (`mulenpay`) | карты, СБП | `mulenpay.api_key`, `mulenpay.shop_id`, `mulenpay.secret_key` |
| Antilopay (`antilopay`) | СБП, карты, SberPay | `antilopay.project_id`, `antilopay.secret_id`, `antilopay.private_key`, `antilopay.public_key` |
| SeverPay (`severpay`) | карты, СБП | `severpay.mid`, `severpay.token` |
| RollyPay (`rollypay`) | СБП, карты | `rollypay.api_key`, `rollypay.signing_secret` |
| AuraPay (`aurapay`) | СБП, карты | `aurapay.api_key`, `aurapay.shop_id`, `aurapay.secret_key` |
| CisPay (`cispay`) | карты, СБП | `cispay.shop_id`, `cispay.api_key` |
| Kassa AI (`kassaai`) | СБП, карты, SberPay | `kassaai.shop_id`, `kassaai.api_key`, `kassaai.secret2`, `kassaai.server_ip` |
| RioPay (`riopay`) | карты, СБП | `riopay.api_token`, `riopay.webhook_secret` |
| PayPear (`paypear`) | СБП, карты, SberPay, T-Pay | `paypear.shop_id`, `paypear.secret_key` |
| Overpay (`overpay`) | карты, СБП | `overpay.username`, `overpay.password`, `overpay.project_id`, сертификат по желанию |
| Это платежи (`etoplatezhi`) | карты, СБП | `etoplatezhi.project_id`, `etoplatezhi.secret_key` |
| Jupiter (`jupiter`) | СБП | `jupiter.token`, `jupiter.secret` |
| TabPay (`tabpay`) | карты, СБП | `tabpay.api_key`, `tabpay.webhook_secret` |
| ParityPay (`paritypay`) | СБП, карты | `paritypay.shop_id`, `paritypay.secret_key`, `paritypay.callback_secret` |
| Donut (`donut`) | карты, СБП | `donut.token`, `donut.secret`, `donut.phone` |
| Т-Банк (`tbank`) | карты, СБП, T-Pay, автоплатёж | `tbank.terminal_key`, `tbank.password` |
| Stripe (`stripe`) | зарубежные карты | `stripe.secret_key`, `stripe.webhook_secret`, `stripe.currency`, `stripe.rate` |

Имя в скобках подставляется в адрес уведомлений `/pay/<касса>` и в ключи настроек. Подробное описание каждого ключа
видно в админке рядом с полем.

## Особенности касс

::: details Что указать в кабинете кассы
- **CloudPayments**: адрес `https://bot.example.com/pay/cloudpayments` для уведомлений Pay, Fail и Refund.
- **PayPalych**: Result URL `https://bot.example.com/pay/paypalych`.
- **Stripe**: endpoint `https://bot.example.com/pay/stripe` в Developers, Webhooks. Секрет вебхука (`whsec_...`) впишите в `stripe.webhook_secret`.
- **Tribute**: вебхук `https://bot.example.com/pay/tribute`. Абонент получает ссылку на донат из `tribute.link`.
- **Robokassa**: алгоритм подписи в `robokassa.hash` должен совпадать с кабинетом: md5, sha1, sha256, sha384 или sha512.
- **Т-Банк, Lava, AuraPay, PayPear, ParityPay, Donut, Jupiter, Это платежи**: адрес уведомлений можно задать
  настройкой `<касса>.hook_url`. Пусто: Worker подставит адрес сам.
:::

::: details Ответ кассе
Часть касс ждёт в ответе на уведомление своё слово: FreeKassa и Kassa AI `YES`, Robokassa `OK<номер>`, Т-Банк `OK`,
CloudPayments `{"code":0}`, SeverPay `{"status":true}`, Jupiter `{"status":"ok"}`. Worker отвечает этим словом сам,
настраивать ничего не нужно.
:::

::: details Особые ключи
- **Stars**: `stars.rate` задаёт цену звезды в копейках. Оплата приходит через бота, адрес уведомлений не нужен.
- **Stripe**: курс `stripe.rate` задаёт владелец (сколько копеек стоит единица валюты, например 9500 значит 95 ₽ за 1 доллар).
  Без курса касса абоненту не видна. Валюта в `stripe.currency`, по умолчанию `usd`.
- **Tribute**: сумму абонент вводит сам, платёж находится по Telegram ID и сумме.
- **Kassa AI**: `kassaai.server_ip` это внешний IP сервера Worker, касса требует IP плательщика.
- **Donut**: касса требует телефон плательщика, он берётся один из `donut.phone`.
- **ЮMoney**: токен API с правом operation-history (`yoomoney.token`) нужен, чтобы наверстать потерянное уведомление.
- **FreeKassa**: `freekassa.api_key` нужен для сверки статуса потерянных платежей.
- **Overpay**: клиентский сертификат и ключ в PEM (`overpay.client_cert_pem`, `overpay.client_key_pem`) по желанию.
  P12 переведите в PEM через openssl.
- **CryptoBot**: монеты для оплаты в `cryptobot.assets`, по умолчанию `USDT,TON`.
:::

::: warning Тестовые режимы
CloudPayments: тестовые платежи не зачисляются, пока не включена `cloudpayments.test`. Robokassa: `robokassa.test`
и тестовые пароли включайте только на тестовом стенде. На боевом сервере тестовый режим позволяет оплатить бесплатно.
:::

## Ручной перевод

Касса `manual` показывает абоненту реквизиты из `manual.details`: куда переводить и что написать в комментарии.
Когда перевод пришёл, админ с правом «Деньги и дни, ручные платежи» открывает «Платежи», фильтр «ручное зачисление»,
и нажимает «Подтвердить» у ждущего платежа.

## Платежи и возвраты

Раздел «Платежи»: фильтры по статусу (ожидает, оплачен, истёк, возвращён, ошибка), кассе и датам.

- Платёж звёздами владелец может вернуть кнопкой «Вернуть».
- Полный возврат, пришедший от кассы, отменяет зачисление. Частичный возврат автоматически не разбирается: его админ
  разбирает в кабинете кассы.
- Если касса прислала другую сумму, абонент получает сообщение, что платёж ждёт проверки.
- Неоплаченный счёт через `pay.pending_hours` часов истекает, абонент получает сообщение.

Для команды `/paysupport` у бота есть ответ «Платежи и возврат», его текст меняется в разделе «Тексты».

## Своя касса

Новая касса добавляется одной папкой в коде: [Новая касса](/dev/add-gateway).
