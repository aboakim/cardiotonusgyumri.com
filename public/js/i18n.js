const STRINGS = {
  hy: {
    language: "Լեզու",
    pageTitle: "Գրանցում · Cardiotonus",
    pageDescription: "Գրանցվեք Cardiotonus բժշկական կենտրոնի վաղվա այցելությանը։",
    pageTitleAdmin: "Ադմին վահանակ · Cardiotonus",
    showBook: "Գրանցում",
    showMine: "Իմ գրանցումը",
    adminNav: "Ադմին",
    nextVisit: "Հաջորդ օրվա այց",
    bookHeading: "Գրանցվել ընդունելության",
    bookLead: "Ժամը 19:00-ից բացվում է հաջորդ աշխատանքային օրը։ Ուրբաթի վերջում բացվում է գալիք երկուշաբթին, և այդ օրը կարելի է գրանցել նաև կիրակի։ Չամրագրված ժամերը նույն օրը բաց են մինչև 19:00-ն։ Ընդունելությունը երկուշաբթիից ուրբաթ է։ Մեկ հեռախոսահամարով օրվա ընթացքում կարելի է ունենալ միայն մեկ գրանցում։",
    todayVisit: "Այսօրվա այց",
    sameDayFree: "Այսօր ազատ է {count} տեղ",
    sameDayFull: "Այսօրվա մնացած ժամերը զբաղված են",
    dateWord: "Ամսաթիվ",
    loading: "Բեռնվում է…",
    free: "Ազատ",
    busy: "Զբաղված",
    picked: "Ընտրված",
    slotsAria: "Ազատ ժամեր",
    yourDetails: "Ձեր տվյալները",
    firstName: "Անուն",
    lastName: "Ազգանուն",
    phone: "Հեռախոսահամար",
    phoneShort: "Հեռախոս",
    chosenEmpty: "Ժամը դեռ ընտրված չէ",
    submit: "Գրանցվել",
    codeTitle: "Հաստատման կոդ",
    codeLead: "Հեռախոսին ուղարկված քառանիշ թիվը գրեք այստեղ։ Գրանցումը կհաստատվի միայն դրանից հետո։",
    code: "Կոդ",
    confirmBooking: "Հաստատել գրանցումը",
    resendCode: "Նոր կոդ ուղարկել",
    confirmed: "Հաստատված է",
    visitSaved: "Այցը գրանցված է",
    newBooking: "Նոր գրանցում",
    findBooking: "Գտնել ամրագրումը",
    mineLead: "Գրեք այն հեռախոսահամարը, որով գրանցվել եք։ Եթե գրանցում կա, կարող եք չեղարկել կամ ընտրել այլ ազատ ժամ։",
    check: "Ստուգել",
    mineEmpty: "Այս հեռախոսահամարով գրանցում չկա։",
    mineFound: "Գրանցումը գտնվել է",
    cancelBooking: "Չեղարկել գրանցումը",
    otherTime: "Այլ ազատ ժամ",
    address: "Գյումրի, Գարեգին Նժդեհ 5/8",
    openMap: "Բացել հասցեն քարտեզում",
    callClinic: "Զանգել",
    footerNote: "Չեղարկելու կամ ժամը փոխելու համար բացեք «Իմ գրանցումը»։",
    installTitle: "Ինչպես պահել կայքը հեռախոսում",
    installLead: "Հեռախոսի էկրանին պահելուց հետո կայքը բացվում է ինչպես հավելված։ Ընտրեք ձեր հեռախոսի քայլերը։",
    installIosTitle: "iPhone · iOS",
    installIosBrowser: "Safari բրաուզերով",
    installIos1: "Բացեք այս կայքը Safari-ով։",
    installIos2a: "Սեղմեք ներքևի",
    installIos2b: "կոճակը։",
    installIos3a: "Ցանկում ընտրեք",
    installIos3b: "։",
    installIos4a: "Սեղմեք",
    installIos4b: "։",
    installAndroidTitle: "Android",
    installAndroidBrowser: "Chrome կամ այլ բրաուզերով",
    installAndroid1: "Բացեք այս կայքը Chrome-ով։",
    installAndroid2a: "Սեղմեք վերևի աջում",
    installAndroid2b: "։",
    installAndroid3a: "Ընտրեք",
    installAndroid3b: "կամ",
    installAndroid3c: "։",
    installAndroid4: "Հաստատեք պահելը։",
    demo: "Դեմո։ վաղը՝ {tomorrow}, գրանցել հնարավոր չէ։ Ներքևում {sample} օրվա օրինակն է. զբաղված ժամերը փակ են։",
    opensAt: "Կբացվի ժամը {time}-ին",
    noReception: "Ընդունելություն չկա",
    exampleFree: "Օրինակ՝ ազատ է {count} տեղ 14-ից",
    freeCount: "Ազատ է {count} տեղ 14-ից",
    allFull: "Բոլոր 14 տեղերը զբաղված են",
    minutes: "30 րոպե",
    chosenTime: "Ընտրված ժամը՝ {time}",
    noSlotsLeft: "Վաղվա համար ազատ տեղ չի մնացել։",
    previewOnly: "Սա միայն օրինակ է։ Գրանցումը կբացվի աշխատանքային օրվանից առաջ։",
    pickTime: "Ընտրեք ազատ ժամը։",
    bookFail: "Գրանցումը չհաջողվեց։",
    network: "Կապը չհաջողվեց։ Կրկին փորձեք։",
    confirmFail: "Հաստատումը չհաջողվեց։",
    successCopy: "{name}, {date}, ժամը {time}։",
    successWish: "Առողջ Եղեք",
    loadFail: "Չհաջողվեց բեռնել։",
    checkFail: "Չհաջողվեց ստուգել։",
    mineWhen: "{date}, ժամը {time}",
    yourTime: "Ձեր ժամը",
    choose: "Ընտրել",
    cancelAsk: "Չեղարկե՞լ այս գրանցումը։",
    cancelFail: "Չեղարկումը չհաջողվեց։",
    cancelled: "Գրանցումը չեղարկված է։ Այս համարով կարող եք կատարել նոր ամրագրում։",
    moveFail: "Ժամը չփոխվեց։",
    dateLoadFail: "Չհաջողվեց բեռնել",
    slotsLoadFail: "Ժամերը չբեռնվեցին։ Թարմացրեք էջը։",
    previewMark: "{date} · օրինակ",
    staff: "Անձնակազմ",
    adminHeading: "Ադմին վահանակ",
    adminLead: "Այստեղից կարելի է տեսնել օրվա գրանցումները, ավելացնել տեղ և չեղարկել։ Ամեն գրանցում պահվում է 1 ամիս, հետո ինքնըստինքյան վերանում է։",
    password: "Գաղտնաբառ",
    showPassword: "Ցույց տալ գաղտնաբառը",
    hidePassword: "Թաքցնել գաղտնաբառը",
    login: "Մուտք",
    registered: "Գրանցվածներ",
    visits: "Այցելություններ",
    day: "Օր",
    search: "Փնտրել",
    searchPlaceholder: "Անուն կամ ազգանուն",
    all: "Բոլորը",
    logout: "Ելք",
    emptyDay: "Այս օրվա համար գրանցում չկա։",
    addBooking: "Ավելացնել գրանցում",
    staffNote: "Ընտրեք ազատ ժամը և լրացրեք տվյալները։",
    staffOpen: "Ազատ ժամը կրկին բացվում է, երբ գրանցումը չեղարկում եք։",
    staffClosed: "Այս օրը աշխատանքային չէ կամ արդեն անցել է։",
    time: "Ժամ",
    bookVerb: "Գրանցել",
    countAll: "{count} գրանցում",
    countDay: "{booked} գրանցված · {free} ազատ",
    emptySearch: "Այդպիսի գրանցում չկա։",
    emptyAll: "Գրանցումներ դեռ չկան։",
    freeTimes: "Ազատ ժամեր՝ {times}",
    cancel: "Չեղարկել",
    cancelVisit: "Չեղարկե՞լ {time} այցը՝ {name}։",
    listFail: "Ցանկը չբեռնվեց։",
    loginFail: "Մուտքը չհաջողվեց։",
    allDays: "Բոլոր օրերը",
    todayBookings: "Այսօրվա գրանցումներ",
    todayBtn: "Այսօր",
    prevDay: "Նախորդ օր",
    nextDay: "Հաջորդ օր",
    holidayEyebrow: "Ամանորի ծանուցում",
    holidayMessage: "Հարգելի՛ այցելուներ, տեղեկացնում ենք, որ դեկտեմբերի 28-ից մինչև հունվարի 3-ը ներառյալ կլինենք արձակուրդում և կլինիկան չի գործելու։ Հունվարի 4-ի համար գրանցումները հասանելի կլինեն հունվարի 3-ին՝ ժամը 19:00-ից։ Շնորհավոր Ամանոր և Սուրբ Ծնունդ։",
    holidayDates: "Դեկտեմբերի 28 – Հունվարի 3",
    holidayClosed: "կլինիկան չի գործելու",
    holidayReopenDate: "Հունվարի 3, ժամը 19:00",
    holidayReopen: "առցանց գրանցումների բացում",
    holidayOpenDate: "Հունվարի 4",
    holidayOpen: "հասանելի գրանցման օր",
  },
  ru: {
    language: "Язык",
    pageTitle: "Запись · Cardiotonus",
    pageDescription: "Запишитесь на завтрашний приём в медицинский центр Cardiotonus.",
    pageTitleAdmin: "Панель администратора · Cardiotonus",
    showBook: "Запись",
    showMine: "Моя запись",
    adminNav: "Админ",
    nextVisit: "Визит на завтра",
    bookHeading: "Запись на приём",
    bookLead: "С 19:00 открывается следующий рабочий день. В конце пятницы открывается ближайший понедельник, и на него можно записаться также в воскресенье. Свободные часы того же дня открыты до 19:00. Приём с понедельника по пятницу. С одного номера телефона в течение дня можно сделать только одну запись.",
    todayVisit: "Визит на сегодня",
    sameDayFree: "Сегодня свободно {count} мест",
    sameDayFull: "Оставшиеся места на сегодня заняты",
    dateWord: "Дата",
    loading: "Загрузка…",
    free: "Свободно",
    busy: "Занято",
    picked: "Выбрано",
    slotsAria: "Свободное время",
    yourDetails: "Ваши данные",
    firstName: "Имя",
    lastName: "Фамилия",
    phone: "Телефон",
    phoneShort: "Телефон",
    chosenEmpty: "Время ещё не выбрано",
    submit: "Записаться",
    codeTitle: "Код подтверждения",
    codeLead: "Введите четырёхзначный код, отправленный на телефон. Запись подтвердится только после этого.",
    code: "Код",
    confirmBooking: "Подтвердить запись",
    resendCode: "Отправить новый код",
    confirmed: "Подтверждено",
    visitSaved: "Визит записан",
    newBooking: "Новая запись",
    findBooking: "Найти запись",
    mineLead: "Введите номер телефона, с которым вы записывались. Если запись есть, её можно отменить или перенести на другое свободное время.",
    check: "Проверить",
    mineEmpty: "Записи с этим номером нет.",
    mineFound: "Запись найдена",
    cancelBooking: "Отменить запись",
    otherTime: "Другое свободное время",
    address: "Гюмри, Гарегин Нжде 5/8",
    openMap: "Открыть адрес на карте",
    callClinic: "Позвонить",
    footerNote: "Чтобы отменить или перенести визит, откройте «Моя запись».",
    installTitle: "Как сохранить сайт на телефон",
    installLead: "После сохранения на экране телефона сайт открывается как приложение. Выберите шаги для вашего телефона.",
    installIosTitle: "iPhone · iOS",
    installIosBrowser: "В браузере Safari",
    installIos1: "Откройте этот сайт в Safari.",
    installIos2a: "Нажмите внизу",
    installIos2b: ".",
    installIos3a: "В списке выберите",
    installIos3b: ".",
    installIos4a: "Нажмите",
    installIos4b: ".",
    installAndroidTitle: "Android",
    installAndroidBrowser: "В Chrome или другом браузере",
    installAndroid1: "Откройте этот сайт в Chrome.",
    installAndroid2a: "Нажмите в правом верхнем углу",
    installAndroid2b: ".",
    installAndroid3a: "Выберите",
    installAndroid3b: "или",
    installAndroid3c: ".",
    installAndroid4: "Подтвердите сохранение.",
    demo: "Демо: завтра, {tomorrow}, записаться нельзя. Ниже пример дня {sample}: занятые часы закрыты.",
    opensAt: "Откроется в {time}",
    noReception: "Приёма нет",
    exampleFree: "Пример: свободно {count} из 14",
    freeCount: "Свободно {count} из 14",
    allFull: "Все 14 мест заняты",
    minutes: "30 минут",
    chosenTime: "Выбрано время: {time}",
    noSlotsLeft: "На завтра свободных мест не осталось.",
    previewOnly: "Это только пример. Запись откроется накануне рабочего дня.",
    pickTime: "Выберите свободное время.",
    bookFail: "Не удалось записать.",
    network: "Нет связи. Попробуйте ещё раз.",
    confirmFail: "Не удалось подтвердить.",
    successCopy: "{name}, {date}, {time}.",
    successWish: "Будьте здоровы",
    loadFail: "Не удалось загрузить.",
    checkFail: "Не удалось проверить.",
    mineWhen: "{date}, {time}",
    yourTime: "Ваше время",
    choose: "Выбрать",
    cancelAsk: "Отменить эту запись?",
    cancelFail: "Не удалось отменить.",
    cancelled: "Запись отменена. С этим номером можно сделать новую запись.",
    moveFail: "Не удалось изменить время.",
    dateLoadFail: "Не удалось загрузить",
    slotsLoadFail: "Время не загрузилось. Обновите страницу.",
    previewMark: "{date} · пример",
    staff: "Персонал",
    adminHeading: "Панель администратора",
    adminLead: "Здесь видны записи дня, можно добавить место и отменить запись. Каждая запись хранится 1 месяц, затем исчезает сама.",
    password: "Пароль",
    showPassword: "Показать пароль",
    hidePassword: "Скрыть пароль",
    login: "Войти",
    registered: "Записанные",
    visits: "Визиты",
    day: "День",
    search: "Поиск",
    searchPlaceholder: "Имя или фамилия",
    all: "Все",
    logout: "Выход",
    emptyDay: "На этот день записей нет.",
    addBooking: "Добавить запись",
    staffNote: "Выберите свободное время и заполните данные.",
    staffOpen: "Время снова станет свободным, когда вы отмените запись.",
    staffClosed: "Этот день нерабочий или уже прошёл.",
    time: "Время",
    bookVerb: "Записать",
    countAll: "{count} записей",
    countDay: "{booked} записано · {free} свободно",
    emptySearch: "Такой записи нет.",
    emptyAll: "Записей пока нет.",
    freeTimes: "Свободное время: {times}",
    cancel: "Отменить",
    cancelVisit: "Отменить визит в {time} — {name}?",
    listFail: "Список не загрузился.",
    loginFail: "Не удалось войти.",
    allDays: "Все дни",
    todayBookings: "Записи на сегодня",
    todayBtn: "Сегодня",
    prevDay: "Предыдущий день",
    nextDay: "Следующий день",
    holidayEyebrow: "Новогоднее объявление",
    holidayMessage: "Уважаемые посетители, сообщаем, что с 28 декабря по 3 января включительно мы будем в отпуске и клиника работать не будет. Запись на 4 января будет доступна 3 января с 19:00. С Новым годом и Рождеством!",
    holidayDates: "28 декабря – 3 января",
    holidayClosed: "клиника не работает",
    holidayReopenDate: "3 января, 19:00",
    holidayReopen: "открытие онлайн-записи",
    holidayOpenDate: "4 января",
    holidayOpen: "доступный день для записи",
  },
};

