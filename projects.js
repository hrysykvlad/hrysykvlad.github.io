/*
  ВАШІ ПРОЄКТИ
  ============
  Щоб додати кейс: скопіюйте один блок { ... }, вставте його в список PROJECTS
  і змініть тексти. Картинки кладіть у папку img. Порядок у списку = порядок на сайті.

  id      - коротка назва латиницею без пробілів (стане адресою: #case-id)
  type    - категорія, за нею працює фільтр (з'явиться на сайті сама)
  note    - позначка біля назви, наприклад "Навчальний кейс" (можна "")
  cover   - головна картинка; flow: true робить світлий скриншот n8n темним
  metrics - три головні цифри: [число, пояснення]
  video   - посилання на відео (можна "")
  example - приклад діалогу: [хто, текст] (можна [])
  en      - ті самі тексти англійською; cover і gallery тут лише підписи до картинок.
            Якщо en немає, англійська версія покаже український текст
*/

// Скільки кейсів видно одразу. Решта відкривається кнопкою «Дивитися більше»
const SHOW_FIRST = 3;

const PROJECTS = [
  {
    id: "leads",
    type: "Обробка заявок",
    title: "Заявки з лендінгу самі потрапляють у CRM, Telegram і розсилку",
    note: "Навчальний кейс",
    client: "Фітнес-студія",
    stack: ["n8n", "Claude API", "Wix", "Zoho CRM", "Klaviyo", "Google Sheets", "Telegram Bot API"],
    summary: "Лендінг і воркфлоу, який записує кожну заявку, визначає, наскільки клієнт готовий купити, і одразу сповіщає власника.",
    cover: { src: "img/leads-flow1.jpg", flow: true, alt: "Воркфлоу n8n: webhook, таблиця, Telegram, CRM і AI-модель" },
    metrics: [
      ["8 сек", "від форми до таблиці, CRM і Telegram"],
      ["15 з 15", "тестових заявок AI оцінив правильно"],
      ["8–12 год", "економії на місяць при 100 заявках, за оцінкою"]
    ],
    problem: [
      "Заявки надходили лише на пошту, тому їх легко було пропустити",
      "Дані вручну копіювали в Google Sheets, Zoho CRM та Klaviyo",
      "Клієнт, готовий купити, чекав так само довго, як той, хто просто дивиться"
    ],
    steps: [
      ["Форма", "Лендінг на Wix надсилає заявку на webhook"],
      ["Запис", "Заявка з'являється в Google Sheets, а лід у Zoho CRM"],
      ["Сповіщення", "Власник одразу бачить заявку в Telegram"],
      ["Оцінка AI", "Claude визначає рівень інтересу: hot, warm або cold"],
      ["Розсилка", "Профіль у Klaviyo потрапляє у відповідний список"]
    ],
    details: [
      "Якщо AI відповідає некоректно, спрацьовує резервне значення, і заявка не губиться",
      "Новий канал заявок потребує лише нового webhook, решта системи не змінюється"
    ],
    example: [
      ["Клієнт", "Скільки коштує пробне тренування? Чи є місця на суботу?"],
      ["AI", "hot: питає ціну й дату, готовий записатися"]
    ],
    gallery: [
      { src: "img/leads-landing.jpg", alt: "Лендінг фітнес-студії" },
      { src: "img/leads-form.jpg", alt: "Форма запису на тренування" },
      { src: "img/leads-flow2.jpg", flow: true, alt: "Розподіл клієнтів за списками hot, warm і cold" },
      { src: "img/leads-telegram.jpg", alt: "Сповіщення про нову заявку в Telegram" }
    ],
    en: {
      type: "Lead processing",
      title: "Landing page leads reach the CRM, Telegram and email lists on their own",
      note: "Training project",
      client: "Fitness studio",
      summary: "A landing page and a workflow that records every lead, works out how ready the person is to buy and notifies the owner right away.",
      cover: "n8n workflow: webhook, spreadsheet, Telegram, CRM and an AI model",
      metrics: [
        ["8 sec", "from the form to the spreadsheet, CRM and Telegram"],
        ["15 of 15", "test leads rated correctly by AI"],
        ["8–12 h", "saved per month at 100 leads, estimated"]
      ],
      problem: [
        "Leads arrived only by email, so they were easy to miss",
        "Data was copied by hand into Google Sheets, Zoho CRM and Klaviyo",
        "A client ready to buy waited as long as someone just browsing"
      ],
      steps: [
        ["Form", "The Wix landing page sends the lead to a webhook"],
        ["Record", "The lead is added to Google Sheets and Zoho CRM"],
        ["Alert", "The owner sees the lead in Telegram right away"],
        ["AI rating", "Claude rates the level of interest: hot, warm or cold"],
        ["Email list", "The Klaviyo profile goes to the matching list"]
      ],
      details: [
        "If the AI returns an invalid answer, a fallback value is used and the lead isn't lost",
        "A new lead channel only needs a new webhook, the rest of the system stays the same"
      ],
      example: [
        ["Client", "How much is a trial session? Do you have any spots on Saturday?"],
        ["AI", "hot: asks about price and date, ready to book"]
      ],
      gallery: ["Fitness studio landing page", "Training sign-up form", "Sorting clients into hot, warm and cold lists", "New lead alert in Telegram"]
    },
    video: "https://www.loom.com/share/b2a096f72bf04d7db5aedc355cac5a8d"
  },
  {
    id: "calls",
    type: "Аналітика",
    title: "AI слухає дзвінки клієнтів і рахує скарги",
    note: "Навчальний кейс",
    client: "Кондитерська з доставкою",
    stack: ["n8n", "OpenAI API", "AssemblyAI", "Google Sheets", "Google Drive"],
    summary: "Система розшифровує українську мову, визначає тональність і тему дзвінка, а чат-агент відповідає керівнику на питання про статистику.",
    cover: { src: "img/calls-llm.jpg", flow: true, alt: "Воркфлоу n8n: транскрипт, модель OpenAI, запис результату" },
    metrics: [
      ["30 сек", "на обробку одного дзвінка"],
      ["$0.0017", "за аналіз 20-секундного дзвінка"],
      ["33 год", "економії на 1 000 дзвінків, за оцінкою"]
    ],
    problem: [
      "Кожен дзвінок доводилося прослуховувати вручну",
      "Не було даних про те, на що скаржаться: на торт чи на доставку",
      "Керівництво не могло швидко отримати статистику за потрібний період"
    ],
    steps: [
      ["Черга", "Кожні 2 хвилини система забирає нові записи з Google Sheets"],
      ["Транскрипція", "AssemblyAI перетворює українську мову на текст"],
      ["Класифікація", "OpenAI визначає тональність і категорію"],
      ["База даних", "Результат і вартість обробки зберігаються автоматично"],
      ["Чат-агент", "Відповідає на питання керівника менш ніж за 10 секунд"]
    ],
    details: [
      "Статус «Processing» захищає від повторної обробки, а всі збої записуються в журнал",
      "У тестовому запуску правильно класифіковано 3 з 3 дзвінків"
    ],
    example: [
      ["Керівник", "Скільки негативних дзвінків у нас було вчора?"],
      ["AI", "Було оброблено 3 дзвінки, з них 1 негативний (33%)."]
    ],
    gallery: [
      { src: "img/calls-queue.jpg", flow: true, alt: "Черга аудіо та транскрипція в n8n" },
      { src: "img/calls-sheet.jpg", alt: "Таблиця з тональністю, категорією та вартістю" }
    ],
    en: {
      type: "Analytics",
      title: "AI listens to customer calls and counts the complaints",
      note: "Training project",
      client: "Confectionery with delivery",
      summary: "The system transcribes Ukrainian speech, detects the tone and topic of each call, and a chat agent answers the manager's questions about the statistics.",
      cover: "n8n workflow: transcript, OpenAI model, saving the result",
      metrics: [
        ["30 sec", "to process one call"],
        ["$0.0017", "to analyse a 20-second call"],
        ["33 h", "saved per 1,000 calls, estimated"]
      ],
      problem: [
        "Every call had to be listened to by hand",
        "There was no data on what people complained about: the cake or the delivery",
        "Management couldn't quickly get statistics for a given period"
      ],
      steps: [
        ["Queue", "Every 2 minutes the system picks up new recordings from Google Sheets"],
        ["Transcription", "AssemblyAI turns Ukrainian speech into text"],
        ["Classification", "OpenAI detects the tone and category"],
        ["Database", "The result and processing cost are saved automatically"],
        ["Chat agent", "Answers the manager's questions in under 10 seconds"]
      ],
      details: [
        "The “Processing” status prevents duplicate processing, and every failure is logged",
        "In the test run, 3 of 3 calls were classified correctly"
      ],
      example: [
        ["Manager", "How many negative calls did we have yesterday?"],
        ["AI", "3 calls were processed, 1 of them negative (33%)."]
      ],
      gallery: ["Audio queue and transcription in n8n", "Spreadsheet with tone, category and cost"]
    },
    video: "https://www.loom.com/share/6ddbb44df2514dd6883ec4457abf2c14"
  },
  {
    id: "zoho",
    type: "Продажі та CRM",
    title: "Агент кваліфікує лідів, аналізує діалоги та звітує керівнику",
    note: "Навчальний кейс",
    client: "B2B-компанія",
    stack: ["n8n", "Zoho CRM", "Google Gemini", "OpenRouter", "PostgreSQL", "Google Sheets", "Telegram Bot API"],
    summary: "Три пов'язані воркфлоу: чат-агент збирає дані про клієнта, аналітик розбирає діалоги, а щоденний звіт приходить у Telegram.",
    cover: { src: "img/zoho-analysis.jpg", flow: true, alt: "Воркфлоу аналізу діалогів у n8n" },
    metrics: [
      ["35 сек", "на аналіз діалогу замість 10 хвилин вручну"],
      ["$0.01", "за аналіз одного діалогу"],
      ["15 год", "економії на 100 діалогів, за оцінкою"]
    ],
    problem: [
      "Первинна кваліфікація лідів забирала час менеджера",
      "Помилки в діалогах і типові заперечення клієнтів ніхто не фіксував",
      "Керівник не бачив стану воронки без ручних вигрузок"
    ],
    steps: [
      ["Чат-агент", "Дізнається потребу, бюджет, терміни й хто приймає рішення"],
      ["CRM", "Створює лід у Zoho, а розмову зберігає в Postgres"],
      ["Аналіз", "За розкладом знаходить помилки, заперечення та вдалі прийоми"],
      ["Журнал", "Записує висновки в CRM і Google Sheets"],
      ["Звіт", "Надсилає керівнику підсумок і список дій у Telegram"]
    ],
    details: [
      "У тестовому прогоні 6 діалогів проаналізовано без ручних дій",
      "Повторні запуски не створюють дублів у таблиці"
    ],
    example: [
      ["Клієнт", "Нам потрібна автоматизація обробки заявок у школі англійської."],
      ["AI", "Дякую! Яка компанія та який орієнтовний бюджет? Хто приймає рішення і до якого терміну ви хочете запуск?"]
    ],
    gallery: [
      { src: "img/zoho-telegram.jpg", alt: "Звіт по лідах у Telegram" },
      { src: "img/zoho-sheet.jpg", alt: "Таблиця з аналізом діалогів" },
      { src: "img/zoho-chat.jpg", flow: true, alt: "Воркфлоу чат-агента" },
      { src: "img/zoho-monitor.jpg", flow: true, alt: "Воркфлоу моніторингу лідів" }
    ],
    en: {
      type: "Sales and CRM",
      title: "An agent qualifies leads, analyses conversations and reports to the manager",
      note: "Training project",
      client: "B2B company",
      summary: "Three connected workflows: a chat agent collects client details, an analyst reviews the conversations, and a daily report arrives in Telegram.",
      cover: "Conversation analysis workflow in n8n",
      metrics: [
        ["35 sec", "to analyse a conversation instead of 10 minutes by hand"],
        ["$0.01", "to analyse one conversation"],
        ["15 h", "saved per 100 conversations, estimated"]
      ],
      problem: [
        "Initial lead qualification took up the manager's time",
        "Nobody recorded mistakes in conversations or common client objections",
        "The manager couldn't see the state of the pipeline without manual exports"
      ],
      steps: [
        ["Chat agent", "Finds out the need, budget, timeline and who makes the decision"],
        ["CRM", "Creates a lead in Zoho and stores the conversation in Postgres"],
        ["Analysis", "Finds mistakes, objections and what worked, on a schedule"],
        ["Log", "Writes the findings to the CRM and Google Sheets"],
        ["Report", "Sends the manager a summary and a to-do list in Telegram"]
      ],
      details: [
        "In the test run, 6 conversations were analysed with no manual work",
        "Repeated runs don't create duplicates in the spreadsheet"
      ],
      example: [
        ["Client", "We need to automate lead processing at our English school."],
        ["AI", "Thank you! What is your company and your approximate budget? Who makes the decision, and when would you like to launch?"]
      ],
      gallery: ["Lead report in Telegram", "Spreadsheet with conversation analysis", "Chat agent workflow", "Lead monitoring workflow"]
    },
    video: "https://www.loom.com/share/d345ec8b4a29489fb8bae5c59870babe"
  },
  {
    id: "tickets",
    type: "Підтримка клієнтів",
    title: "Термінові звернення більше не губляться серед звичайних",
    note: "Навчальний кейс",
    client: "Інтернет-магазин товарів для дому",
    stack: ["n8n", "Google Gemini", "Gmail API", "Google Sheets", "Telegram Bot API"],
    summary: "AI читає листи, визначає пріоритет і відповідального, а окремий контур стежить за термінами й підіймає прострочене вище.",
    cover: { src: "img/sla-intake.jpg", flow: true, alt: "Воркфлоу класифікації звернень у n8n" },
    metrics: [
      ["23 сек", "на обробку 10 листів у тестовому запуску"],
      ["9 з 10", "звернень класифіковано правильно з першого прогону"],
      ["3 рівні", "ескалації: власник, тімлід, директор"]
    ],
    problem: [
      "Погроза юристом чекала в одній черзі з питанням «коли доставка?»",
      "Пріоритет і відповідального менеджери визначали вручну й непослідовно",
      "Про прострочену відповідь дізнавалися з негативного відгуку"
    ],
    steps: [
      ["Лист", "Щохвилини система перевіряє нові звернення в Gmail"],
      ["Пріоритет", "Gemini визначає категорію, терміновість і настрій клієнта"],
      ["Маршрут", "Відповідальний отримує тікет у Telegram, спам відсіюється"],
      ["Контроль", "Кожні 5 хвилин перевіряються дедлайни"],
      ["Ескалація", "Прострочений тікет іде тімліду, а потім директору"]
    ],
    details: [
      "Єдину помилку першого прогону виправлено окремим правилом у промпті",
      "Кожен рівень сповіщається один раз, без повторного спаму",
      "Промпт захищений від інструкцій, захованих у тексті листа"
    ],
    example: [
      ["Клієнт", "Втретє пишу щодо повернення 3 200 грн за неякісний пилосос. Якщо до п'ятниці гроші не повернуться, передаю справу юристу."],
      ["AI", "Пріоритет P1, відповідальний: директор, відповісти за 15 хвилин"]
    ],
    gallery: [
      { src: "img/sla-telegram.jpg", alt: "Сповіщення про тікет P1 у Telegram" },
      { src: "img/sla-sheet.jpg", alt: "Журнал тікетів у Google Sheets" },
      { src: "img/sla-watcher.jpg", flow: true, alt: "Воркфлоу контролю термінів" },
      { src: "img/sla-email.jpg", alt: "Лист директору про ескалацію" }
    ],
    en: {
      type: "Customer support",
      title: "Urgent requests no longer get lost among routine ones",
      note: "Training project",
      client: "Online home goods store",
      summary: "AI reads incoming emails and sets the priority and owner, while a separate loop watches the deadlines and escalates anything overdue.",
      cover: "Ticket classification workflow in n8n",
      metrics: [
        ["23 sec", "to process 10 emails in a test run"],
        ["9 of 10", "tickets classified correctly on the first run"],
        ["3 levels", "of escalation: owner, team lead, director"]
      ],
      problem: [
        "A legal threat waited in the same queue as “when will it arrive?”",
        "Managers set priorities and owners by hand and inconsistently",
        "The team learned about a late reply from a negative review"
      ],
      steps: [
        ["Email", "Every minute the system checks Gmail for new requests"],
        ["Priority", "Gemini detects the category, urgency and customer sentiment"],
        ["Routing", "The owner gets the ticket in Telegram, spam is filtered out"],
        ["Tracking", "Deadlines are checked every 5 minutes"],
        ["Escalation", "An overdue ticket goes to the team lead, then to the director"]
      ],
      details: [
        "The only mistake in the first run was fixed with a separate rule in the prompt",
        "Each level is notified once, with no repeated spam",
        "The prompt is protected against instructions hidden in the email text"
      ],
      example: [
        ["Client", "This is the third time I'm writing about a refund of 3,200 UAH for a faulty vacuum cleaner. If I don't get the money by Friday, I'm handing this over to a lawyer."],
        ["AI", "Priority P1, owner: director, reply within 15 minutes"]
      ],
      gallery: ["P1 ticket alert in Telegram", "Ticket log in Google Sheets", "Deadline tracking workflow", "Escalation email to the director"]
    },
    video: "https://www.loom.com/share/08d22f66b39f45619ffd5f1bfc174250"
  }
];

/*
  ВІДЕО ТА РЕКЛАМНІ ФОТО
  ======================
  Поки список порожній, розділ на сайті прихований. Додайте роботу, і він з'явиться сам:
    { src: "img/reklama-1.jpg", title: "Реклама кав'ярні", en: "Coffee shop ad" },
    { src: "img/reel-1.mp4", title: "Reels для бренду одягу", en: "Reels for a clothing brand" },
*/
const CREATIVE = [
];
