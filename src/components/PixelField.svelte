<script lang="ts">
  import { onMount } from 'svelte'

  let { dark }: { dark: boolean } = $props()

  let canvas: HTMLCanvasElement
  let darkFlag = 1
  let triggerRender: (() => void) | null = null

  $effect(() => {
    darkFlag = dark ? 1 : 0
    triggerRender?.()
  })

  const VERTEX_SHADER = `
    attribute vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `

  const FRAGMENT_SHADER = `
    precision highp float;

    uniform vec2 u_res;
    uniform vec2 u_pointer;
    uniform vec2 u_vel;
    uniform float u_time;
    uniform float u_dark;
    uniform float u_active;
    uniform float u_dpr;

    float hash21(vec2 p) {
      p = fract(p * vec2(127.1, 311.7));
      p += dot(p, p + 34.53);
      return fract(p.x * p.y);
    }

    void main() {
      vec2 frag = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);

      // Fine-grained equilateral triangular lattice
      float s = 15.0 * u_dpr;
      vec2 p = frag / s;

      // Basis e1 = (1, 0), e2 = (0.5, sqrt(3)/2)
      float b = p.y * 1.154700538;
      float a = p.x - 0.5 * b;
      vec2 i = floor(vec2(a, b));
      vec2 f = fract(vec2(a, b));

      float isDown = step(1.0, f.x + f.y);
      vec2 triId = vec2(i.x * 2.0 + isDown, i.y);

      // Exact centroid in pixel coordinates
      vec2 cAB = i + mix(vec2(0.3333333), vec2(0.6666667), isDown);
      vec2 triCenter = vec2(cAB.x + 0.5 * cAB.y, cAB.y * 0.866025404) * s;

      vec2 toTri = triCenter - u_pointer;
      float dist = length(toTri);
      float radius = 290.0 * u_dpr;
      float prox = exp(-(dist * dist) / (radius * radius * 0.52));

      float speed = length(u_vel);
      float wavePhase = dist / (18.0 * u_dpr) - u_time * 3.4;
      float wave = 0.5 + 0.5 * sin(wavePhase);

      // Expanding radial sonar pulse
      float pulseDist = mod(u_time * 145.0 * u_dpr, radius * 1.65);
      float ring = exp(-pow((dist - pulseDist) / (22.0 * u_dpr), 2.0)) * 0.52;

      float seed = hash21(triId);
      float tick = floor(u_time * (2.8 + seed * 4.2));
      float flicker = step(0.86, hash21(triId + vec2(tick * 0.19, tick * 0.37)));

      // Subtle directional micro-displacement of triangle inside its cell
      vec2 dir = dist > 0.001 ? toTri / dist : vec2(0.0);
      float dispMag = prox * (0.14 * sin(wavePhase) + min(speed * 0.0022, 0.14));
      vec2 dispPx = dir * dispMag;
      float db = dispPx.y * 1.154700538;
      float da = dispPx.x - 0.5 * db;
      vec2 fs = f - vec2(da, db);

      // Barycentric coordinates of the equilateral triangle
      vec3 bary = mix(
        vec3(fs.x, fs.y, 1.0 - fs.x - fs.y),
        vec3(1.0 - fs.x, 1.0 - fs.y, fs.x + fs.y - 1.0),
        isDown
      );
      float edgeDist = min(bary.x, min(bary.y, bary.z));

      // Unshifted edge distance for crisp underlying triangular mesh wireframe
      vec3 baseBary = mix(
        vec3(f.x, f.y, 1.0 - f.x - f.y),
        vec3(1.0 - f.x, 1.0 - f.y, f.x + f.y - 1.0),
        isDown
      );
      float baseEdge = min(baseBary.x, min(baseBary.y, baseBary.z));

      // 3-axis (0 deg, 60 deg, 120 deg) triangular lattice targeting reticle
      vec2 pp = u_pointer / s;
      float pb = pp.y * 1.154700538;
      float pa = pp.x - 0.5 * pb;
      vec2 pi = floor(vec2(pa, pb));
      float onA = 1.0 - step(0.5, abs(i.x - pi.x));
      float onB = 1.0 - step(0.5, abs(i.y - pi.y));
      float onC = 1.0 - step(0.5, abs((i.x + i.y) - (pi.x + pi.y)));
      float onTriAxis = max(onA, max(onB, onC));
      float axisFade = exp(-dist / (360.0 * u_dpr)) * onTriAxis * u_active;

      // Crisp anti-aliased triangle inset (0.333 = tiny dot, 0.03 = almost full facet)
      float aa = 1.25 / s;
      float idleScale = 0.24 + 0.10 * sin(u_time * 1.1 + seed * 6.2831);
      float fillScale = clamp(
        idleScale + prox * (0.48 + 0.20 * wave) + ring * 0.26 + axisFade * 0.18,
        0.10,
        0.92
      );
      float margin = mix(0.285, 0.032, fillScale);
      float inTri = smoothstep(margin - aa, margin + aa, edgeDist);

      // Hairline wireframe mesh around active zone
      float wire = (1.0 - smoothstep(0.0, aa * 1.15, baseEdge)) * (0.07 + prox * 0.26 + ring * 0.18 + axisFade * 0.14);

      // Subtle up/down facet lighting contrast (crystalline low-poly feel)
      float facet = mix(0.90, 1.10, isDown);

      float energy = clamp(
        (0.05
        + prox * (0.58 + 0.28 * wave)
        + ring * 0.46
        + axisFade * 0.30
        + flicker * (0.07 + prox * 0.28)) * facet,
        0.0,
        1.0
      );

      // Dark mode: deep Prussian obsidian -> electric cyan triangular facets
      vec3 darkBg = vec3(0.022, 0.036, 0.058);
      vec3 darkDim = vec3(0.062, 0.148, 0.240);
      vec3 darkMid = vec3(0.155, 0.505, 0.825);
      vec3 darkHot = vec3(0.560, 0.860, 1.000);
      vec3 darkTri = mix(darkDim, darkMid, smoothstep(0.08, 0.58, energy));
      darkTri = mix(darkTri, darkHot, smoothstep(0.66, 0.98, energy));
      vec3 darkCol = mix(darkBg, darkTri, inTri * (0.19 + energy * 0.54));
      darkCol += darkMid * wire * 0.58;

      // Light mode: blueprint alabaster -> fine Prussian geometric mesh
      vec3 lightBg = vec3(0.955, 0.969, 0.985);
      vec3 lightDim = vec3(0.815, 0.875, 0.935);
      vec3 lightMid = vec3(0.095, 0.395, 0.640);
      vec3 lightHot = vec3(0.000, 0.250, 0.455);
      vec3 lightTri = mix(lightDim, lightMid, smoothstep(0.12, 0.62, energy));
      lightTri = mix(lightTri, lightHot, smoothstep(0.68, 0.98, energy));
      vec3 lightCol = mix(lightBg, lightTri, inTri * (0.11 + energy * 0.30));
      lightCol = mix(lightCol, lightMid, wire * 0.32);

      vec3 col = mix(lightCol, darkCol, u_dark);
      gl_FragColor = vec4(col, 1.0);
    }
  `

  function compile(gl: WebGLRenderingContext, type: number, source: string) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader)
      return null
    }
    return shader
  }

  onMount(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
      preserveDrawingBuffer: false,
    })

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    let targetX = width * 0.62
    let targetY = height * 0.36
    let pointerX = targetX
    let pointerY = targetY
    let velX = 0
    let velY = 0
    let active = 0.8
    let hasMoved = false

    const onPointerMove = (event: PointerEvent | MouseEvent) => {
      if (!hasMoved && event.clientX <= 1 && event.clientY <= 1) return
      hasMoved = true
      targetX = event.clientX
      targetY = event.clientY
      active = 1
      if (reduced) triggerRender?.()
    }

    const onPointerLeave = () => {
      active = 0.55
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('mousemove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave, { passive: true })

    let raf = 0
    let hidden = document.hidden

    const onVisibility = () => {
      hidden = document.hidden
    }
    document.addEventListener('visibilitychange', onVisibility)

    if (gl) {
      const vs = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
      const program = vs && fs ? gl.createProgram() : null

      if (program && vs && fs) {
        gl.attachShader(program, vs)
        gl.attachShader(program, fs)
        gl.linkProgram(program)

        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program)

          const buffer = gl.createBuffer()
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
          )

          const posLoc = gl.getAttribLocation(program, 'a_pos')
          gl.enableVertexAttribArray(posLoc)
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

          const uRes = gl.getUniformLocation(program, 'u_res')
          const uPointer = gl.getUniformLocation(program, 'u_pointer')
          const uVel = gl.getUniformLocation(program, 'u_vel')
          const uTime = gl.getUniformLocation(program, 'u_time')
          const uDark = gl.getUniformLocation(program, 'u_dark')
          const uActive = gl.getUniformLocation(program, 'u_active')
          const uDpr = gl.getUniformLocation(program, 'u_dpr')

          const resize = () => {
            width = window.innerWidth
            height = window.innerHeight
            dpr = Math.min(window.devicePixelRatio || 1, 2)
            canvas.width = Math.max(1, Math.floor(width * dpr))
            canvas.height = Math.max(1, Math.floor(height * dpr))
            gl.viewport(0, 0, canvas.width, canvas.height)
          }
          resize()
          window.addEventListener('resize', resize, { passive: true })

          const start = performance.now()
          const render = (now: number) => {
            if (!hidden) {
              const t = reduced ? 1.2 : (now - start) * 0.001

              if (!hasMoved && !reduced) {
                targetX = width * (0.58 + 0.16 * Math.cos(t * 0.35))
                targetY = height * (0.36 + 0.12 * Math.sin(t * 0.48))
              }

              const prevX = pointerX
              const prevY = pointerY
              pointerX += (targetX - pointerX) * (reduced ? 1 : 0.12)
              pointerY += (targetY - pointerY) * (reduced ? 1 : 0.12)
              velX = (pointerX - prevX) * 16
              velY = (pointerY - prevY) * 16

              gl.uniform2f(uRes, canvas.width, canvas.height)
              gl.uniform2f(uPointer, pointerX * dpr, pointerY * dpr)
              gl.uniform2f(uVel, velX * dpr, velY * dpr)
              gl.uniform1f(uTime, t)
              gl.uniform1f(uDark, darkFlag)
              gl.uniform1f(uActive, active)
              gl.uniform1f(uDpr, dpr)
              gl.drawArrays(gl.TRIANGLES, 0, 6)
            }

            if (!reduced) {
              raf = requestAnimationFrame(render)
            }
          }

          triggerRender = () => {
            if (reduced) render(performance.now())
          }

          raf = requestAnimationFrame(render)

          return () => {
            triggerRender = null
            cancelAnimationFrame(raf)
            window.removeEventListener('resize', resize)
            window.removeEventListener('pointermove', onPointerMove)
            window.removeEventListener('mousemove', onPointerMove)
            window.removeEventListener('pointerleave', onPointerLeave)
            document.removeEventListener('visibilitychange', onVisibility)
            gl.deleteBuffer(buffer)
            gl.deleteProgram(program)
            gl.deleteShader(vs)
            gl.deleteShader(fs)
          }
        }
      }
    }

    return () => {
      triggerRender = null
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('mousemove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  })
</script>

<canvas class="pixel-field" bind:this={canvas} aria-hidden="true"></canvas>
