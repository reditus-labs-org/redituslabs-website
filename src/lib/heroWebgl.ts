import { gsap } from 'gsap';

const VERTEX_SRC = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT_SRC = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uProgress;
  uniform vec2 uPointer;
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }
  void main() {
    vec2 drift = vec2(uProgress * 0.48, uProgress * 0.17) + uPointer * 0.025;
    vec2 p = vUv * vec2(4.5, 7.0) + drift;
    float cloud = noise(p) * 0.6 + noise(p * 2.1) * 0.28 + noise(p * 4.2) * 0.12;
    float foreground = (1.0 - smoothstep(0.12, 0.65, vUv.y)) * smoothstep(0.2, 0.75, vUv.x);
    float density = smoothstep(0.32, 0.72, cloud) * foreground * 0.18;
    gl_FragColor = vec4(0.963 * density, 0.966 * density, 0.935 * density, density);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/** Scroll-driven mountain atmosphere via native WebGL (zero Three.js overhead). */
export async function initHeroWebGL(
  canvas: HTMLCanvasElement,
  signal: AbortSignal,
  getProgress: () => number = () => 0,
): Promise<() => void> {
  if (signal.aborted) return () => {};

  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    powerPreference: 'low-power',
    depth: false,
    stencil: false,
  });

  if (!gl) {
    canvas.hidden = true;
    return () => {};
  }

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SRC);
  const program = gl.createProgram();
  if (!vs || !fs || !program) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    if (program) gl.deleteProgram(program);
    canvas.hidden = true;
    return () => {};
  }

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.deleteProgram(program);
    canvas.hidden = true;
    return () => {};
  }

  canvas.hidden = false;
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );

  const posLoc = gl.getAttribLocation(program, 'aPosition');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uProgressLoc = gl.getUniformLocation(program, 'uProgress');
  const uPointerLoc = gl.getUniformLocation(program, 'uPointer');

  const surface = canvas.closest<HTMLElement>('#home') ?? canvas.parentElement ?? canvas;
  let visible = false;
  let dirty = true;
  let disposed = false;
  let contextLost = false;
  let previousProgress = -1;
  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;

  const render = () => {
    if (disposed || contextLost || !visible || document.hidden) return;
    const progress = getProgress();
    if (Math.abs(progress - previousProgress) > 0.0002) {
      previousProgress = progress;
      dirty = true;
    }
    const dx = targetX - pointerX;
    const dy = targetY - pointerY;
    if (dx * dx + dy * dy > 0.00001) {
      pointerX += dx * 0.08;
      pointerY += dy * 0.08;
      dirty = true;
    }
    if (dirty) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uProgressLoc, previousProgress < 0 ? 0 : previousProgress);
      gl.uniform2f(uPointerLoc, pointerX, pointerY);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      dirty = false;
    }
  };

  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height || disposed || contextLost) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    dirty = true;
    render();
  };

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    dirty = true;
    render();
  });
  const resizeObserver = new ResizeObserver(resize);

  const pointerMove = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const bounds = surface.getBoundingClientRect();
    targetX = (event.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5;
    targetY = (event.clientY - bounds.top) / Math.max(bounds.height, 1) - 0.5;
  };
  const reset = () => {
    targetX = 0;
    targetY = 0;
  };
  const lost = (event: Event) => {
    event.preventDefault();
    contextLost = true;
    canvas.hidden = true;
  };

  observer.observe(canvas);
  resizeObserver.observe(canvas);
  surface.addEventListener('pointermove', pointerMove, { passive: true });
  surface.addEventListener('pointerleave', reset);
  canvas.addEventListener('webglcontextlost', lost);
  gsap.ticker.add(render);
  resize();

  return () => {
    disposed = true;
    gsap.ticker.remove(render);
    observer.disconnect();
    resizeObserver.disconnect();
    surface.removeEventListener('pointermove', pointerMove);
    surface.removeEventListener('pointerleave', reset);
    canvas.removeEventListener('webglcontextlost', lost);
    if (buffer) gl.deleteBuffer(buffer);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.deleteProgram(program);
    canvas.width = 1;
    canvas.height = 1;
  };
}
