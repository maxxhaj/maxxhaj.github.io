// Live wallpaper: domain-warped noise, rendered at reduced resolution. CSS gradient stays as the fallback.
(() => {
  const canvas = document.getElementById("wall");
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return;

  const vs = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
  const fs = `
precision mediump float;
uniform vec2 r; uniform float t; uniform vec2 m;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ float v = 0., a = .5; mat2 R = mat2(.8,.6,-.6,.8); for(int i=0;i<5;i++){ v += a*n(p); p = R*p*2.02; a *= .5; } return v; }
void main(){
  vec2 uv = (gl_FragCoord.xy - .5*r) / r.y;
  vec2 mo = (m - .5) * vec2(r.x/r.y, 1.);
  float T = t * .045;
  vec2 q = vec2(fbm(uv*1.6 + T), fbm(uv*1.6 - T + 5.2));
  vec2 w = vec2(fbm(uv*1.4 + 3.*q + vec2(1.7, 9.2) + .3*mo), fbm(uv*1.4 + 3.*q + vec2(8.3, 2.8) - T));
  float f = fbm(uv*1.2 + 3.2*w);
  vec3 bg = vec3(.024, .027, .031);
  vec3 vio = vec3(.42, .30, 1.);
  vec3 lime = vec3(.78, 1., .18);
  vec3 col = bg;
  col = mix(col, vio * .55, smoothstep(.35, .95, f) * .55);
  float ridge = 1. - abs(fract(f * 5.5) - .5) * 2.;
  col += lime * pow(ridge, 18.) * smoothstep(.45, .8, f) * .22;
  col += vio * pow(length(w), 3.) * .06;
  float vig = smoothstep(1.25, .2, length(uv * vec2(.8, 1.)));
  col *= .35 + .65 * vig;
  gl_FragColor = vec4(col, 1.);
}`;

  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uR = gl.getUniformLocation(prog, "r"), uT = gl.getUniformLocation(prog, "t"), uM = gl.getUniformLocation(prog, "m");

  const scale = Math.min(window.devicePixelRatio || 1, 2) * 0.5;
  const resize = () => {
    canvas.width = Math.max(1, Math.floor(innerWidth * scale));
    canvas.height = Math.max(1, Math.floor(innerHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  addEventListener("resize", resize);

  const mouse = [0.5, 0.5], target = [0.5, 0.5];
  addEventListener("pointermove", e => { target[0] = e.clientX / innerWidth; target[1] = 1 - e.clientY / innerHeight; });

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t0 = performance.now();
  let raf = 0;
  const frame = now => {
    mouse[0] += (target[0] - mouse[0]) * 0.03;
    mouse[1] += (target[1] - mouse[1]) * 0.03;
    gl.uniform2f(uR, canvas.width, canvas.height);
    gl.uniform1f(uT, still ? 20 : (now - t0) / 1000 + 20);
    gl.uniform2f(uM, mouse[0], mouse[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!still) raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  document.addEventListener("visibilitychange", () => {
    cancelAnimationFrame(raf);
    if (!document.hidden && !still) raf = requestAnimationFrame(frame);
  });
})();
