/* Draw only the reflected part of the sunset. A small grid of moving waves
   changes its surface normal, with a second travelling wave for a touch. */
export function mountPoolEffects(signal: AbortSignal) {
    const water = document.querySelector<HTMLCanvasElement>('#water')!, photo = document.querySelector<HTMLImageElement>('#sunset')!, key = document.querySelector<HTMLCanvasElement>('#key')!;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let hero = true, visible = false, progress = 0, spin = 0, velocity = 0, drag: number | null = null, dirty = true, lastTime = 0;
    let frame = 0, renderSurface: ((now: number) => void) | undefined, ringTime = -5000, spot = [.5, .5], lastWidth = 0;
    function waves() {
        const gl = water.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' })!;
        if (!gl)
            return;
        const program = gl.createProgram()!;
        const buffer = gl.createBuffer(), texture = gl.createTexture();
        signal.addEventListener("abort", () => { gl.deleteTexture(texture); gl.deleteBuffer(buffer); gl.deleteProgram(program); }, { once: true });
        function shader(type: number, code: string) {
            const s = gl.createShader(type)!;
            gl.shaderSource(s, code);
            gl.compileShader(s);
            if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
                throw Error(gl.getShaderInfoLog(s) || "Shader failed");
            gl.attachShader(program, s);
            gl.deleteShader(s);
        }
        shader(gl.VERTEX_SHADER, `
      attribute vec2 pos;
      varying vec2 uv;
      void main(){uv=vec2(pos.x,-pos.y)*.5+.5;gl_Position=vec4(pos,0.,1.);}
    `);
        shader(gl.FRAGMENT_SHADER, `
      precision highp float;
      uniform sampler2D surface;
      uniform vec4 rect;
      uniform float t,age,ratio;
      uniform vec2 center;
      varying vec2 uv;
      void main(){
        float z=uv.y;
        vec2 p=vec2(uv.x*ratio,(z+.5)*1.75)/(z+.89);
        float a=sin(dot(p,vec2(12.,94.))-t*1.35+sin(p.x*7.+t*.73));
        float b=sin(dot(p,vec2(-7.,163.))+t*1.16+1.25*a);
        float c=cos(dot(p,vec2(19.,247.))+t*1.63+1.4*b);
        float d=cos(dot(p,vec2(-26.,317.))-t*1.97+.65*c);
        vec2 slope=vec2(.55*c+.42*d,.64*a+.51*b+.29*c+.14*d);
        vec2 offset=(uv-center)*vec2(ratio,1.74);
        float dist=length(offset);
        float ring=dist-age*1.05;
        float touch=exp(-19.*ring*ring-1.42*age)*sin(ring*48.);
        slope+=offset/max(.025,dist)*touch*4.5;
        float amplitude=.0018+.006*z;
        vec2 delta=amplitude*slope/vec2(ratio,1.);
        vec3 col=texture2D(surface,rect.xy+(uv+delta)*rect.zw).rgb;
        float glint=max(0.,dot(normalize(vec3(slope*.19,1.)),normalize(vec3(.23,.41,.8))));
        col+=vec3(1.,.89,.63)*pow(glint,68.)*.12;
        gl_FragColor=vec4(col,1.);
      }
    `);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS))
            throw Error('Water shader unavailable');
        gl.useProgram(program);
        const pos = gl.getAttribLocation(program, 'pos');
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
        gl.enableVertexAttribArray(pos);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo);
        const params = { TEXTURE_WRAP_S: gl.CLAMP_TO_EDGE, TEXTURE_WRAP_T: gl.CLAMP_TO_EDGE, TEXTURE_MIN_FILTER: gl.LINEAR, TEXTURE_MAG_FILTER: gl.LINEAR };
        for (const [name, value] of Object.entries(params))
            gl.texParameteri(gl.TEXTURE_2D, gl[name as keyof typeof params], value);
        const u: Record<string, WebGLUniformLocation | null> = {};
        for (const name of ['t', 'age', 'center', 'ratio', 'rect'])
            u[name] = gl.getUniformLocation(program, name);
        return (now: number) => {
            if (!lastWidth) {
                const src = photo.getBoundingClientRect(), patch = water.getBoundingClientRect(), w = water.clientWidth, h = water.clientHeight;
                if (!src.width || !w || !h)
                    return;
                const scale = Math.min(1.5, devicePixelRatio, 1600 / w);
                water.width = Math.round(w * scale);
                water.height = Math.round(h * scale);
                lastWidth = w;
                gl.viewport(0, 0, water.width, water.height);
                gl.uniform4f(u.rect, (patch.left - src.left) / src.width, (patch.top - src.top) / src.height, patch.width / src.width, patch.height / src.height);
                gl.uniform1f(u.ratio, w / h);
            }
            gl.uniform1f(u.t, now * .001);
            gl.uniform1f(u.age, (now - ringTime) * .001);
            gl.uniform2fv(u.center, spot);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
    }
    function setup() {
        if (!photo.naturalWidth || media.matches)
            return;
        try {
            renderSurface = waves();
        }
        catch {
            renderSurface = undefined;
        }
        water.style.visibility = renderSurface ? 'visible' : 'hidden';
        run();
    }
    if (photo.complete)
        setup();
    else
        photo.addEventListener('load', setup, { once: true, signal });
    water.addEventListener('webglcontextlost', e => { e.preventDefault(); renderSurface = undefined; water.style.visibility = 'hidden'; }, { signal });
    water.addEventListener('webglcontextrestored', () => { lastWidth = 0; setup(); }, { signal });
    addEventListener('resize', () => { lastWidth = 0; dirty = true; run(); }, { signal });
    function touch(e: PointerEvent) {
        if (media.matches || !hero || !(e.target instanceof Element) || e.target.closest('button,a'))
            return;
        const r = water.getBoundingClientRect();
        if (e.clientY < r.top || e.clientY > r.bottom)
            return;
        const now = performance.now();
        if (e.type === 'pointermove' && (e.pointerType !== 'mouse' || now - ringTime < 1100))
            return;
        spot = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
        ringTime = now;
        run();
    }
    const cover = document.getElementById('top')!;
    cover.addEventListener('pointermove', touch, { passive: true, signal });
    cover.addEventListener('pointerdown', touch, { passive: true, signal });
    // Orthographic solid: curved enamel faces, a bevelled brass edge and a tubular split ring.
    const ctx = key.getContext('2d')!, tau = Math.PI * 2;
    const path = new Path2D('M-34 -200 Q0 -236 34 -200 L151 -44 Q180 0 151 44 L34 200 Q0 236 -34 200 L-151 44 Q-180 0 -151 -44Z');
    function gradient(x1: number, y1: number, x2: number, y2: number, colors: string[]) {
        const g = ctx.createLinearGradient(x1, y1, x2, y2);
        colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
        return g;
    }
    function metal(x: number) {
        return gradient(-148 + x, -166, 166 + x, 182, ['#7b411d', '#dfac5b', '#ffefbc', '#a76129', '#ffdd8f', '#fff5d5', '#c4853c', '#83501b']);
    }
    function enamel(back: boolean, angle: number) {
        ctx.fillStyle = gradient(-120, -200, 150, 190, back ? ['#b36139', '#87391f', '#4e291c'] : ['#266567', '#0a4040', '#002a2a']);
        ctx.fill(path);
        ctx.save();
        ctx.scale(.91, .91);
        ctx.lineWidth = 3;
        ctx.strokeStyle = metal(Math.sin(angle) * 145);
        ctx.stroke(path);
        ctx.restore();
        const foil = metal(Math.sin(angle) * 78);
        ctx.fillStyle = foil;
        ctx.strokeStyle = foil;
        ctx.lineWidth = 3;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.save();
        ctx.translate(0, -64);
        ctx.beginPath();
        ctx.arc(0, 0, 23, Math.PI, tau);
        for (let i = 0; i < 15; i++) {
            const n = -Math.PI + Math.PI * (i + 1) / 16, length = (i % 2 ? 45 : 39);
            ctx.moveTo(30 * Math.cos(n), 30 * Math.sin(n));
            ctx.lineTo(length * Math.cos(n), length * Math.sin(n));
        }
        for (let i = 0; i < 3; i++) {
            const w = 46 - i * 6, y = i * 11 + 8;
            ctx.moveTo(-w, y);
            ctx.bezierCurveTo(-w * .54, y - 10, -w * .44, y + 10, 0, y);
            ctx.bezierCurveTo(w * .44, y - 10, w * .54, y + 10, w, y);
        }
        ctx.stroke();
        ctx.restore();
        ctx.font = back ? '64px Georgia, serif' : '51px Georgia, serif';
        ctx.fillText(back ? '2003' : 'Luis Pool', 0, 12, 234);
        ctx.font = 'bold 22px Arial, sans-serif';
        ctx.fillText(back ? 'E S T.' : 'K O S', 0, 68);
        ctx.save();
        ctx.translate(0, 111);
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-6, -6, 12, 12);
        ctx.restore();
        ctx.beginPath();
        ctx.arc(0, -163, 17, 0, tau);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, -163, 11, 0, tau);
        ctx.fillStyle = '#32241b';
        ctx.fill();
        ctx.save();
        ctx.clip(path);
        const gleam = 240 * Math.sin(angle);
        ctx.fillStyle = gradient(gleam - 84, -130, gleam + 65, -50, ['#fff0', '#fff2', '#fff0']);
        ctx.fillRect(-170, -225, 340, 450);
        ctx.restore();
    }
    function drawKey(now: number) {
        const still = media.matches;
        const turn = still ? 0 : Math.min(1, Math.max(0, (progress - .035) / .315));
        const yaw = still ? .19 : (1 - turn) ** 2 * -5.68 + .21 + spin + Math.sin(now * .00115) * .15;
        const s = Math.sin(yaw), c = Math.cos(yaw);
        const lean = still ? -.14 : -.15 + Math.sin(now * .0012) * .058 + (1 - turn) * .4;
        ctx.clearRect(0, 0, 540, 624);
        ctx.save();
        ctx.translate(270, 374);
        ctx.rotate(lean);
        function ring(front: boolean) {
            const theta = .5 * yaw + .55;
            const rx = 68 * (.47 + .5 * Math.abs(Math.cos(theta))), ry = 66;
            ctx.save();
            ctx.translate(0, -226);
            ctx.rotate(.15 * Math.sin(theta));
            const edge = gradient(-rx, -ry, rx, ry, ['#885320', '#ffdd96', '#936333', '#fffbd6', '#be8034', '#805128', '#ffe0a0']);
            for (const [w, color] of [[15, '#74451b'], [12, edge], [3, '#ffecb7']] as const) {
                ctx.lineWidth = w;
                ctx.strokeStyle = color;
                ctx.beginPath();
                ctx.ellipse(0, 0, rx, ry, 0, front ? 0 : Math.PI, front ? Math.PI : tau);
                ctx.stroke();
            }
            ctx.restore();
        }
        ring(false);
        const sign = c < 0 ? -1 : 1;
        const edge = metal(70 * s);
        for (let d = -14; d <= 14; d += 2) {
            ctx.save();
            ctx.translate(d * s * sign, -d * .1 * sign);
            ctx.transform(Math.max(.003, Math.abs(c)), .12 * s * sign, 0, .987, 0, 0);
            if (Math.abs(d) > 10)
                ctx.scale(.988, .988);
            ctx.fillStyle = d === 14 ? '#f0ca85' : edge;
            ctx.fill(path);
            if (d === 14 && Math.abs(c) > .02) {
                ctx.scale(.955, .96);
                enamel(c < 0, yaw);
            }
            ctx.restore();
        }
        ring(true);
        ctx.restore();
    }
    key.addEventListener('pointerdown', e => {
        if (media.matches)
            return;
        key.setPointerCapture(e.pointerId);
        drag = e.clientX;
        velocity = 0;
    }, { signal });
    key.addEventListener('pointermove', e => {
        if (drag === null)
            return;
        velocity = (e.clientX - drag) * .028;
        spin += velocity;
        drag = e.clientX;
        dirty = true;
        run();
    }, { signal });
    key.addEventListener('lostpointercapture', () => { drag = null; run(); }, { signal });
    const sunsetVisible = () => hero && photo.parentElement?.classList.contains('show');
    function run() { if (!frame && !document.hidden && !signal.aborted)
        frame = requestAnimationFrame(draw); }
    function draw(now: number) {
        frame = 0;
        const animate = !media.matches && !document.hidden;
        const surface = animate && renderSurface && sunsetVisible();
        if (dirty || now - lastTime > 30) {
            lastTime = now;
            if (surface)
                renderSurface?.(now);
            if (visible || dirty) {
                if (!media.matches && drag === null) {
                    velocity *= .89;
                    spin += velocity;
                }
                drawKey(now);
            }
            dirty = false;
        }
        if (surface || (visible && animate))
            run();
    }
    document.addEventListener('visibilitychange', run, { signal });
    media.addEventListener('change', () => {
        if (!media.matches && !renderSurface)
            setup();
        water.style.visibility = media.matches || !renderSurface ? 'hidden' : 'visible';
        dirty = true;
        run();
    }, { signal });
    signal.addEventListener("abort", () => cancelAnimationFrame(frame), { once: true });
    return { scroll(p: number, h: boolean, v: boolean) { progress = p; hero = h; visible = v; dirty = visible; run(); }, onSceneChange() { lastWidth = 0; run(); } };
}
