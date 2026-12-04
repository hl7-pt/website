// Homepage hero animation: each system sends data in its own "format" (shape);
// the HL7 hub translates it into one common format (red dot) for another system.
(function () {
    const svg = document.querySelector('.interop');
    const button = document.querySelector('.interop-button');
    if (!svg || !button) return;

    const NS = 'http://www.w3.org/2000/svg';
    const edges = [...svg.querySelectorAll('.interop-edge')];
    const nodes = [...svg.querySelectorAll('.interop-node')];
    const layer = svg.querySelector('.interop-packets');
    const hub = svg.querySelector('.interop-hub');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const TRAVEL_MS = 1150;
    const HOLD_MS = 180;
    const SPAWN_MS = 1000;

    // One source format per system: square, triangle, diamond, capsule, hexagon, ring.
    const shapes = [
        () => el('rect', { x: -5, y: -5, width: 10, height: 10, rx: 1.5 }),
        () => el('polygon', { points: '0,-6.5 6,4.5 -6,4.5' }),
        () => el('polygon', { points: '0,-6.5 6.5,0 0,6.5 -6.5,0' }),
        () => el('rect', { x: -7, y: -3.5, width: 14, height: 7, rx: 3.5 }),
        () => el('polygon', { points: '0,-6 5.2,-3 5.2,3 0,6 -5.2,3 -5.2,-3' }),
        () => el('circle', { r: 4.5, class: 'interop-packet-ring' })
    ];

    function el(name, attrs) {
        const node = document.createElementNS(NS, name);
        for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
        return node;
    }

    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    let running = false;
    let visible = true;
    let paused = false;
    let lastSpawn = 0;
    let frame = 0;
    const flights = [];

    function spawn(now) {
        const from = Math.floor(Math.random() * edges.length);
        let to = Math.floor(Math.random() * (edges.length - 1));
        if (to >= from) to += 1;

        const packet = shapes[from]();
        packet.classList.add('interop-packet');
        layer.appendChild(packet);
        flights.push({ from, to, start: now, packet, phase: 'in' });
    }

    function place(packet, edge, progress) {
        const length = edge.getTotalLength();
        const point = edge.getPointAtLength(length * progress);
        packet.setAttribute('transform', `translate(${point.x.toFixed(1)} ${point.y.toFixed(1)}) scale(1.3)`);
    }

    function flash(target, className) {
        target.classList.remove(className);
        // Restart the CSS animation.
        void target.getBoundingClientRect();
        target.classList.add(className);
    }

    function tick(now) {
        if (!running) return;
        if (now - lastSpawn > SPAWN_MS) {
            spawn(now);
            lastSpawn = now;
        }

        for (let i = flights.length - 1; i >= 0; i -= 1) {
            const f = flights[i];
            const t = (now - f.start) / TRAVEL_MS;

            if (f.phase === 'in') {
                place(f.packet, edges[f.from], ease(Math.min(t, 1)));
                if (t >= 1) {
                    // Translate at the hub: swap the source shape for the common format.
                    f.packet.remove();
                    f.packet = el('circle', { r: 5, class: 'interop-packet interop-packet-hl7' });
                    layer.appendChild(f.packet);
                    f.phase = 'hold';
                    f.start = now;
                    flash(hub, 'is-pulsing');
                    place(f.packet, edges[f.to], 1);
                }
            } else if (f.phase === 'hold') {
                if (now - f.start >= HOLD_MS) {
                    f.phase = 'out';
                    f.start = now;
                }
            } else {
                place(f.packet, edges[f.to], 1 - ease(Math.min(t, 1)));
                if (t >= 1) {
                    f.packet.remove();
                    flash(nodes[f.to], 'is-receiving');
                    flights.splice(i, 1);
                }
            }
        }
        frame = requestAnimationFrame(tick);
    }

    function update() {
        const shouldRun = visible && !paused && !document.hidden && !reduced.matches;
        if (shouldRun && !running) {
            running = true;
            // Resume without a burst of overdue packets.
            const now = performance.now();
            lastSpawn = now - SPAWN_MS;
            flights.forEach((f) => { f.start = now; });
            frame = requestAnimationFrame(tick);
        } else if (!shouldRun && running) {
            running = false;
            cancelAnimationFrame(frame);
        }
        svg.classList.toggle("is-static", !running);
    }

    const LABEL = 'Animação: seis sistemas de saúde trocam dados através dos standards HL7. ';
    button.addEventListener('click', () => {
        paused = !paused;
        button.setAttribute('aria-pressed', String(paused));
        button.setAttribute('aria-label', LABEL + (paused ? 'Retomar animação' : 'Pausar animação'));
        update();
    });

    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            visible = entries[0].isIntersecting;
            update();
        }).observe(svg);
    }
    document.addEventListener('visibilitychange', update);
    reduced.addEventListener?.('change', update);

    update();
})();
