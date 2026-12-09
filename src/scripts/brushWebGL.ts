export interface BrushController {
  setForceReveal: (reveal: boolean) => void;
  isRevealed: () => boolean;
  destroy: () => void;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = vec2((a_position.x + 1.0) * 0.5, (1.0 - a_position.y) * 0.5);
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Ping-pong 16-bit RG state shader (RGBA8 compatible, no float texture extension required)
const STATE_FRAGMENT_SHADER = `
  precision highp float;

  uniform sampler2D u_previous;
  uniform vec2 u_pointer;
  uniform vec2 u_stateSize;
  uniform float u_active;
  uniform float u_forceReveal;
  uniform float u_dt;
  uniform float u_enter;
  uniform float u_leave;
  varying vec2 v_uv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 cell = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(cell), hash(cell + vec2(1.0, 0.0)), f.x),
      mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  vec2 contourWarp(vec2 p) {
    return vec2(
      noise(p / 140.0 + vec2(13.0, 29.0)),
      noise(p / 140.0 + vec2(71.0, 43.0))
    ) * 2.0 - 1.0;
  }

  vec2 encode16(float value) {
    float number = floor(clamp(value, 0.0, 1.0) * 65535.0 + 0.5);
    return vec2(floor(number / 256.0), mod(number, 256.0)) / 255.0;
  }

  float approach(float previous, float target, float duration) {
    float amount = duration <= 0.0 ? 1.0 : u_dt / duration;
    return previous + clamp(target - previous, -amount, amount);
  }

  void main() {
    vec4 encoded = texture2D(u_previous, vec2(v_uv.x, 1.0 - v_uv.y));
    float previous = dot(encoded.rg, vec2(256.0, 1.0)) / 257.0;

    vec2 p = v_uv * u_stateSize;
    vec2 pointerPx = u_pointer * u_stateSize;
    float radius = min(u_stateSize.x, u_stateSize.y) * 0.46;
    float realDistance = length(p - pointerPx) / radius;

    vec2 offset = (contourWarp(p) - contourWarp(pointerPx)) * (radius * 0.46);
    float distanceToPointer = length(p - pointerPx + offset) / radius;
    float lobes = (noise(p / 90.0 + vec2(31.0, 57.0)) * 2.0 - 1.0) * 0.28;
    distanceToPointer += lobes * smoothstep(0.0, 0.45, realDistance);
    distanceToPointer = max(distanceToPointer, smoothstep(1.0, 1.65, realDistance));

    float pointerTarget = (1.0 - smoothstep(0.0, 1.0, distanceToPointer)) * u_active;
    float target = max(pointerTarget, u_forceReveal);
    float response = approach(previous, target, target > previous ? u_enter : u_leave);

    gl_FragColor = vec4(encode16(response), 0.0, 1.0);
  }
`;

// Composite fragment shader blending procedural Aburaya vermilion lacquer with the Ghibli still
const COMPOSITE_FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_view;
  uniform vec2 u_imageSize;
  uniform sampler2D u_photo;
  uniform sampler2D u_state;
  uniform float u_angle;
  uniform float u_roughness;
  uniform float u_streakResistance;
  varying vec2 v_uv;

  vec2 coverUV(vec2 frameUV, vec2 frameSize, vec2 imageSize) {
    float frameAspect = frameSize.x / max(frameSize.y, 1.0);
    float imageAspect = imageSize.x / max(imageSize.y, 1.0);
    vec2 visibleRatio = vec2(1.0);
    if (imageAspect > frameAspect) {
      visibleRatio.x = frameAspect / imageAspect;
    } else {
      visibleRatio.y = imageAspect / frameAspect;
    }
    return (frameUV - 0.5) * visibleRatio + 0.5;
  }

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    vec2 imageUV = coverUV(v_uv, u_view, u_imageSize);
    vec3 photo = texture2D(u_photo, imageUV).rgb;

    vec2 p = v_uv * vec2(720.0, 900.0);
    float c = cos(u_angle);
    float s = sin(u_angle);
    vec2 grain = vec2(c * p.x + s * p.y, -s * p.x + c * p.y);

    float paperFiber = noise(p * 0.25) * 0.06 + noise(grain / vec2(40.0, 4.0)) * 0.04;
    vec3 lacquerBase = vec3(0.788, 0.204, 0.071);
    vec3 lacquerDeep = vec3(0.64, 0.14, 0.04);
    vec3 lacquer = mix(lacquerDeep, lacquerBase, 0.55 + paperFiber * 3.0);

    float borderX = smoothstep(0.04, 0.045, v_uv.x) * (1.0 - smoothstep(0.955, 0.96, v_uv.x));
    float borderY = smoothstep(0.032, 0.037, v_uv.y) * (1.0 - smoothstep(0.963, 0.968, v_uv.y));
    float innerFrame = 1.0 - borderX * borderY;
    lacquer = mix(lacquer, vec3(0.95, 0.77, 0.29), innerFrame * 0.35);

    float broad = noise(grain / vec2(105.0, 58.0) + 17.0);
    float patches = noise(grain / vec2(48.0, 19.0) + 39.0);
    float bristle = noise(grain / vec2(24.0, 2.0));
    float fine = noise(grain / vec2(8.0, 0.85) + 7.0);
    float resistance = 0.17 + broad * 0.37 + patches * 0.17
      + (bristle - 0.5) * (0.14 + u_roughness * 0.009)
      + (fine - 0.5) * 0.065;
    resistance = clamp(resistance, 0.07, 0.91);

    vec4 encoded = texture2D(u_state, vec2(v_uv.x, 1.0 - v_uv.y));
    float exposure = dot(encoded.rg, vec2(256.0, 1.0)) / 257.0;
    float clearing = smoothstep(0.25, 0.75, exposure);
    float opening = smoothstep(resistance - 0.045, resistance + 0.045, exposure);
    float islands = noise(grain / vec2(35.0, 3.0) + 53.0);
    float remaining = smoothstep(0.55 - u_streakResistance, 0.80 - u_streakResistance, islands)
      * 0.85 * (1.0 - smoothstep(0.0, 1.0, clearing));
    float mask = clamp(opening * (1.0 - remaining), 0.0, 1.0);

    vec3 color = mix(lacquer, photo, mask);
    gl_FragColor = vec4(color, 1.0);
  }
