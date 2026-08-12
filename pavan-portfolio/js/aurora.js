/* ============================================================
   AURORA.JS
   WebGL aurora backdrop for the hero section.
   Ported from the React Bits <Aurora /> component (MIT) to
   plain JavaScript — no React, no ogl library, raw WebGL.

   TO CUSTOMISE:
   - COLORS  : three hex colours for the gradient
   - SPEED   : animation speed (higher = faster)
   - BLEND   : how softly the aurora fades into the bg
   - AMPLITUDE : height/intensity of the waves
   Mounts into  #aurora-container  (added in index.html hero).
   ============================================================ */

(function aurora() {
  const COLORS    = ['#7cff67', '#B497CF', '#5227FF']; // gradient stops
  const SPEED     = 0.5;
  const BLEND     = 0.5;
  const AMPLITUDE = 1.0;

  const container = document.getElementById('aurora-container');
  if (!container) return;

  const canvas = document.createElement('canvas');
  canvas.style.width  = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  container.appendChild(canvas);

  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true });
  if (!gl) { console.warn('Aurora: WebGL not supported'); return; }

  gl.clearColor(0, 0, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  /* ── Shaders ── */
  const VERT = `
    attribute vec2 position;
    void main() { gl_Position = vec4(position, 0.0, 1.0); }
  `;

  const FRAG = `
    precision highp float;

    uniform float uTime;
    uniform float uAmplitude;
    uniform vec3  uColorStops[3];
    uniform vec2  uResolution;
    uniform float uBlend;

    vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

    float snoise(vec2 v) {
      const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                          -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy));
      vec2 x0 = v - i + dot(i, C.xx);
      vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod(i, 289.0);
      vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
                     + i.x + vec3(0.0, i1.x, 1.0));
      vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
                              dot(x12.zw, x12.zw)), 0.0);
      m = m * m; m = m * m;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
      vec3 g;
      g.x  = a0.x  * x0.x   + h.x  * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / uResolution;

      // 3-stop colour ramp across x
      vec3 rampColor;
      if (uv.x < 0.5) {
        rampColor = mix(uColorStops[0], uColorStops[1], uv.x / 0.5);
      } else {
        rampColor = mix(uColorStops[1], uColorStops[2], (uv.x - 0.5) / 0.5);
      }

      float height = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25))
                     * 0.5 * uAmplitude;
      height = exp(height);
      height = (uv.y * 2.0 - height + 0.2);
      float intensity = 0.6 * height;

      float midPoint = 0.20;
      float auroraAlpha = smoothstep(midPoint - uBlend * 0.5,
                                     midPoint + uBlend * 0.5, intensity);
      vec3 auroraColor = intensity * rampColor;
      gl_FragColor = vec4(auroraColor * auroraAlpha, auroraAlpha);
    }
  `;

  function compile(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error('Aurora shader error:', gl.getShaderInfoLog(s));
    }
    return s;
  }

  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(program);
  gl.useProgram(program);

  /* Full-screen triangle */
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const posLoc = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  /* Uniform locations */
  const uTime   = gl.getUniformLocation(program, 'uTime');
  const uAmp    = gl.getUniformLocation(program, 'uAmplitude');
  const uRes    = gl.getUniformLocation(program, 'uResolution');
  const uBlend  = gl.getUniformLocation(program, 'uBlend');
  const uStops  = gl.getUniformLocation(program, 'uColorStops');

  /* Hex → normalised RGB */
  function hexToRGB(hex) {
    hex = hex.replace('#', '');
    return [
      parseInt(hex.slice(0, 2), 16) / 255,
      parseInt(hex.slice(2, 4), 16) / 255,
      parseInt(hex.slice(4, 6), 16) / 255,
    ];
  }
  const stopsFlat = COLORS.flatMap(hexToRGB);

  function resize() {
    const w = container.offsetWidth;
    const h = container.offsetHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width  = w * dpr;
    canvas.height = h * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  window.addEventListener('resize', resize);
  resize();

  let start = performance.now();
  let raf;
  function render(now) {
    raf = requestAnimationFrame(render);
    const t = (now - start) * 0.01;
    gl.useProgram(program);
    gl.uniform1f(uTime, t * SPEED * 0.1);
    gl.uniform1f(uAmp, AMPLITUDE);
    gl.uniform1f(uBlend, BLEND);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform3fv(uStops, stopsFlat);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  raf = requestAnimationFrame(render);
})();