const MONTHS = {
  hy: ["հունվարի", "փետրվարի", "մարտի", "ապրիլի", "մայիսի", "հունիսի", "հուլիսի", "օգոստոսի", "սեպտեմբերի", "հոկտեմբերի", "նոյեմբերի", "դեկտեմբերի"],
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
};
const WEEKDAYS = {
  hy: ["կիրակի", "երկուշաբթի", "երեքշաբթի", "չորեքշաբթի", "հինգշաբթի", "ուրբաթ", "շաբաթ"],
  ru: ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"],
};

function readCookie(name) {
  const parts = String(document.cookie || "").split(";");
  for (let index = 0; index < parts.length; index += 1) {
    const item = parts[index].replace(/^\s+/, "");
    if (item.indexOf(`${name}=`) === 0) return decodeURIComponent(item.slice(name.length + 1));
  }
  return "";
}

function currentLang() {
  try {
    const stored = localStorage.getItem("cardiotonus-lang");
    if (stored === "ru" || stored === "hy") return stored;
  } catch (error) {
    /* private browsing on old iOS blocks localStorage */
  }
  return readCookie("lang") === "ru" ? "ru" : "hy";
}

function gregorianWeekday(year, month, day) {
  const offsets = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
  let fullYear = year;
  if (month < 3) fullYear -= 1;
  return (fullYear + Math.floor(fullYear / 4) - Math.floor(fullYear / 100) + Math.floor(fullYear / 400) + offsets[month - 1] + day) % 7;
}

