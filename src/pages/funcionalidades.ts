// Adreça de la web antiga (abril de 2026). És una ruta «a demanda» i no una redirecció de la configuració
// perquè ha de respondre també amb la barra final (/funcionalidades/), que és la forma que servia la web antiga.
import type { APIRoute } from 'astro'

export const prerender = false
export const ALL: APIRoute = ({ redirect }) => redirect('/#passos', 301)
