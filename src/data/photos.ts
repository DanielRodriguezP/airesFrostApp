import split500 from '../assets/images/system-split-500.jpg'
import split960 from '../assets/images/system-split-960.jpg'
import cassette500 from '../assets/images/system-cassette-500.jpg'
import cassette960 from '../assets/images/system-cassette-960.jpg'
import ducted500 from '../assets/images/system-ducted-500.jpg'
import ducted960 from '../assets/images/system-ducted-960.jpg'
import vrf500 from '../assets/images/system-vrf-500.jpg'
import vrf960 from '../assets/images/system-vrf-960.jpg'
import floorCeiling500 from '../assets/images/system-floor-ceiling-500.jpg'
import floorCeiling960 from '../assets/images/system-floor-ceiling-960.jpg'
import industrial960 from '../assets/images/industrial-plant-960.jpg'
import industrial1600 from '../assets/images/industrial-plant-1600.jpg'
import aboutInstallation500 from '../assets/images/about-installation-500.jpg'
import aboutInstallation960 from '../assets/images/about-installation-960.jpg'
import aboutRooftop500 from '../assets/images/about-rooftop-500.jpg'
import aboutRooftop960 from '../assets/images/about-rooftop-960.jpg'
import type { Photo } from '../types'

/**
 * Fotografías ilustrativas de Wikimedia Commons (licencias CC: exigen atribución).
 * Reemplazar por fotografías reales de la empresa cuando estén disponibles.
 */

export const splitPhoto: Photo = {
  src: split960,
  srcSet: `${split500} 500w, ${split960} 960w`,
  width: 960,
  height: 532,
  alt: 'Evaporadora tipo split instalada en una pared',
  credit: {
    author: 'Dinkun Chen',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Panasonic_AIR_CONDITIONER_INDOOR_UNIT_CS-C10KJ2_(2).jpg',
  },
}

export const cassettePhoto: Photo = {
  src: cassette960,
  srcSet: `${cassette500} 500w, ${cassette960} 960w`,
  width: 960,
  height: 833,
  alt: 'Unidad cassette de cuatro vías empotrada en el techo',
  credit: {
    author: 'Nameless245',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hitachi_cassette_air_conditioner.jpg',
  },
}

export const ductedPhoto: Photo = {
  src: ducted960,
  srcSet: `${ducted500} 500w, ${ducted960} 960w`,
  width: 960,
  height: 720,
  alt: 'Técnico instalando ductos de aire acondicionado bajo la placa de un edificio',
  credit: {
    author: 'MTA Capital Construction Mega Projects',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:HVAC_ductwork_in_the_women%E2%80%99s_bathroom_of_the_future_LIRR_passenger_terminal._(CM014B,_12-20-2018)_(31468440477).jpg',
  },
}

export const vrfPhoto: Photo = {
  src: vrf960,
  srcSet: `${vrf500} 500w, ${vrf960} 960w`,
  width: 960,
  height: 720,
  alt: 'Fila de unidades condensadoras de aire acondicionado en la cubierta de un edificio',
  credit: {
    author: 'Kgbo',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Air_Conditioning_units_on_the_roof,_hospital_building,_2021,_03.jpg',
  },
}

export const floorCeilingPhoto: Photo = {
  src: floorCeiling960,
  srcSet: `${floorCeiling500} 500w, ${floorCeiling960} 960w`,
  width: 960,
  height: 761,
  alt: 'Equipo piso-techo suspendido del techo de un local',
  credit: {
    author: 'Nameless245',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Daikin_ceiling_suspended_air_conditioner.jpg',
  },
}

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

export const aboutInstallationPhoto: Photo = {
  src: aboutInstallation960,
  srcSet: `${aboutInstallation500} 500w, ${aboutInstallation960} 960w`,
  width: 960,
  height: 720,
  alt: 'Técnico en una plataforma elevadora instalando ductos de climatización',
  credit: {
    author: 'MTA Capital Construction Mega Projects',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Installing_ductwork_in_the_new_LIRR_passenger_concourse._(CM014B,_1-24-2019)_(39941606543).jpg',
  },
}

export const aboutRooftopPhoto: Photo = {
  src: aboutRooftop960,
  srcSet: `${aboutRooftop500} 500w, ${aboutRooftop960} 960w`,
  width: 960,
  height: 720,
  alt: 'Unidades de climatización en una cubierta con sus tuberías de cobre instaladas',
  credit: {
    author: 'MTA Capital Construction Mega Projects',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Installation_of_copper_piping_for_the_air_handling_units_located_on_the_roof_of_the_50th_Street_ventilation_facility._(CM014B,_2-06-2018)_(40173012651).jpg',
  },
}
