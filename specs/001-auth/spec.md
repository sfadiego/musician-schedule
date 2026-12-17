# 001 — Inicio de sesión y registro · Spec

**Estado:** terminada el 2026-12-15 (frontend simulado) · **Fecha:** 2026-12-14 · **Alcance:** frontend (simulado)

## Objetivo
Que administradores y músicos entren o creen su cuenta. No se crea ninguna cuenta real todavía.

## Historias
- Como usuario, quiero entrar con Google o con correo y contraseña para ver mi agrupación.
- Como administrador, quiero registrarme con mi agrupación para empezar a organizarla.
- Como músico, quiero registrarme y pedir unirme a mi agrupación para ver mis eventos.

## Criterios de aceptación
**Inicio de sesión**
- [x] CA-1 De arriba abajo: logotipo con el nombre de la app, botón de Google, campos de correo y contraseña, selector simulado de rol y enlace a registro. No hay campo de teléfono.
- [x] CA-2 Con correo inválido o sin contraseña, el error aparece junto al campo y no se entra. (Cuenta inexistente o contraseña incorrecta: pendiente de backend.)
- [x] CA-3 Mientras no haya cuentas, el inicio de sesión pide elegir un rol simulado (administrador o músico). Con datos de ejemplo, el administrador llega a su inicio y el músico a sus eventos, cada uno con su menú.

**Registro**
- [x] CA-4 Primero se elige el rol (opciones con flecha gris); se puede cambiar antes de enviar y los datos ya escritos se conservan.
- [x] CA-5 Con Google se llena el nombre y no se piden correo ni contraseña.
- [x] CA-6 Sin Google, el correo es obligatorio y la contraseña de 8 caracteres o más.
- [x] CA-7 El teléfono es obligatorio en ambos roles, de 10 dígitos; es dato de contacto y no sirve para entrar.
- [x] CA-8 Músico, en orden: nombre, teléfono, instrumentos (al menos uno), estado y agrupación (opcionales).
- [x] CA-9 Administrador: nombre, teléfono, nombre de la agrupación y estado (opcional); los instrumentos solo si marca "Toco un instrumento", y son opcionales.
- [x] CA-10 Los instrumentos se eligen en un selector múltiple con búsqueda en el catálogo; si no existe, se agrega. Las opciones marcadas se ven como etiquetas y la primera es la principal (se puede cambiar cuál). Cualquiera puede agregar uno nuevo, sin revisión por ahora.
- [x] CA-11 La búsqueda de agrupación muestra solo nombre y estado, filtrada por el estado elegido.
- [x] CA-12 Al elegir una agrupación se simula la solicitud para unirse: aparece "Solicitud enviada" y no se guarda nada (el guardado queda para el backend).
- [x] CA-12b Si no existe, se avisa y se puede seguir sin agrupación o invitar al administrador por WhatsApp.
- [x] CA-13 Un nombre de agrupación repetido en el mismo estado solo avisa; nunca bloquea.

**General**
- [x] CA-14 Funciona en celular y computadora, con teclado, y muestra "Enviando" durante una demora simulada de medio segundo.

**Músico sin agrupación**
- [x] CA-15 En sus eventos aparece el aviso "Espera a que un administrador te agregue", con dos acciones: unirme a una agrupación (búsqueda y solicitud simulada) y crear una agrupación (lleva a una pantalla pendiente del feature de agrupaciones).

**Invitación por enlace**
- [x] CA-16 Quien abre un enlace de invitación (enviado por WhatsApp por un administrador u otro músico) ve que fue invitado y elige entre crear su cuenta (registro) o iniciar sesión.
- [x] CA-17 El inicio de sesión no muestra ningún enlace a la invitación.

## Reglas que aplica
`docs/reglas-de-negocio.md` 2.1 y 2.2. Prototipo: `#login` y `#registro`, salvo que el teléfono ya no sirve para entrar.

## Fuera de alcance
Generar y mandar el enlace de invitación y vincularlo a una ficha (2.1b), crear la agrupación (su pantalla), recuperar la contraseña, código por correo, cuentas reales y guardar solicitudes.

## Dudas abiertas
Ninguna dentro del alcance. Pendiente de otro feature: si el músico que crea una agrupación queda como su administrador (**[P]**). La recuperación de contraseña sigue **[?]** y queda fuera.
