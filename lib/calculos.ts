export type Instrumento = 'veeder' | 'vara';

export const ERROR_PERMISIBLE: Record<Instrumento, number> = {
  veeder: 0.03,
  vara: 0.01,
};

export type EstadoReclamo = 'ninguno' | 'faltante' | 'sobrante';

export interface ResultadoFaltantes {
  realDescargado: number;
  diferenciaMedicion: number;
  errorPermisible: number;
  errorCantidadFacturada: number;
  cantidadReclamar: number;
  estado: EstadoReclamo;
  mensaje: string;
}

/** Redondea a n decimales evitando errores de coma flotante. */
export const redondear = (v: number, n = 2) => {
  const f = 10 ** n;
  return Math.round((v + Number.EPSILON) * f) / f;
};

/** Texto del usuario: acepta coma o punto decimal. NaN si está vacío o es inválido. */
export const leerNumero = (s: string): number => {
  const t = s.trim().replace(',', '.');
  return t === '' || !/^-?\d*\.?\d+$|^-?\d+\.$/.test(t) ? NaN : Number(t);
};

/**
 * Fórmulas tal como las dictó el dueño (ver historial de la conversación), con sus correcciones:
 * - 2026-11-02: se descargó más de lo facturado = Sobrante; menos = Faltante.
 * - 2026-11-19: la diferencia de medición se muestra siempre positiva para que la cantidad a
 *   reclamar también lo sea (antes, con faltante, se sumaban dos negativos: −100 − 12 = −112).
 *   El signo real solo decide el mensaje. Si la diferencia no supera el margen permitido,
 *   no hay nada que reclamar.
 */
export function faltantesSobrantes(
  instrumento: Instrumento,
  medidaInicial: number,
  medidaFinal: number,
  cantidadFacturada: number,
): ResultadoFaltantes {
  const realDescargado = medidaFinal - medidaInicial;
  const diferenciaConSigno = redondear(realDescargado - cantidadFacturada, 6);
  const diferenciaMedicion = Math.abs(diferenciaConSigno);
  const errorPermisible = ERROR_PERMISIBLE[instrumento];
  const errorCantidadFacturada = errorPermisible * cantidadFacturada;
  const cantidadReclamar = Math.max(0, diferenciaMedicion - errorCantidadFacturada);

  const estado: EstadoReclamo =
    redondear(cantidadReclamar) === 0 ? 'ninguno' : diferenciaConSigno > 0 ? 'sobrante' : 'faltante';
  const mensaje =
    estado === 'ninguno'
      ? 'No existe Faltante o Sobrante'
      : estado === 'sobrante'
        ? 'Existe Sobrante'
        : 'Existe Faltante';

  return {
    realDescargado,
    diferenciaMedicion,
    errorPermisible,
    errorCantidadFacturada,
    cantidadReclamar,
    estado,
    mensaje,
  };
}

export interface ResultadoLineal {
  equivalenteBuscado: number;
  medicionBuscadaLitros: number;
}

/**
 * Interpolación y extrapolación usan la misma recta:
 * equivalente = ((y2 - y1) * (x - x1)) / (x2 - x1);  litros = equivalente + y1
 * Devuelve null si x2 == x1 (división por cero).
 */
export function lineal(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x: number,
): ResultadoLineal | null {
  if (x2 === x1) return null;
  const equivalenteBuscado = ((y2 - y1) * (x - x1)) / (x2 - x1);
  return { equivalenteBuscado, medicionBuscadaLitros: equivalenteBuscado + y1 };
}
