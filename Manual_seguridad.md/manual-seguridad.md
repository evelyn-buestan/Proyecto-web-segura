# Manual de Validación de Contraseñas Robustas

**Responsable:** Encargado de Seguridad Web
**Proyecto:** Proyecto-web-segura
**Versión:** 1.0
**Fecha:** 26/07/2026
**Universidad:** Universidad de Cuenca

## 1. Requisitos Mínimos
1. **Longitud**: Mínimo 12 caracteres
2. **Complejidad**: Debe contener al menos:
   - 1 Mayúscula [A-Z]
   - 1 Minúscula [a-z]
   - 1 Número [0-9]
   - 1 Carácter especial [!@#$%^&*()]
3. **Prohibido**: Nombres, fechas, secuencias como "1234", "abcd"
4. **Bloqueo**: 3 intentos fallidos = bloqueo 15 minutos

## 2. Ejemplos
**Válida:** `Cuenca#2026.Segura!`
**No válida:** `12345678`, `evelyn2026`

## 3. Procedimiento para el validador
Al registrar/actualizar contraseña, el sistema debe:
1. Validar longitud y complejidad con expresión regular
2. Comparar contra lista de contraseñas comunes
3. Guardar solo el hash en la BD, nunca el texto plano
4. Forzar cambio cada 90 días