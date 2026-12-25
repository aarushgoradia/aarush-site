// writing pages need the shared styles, the clock in the top bar, and the section list on long pieces
import './style.css'
import { startClock } from './live.js'
import { startToc } from './toc.js'

startClock()
startToc()
