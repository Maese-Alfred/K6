# Análisis de Resultados - Performance Test

**Fecha:** 2026-04-05  
**Ambiente:** dev  
**API bajo prueba:** https://automationexercise.com/api_list  
**Script ejecutado:** `tests/crud.test.js`  
**Reporte HTML:** `results/report.html`

---

## Escenario ejecutado

| Parámetro        | Valor                       |
|------------------|-----------------------------|
| Executor         | `ramping-vus`               |
| Duración total   | 43.8 segundos               |
| VUs máximos      | 30                          |
| Iteraciones      | 139 completadas, 0 interrumpidas |
| Requests totales | 556 (4 por iteración)       |
| Throughput       | 12.69 req/s                 |

**Fases de carga:**
- 0 → 10 VUs en 10s
- 10 → 30 VUs en 20s
- 30 → 0 VUs en 10s

---

## Resultados de checks

| Check                    | Resultado  | Tasa     |
|--------------------------|------------|----------|
| status is 200            | PASÓ       | 100%     |
| response time < 800ms    | PASÓ       | 100%     |
| response time < 1000ms   | PASÓ       | 100%     |
| response body not empty  | PASÓ       | 100%     |
| **checks (global)**      | **PASÓ**   | **100%** |

---

## Métricas de rendimiento HTTP

### Duración total de la petición (`http_req_duration`)

| Estadístico | Valor       |
|-------------|-------------|
| avg         | 179.33 ms   |
| min         | 130.32 ms   |
| med         | 163.34 ms   |
| p(90)       | 225.49 ms   |
| p(95)       | 280.56 ms   |
| max         | 543.74 ms   |

**Threshold configurado:** `p(95) < 500ms` → **PASÓ** (280.56ms)

### Tiempo de espera del servidor (`http_req_waiting` / TTFB)

| Estadístico | Valor       |
|-------------|-------------|
| avg         | 177.92 ms   |
| min         | 130.32 ms   |
| med         | 163.20 ms   |
| p(90)       | 222.86 ms   |
| p(95)       | 272.04 ms   |
| max         | 511.92 ms   |

El tiempo de espera representa casi la totalidad del `http_req_duration`, lo que indica que la transferencia de datos es rápida y el cuello de botella está en el procesamiento del servidor.

### Otras métricas

| Métrica                 | avg         | p(95)       | max         |
|-------------------------|-------------|-------------|-------------|
| `http_req_blocked`      | 6.74 ms     | 107.49 ms   | 154.63 ms   |
| `http_req_connecting`   | 3.19 ms     | 50.45 ms    | 74.07 ms    |
| `http_req_tls_handshake`| 3.55 ms     | 56.96 ms    | 84.24 ms    |
| `http_req_receiving`    | 1.40 ms     | 1.51 ms     | 391.54 ms   |
| `http_req_sending`      | 13.78 µs    | ~0 µs       | 598.6 µs    |

Los valores elevados de `http_req_blocked` en p(95) se deben a la reutilización de conexiones: cuando un VU nuevo arranca no tiene conexión abierta, incurre en handshake TLS. En iteraciones sucesivas este costo desaparece.

### Errores HTTP

| Métrica           | Resultado |
|-------------------|-----------|
| `http_req_failed` | 0.00%     |
| **Threshold**     | `rate < 1%` → **PASÓ** |

---

## Duración de iteración

| Estadístico | Valor   |
|-------------|---------|
| avg         | 4.74 s  |
| min         | 4.59 s  |
| med         | 4.72 s  |
| p(90)       | 4.90 s  |
| p(95)       | 4.97 s  |
| max         | 5.07 s  |

La duración es consistente y estable. El tiempo de iteración incluye 4 `sleep(1s)` definidos en el flujo más el tiempo de las 4 peticiones HTTP, lo que explica los ~4.7 segundos promedio.

---

## Transferencia de datos

| Métrica          | Total   | Velocidad |
|------------------|---------|-----------|
| `data_received`  | 1.2 MB  | 27 kB/s   |
| `data_sent`      | 179 kB  | 4.1 kB/s  |

---

## Thresholds — resumen final

| Threshold                    | Configurado     | Obtenido      | Estado  |
|------------------------------|-----------------|---------------|---------|
| `http_req_duration` p(95)    | < 500 ms        | 280.56 ms     | PASÓ  |
| `http_req_failed`            | rate < 1%       | 0.00%         | PASÓ  |
| `checks`                     | rate > 99%      | 100%          | PASÓ  |

---

## Conclusiones

- La API responde de forma estable y consistente bajo una carga de hasta 30 usuarios virtuales concurrentes.
- El tiempo de respuesta en p(95) de **280ms** está muy por debajo del umbral de 500ms, lo que sugiere que la API tiene margen para soportar mayor carga.
- La tasa de errores del **0%** indica que ninguna petición falló durante toda la prueba.
- Los picos ocasionales en `http_req_blocked` y `http_req_tls_handshaking` son normales en la fase de rampa inicial y no representan un problema de rendimiento.
- El flujo CRUD completo (GET productos → POST crear cuenta → PUT actualizar → DELETE eliminar) se ejecutó exitosamente en las 139 iteraciones sin interrupciones.
