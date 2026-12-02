import { durrieu } from "./durrieu";
import { esconecta } from "./esconecta";
import { faroDeLosTriangulos } from "./faro-de-los-triangulos";
import { grupoOesteSeguros } from "./grupo-oeste-seguros";
import { planMiCasa } from "./plan-mi-casa";
import { plantuvieji } from "./plantuvieji";
import { portfolio } from "./portfolio";
import { tallerpro } from "./tallerpro";
import { temploDeLasAsintotas } from "./templo-de-las-asintotas";
import type { Project } from "./types";

/**
 * El orden de este arreglo es el orden en la página (decidido el 2026-10-21):
 * alterna trabajo con clientes y proyectos propios, y arranca por el de mayor
 * alcance full stack. Con una cantidad impar, el primero ocupa el ancho completo.
 */
export const projects: readonly Project[] = [
  durrieu,
  // Era Mecánica Dealbera (freelance); desde el 2026-12-02 es TallerPro, producto propio.
  tallerpro,
  temploDeLasAsintotas,
  planMiCasa,
  esconecta,
  // Sumado el 2026-11-11. Va lejos del Templo, del que deriva, para que no queden lado a lado en la grilla, y
  // corta la seguidilla de casos de Mecantronic.
  faroDeLosTriangulos,
  grupoOesteSeguros,
  // Sumado el 2026-10-23, después de Grupo Oeste para no juntar tres casos de Mecantronic seguidos.
  plantuvieji,
  portfolio,
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export type { Project, ProjectContext, ProjectCopy, ProjectShot, ProjectStatus } from "./types";
