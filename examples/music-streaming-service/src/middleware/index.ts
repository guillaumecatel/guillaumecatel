import { sequence } from 'astro:middleware'

import paraglideMiddleware from './paraglide'
import serverIslandsMiddleware from './server-islands'

export const onRequest = sequence(paraglideMiddleware, serverIslandsMiddleware)
