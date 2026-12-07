# maxxhaj.github.io

MaxOS: my site, built as a tiny operating system. Boot log, draggable windows, a real terminal, a WebGL wallpaper.

No framework, no build step. Edit `js/content.js` to change what it says.

- `index.html` desktop shell
- `css/os.css` everything visual
- `js/shader.js` live wallpaper (domain-warped noise)
- `js/os.js` window manager, apps, terminal
- deep links: `#about`, `#projects`, `#skills`, `#terminal`, `#contact`, `#<project-id>`; `?boot=0` skips the boot
