import type { TantricProfile } from '@todo-esta-bien/numerodon'

import type { Attribute } from './attributes'

export const TANTRIC_ATTRIBUTES: Attribute<keyof TantricProfile>[] = [
  { key: 'soul', name: 'Alma', calculation: 'Día de nacimiento' },
  { key: 'divineGift', name: 'Regalo Divino', calculation: 'Últimas dos cifras del año de nacimiento' },
  { key: 'karma', name: 'Karma', calculation: 'Mes de nacimiento' },
  { key: 'lastLife', name: 'Vida Pasada', calculation: 'Año de nacimiento' },
  { key: 'path', name: 'Camino', calculation: 'Día + mes + año de nacimiento' },
]
