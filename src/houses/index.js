import { buildHouseC01 } from './c01.js';
import { buildHouseC02 } from './c02.js';
import { buildHouseC03 } from './c03.js';
import { buildHouseC04 } from './c04.js';
import { buildHouseC05 } from './c05.js';
import { buildHouseC06 } from './c06.js';
import { buildHouseC07 } from './c07.js';
import { buildHouseC08 } from './c08.js';
import { buildHouseC10 } from './c10.js';
import { buildHouseC12 } from './c12.js';
import { buildHouseC13 } from './c13.js';
import { buildHouseC14 } from './c14.js';
import { buildHouseC15 } from './c15.js';
import { buildHouseC16 } from './c16.js';
import { buildHouseC17 } from './c17.js';
import { buildHouseC18 } from './c18.js';
import { buildHouseC20 } from './c20.js';
import { buildHouseC23 } from './c23.js';
import { buildHouseC24 } from './c24.js';
import { buildHouseC25 } from './c25.js';
import { buildHouseC26 } from './c26.js';
import { buildHouseC27 } from './c27.js';
import { buildHouseC31 } from './c31.js';
import { buildHouseC32 } from './c32.js';
import { buildHouseC33 } from './c33.js';
import { buildHouseC34 } from './c34.js';
import { buildHouseC44 } from './c44.js';
import { buildHouseC45 } from './c45.js';

/**
 * Registro central de casas modeladas a mano en 3D.
 * Para añadir una casa nueva, copia `_template.js` a `cXX.js`, impórtala arriba
 * y añade su código catastral aquí.
 */
const CUSTOM_HOUSES = {
  'C-01': buildHouseC01,
  'C-02': buildHouseC02,
  'C-03': buildHouseC03,
  'C-04': buildHouseC04,
  'C-05': buildHouseC05,
  'C-06': buildHouseC06,
  'C-07': buildHouseC07,
  'C-08': buildHouseC08,
  'C-10': buildHouseC10,
  'C-12': buildHouseC12,
  'C-13': buildHouseC13,
  'C-14': buildHouseC14,
  'C-15': buildHouseC15,
  'C-16': buildHouseC16,
  'C-17': buildHouseC17,
  'C-18': buildHouseC18,
  'C-20': buildHouseC20,
  'C-23': buildHouseC23,
  'C-24': buildHouseC24,
  'C-25': buildHouseC25,
  'C-26': buildHouseC26,
  'C-27': buildHouseC27,
  'C-31': buildHouseC31,
  'C-32': buildHouseC32,
  'C-33': buildHouseC33,
  'C-34': buildHouseC34,
  'C-44': buildHouseC44,
  'C-45': buildHouseC45,
};

export function hasCustomHouseModel(building) {
  return !!(building && CUSTOM_HOUSES[building.id]);
}

export function buildCustomHouse(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  return CUSTOM_HOUSES[b.id](group, b, getElevation, materials, clickableMeshes, collisionPolys);
}

export function getModeledHouseIds() {
  return Object.keys(CUSTOM_HOUSES);
}
