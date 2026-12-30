# Политика конфиденциальности Spectrum Education

[English version](#spectrum-education-privacy-policy)

Дата вступления в силу — 3 декабря 2026 г. Издатель — **mrsemkaz (Semka Z)**. Политика распространяется на Spectrum Education 2.5.0 для Windows (Microsoft Store и отдельный установщик) и переносную версию Spectrum Portable.

## Данные в приложении

Spectrum работает локально и не требует аккаунта. Издатель не получает автоматически имя пользователя, учебный прогресс, ответы или настройки. В приложении нет аналитики издателя, рекламы, трекеров, облачной синхронизации и отправки отчётов о сбоях издателю.

- При первом запуске приложение просит указать имя для обращения. Можно использовать вымышленное имя или псевдоним. Имя отображается в интерфейсе. Оно сохраняется вместе со сведениями об открытых и пройденных уроках, статусами, баллами, датами и настройками, чтобы продолжить обучение после закрытия.
- Ответы и значения, введённые в учебные калькуляторы, обрабатываются на устройстве для проверки или расчёта. В истории сохраняются результаты заданий, а тексты ответов и значения калькуляторов в историю не записываются. Можно использовать условные данные.
- В разделе «Режимы» локально сохраняются пройденные вопросы, вопросы на повторение и число попыток в «Фактории», выбранный режим и рекорды «Числового истребителя», а также номер кроссворда и введённые в клетки буквы для каждого языка.
- В версии для Windows прогресс хранится в файле progress.json и локальном хранилище WebView2. Язык сохраняется отдельно в language.txt. Данные находятся в профиле Windows, обычно в %APPDATA%/Spectrum. Windows может перенаправить хранилище для версии MSIX. Доступ регулируется средствами профиля Windows. Spectrum не добавляет отдельное шифрование к файлу прогресса.
- В переносной версии Spectrum локальный процесс открывает учебные материалы в браузере по адресу http://127.0.0.1:43821/ на этом компьютере. Браузер сохраняет прогресс и язык в своём профиле. Удаление данных этого сайта стирает их. Приватный режим может очистить их при закрытии окна.

## Интернет и сторонние компоненты

Уроки и вложенные ресурсы, включая материалы глобуса, поставляются с приложением. Адрес spectrum.app внутри WebView2 сопоставлен с локальной папкой приложения. По выбору пользователя внешние ссылки открываются в браузере или другом приложении. Внешние сайты могут получать IP-адрес, технические сведения о запросе и данные, которые пользователь сам им предоставляет. У них действуют собственные правила конфиденциальности.

- **Microsoft Store и WebView2.** Microsoft обслуживает загрузку и обновления версии из Store. Отдельный EXE-установщик может загрузить WebView2 с серверов Microsoft, если среда выполнения отсутствует. WebView2 может передавать Microsoft обязательные диагностические данные и сведения о сбоях. WebView2 включает Microsoft Defender SmartScreen, который передаёт сведения Microsoft для проверки безопасности. Параметры дополнительной диагностики доступны в Windows в разделе «Конфиденциальность и безопасность → Диагностика и отзывы». [Данные и конфиденциальность в WebView2](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/data-privacy) · [Заявление о конфиденциальности Microsoft](https://privacy.microsoft.com/privacystatement)
- **Озвучивание.** Английские записи для уроков и экзаменов воспроизводятся с устройства. Для других фрагментов, например словарных статей, приложение по запросу передаёт текст механизму синтеза речи. Если выбранный голос использует сетевой сервис, этот сервис может обработать переданный текст. Имя профиля и прогресс в этот текст не входят. Микрофон не используется.

## Хранение, удаление и контакт

Данные сохраняются на устройстве до сброса или удаления. Имя можно изменить в профиле. Действие «Сбросить прогресс» стирает имя, учебную историю и игровой прогресс из сохранения, а язык остаётся в отдельной настройке. При удалении EXE-версии можно выбрать удаление данных приложения. Чтобы проверить или удалить оставшиеся файлы, закройте Spectrum и откройте его папку данных в профиле Windows. Для версии из Store можно использовать сброс приложения в параметрах Windows, если он доступен.

Если вы пишете издателю, он получает адрес отправителя, текст письма и приложения для ответа на обращение. Переписка хранится столько, сколько нужно для рассмотрения обращения, либо дольше, если этого требует закон. Поставщики почтовых услуг могут обрабатывать адрес и сообщение для доставки и хранения переписки. Не отправляйте чувствительные данные, если они не нужны для обращения.

По вопросам конфиденциальности и с запросами на доступ, исправление или удаление данных, полученных издателем в переписке, пишите на [semka007129@gmail.com](mailto:semka007129@gmail.com). Запросы рассматриваются в порядке, предусмотренном применимым законодательством, включая Федеральный закон РФ от 27.07.2006 № 152-ФЗ «О персональных данных».

---

# Spectrum Education Privacy Policy

Effective December 3, 2026. Publisher: **mrsemkaz (Semka Z)**. This policy applies to Spectrum Education 2.5.0 for Windows (Microsoft Store and standalone installer) and Spectrum Portable.

## Data in the app

Spectrum runs locally and requires no account. The publisher does not automatically receive your display name, learning progress, answers, or settings. The app has no publisher analytics, ads, trackers, cloud sync, or crash reporting to the publisher.

- At first launch, the app asks for a display name. You can use a fictional name or nickname. The name is shown in the interface and stored with lesson activity, completion status, scores, dates, and preferences so you can resume learning after closing the app.
- Exercise answers and values entered in learning calculators are processed on your device for grading or calculation. The app saves exercise results. Answer text and calculator values are not recorded in your history. You can use hypothetical values in exercises.
- Game modes store your solved questions, retries and attempt count in Factoria, your selected mode and personal records in Number Fighter, and the current crossword and letters entered in each language. These data stay on your device.
- In the Windows edition, progress is stored in progress.json and WebView2 local storage. The language preference is stored separately in language.txt. Data is stored in your Windows user profile, typically under %APPDATA%/Spectrum. Windows may redirect storage for the MSIX edition. Files are subject to Windows user profile access controls. Spectrum does not separately encrypt the progress file.
- Spectrum Portable opens course files in a browser using a local process at http://127.0.0.1:43821/ on this computer. Progress and language are saved in that browser profile. Clearing site data removes them. Private browsing may discard them when the window closes.

## Internet access and third-party components

Lessons and bundled resources, including Globe materials, are supplied with the app. Within WebView2, spectrum.app maps to the app’s local files. Selecting an external link opens a website or another app on your device. External sites may receive your IP address, technical request data, and any information you provide to them. Their own privacy policies apply.

- **Microsoft Store and WebView2.** Microsoft handles Store downloads and updates. If WebView2 is missing, the standalone EXE installer can download it from Microsoft. WebView2 may send required diagnostic data and crash information to Microsoft. WebView2 includes Microsoft Defender SmartScreen, which sends information to Microsoft for security checks. Optional diagnostics settings are available in Windows under Privacy & security → Diagnostics & feedback. [Data and privacy in WebView2](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/data-privacy) · [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement)
- **Read aloud.** English recordings for lessons and practice exams play locally. When you select other text, such as a dictionary entry, the app may pass it to the speech synthesis engine. If the selected voice uses an online service, that service may process the text. Spectrum does not include your display name or progress in the speech text. The app does not use a microphone.

## Retention, deletion, and contact

Data remains on your device until reset or removal. You can change your display name in the profile. Reset progress clears your name, learning history and game progress from the saved profile. The separate language preference remains. When uninstalling the EXE edition, you can choose to remove app data. To check for or remove remaining files, close Spectrum and open its data folder in your Windows profile. For the Store edition, you can also use Windows app reset if available.

If you contact the publisher, the publisher receives your sender address, message, and attachments so they can respond. Correspondence is kept as long as needed to handle your inquiry, or longer if required by law. Email providers may process the address and message to deliver and store the correspondence. Please avoid sending sensitive data unless it is needed for your inquiry.

For privacy questions or requests to access, correct, or delete information received by the publisher through correspondence, email [semka007129@gmail.com](mailto:semka007129@gmail.com). Requests are handled under applicable law, including Russian Federal Law No. 152-FZ of July 27, 2006, On Personal Data.