function fill(line, vars) {
  let value = line;
  if (!vars) return value;
  Object.entries(vars).forEach(([name, replacement]) => {
    value = value.split(`{${name}}`).join(String(replacement));
  });
  return value;
}

function t(key, vars) {
  const lang = currentLang();
  const line = (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.hy[key] || key;
  return fill(line, vars);
}

function formatDate(iso) {
  const match = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return iso || "";
  let year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year >= 2400) year -= 543;
  if (month < 1 || month > 12 || day < 1 || day > 31) return iso || "";
  const lang = currentLang();
  const names = WEEKDAYS[lang] || WEEKDAYS.hy;
  const months = MONTHS[lang] || MONTHS.hy;
  const weekday = names[gregorianWeekday(year, month, day)] || "";
  const monthName = months[month - 1] || "";
  if (!weekday || !monthName) return `${year}-${month < 10 ? `0${month}` : month}-${day < 10 ? `0${day}` : day}`;
  return `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)}, ${day} ${monthName} ${year}`;
}

function apply() {
  const lang = currentLang();
  document.documentElement.lang = lang;
  const titleKey = document.documentElement.dataset.titleKey;
  if (titleKey) document.title = t(titleKey);
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-content]").forEach((node) => {
    node.setAttribute("content", t(node.dataset.i18nContent));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nAria));
  });
  document.querySelectorAll("[data-set-lang]").forEach((button) => {
    const active = button.dataset.setLang === lang;
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function setLang(lang) {
  const next = lang === "ru" ? "ru" : "hy";
  try {
    localStorage.setItem("cardiotonus-lang", next);
  } catch (error) {
    /* keep the language in the cookie when storage is blocked */
  }
  document.cookie = `lang=${next};path=/;max-age=31536000;SameSite=Lax`;
  apply();
  window.dispatchEvent(new CustomEvent("cardiotonus-lang", { detail: next }));
}

document.cookie = `lang=${currentLang()};path=/;max-age=31536000;SameSite=Lax`;
apply();
document.querySelectorAll("[data-set-lang]").forEach((button) => {
  button.addEventListener("click", () => setLang(button.dataset.setLang));
});

window.I18N = { t, formatDate, lang: currentLang, apply, setLang };
