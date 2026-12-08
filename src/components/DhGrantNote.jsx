export const DH_GRANT = {
  number: '25-28-20397',
  title:
    'Межнациональные отношения в Сибири в рецепции европейских путешественников конца XIX – начала XX вв.',
  url: 'https://rscf.ru/project/25-28-20397/',
}

/**
 * Благодарность гранту РНФ для материалов курса «Цифровые гуманитарные науки».
 * variant="card" — блок на странице курса; variant="inline" — строка в подвале.
 */
export default function DhGrantNote({ variant = 'card', className = '' }) {
  const text = (
    <>
      Материалы курса разработаны при поддержке гранта Российского научного фонда, проект №&nbsp;
      <a
        href={DH_GRANT.url}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-dotted underline-offset-2 hover:text-teal-700 dark:hover:text-teal-300"
      >
        {DH_GRANT.number}
      </a>{' '}
      «{DH_GRANT.title}».
    </>
  )

  if (variant === 'inline') {
    return <p className={`text-xs text-gray-500 dark:text-gray-400 ${className}`}>{text}</p>
  }

  return (
    <aside
      className={`rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/20 px-4 py-3 text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed ${className}`}
    >
      {text}
    </aside>
  )
}
