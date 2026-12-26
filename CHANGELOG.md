# Changelog — Padrino Store

Cada release de GitHub usa este archivo como cuerpo (`body`) del release.
El diálogo de actualización en la app lo parsea y muestra como lista.

**Formato:** una línea por cambio. El CI toma todo lo que hay bajo
"Próxima release" hasta "## Archivo" y lo publica como notas del release.

---

## Próxima release

- ACTUALIZACIÓN OFICIAL — PADRINO STORE
- Update de emergencia.
- Implementado: servicios debrid (Real-Debrid, AllDebrid, TorBox y Premiumize) en Ajustes → Descargas. Con tu clave API, la tienda le pide al servicio un enlace directo para los hosts lentos (VikingFile, AkiraBox, 1fichier, MediaFire, Datanodes, Buzzheavier, Archive.org, GoFile y más según el servicio) y descarga desde sus servidores; si no hay clave o el servicio dice que no, la descarga sigue por el enlace de siempre. La clave se escribe con el teclado, se pega desde un móvil tras escanear un código QR, o se lee de un padrino-debrid.txt en un pendrive, y un botón comprueba de quién es.
- Implementado: en Debrid, **Poner la clave desde un móvil** muestra un código QR. El teléfono, en la misma red, abre la página de la consola y ahí se pega la clave API; no hace falta escribirla con el mando. El servidor de esa página se enciende solo mientras dura el alta y no deja el control desde el móvil activado.
- Corregido: al guardar la clave de debrid desde el móvil, la página esperaba unos segundos, vaciaba el campo y la consola no recibía la clave. El alta desde el teléfono ahora guarda la clave, y mientras dura esa pantalla la página no muestra el campo para encolar descargas.

## Archivo

El historial de versiones anteriores vive en las releases de GitHub
(https://github.com/B4ckd0orl/Padrino-Store/releases).
