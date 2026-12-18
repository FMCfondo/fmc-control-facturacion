// «Hoy» es el día de Bogotá, no el de Londres: con toISOString(), desde las 7 p. m. ya era mañana
// y un pago del 31 de diciembre podía quedar en el año siguiente. Sirve en el servidor y en el navegador.
const BOGOTA = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" });

/** La fecha de hoy en Bogotá, 'AAAA-MM-DD'. */
export const hoyBogota = (ahora = new Date()) => BOGOTA.format(ahora);

/** Hoy en Bogotá como Date al mediodía (para restar días sin corrimientos de zona). */
export const hoyBogotaMediodia = (ahora = new Date()) => new Date(hoyBogota(ahora) + "T12:00:00");
