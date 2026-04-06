# Performance Tests - k6

## Descripción

Pruebas de rendimiento sobre la API pública:  
**https://automationexercise.com/api_list**

Evalúan tiempos de respuesta, tasa de errores y comportamiento bajo carga concurrente usando [k6](https://k6.io/).

---

## Requisitos

- [k6](https://k6.io/docs/getting-started/installation/) instalado globalmente

Verificar instalación:

```bash
k6 version
```

---

## Estructura del proyecto

```
performance-tests/
├── checks/
│   └── apiChecks.js        # Funciones de validación (status, tiempo de respuesta, body)
├── config/
│   ├── base.js             # Opciones globales de k6: escenarios, thresholds, tags
│   └── environments.js     # URLs y timeouts por ambiente (dev, qa, prod)
├── data/
│   └── users.js            # Factories de payloads para crear/actualizar usuarios
├── flows/
│   ├── userCrudFlow.js     # Flujo CRUD completo: GET → POST → PUT → DELETE
│   ├── userFlow.js         # Ciclo de vida de usuario: crear → login → consultar → eliminar
│   └── userReadFlow.js     # Flujo de solo lectura: productos, marcas y búsqueda
├── results/
│   └── (reportes generados aquí)
├── services/
│   ├── api.js              # Constantes de endpoints de la API
│   ├── httpClient.js       # Cliente HTTP base (GET, POST, PUT, DELETE)
│   └── userService.js      # Funciones de dominio que consumen los endpoints
├── tests/
│   └── crud.test.js        # Punto de entrada principal del test
└── utils/
    └── helpers.js          # Utilidades: random int, string, email, sleep
```

---

## Cómo ejecutar las pruebas

El siguiente comando corre el test y genera automáticamente el reporte HTML en `results/report.html`:

```bash
k6 run tests/crud.test.js
```

Para cambiar el ambiente:

```bash
k6 run -e ENV=qa tests/crud.test.js
k6 run -e ENV=prod tests/crud.test.js
```

---

## Resultados

Al finalizar la ejecución se generan dos salidas:

- **Consola**: resumen de métricas y checks en tiempo real.
- **`results/report.html`**: reporte HTML visual con gráficas de tiempos de respuesta, tasa de errores y thresholds. Ábrelo directamente en el navegador.

---

## Endpoints cubiertos

| Método | Endpoint                      | Descripción                  |
|--------|-------------------------------|------------------------------|
| GET    | `/api/productsList`           | Lista de todos los productos |
| GET    | `/api/brandsList`             | Lista de todas las marcas    |
| POST   | `/api/searchProduct`          | Búsqueda de productos        |
| POST   | `/api/verifyLogin`            | Verificación de credenciales |
| POST   | `/api/createAccount`          | Crear usuario nuevo          |
| PUT    | `/api/updateAccount`          | Actualizar datos de usuario  |
| DELETE | `/api/deleteAccount`          | Eliminar usuario             |
| GET    | `/api/getUserDetailByEmail`   | Detalle de usuario por email |
