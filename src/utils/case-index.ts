const MENU_ITEM = /<h2\b[^>]*\bdata-menu="[^"]*"[^>]*>/g

const attribute = (tag: string, name: string): string =>
  (tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? '')
    .replaceAll('&#34;', '"')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&')

interface MenuItem {
  label: string
  href: string
}

// Lee las secciones ya dibujadas y arma el índice en el mismo orden de la página.
export function buildCaseIndex(html: string, caseName: string): MenuItem[] {
  const items = (html.match(MENU_ITEM) ?? []).map((tag) => ({
    label: attribute(tag, 'data-menu'),
    href: `#${attribute(tag, 'id')}`
  }))

  const repeated = items.find(
    ({ href }, i) => items.findIndex((item) => item.href === href) !== i
  )
  if (repeated !== undefined) {
    throw new Error(
      `${caseName}: hay dos secciones con el nombre "${repeated.label}" en el índice.`
    )
  }

  return items[0]?.href === '#resumen'
    ? items
    : [{ label: 'Inicio', href: '#top' }, ...items]
}
