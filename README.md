# Rick & Morty Episodes — Angular App

Aplicación Angular que consume la [Rick and Morty API](https://rickandmortyapi.com/) y muestra un listado de episodios interactivo.

## Instrucciones de ejecución

### Prerequisitos
- Node.js 20+
- Angular CLI 21+ (`npm install -g @angular/cli`)

### Instalación y arranque

```bash
npm install
ng serve
```

Abre `http://localhost:4200` en el navegador.

### Tests

```bash
ng test
```

### Build de producción

```bash
ng build
```

---

## Decisiones técnicas

### Arquitectura
- **Standalone Components** (Angular 17+): Eliminan la necesidad de NgModules, mejoran el tree-shaking y simplifican la estructura.
- **Lazy loading**: La feature de episodios se carga bajo demanda vía `loadChildren` / `loadComponent`, reduciendo el bundle inicial.
- **Separación por capas**:
  - `core/` — modelos, servicios, interceptors (sin estado)
  - `features/episodes/` — lógica de dominio + store NgRx
  - `shared/` — componentes reutilizables sin dependencia de dominio

### Estado global — NgRx
Se eligió NgRx porque centraliza el estado de episodios, filtros, paginación y personajes del modal en un único store predecible:
- `createActionGroup` reduce el boilerplate de acciones.
- Los effects aíslan los efectos secundarios (llamadas HTTP) del reducer puro.
- `toSignal()` conecta el store con el sistema de signals de Angular para change detection eficiente.

### Manejo de errores
- Los effects diferencian entre error de red (status 0), 404 y errores de servidor, devolviendo mensajes descriptivos al estado.
- Los estados de carga / error / sin resultados se gestionan en el store y se renderizan con componentes dedicados (`LoadingComponent`, `ErrorStateComponent`, `EmptyStateComponent`).

### Caché HTTP
- **`cacheInterceptor`** + **`CacheService`**: almacena respuestas GET en memoria con TTL de 5 minutos y un límite de 100 entradas (eviction FIFO). Evita llamadas repetidas al navegar entre páginas.

### UI
- **Angular Material** con tema oscuro personalizado y paleta verde. Diseño glassmorphism con `backdrop-filter`.
- **Responsive**: la grilla de tarjetas usa `auto-fill + minmax` y colapsa a una columna en pantallas pequeñas (≤ 480px).

### Filtros
- Búsqueda por nombre: lanza la búsqueda al enviar el formulario o al borrar el campo.
- Filtro por temporada (S01–S05, límite actual de la API).
- Paginación con `MatPaginator` (20 episodios por página, límite de la API).

### Modal de detalle
- Al seleccionar un episodio se despacha `selectEpisode` → el effect carga hasta 20 personajes en un único request batch a la API.
- Los personajes se muestran con foto, nombre y estado (Alive / Dead / Unknown) con color diferenciado.
