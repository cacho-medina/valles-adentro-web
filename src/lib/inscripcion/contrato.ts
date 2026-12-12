/**
 * Huella del contrato de inscripción (`schema.ts`).
 *
 * `schema.ts` tiene que ser idéntico en el panel y en el sitio. Los dos repos guardan
 * esta misma huella y un test la compara con su copia del archivo: si alguien cambia
 * el contrato en un solo lado, el test falla.
 *
 * Para cambiar el contrato: editá `schema.ts` igual en los dos repos y actualizá esta
 * constante en ambos con la huella nueva (`sha256` del archivo con saltos de línea LF).
 */
export const CONTRATO_SHA256 = "d44e51625bd719fbd2e6b73eb2a1680e166d9edb838b8a6bc9eba641d051adb6";
