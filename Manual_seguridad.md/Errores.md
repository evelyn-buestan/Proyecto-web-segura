# Registro de Errores y Control de Versiones

### Error #001 - Validación de login
**Fecha:** 26/07/2026
**Hora:** 10:30 AM
**Descripción del error:** Se subió el commit donde la validación de contraseña aceptaba campos vacíos. Riesgo de seguridad alto.
**Commit con error:** commit_inicial
**Detectado por:** Pruebas de caja negra
**Severidad:** Alta

**Acción correctiva:**
Se realizó rollback al estado anterior usando:
`git revert HEAD`
Se creó el commit `Fix: Eliminar validación vacía`

**Resultado:** Error corregido. Se agregó validación en frontend y backend.
**Estado:** Cerrado
