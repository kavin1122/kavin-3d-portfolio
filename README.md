# Kavin R · 3D Portfolio

A responsive developer portfolio with an animated intro, draggable technology icons, a certification gallery and a downloadable résumé. Both interactive project demos run on sample data.

## Local preview

Run the following commands from the repository root, then open http://localhost:8000.

```sh
node build.mjs
python3 -m http.server 8000 --directory public
```

The build copies the files listed in `build.mjs` into `public/` and checks asset paths, internal links and the résumé PDF. Run it again after changing the source files. No package installation, API keys or database are required.

## Render

Deploy the `main` branch as a static site with `node build.mjs` as the build command and `public` as the publish directory. The included `render.yaml` also supports a Render Blueprint deployment.