`;

interface FboTarget {
  framebuffer: WebGLFramebuffer;
  texture: WebGLTexture;
}

export function initBrushWebGL(
  canvas: HTMLCanvasElement,
  reducedMotion: boolean
): BrushController | null {
  const photoSrc = canvas.dataset.photoSrc;
  if (!photoSrc || reducedMotion) {
    canvas.hidden = true;
    canvas.dataset.renderer = 'fallback';
    return null;
  }

  const STATE_W = 240;
  const STATE_H = 300;

  let gl: WebGLRenderingContext | null = null;
  let booted = false;
  let quadBuffer: WebGLBuffer | null = null;
  let stateProgram: WebGLProgram | null = null;
  let compositeProgram: WebGLProgram | null = null;
  let photoTexture: WebGLTexture | null = null;
  let pingPong: [FboTarget, FboTarget] | null = null;
  let currentFbo = 0;

  let stateUniforms: {
    u_previous: WebGLUniformLocation | null;
    u_pointer: WebGLUniformLocation | null;
    u_stateSize: WebGLUniformLocation | null;
    u_active: WebGLUniformLocation | null;
    u_forceReveal: WebGLUniformLocation | null;
    u_dt: WebGLUniformLocation | null;
    u_enter: WebGLUniformLocation | null;
    u_leave: WebGLUniformLocation | null;
  } | null = null;

  let compositeUniforms: {
    u_photo: WebGLUniformLocation | null;
    u_state: WebGLUniformLocation | null;
    u_view: WebGLUniformLocation | null;
    u_imageSize: WebGLUniformLocation | null;
    u_angle: WebGLUniformLocation | null;
    u_roughness: WebGLUniformLocation | null;
    u_streakResistance: WebGLUniformLocation | null;
  } | null = null;

  let ready = false;
  let lastTime = 0;
  let settleFrames = 0;
  let rafId = 0;
  let isVisible = false;
  let contextLost = false;
  let destroyed = false;
  let pointerEngaged = false;
  let forceReveal = 0;
  let pointer = { x: 0.50, y: 0.62 };
  let imageSize = {
    width: Number(canvas.dataset.photoWidth) || 760,
    height: Number(canvas.dataset.photoHeight) || 428,
  };

  function compileShader(type: number, source: string): WebGLShader {
    const shader = gl!.createShader(type);
    if (!shader) throw new Error('Unable to create WebGL shader');
    gl!.shaderSource(shader, source);
    gl!.compileShader(shader);
    if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
      const log = gl!.getShaderInfoLog(shader) ?? 'Shader compile error';
      gl!.deleteShader(shader);
      throw new Error(log);
    }
    return shader;
  }

  function linkProgram(fragmentSrc: string): WebGLProgram {
    const program = gl!.createProgram();
    if (!program) throw new Error('Unable to create WebGL program');
    const vs = compileShader(gl!.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl!.FRAGMENT_SHADER, fragmentSrc);
    try {
      gl!.attachShader(program, vs);
      gl!.attachShader(program, fs);
      gl!.linkProgram(program);
      if (!gl!.getProgramParameter(program, gl!.LINK_STATUS)) {
        throw new Error(gl!.getProgramInfoLog(program) ?? 'Program link error');
      }
      return program;
    } finally {
      gl!.deleteShader(vs);
      gl!.deleteShader(fs);
    }
  }

  function createFboTarget(): FboTarget {
    const texture = gl!.createTexture()!;
    gl!.bindTexture(gl!.TEXTURE_2D, texture);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, STATE_W, STATE_H, 0, gl!.RGBA, gl!.UNSIGNED_BYTE, null);

    const framebuffer = gl!.createFramebuffer()!;
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, framebuffer);
    gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, texture, 0);

    gl!.viewport(0, 0, STATE_W, STATE_H);
    gl!.clearColor(0, 0, 0, 1);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);

    return { framebuffer, texture };
  }

  function bindQuad(program: WebGLProgram) {
    gl!.useProgram(program);
    gl!.bindBuffer(gl!.ARRAY_BUFFER, quadBuffer);
    const loc = gl!.getAttribLocation(program, 'a_position');
    gl!.enableVertexAttribArray(loc);
    gl!.vertexAttribPointer(loc, 2, gl!.FLOAT, false, 0, 0);
  }

  function renderFrame(nowMs: number) {
    if (
      !ready ||
      destroyed ||
      contextLost ||
      !isVisible ||
      document.hidden ||
      !gl ||
      !stateProgram ||
      !compositeProgram ||
      !stateUniforms ||
      !compositeUniforms ||
      !pingPong ||
      !photoTexture ||
      settleFrames <= 0
    ) {
      lastTime = nowMs;
      return;
    }

    settleFrames--;

    const dt = Math.min(64, Math.max(1, nowMs - lastTime));
    lastTime = nowMs;

    const px = pointerEngaged ? pointer.x : 0.50;
    const py = pointerEngaged ? pointer.y : 0.62;
    const active = pointerEngaged ? 1.0 : 0.88;

    const nextFbo = 1 - currentFbo;
    gl.bindFramebuffer(gl.FRAMEBUFFER, pingPong[nextFbo].framebuffer);
    gl.viewport(0, 0, STATE_W, STATE_H);
    bindQuad(stateProgram);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, pingPong[currentFbo].texture);
    gl.uniform1i(stateUniforms.u_previous, 0);
    gl.uniform2f(stateUniforms.u_pointer, px, py);
    gl.uniform2f(stateUniforms.u_stateSize, STATE_W, STATE_H);
    gl.uniform1f(stateUniforms.u_active, active);
    gl.uniform1f(stateUniforms.u_forceReveal, forceReveal);
    gl.uniform1f(stateUniforms.u_dt, dt);
    gl.uniform1f(stateUniforms.u_enter, 170);
    gl.uniform1f(stateUniforms.u_leave, 440);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    currentFbo = nextFbo;

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    bindQuad(compositeProgram);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, photoTexture);
    gl.uniform1i(compositeUniforms.u_photo, 1);

    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, pingPong[currentFbo].texture);
    gl.uniform1i(compositeUniforms.u_state, 2);

    gl.uniform2f(compositeUniforms.u_view, canvas.width, canvas.height);
    gl.uniform2f(compositeUniforms.u_imageSize, imageSize.width, imageSize.height);
    gl.uniform1f(compositeUniforms.u_angle, 0.478);
    gl.uniform1f(compositeUniforms.u_roughness, 20.0);
    gl.uniform1f(compositeUniforms.u_streakResistance, 0.16);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  const frame = (nowMs: number) => {
    rafId = 0;
    renderFrame(nowMs);
    if (settleFrames > 0 && isVisible && !destroyed && !contextLost && !document.hidden) {
      rafId = requestAnimationFrame(frame);
    }
  };

  function scheduleTick() {
    if (!rafId && ready && !destroyed && !contextLost && isVisible && !document.hidden && settleFrames > 0) {
      rafId = requestAnimationFrame(frame);
    }
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      settleFrames = Math.max(settleFrames, 24);
      scheduleTick();
    }
  }

  function setupScene(img: HTMLImageElement) {
    if (destroyed || !gl) return;
    try {
      quadBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

      stateProgram = linkProgram(STATE_FRAGMENT_SHADER);
      compositeProgram = linkProgram(COMPOSITE_FRAGMENT_SHADER);
      stateUniforms = {
        u_previous: gl.getUniformLocation(stateProgram, 'u_previous'),
        u_pointer: gl.getUniformLocation(stateProgram, 'u_pointer'),
        u_stateSize: gl.getUniformLocation(stateProgram, 'u_stateSize'),
        u_active: gl.getUniformLocation(stateProgram, 'u_active'),
        u_forceReveal: gl.getUniformLocation(stateProgram, 'u_forceReveal'),
        u_dt: gl.getUniformLocation(stateProgram, 'u_dt'),
        u_enter: gl.getUniformLocation(stateProgram, 'u_enter'),
        u_leave: gl.getUniformLocation(stateProgram, 'u_leave'),
      };
      compositeUniforms = {
        u_photo: gl.getUniformLocation(compositeProgram, 'u_photo'),
        u_state: gl.getUniformLocation(compositeProgram, 'u_state'),
        u_view: gl.getUniformLocation(compositeProgram, 'u_view'),
        u_imageSize: gl.getUniformLocation(compositeProgram, 'u_imageSize'),
        u_angle: gl.getUniformLocation(compositeProgram, 'u_angle'),
        u_roughness: gl.getUniformLocation(compositeProgram, 'u_roughness'),
        u_streakResistance: gl.getUniformLocation(compositeProgram, 'u_streakResistance'),
      };
      pingPong = [createFboTarget(), createFboTarget()];

      photoTexture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, photoTexture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);

      imageSize = {
        width: img.naturalWidth || imageSize.width,
        height: img.naturalHeight || imageSize.height,
      };

      canvas.hidden = false;
      canvas.dataset.renderer = 'webgl';
      resizeCanvas();
      lastTime = performance.now();
      settleFrames = 32;
      ready = true;
      scheduleTick();
    } catch {
      canvas.hidden = true;
      canvas.dataset.renderer = 'fallback';
    }
  }

  function loadPhotoAndStart() {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => setupScene(img);
    img.onerror = () => {
      canvas.hidden = true;
      canvas.dataset.renderer = 'fallback';
    };
    img.src = photoSrc!;
  }

  function boot() {
    if (booted || destroyed) return;
    booted = true;
    gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
    });
    if (!gl) {
      canvas.hidden = true;
      canvas.dataset.renderer = 'fallback';
      return;
    }
    loadPhotoAndStart();
  }

  function updatePointer(clientX: number, clientY: number) {
    boot();
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer = {
      x: Math.min(1, Math.max(0, (clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (clientY - rect.top) / rect.height)),
    };
    pointerEngaged = true;
    settleFrames = 26;
    scheduleTick();
  }

  const onPointerMove = (e: PointerEvent) => updatePointer(e.clientX, e.clientY);
  const onPointerDown = (e: PointerEvent) => updatePointer(e.clientX, e.clientY);
  const onPointerLeave = () => {
    pointerEngaged = false;
    settleFrames = 32;
    scheduleTick();
  };
  const onContextLost = (e: Event) => {
    e.preventDefault();
    contextLost = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };
  const onContextRestored = () => {
    contextLost = false;
    loadPhotoAndStart();
  };
  const onVisibilityChange = () => {
    if (!document.hidden && isVisible && settleFrames > 0) {
      lastTime = performance.now();
      scheduleTick();
    }
  };

  const resizeObserver = new ResizeObserver(resizeCanvas);
  resizeObserver.observe(canvas);

  const bootObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        boot();
        bootObserver.disconnect();
      }
    },
    { rootMargin: '240px 0px', threshold: 0.01 }
  );
  bootObserver.observe(canvas);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      const nowVisible = entries.some((entry) => entry.isIntersecting);
      if (nowVisible && !isVisible) {
        boot();
        settleFrames = Math.max(settleFrames, 32);
      }
      isVisible = nowVisible;
      if (nowVisible) {
        lastTime = performance.now();
        scheduleTick();
      }
    },
    { threshold: 0.05 }
  );
  intersectionObserver.observe(canvas);

  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);
  document.addEventListener('visibilitychange', onVisibilityChange);

  // Immediately inspect visibility in case canvas is already scrolled into view on load
  const rect = canvas.getBoundingClientRect();
  if (rect.height > 0 && rect.top < window.innerHeight + 240 && rect.bottom > -240) {
    boot();
    isVisible = rect.top < window.innerHeight && rect.bottom > 0;
  }

  return {
    setForceReveal(reveal: boolean) {
      boot();
      forceReveal = reveal ? 1 : 0;
      settleFrames = 38;
      lastTime = performance.now();
      scheduleTick();
    },
    isRevealed() {
      return forceReveal > 0.5;
    },
    destroy() {
      destroyed = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      resizeObserver.disconnect();
      bootObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    },
  };
}
