export const ADMIN_EMAIL = 'm.galashina@firstswgroup.com'

export const DEPARTMENTS = [
  'Продукт',
  'Разработка',
  'Дизайн',
  'Маркетинг',
  'Продажи',
  'HR',
  'Финансы',
  'Поддержка',
]

export const POSITIONS = [
  'Product Manager',
  'Frontend-разработчик',
  'Backend-разработчик',
  'UX/UI дизайнер',
  'Маркетолог',
  'Менеджер по продажам',
  'HR-партнёр',
  'Финансовый аналитик',
  'Специалист поддержки',
  'Data Scientist',
]

export const INTERESTS_POOL = [
  'Путешествия', 'Кофе', 'Книги', 'Спорт', 'Кино', 'Музыка',
  'Видеоигры', 'Кулинария', 'Йога', 'Фотография', 'Стартапы',
  'Инвестиции', 'Дизайн', 'Искусственный интеллект', 'Психология',
  'Настольные игры', 'Бег', 'Велоспорт', 'Искусство', 'Волонтёрство',
]

export const MEETING_FORMATS = ['Онлайн', 'Офлайн', 'Любой']

export const TOPIC_CATEGORIES = [
  { id: 'icebreaker', label: 'Знакомство', emoji: '👋' },
  { id: 'career', label: 'Карьера', emoji: '🚀' },
  { id: 'hobby', label: 'Хобби', emoji: '🎨' },
  { id: 'fun', label: 'Лёгкое и весёлое', emoji: '😄' },
  { id: 'deep', label: 'Глубокие вопросы', emoji: '💭' },
  { id: 'work', label: 'Рабочее', emoji: '💼' },
]

export const TOPICS = [
  { id: 1, category: 'icebreaker', text: 'Расскажи о себе то, чего нет в твоём профиле.' },
  { id: 2, category: 'icebreaker', text: 'Как ты оказался(ась) в компании?' },
  { id: 3, category: 'icebreaker', text: 'Какой твой любимый способ провести выходные?' },
  { id: 4, category: 'career', text: 'Какой карьерный шаг ты считаешь самым важным в своей жизни?' },
  { id: 5, category: 'career', text: 'Кто твой профессиональный пример для подражания и почему?' },
  { id: 6, category: 'career', text: 'Какой навык ты хотел(а) бы прокачать в этом году?' },
  { id: 7, category: 'hobby', text: 'Каким увлечением ты мог(ла) бы заниматься часами?' },
  { id: 8, category: 'hobby', text: 'Что нового ты попробовал(а) за последний год?' },
  { id: 9, category: 'hobby', text: 'Книга, фильм или сериал, который ты всем советуешь?' },
  { id: 10, category: 'fun', text: 'Если бы ты мог(ла) телепортироваться куда угодно прямо сейчас — куда?' },
  { id: 11, category: 'fun', text: 'Какая у тебя самая безобидная вредная привычка?' },
  { id: 12, category: 'fun', text: 'Суперсила на выбор: невидимость или полёт?' },
  { id: 13, category: 'deep', text: 'Что для тебя значит "хорошая жизнь"?' },
  { id: 14, category: 'deep', text: 'Какой совет ты бы дал(а) себе 10 лет назад?' },
  { id: 15, category: 'deep', text: 'Что тебя вдохновляет продолжать двигаться вперёд?' },
  { id: 16, category: 'work', text: 'Над каким проектом ты сейчас работаешь с наибольшим интересом?' },
  { id: 17, category: 'work', text: 'Что, по-твоему, стоит улучшить в наших внутренних процессах?' },
  { id: 18, category: 'work', text: 'Какой инструмент или лайфхак сильно упростил тебе работу?' },
]

const names = [
  'Анна Соколова', 'Дмитрий Волков', 'Мария Кузнецова', 'Иван Петров',
  'Елена Смирнова', 'Сергей Никитин', 'Ольга Морозова', 'Павел Егоров',
  'Наталья Фёдорова', 'Алексей Орлов', 'Юлия Воробьёва', 'Максим Зайцев',
]

const avatarColors = ['#FF5C00', '#FF8A3D', '#2D3142', '#0EA5E9', '#22C55E', '#A855F7']

export function makeEmployees() {
  return names.map((name, i) => {
    const interestsCount = 2 + (i % 4)
    return {
      id: i + 1,
      name,
      email: name.toLowerCase().replace(' ', '.').replace('ё', 'e') + '@firstswgroup.com',
      department: DEPARTMENTS[i % DEPARTMENTS.length],
      position: POSITIONS[i % POSITIONS.length],
      interests: shuffle(INTERESTS_POOL).slice(0, interestsCount),
      funFact: 'Люблю пробовать новое и делиться идеями.',
      meetingFormat: MEETING_FORMATS[i % MEETING_FORMATS.length],
      profileComplete: true,
      avatarColor: avatarColors[i % avatarColors.length],
      online: i % 3 !== 0,
    }
  })
}

export function makeRecentMeetings(employees) {
  const pairIndexes = [[0, 3], [1, 6], [2, 8], [5, 10]]
  const timeLabels = ['Сегодня, 10:24', 'Сегодня, 09:47', 'Вчера, 16:12', 'Вчера, 10:03']
  return pairIndexes
    .filter(([i, j]) => employees[i] && employees[j])
    .map(([i, j], idx) => ({
      id: idx + 1,
      a: employees[i],
      b: employees[j],
      time: timeLabels[idx],
    }))
}

export const TEAM_QUOTE = {
  text: 'Команды растут не в переписках, а в разговорах. Пять минут живого общения сближают сильнее, чем сто сообщений в чате.',
  author: 'Из принципов культуры SWC',
}

export function makeInvites() {
  return [
    { id: 1, email: 'ivan.novikov@firstswgroup.com', status: 'Принят', sentDate: '2026-06-20' },
    { id: 2, email: 'kira.pavlova@firstswgroup.com', status: 'Ожидает', sentDate: '2026-06-28' },
    { id: 3, email: 'oleg.titov@firstswgroup.com', status: 'Отправлен', sentDate: '2026-06-30' },
  ]
}

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(((i * 9301 + 49297) % 233280) / 233280 * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function initials(name) {
  return name.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase()
}
