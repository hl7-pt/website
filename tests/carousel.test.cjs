const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { test } = require('node:test');

const source = readFileSync(new URL('../assets/js/main.js', `file://${__filename}`), 'utf8');

class FakeElement {
    constructor(classes = []) {
        this.classes = new Set(classes);
        this.attributes = {};
        this.listeners = {};
        this.textContent = '';
        this.classList = {
            contains: (name) => this.classes.has(name),
            toggle: (name, force) => {
                const shouldAdd = force ?? !this.classes.has(name);
                if (shouldAdd) this.classes.add(name);
                else this.classes.delete(name);
            }
        };
    }

    addEventListener(name, listener) {
        this.listeners[name] = listener;
    }

    click() {
        this.listeners.click?.();
    }

    getAttribute(name) {
        return this.attributes[name] ?? null;
    }

    setAttribute(name, value) {
        this.attributes[name] = value;
    }
}

function createCarousel(prefersReducedMotion = false) {
    const slides = Array.from({ length: 3 }, (_, index) =>
        new FakeElement(index === 0 ? ['active'] : [])
    );
    const previous = new FakeElement();
    const next = new FakeElement();
    const pause = new FakeElement();
    const status = new FakeElement();
    const elements = {
        '.menu-toggle': null,
        '.site-nav': null,
        '.carousel-previous': previous,
        '.carousel-next': next,
        '.carousel-pause': pause,
        '.carousel-status': status
    };
    const timers = new Map();
    let timerId = 0;
    const window = {
        matchMedia: () => ({ matches: prefersReducedMotion }),
        setInterval: (callback, delay) => {
            timerId += 1;
            timers.set(timerId, { callback, delay });
            return timerId;
        },
        clearInterval: (id) => timers.delete(id)
    };
    const document = {
        querySelector: (selector) => elements[selector] ?? null,
        querySelectorAll: (selector) => selector === '.carousel-slide' ? slides : []
    };

    runInNewContext(source, {
        document,
        window,
        setInterval: window.setInterval,
        clearInterval: window.clearInterval
    });

    return { slides, previous, next, pause, status, timers };
}

test('carousel arrows move through slides and update the count', () => {
    const carousel = createCarousel();

    carousel.next.click();
    assert.deepEqual(carousel.slides.map((slide) => slide.classList.contains('active')), [false, true, false]);
    assert.equal(carousel.status.textContent, '2 / 3');

    carousel.previous.click();
    assert.deepEqual(carousel.slides.map((slide) => slide.classList.contains('active')), [true, false, false]);

    carousel.previous.click();
    assert.deepEqual(carousel.slides.map((slide) => slide.classList.contains('active')), [false, false, true]);
    assert.equal(carousel.status.textContent, '3 / 3');
});

test('carousel pause control stops and resumes auto-advance', () => {
    const carousel = createCarousel();

    assert.equal(carousel.timers.size, 1);
    const timer = [...carousel.timers.values()][0];
    assert.equal(timer.delay, 4500);
    timer.callback();
    assert.equal(carousel.status.textContent, '2 / 3');

    carousel.pause.click();
    assert.equal(carousel.timers.size, 0);
    assert.equal(carousel.pause.textContent, 'Retomar');

    carousel.pause.click();
    assert.equal(carousel.timers.size, 1);
    assert.equal(carousel.pause.textContent, 'Pausar');
});

test('reduced-motion preference starts carousel paused', () => {
    const carousel = createCarousel(true);

    assert.equal(carousel.timers.size, 0);
    assert.equal(carousel.pause.textContent, 'Retomar');

    carousel.pause.click();
    assert.equal(carousel.timers.size, 1);
});
