import aboutRooftop from '../assets/images/about-rooftop-960.jpeg'
import cabinets from '../assets/images/system-cabinets-960.jpeg'
import cassette from '../assets/images/system-cassette-960.jpeg'
import chiller from '../assets/images/system-chiller-960.png'
import ducteria from '../assets/images/system-ducteria-960.jpeg'
import evaporative from '../assets/images/system-evaporativo-960.jpeg'
import floorCeiling from '../assets/images/system-floor-ceiling-1200.jpg'
import industrial1600 from '../assets/images/industrial-plant-1600.jpg'
import industrial960 from '../assets/images/industrial-plant-960.jpg'
import portable from '../assets/images/system-portable-960.jpeg'
import split from '../assets/images/system-split-960.jpeg'
import vrf from '../assets/images/system-vrf-960.jpeg'
import type { Photo, PhotoCredit } from '../types'

/**
 * Fotografías del sitio. Las dimensiones son las reales de cada archivo (evitan saltos de
 * diseño al cargar). Los nombres de archivo son históricos: no indican el ancho real.
 * Solo la foto de la sección Industrial es de terceros y lleva crédito.
 */
function photo(src: string, width: number, height: number, alt: string, credit?: PhotoCredit): Photo {
  return { src, srcSet: `${src} ${width}w`, width, height, alt, ...(credit && { credit }) }
}

export const splitPhoto = photo(split, 1600, 1200, 'Equipo split de pared recién instalado, aún con su plástico protector')
export const cassettePhoto = photo(cassette, 1600, 1200, 'Unidad cassette de cuatro vías instalada en el cielo raso de una oficina')
export const ductedPhoto = photo(ducteria, 1600, 1200, 'Unidad de manejo de aire y ductos instalados en el techo de una oficina')
export const vrfPhoto = photo(vrf, 1600, 1200, 'Dos unidades condensadoras de aire acondicionado instaladas bajo un alero')
export const floorCeilingPhoto = photo(floorCeiling, 1200, 675, 'Equipo piso-techo suspendido del techo de un local comercial')
export const cabinetsPhoto = photo(cabinets, 1200, 900, 'Lavado a presión de la serpentina de una unidad condensadora')
export const evaporativePhoto = photo(evaporative, 1200, 1160, 'Interior de un enfriador evaporativo con su panel humedecido y su ventilador')
export const chillerPhoto = photo(chiller, 1200, 1600, 'Técnico midiendo con una pinza amperimétrica dentro de un tablero eléctrico')
export const portablePhoto = photo(portable, 1600, 1200, 'Serpentina y estructura de un equipo de aire acondicionado desmontado')

export const aboutInstallationPhoto = photo(ducteria, 1600, 1200, 'Ductería y unidad de aire instaladas en el techo de una oficina')
export const aboutRooftopPhoto = photo(aboutRooftop, 1600, 1200, 'Ductos de climatización y luminarias en el cielo raso de un espacio de trabajo')

export const industrialPhoto: Photo = {
  src: industrial1600,
  srcSet: `${industrial960} 960w, ${industrial1600} 1600w`,
  width: 1600,
  height: 1200,
  alt: 'Cuarto técnico con unidades manejadoras de aire y red de ductos aislados',
  credit: {
    author: 'Kgbo',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Air_handling_units_in_large_commercial_building,_Brisbane.jpg',
  },
}
