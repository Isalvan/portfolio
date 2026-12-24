# Portfolio de Álvaro Berodia

Código de mi web personal, publicada en **[aetherhub.es](https://aetherhub.es)**.

Es una web estática sin dependencias ni paso de compilación: HTML, CSS y JavaScript a mano.

- `index.html`: contenido de la página.
- `style.css`: estilos.
- `portfolio.js`: menú, vista de proyectos, fichas de cada proyecto y la simulación del reto.
- `assets/`: imágenes, logos y la fuente Geist (licencia OFL en `assets/geist*.txt`).

## Probarla en local

```sh
python -m http.server 8000
```

y abre http://localhost:8000.

## Publicación

Se sirve con Caddy desde mi VPS, en el mismo servidor que [Aether](https://hub.aetherhub.es), [Flowt](https://flowt.aetherhub.es) y [Zenith](https://zenith.aetherhub.es).

## Proyectos que aparecen

- [Flowt](https://github.com/Isalvan/flowt): finanzas personales a partir de los correos del banco.
- [Zenith Fit](https://github.com/Isalvan/zenith-fit): registro de entrenamientos.
- [Aldea Aether](https://github.com/Isalvan/aldea-aether): simulador de vida con vecinos que deciden mediante un modelo local.
- [Aether](https://github.com/Isalvan/aether-backend): el backend que conecta las dos.
- [Aether Radar](https://github.com/Isalvan/aether-radar): vigila precios y avisa de cuándo comprar.
- [Jobify](https://github.com/Isalvan/jobify-devel): plataforma de empleo, proyecto final de DAW.
