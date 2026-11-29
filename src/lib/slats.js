// Slat renderer: one fixed WebGL canvas behind the content redraws every [data-slat]
// element's photo as a row of vertical lines whose width follows the photo's brightness.
// Each item has a draw-in progress `p` (0..1) that the page drives from scroll.
// If WebGL (or a texture) fails, the element keeps showing its plain <img>.

const VS = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uTex;
uniform vec4 uRect;     // x, y (device px, bottom-left), w, h
uniform float uAspect;  // image w/h
uniform float uPitch;   // slat pitch in device px
uniform float uP;       // draw-in progress 0..1
uniform float uT;       // time (s)
uniform float uFlick;   // 0..1 ember flicker
uniform float uGain;    // brightness gain
uniform float uFocus;   // 0..1 how far toward the photo's own colour
float hash(float n){return fract(sin(n*12.9898+4.1414)*43758.5453);}
void main(){
  vec2 px = gl_FragCoord.xy - uRect.xy;
  vec2 uv = px / uRect.zw;
  float ra = uRect.z / uRect.w;
  vec2 s = ra > uAspect ? vec2(1.0, uAspect / ra) : vec2(ra / uAspect, 1.0);
  float col = floor(px.x / uPitch);
  float lx = fract(px.x / uPitch) - 0.5;
  float cx = (col + 0.5) * uPitch / uRect.z;
  vec2 tuv = (vec2(cx, uv.y) - 0.5) * s + 0.5;
  tuv.y = 1.0 - tuv.y;
  vec3 c = texture2D(uTex, tuv, 1.0).rgb;
  float b = dot(c, vec3(0.299, 0.587, 0.114));
  b = clamp(pow(b * uGain, 0.9), 0.0, 1.0);
  float r = hash(col);
  b *= 1.0 + uFlick * 0.12 * sin(uT * 2.3 + col * 0.61 + uv.y * 7.0 + r * 6.28);
  // per-column draw-in: sweeps left to right with a little jitter, lines grow bottom-up
  float d = cx * 0.42 + r * 0.18;
  float pc = clamp((uP * 1.6 - d), 0.0, 1.0);
  float ep = 1.0 - pow(1.0 - pc, 3.0);
  float top = ep * 1.12;
  float grow = smoothstep(top, top - 0.06, uv.y);
  float hw = (0.015 + b * 0.485) * mix(0.25, 1.0, ep);
  float aa = 1.0 / uPitch;
  float a = smoothstep(hw + aa, hw - aa, abs(lx)) * grow * smoothstep(0.02, 0.08, b + 0.04);
  vec3 ember = vec3(0.42, 0.11, 0.03);
  vec3 amber = vec3(1.0, 0.47, 0.10);
  vec3 white = vec3(1.0, 0.95, 0.86);
  vec3 k = mix(ember, amber, smoothstep(0.05, 0.55, b));
  k = mix(k, white, smoothstep(0.6, 0.98, b));
  k = mix(k, c * 1.15, uFocus * 0.55);
  // hot tip on growing lines
  float tip = smoothstep(0.08, 0.0, abs(uv.y - top + 0.03)) * (1.0 - ep);
  k += vec3(1.0, 0.6, 0.25) * tip;
  gl_FragColor = vec4(k * a, a);
}`;

export function createSlats({ reduced = false, mobile = false } = {}) {
  const canvas = document.createElement('canvas');
  canvas.className = 'slat-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  let gl = null;
  try {
    const opts = { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' };
    gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts);
  } catch (e) { gl = null; }
  if (!gl) return null;

  const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  } catch (e) { console.warn('slats: shader failed, using plain images', e); return null; }

  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aLoc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(aLoc);
  gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
  const U = {};
  ['uTex', 'uRect', 'uAspect', 'uPitch', 'uP', 'uT', 'uFlick', 'uGain', 'uFocus'].forEach((n) => (U[n] = gl.getUniformLocation(prog, n)));
  gl.uniform1i(U.uTex, 0);
  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.SCISSOR_TEST);

  document.body.prepend(canvas);
  const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.75 : 2);
  let W = 0, H = 0, cssH = 0, lost = false;
  const resize = () => {
    const cw = canvas.clientWidth || window.innerWidth;
    cssH = canvas.clientHeight || window.innerHeight;
    W = Math.round(cw * dpr); H = Math.round(cssH * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
  };
  resize();
  window.addEventListener('resize', resize);

  const items = [];
  const texCache = new Map();

  const loadTex = (src) => {
    if (texCache.has(src)) return texCache.get(src);
    const pr = new Promise((res, rej) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        try {
          // copy into a power-of-two canvas so mipmaps work in WebGL1 (soft brightness sampling)
          const pw = 1024, ph = 512;
          const c2 = document.createElement('canvas'); c2.width = pw; c2.height = ph;
          c2.getContext('2d').drawImage(img, 0, 0, pw, ph);
          const t = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c2);
          gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          res({ t, aspect: img.naturalWidth / img.naturalHeight });
        } catch (e) { rej(e); }
      };
      img.onerror = rej;
      img.src = src;
    });
    texCache.set(src, pr);
    return pr;
  };

  const add = (el) => {
    const src = el.dataset.slat;
    const it = {
      el, src, tex: null, aspect: 1.5,
      clip: el.closest('[data-slat-clip]') || el.closest('section'),
      p: reduced ? 1 : 0,
      flick: reduced ? 0 : parseFloat(el.dataset.flick || '0'),
      gain: parseFloat(el.dataset.gain || '1.15'),
      focus: parseFloat(el.dataset.focus || '0'),
      pitch: parseFloat(el.dataset.pitch || (mobile ? '5' : '7')),
    };
    items.push(it);
    const pr = loadTex(src).then((r) => { it.tex = r.t; it.aspect = r.aspect; el.classList.add('slat-on'); })
      .catch(() => { el.classList.add('slat-fallback'); });
    return { it, ready: pr };
  };

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault(); lost = true;
    document.documentElement.classList.add('no-gl');
    items.forEach((i) => i.el.classList.remove('slat-on'));
  });

  let t0 = performance.now();
  const render = () => {
    if (lost) return;
    const t = (performance.now() - t0) / 1000;
    gl.disable(gl.SCISSOR_TEST);
    gl.viewport(0, 0, W, H);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.SCISSOR_TEST);
    gl.uniform1f(U.uT, t);
    for (const it of items) {
      if (!it.tex || it.p <= 0.001) continue;
      const r = it.el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > cssH || r.width < 2 || r.height < 2) continue;
      const x = r.left * dpr, y = (cssH - r.bottom) * dpr, w = r.width * dpr, h = r.height * dpr;
      // the canvas ignores CSS overflow, so clip each photo to its section's box
      let cl = 0, ct = 0, cr = W, cb = H;
      if (it.clip) {
        const c = it.clip.getBoundingClientRect();
        cl = c.left * dpr; cr = c.right * dpr; ct = (cssH - c.bottom) * dpr; cb = (cssH - c.top) * dpr;
      }
      const sx = Math.floor(Math.max(0, cl, x)), sy = Math.floor(Math.max(0, ct, y));
      const ex = Math.ceil(Math.min(W, cr, x + w)), ey = Math.ceil(Math.min(H, cb, y + h));
      if (ex <= sx || ey <= sy) continue;
      gl.scissor(sx, sy, ex - sx, ey - sy);
      gl.bindTexture(gl.TEXTURE_2D, it.tex);
      gl.uniform4f(U.uRect, x, y, w, h);
      gl.uniform1f(U.uAspect, it.aspect);
      gl.uniform1f(U.uPitch, it.pitch * dpr);
      gl.uniform1f(U.uP, it.p);
      gl.uniform1f(U.uFlick, it.flick);
      gl.uniform1f(U.uGain, it.gain);
      gl.uniform1f(U.uFocus, it.focus);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  };

  document.documentElement.classList.add('gl');
  return { add, render, items, canvas };
}
