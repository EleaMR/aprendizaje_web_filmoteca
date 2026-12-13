# Filmoteca

Proyecto en grupo para practicar y refrescar desarrollo frontend con Angular. Es una filmoteca conectada a la API gratuita de [TMDB](https://www.themoviedb.org/): permite consultar películas e iniciar sesión con una cuenta de TMDB.

Cada miembro tiene su propia sección dentro de la app y desarrolla en ella las mismas funcionalidades, pero con su propio diseño y su propia forma de resolverlas. Así cada uno practica a su ritmo y podemos comparar soluciones. La pantalla inicial permite elegir la sección de cada persona.

## Tareas

Estas son las funcionalidades que cada uno hace en su sección. Las marcadas como opcionales puede hacerlas quien quiera; el resto son para todos. Marca las tuyas cuando las termines.

| Tarea | Persona L | Persona A | Persona M | Persona D |
| --- | :---: | :---: | :---: | :---: |
| Cabecera con menú de opciones | ✅ | | | |
| Cambio de idioma (español e inglés) | ✅ | | | |
| Iniciar y cerrar sesión con una cuenta de TMDB *(opcional)* | | | | |
| Mantener la sesión al recargar la página *(opcional)* | | | | |
| Listado de películas populares | | | | |
| Ficha de una película: datos, reparto y tráiler | | | | |
| Búsqueda de películas | | | | |
| Favoritos | | | | |

**Si quieres añadir algo que no está en la lista, avisa al resto antes de empezar** y añádelo a la tabla. Así todos tenemos las mismas tareas y nadie se queda sin hacerla.

Avisad también antes de tocar algo compartido, porque afecta a todas las secciones:

- Dependencias nuevas (`package.json`).
- Configuración: `angular.json`, `app.config.ts` y `app.routes.ts`.
- Lo que está en `src/app/core/`.
- Los ficheros de traducción de `public/i18n/`. Cada persona usa su propio bloque de claves (`PERSONA1`, `PERSONA2`...) para no pisarse.

Nadie importa código de la carpeta de otro miembro. Si algo os sirve a varios, se habla y se mueve a una carpeta compartida.

## Requisitos

- Node.js `26.13.1` (indicado en `.node-version`)
- npm `11.20.0`

Si usas `fnm` en PowerShell, inicializa la sesión y selecciona la versión del proyecto:

```powershell
fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression
fnm use
```

## Instalación y desarrollo

Instala las dependencias:

```bash
npm ci
```

Inicia el servidor de desarrollo:

```bash
npm start
```

Abre `http://localhost:4200/`. La aplicación recarga los cambios automáticamente.

## Navegación

- `/` muestra el selector.
- `/persona1` abre el Home de Persona L.
- `/persona2` abre el Home de Persona A.
- `/persona3` abre el Home de Persona M.
- `/persona4` abre el Home de Persona D.

Las páginas de cada persona están bajo `src/app/members/`. Sus rutas se definen en el archivo `personaN.routes.ts` correspondiente y se cargan de forma diferida.

## Estructura principal

```text
src/
├── environments/             # Configuración local; no subir claves a Git
└── app/
    ├── core/                 # Configuración, interceptores, modelos y utilidades compartidos
    ├── pages/selector/       # Selector de perfiles
    ├── members/
    │   ├── persona1/
    │   ├── persona2/
    │   ├── persona3/
    │   └── persona4/         # Cada persona tiene components, layouts, pages/home,
    │                         # services, pipes, directives, guards y rutas
    ├── app.config.ts
    └── app.routes.ts
```

Los archivos `src/environments/environment.ts` y `src/environments/environment.development.ts` están excluidos de Git. Angular reemplaza el archivo de producción por el de desarrollo al ejecutar `npm start` o `ng build --configuration development`. No incluyas claves reales en commits.

## Autenticación con TMDB

La aplicación envía el **API Read Access Token** como token `Bearer` en las peticiones a TMDB. Para obtenerlo:

1. Inicia sesión o crea una cuenta en [TMDB](https://www.themoviedb.org/).
2. Abre [Configuración de API](https://www.themoviedb.org/settings/api) y solicita las credenciales de API si aún no las tienes.
3. Copia el **API Read Access Token**. No uses la API Key v3 en su lugar.
4. Crea el archivo `src/environments/environment.development.ts` con este contenido y sustituye el valor de ejemplo de `tmdbToken` por tu token, sin la palabra `Bearer`:

```ts
export const environment = {
  production: false,
  tmdbToken: 'PEGA_AQUI_TU_API_READ_ACCESS_TOKEN',
};
```

5. Reinicia `npm start`: los archivos de entorno solo se leen al arrancar.

Cada miembro usa su propio token. No lo compartas con el grupo ni lo pegues en issues, PR o capturas.

El build de producción (`npm run build`) utiliza `src/environments/environment.ts`, que debe mantener `tmdbToken` sin credenciales locales. Ambos archivos están excluidos de Git: no quites la exclusión ni subas el token a un commit. Al usarse desde Angular en el navegador, el token de desarrollo puede ser visible para quienes carguen la aplicación. Para una aplicación publicada, no lo consideres un secreto; usa un backend intermediario si necesitas mantener las credenciales fuera del cliente.

La [guía oficial de autenticación de aplicaciones](https://developer.themoviedb.org/docs/authentication-application) explica el uso del API Read Access Token. El [flujo para generar un session ID](https://developer.themoviedb.org/reference/authentication-how-do-i-generate-a-session-id) es distinto: requiere autorizar un request token con la cuenta de un usuario y se utiliza para operaciones asociadas a esa cuenta, no para las consultas de lectura que hace actualmente esta aplicación.

### El archivo de desarrollo no está en Git

`environment.development.ts` estuvo en el repositorio con el valor de ejemplo y ya no lo está. Por eso, al hacer pull del cambio que lo quita, Git borra tu copia local. Guárdala antes o vuelve a crearla como indica el paso 4.

Después de pegar tu token, comprueba que Git no lo ve:

```bash
git status
git ls-files src/environments/environment.development.ts
```

Ninguno de los dos debe mostrar el archivo. Si aparece, no hagas commit y avisa al grupo.

## Build y pruebas

Crear el build de producción:

```bash
npm run build
```

Ejecutar las pruebas una vez:

```bash
npm test -- --watch=false
```
