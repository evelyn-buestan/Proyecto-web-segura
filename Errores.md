# Registro de Errores de Seguridad

### Error #001 - Validación de login desactivada
**Fecha:** 26/07/2026
**Hora:** 22:18
**Descripción del error:** Se subió el archivo login.js con la validación de contraseña comentada. Cualquier contraseña era aceptada, riesgo crítico de seguridad.
**Commit con error:** `2aac202` - error: Desactivar validación de contraseña
**Detectado por:** Revisión de código propia
**Severidad:** Crítica

**Acción correctiva:**
Se aplicó rollback con `Revert changes in commit` desde GitHub Desktop.
**Commit de solución:** `560b2f5` - Revert "error: Desactivar validación de contraseña"
Se restauró la validación de longitud de contraseña.

**Resultado:** Error corregido exitosamente.
**Estado:** Cerrado
**Responsable:** ebuestan13-eng
