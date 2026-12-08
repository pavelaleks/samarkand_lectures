import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  IS_URL,
  IS_COLAB,
  IS_STATS,
  IS_BY_LECTURE,
  IS_TASKS,
  IS_DATA,
  IS_CITE,
  isLink,
} from '../data/iterSibiricum'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function H2({ kicker, children, sub }) {
  return (
    <header className="mb-5">
      {kicker && (
        <p className="text-xs font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300 mb-1">{kicker}</p>
      )}
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{children}</h2>
      {sub && <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-3xl leading-relaxed">{sub}</p>}
    </header>
  )
}

export default function IterSibiricum() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <Link
        to="/courses/digital-humanities"
        className="inline-flex items-center gap-2 text-teal-700 dark:text-teal-400 hover:underline mb-6 font-medium"
      >
        ← К курсу
      </Link>

      <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
        <p className="text-sm font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300 mb-2">
          Исследовательский корпус курса · открытые данные
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">Iter Sibiricum</h1>
        <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 max-w-3xl leading-relaxed mb-3">
          Европейские травелоги о Сибири и её народах, 1800–1930: электронная библиотека, конкорданс, атлас маршрутов,
          карточки народов и сети связей.
        </p>
        <p className="text-base text-gray-600 dark:text-gray-400 max-w-3xl leading-relaxed mb-6">
          На Бунине вы учитесь методу на маленьком корпусе. Iter Sibiricum показывает, как те же методы курса
          работают в настоящем исследовательском проекте: многоязычный корпус, выверенная разметка, проверка по
          источнику, открытые данные с DOI.
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          <a
            href={IS_URL}
            {...ext}
            className="px-5 py-3 rounded-xl bg-teal-700 hover:bg-teal-600 text-white font-semibold shadow-sm"
          >
            Открыть iter-sibiricum.ru ↗
          </a>
          <a
            href={IS_COLAB}
            {...ext}
            className="px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold shadow-sm"
          >
            ▶ Данные в Colab
          </a>
          <a
            href="#tasks"
            className="px-5 py-3 rounded-xl border-2 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white font-semibold hover:border-teal-500"
          >
            5 заданий ↓
          </a>
        </div>

        <dl className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {IS_STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4"
            >
              <dt className="text-2xl sm:text-3xl font-bold text-teal-700 dark:text-teal-300">{s.value}</dt>
              <dd className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-snug mt-1">{s.label}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 max-w-3xl">
          Тексты — на языках оригинала, интерфейс — на русском и английском (переключатель RU/EN в шапке). Ресурс
          создан в рамках того же гранта, что и материалы этого курса.
        </p>
      </motion.header>

      <section className="mb-14">
        <H2
          kicker="Лекции курса → настоящий проект"
          sub="Каждый метод, который вы пробуете на «Тёмных аллеях», здесь доведён до исследовательского результата. Смотрите не только на что получилось, но и на процедуру: как это описать в главе «Методология»."
        >
          Методы курса в Iter Sibiricum
        </H2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {IS_BY_LECTURE.map((r) => (
            <article
              key={r.method + r.hash}
              className="flex flex-col rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-5"
            >
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Link
                  to={`/courses/digital-humanities?open=${r.lecture}`}
                  className="text-xs font-bold px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 dark:bg-sky-900/40 dark:text-sky-100 hover:underline"
                >
                  Лекция {r.lecture}
                </Link>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{r.method}</h3>
              </div>
              <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed flex-1">{r.what}</p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <a href={isLink(r.hash)} {...ext} className="font-semibold text-teal-700 dark:text-teal-300 hover:underline">
                  {r.cta} ↗
                </a>
                {r.methodId && (
                  <Link
                    to={`/courses/digital-humanities/navigator#method-${r.methodId}`}
                    className="text-gray-500 dark:text-gray-400 hover:underline"
                  >
                    Карточка метода в навигаторе →
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="tasks" className="mb-14 scroll-mt-24">
        <H2
          kicker="Практикум · 20–30 минут на задание"
          sub="Задания можно делать на паре или дома. Каждое заканчивается тем, что вы переносите на свою диссертацию."
        >
          5 заданий на Iter Sibiricum
        </H2>
        <ol className="space-y-4">
          {IS_TASKS.map((t) => (
            <li
              key={t.n}
              className="rounded-2xl border-2 border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/10 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                <span className="w-8 h-8 rounded-full bg-teal-700 text-white font-bold flex items-center justify-center flex-shrink-0 self-center">
                  {t.n}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">{t.title}</h3>
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">{t.lecture}</span>
              </div>
              <p className="text-gray-800 dark:text-gray-200 leading-relaxed mb-2">{t.steps}</p>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-3">
                <span className="font-semibold">Результат: </span>
                {t.result}
              </p>
              <a
                href={t.colab ? IS_COLAB : isLink(t.hash)}
                {...ext}
                className={`inline-block px-4 py-2 rounded-xl text-sm font-semibold text-white ${
                  t.colab ? 'bg-amber-600 hover:bg-amber-500' : 'bg-teal-700 hover:bg-teal-600'
                }`}
              >
                {t.colab ? '▶ Открыть блокнот в Colab' : 'Открыть в Iter Sibiricum ↗'}
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-14">
        <H2
          kicker="Для своей работы"
          sub="Все данные открыты. Их можно загрузить в Colab, QGIS или свою веб-панель (пары 13–14) и использовать в диссертации со ссылкой на ресурс."
        >
          Данные, код и блокнот
        </H2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {IS_DATA.map((d) => (
            <a
              key={d.title}
              href={d.href}
              {...ext}
              className={`group flex flex-col rounded-2xl p-5 transition-all hover:shadow-lg ${
                d.strong
                  ? 'border-2 border-amber-400 dark:border-amber-600 bg-amber-50/80 dark:bg-amber-950/20'
                  : 'border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-teal-400'
              }`}
            >
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{d.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed flex-1">{d.text}</p>
              <span className="mt-3 text-sm font-semibold text-teal-700 dark:text-teal-300 group-hover:underline">
                {d.cta} ↗
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <H2 kicker="В списке литературы и в паспорте корпуса">Как сослаться</H2>
        <p className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4 text-sm sm:text-base text-gray-800 dark:text-gray-200 leading-relaxed font-serif">
          {IS_CITE}
        </p>
        <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
          Цитату из травелога указывайте по изданию и странице: для изданий из Internet Archive абзацы в читалке привязаны к страницам скана.
          Подробности — в разделах{' '}
          <a href={isLink('#about')} {...ext} className="underline">
            «О проекте»
          </a>{' '}
          и{' '}
          <a href={isLink('#scope')} {...ext} className="underline">
            «Границы, категории, глоссарий»
          </a>
          .
        </p>
      </section>

    </div>
  )
}
