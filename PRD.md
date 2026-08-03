# PRD — Sistema de Citas Médicas

## Resumen Ejecutivo

- **Producto:** Sistema de Citas Médicas (aplicación web responsiva).
- **Problema:** Pacientes y personal clínico necesitan reservar y gestionar citas de forma rápida y confiable sin depender de llamadas telefónicas.
- **Propuesta:** Interfaz web con autenticación, búsqueda de disponibilidad, creación/gestión de citas y dashboard para pacientes y personal.

## Objetivos y Métricas

- **Adopción:** 1,000 usuarios registrados en 3 meses.
- **Eficiencia:** Tiempo medio de reserva < 2 minutos.
- **Fiabilidad:** Disponibilidad 99% durante horario laboral.
- **Calidad:** Cobertura de tests >= 80% en componentes críticos.

## Usuarios / Personas

- **Paciente:** Reserva, ve y cancela citas.
- **Médico/Profesional:** Consulta agenda, confirma/rechaza citas.
- **Administrador/Recepción:** Gestiona horarios, usuarios y reportes.

## Casos de Uso Principales

- Reservar cita (selección de servicio, proveedor, fecha/hora, confirmación).
- Ver próximas y pasadas (dashboard).
- Cancelar o reprogramar cita.
- Autenticación: registro, login y recuperación de contraseña.

## Alcance (MVP)

- Incluye: autenticación básica, formulario de creación de cita, listado/dashboard de citas, mocks para desarrollo y tests básicos.
- Excluye (fase posterior): pagos, integración con calendarios externos, notificaciones SMS/Push avanzadas.

## Requisitos Funcionales

1. Autenticación: registro y login con validaciones y manejo de sesiones.
2. Crear cita: formulario con validación de fecha/hora y prevención de solapamientos (a nivel mock/servidor).
3. Listado de citas: visualización en cards con estados (pendiente, confirmada, cancelada).
4. Dashboard paciente: resumen de próximas citas y acciones (cancelar/reprogramar).
5. Mocks/API: endpoints mock para auth y paciente para facilitar desarrollo y testing (ya presentes en el repositorio).

## Requisitos No Funcionales

- Rendimiento: respuesta <300ms en vistas principales en entorno local.
- Seguridad: uso de HTTPS, almacenamiento seguro de tokens y validaciones del lado servidor/mock.
- Accesibilidad: cumplimiento básico WCAG (roles ARIA, navegación por teclado).
- Internacionalización: soporte inicial en español.
- Testing: tests unitarios e integrados con `vitest`.

## Flujos UX (alto nivel)

- Flujo paciente: Inicio → Login/Registro → Buscar servicio/proveedor → Seleccionar fecha/hora → Confirmar → Ver en Dashboard.
- Flujo admin: Login → Panel administración → Crear/editar cita → Notificar usuario (implementación posterior).

## Criterios de Aceptación

- Registro/login exitoso redirige al dashboard.
- Crear cita válida aparece en el listado de próximas citas.
- Cancelar cita cambia estado y la remueve de próximas.
- Tests automatizados para flujos críticos ejecutables con `npx vitest`.

## Cronograma Estimado (4 semanas)

- Semana 1: Autenticación y estructura de proyecto + mocks.
- Semana 2: Formulario de creación de citas y validaciones.
- Semana 3: Dashboard paciente y listado de citas.
- Semana 4: Tests, QA, documentación y preparación de PR.

## Riesgos y Mitigaciones

- Conflictos de horario: validar en cliente y servidor/mock; pruebas de borde.
- Datos insuficientes para pruebas: ampliar fixtures y mocks.
- Problemas de accesibilidad: revisiones automáticas y pruebas manuales.

## Entregables

- Documento PRD (este archivo).
- Historias de usuario y backlog priorizado.
- Implementación MVP con tests y mocks.
- PR inicial con checklist de QA.

---

Si quieres, abro un PR inicial con este archivo y añado la descripción del PR.
