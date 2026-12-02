## ADDED Requirements

### Requirement: Aviso de receso
Con `receso.activo: true` y título y texto reales, si la última charla ya terminó o no hay una próxima charla con fecha, la tarjeta de la próxima charla SHALL mostrar el aviso de receso (título y texto de `data/sitio.js`) y un enlace a la videoteca, en lugar del contador, «Cuándo» y los botones de Zoom y Calendar. Con una próxima charla con fecha que todavía no terminó, MUST mostrarse la charla. Con `activo: false` o un texto con placeholder, MUST NOT mostrarse el aviso.

#### Scenario: Terminó la última charla del año
- **WHEN** el receso está activo y ya pasó la charla del 04/12/2026 sin otra cargada
- **THEN** la tarjeta dice «Receso de verano» y «Las charlas vuelven en marzo de 2027, después de la Vendimia. Mientras tanto, mirá las charlas anteriores en la videoteca.», con un enlace «Ver la videoteca», sin contador ni Zoom

#### Scenario: Hay una charla anunciada
- **WHEN** el receso está activo pero hay una charla con fecha futura
- **THEN** la tarjeta muestra esa charla con su contador

#### Scenario: Receso desactivado
- **WHEN** `receso.activo` es `false` y la última charla terminó
- **THEN** la tarjeta vuelve a «La próxima charla se anunciará pronto»
