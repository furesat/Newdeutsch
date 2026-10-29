import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Minimal Web Audio stand-in: records which context the game builds sounds on.
class FakeParam { value = 0; setValueAtTime() { return this; } linearRampToValueAtTime() { return this; } exponentialRampToValueAtTime() { return this; } setTargetAtTime() { return this; } cancelScheduledValues() { return this; } }
class FakeNode { gain = new FakeParam(); frequency = new FakeParam(); Q = new FakeParam(); pan = new FakeParam(); detune = new FakeParam(); threshold = new FakeParam(); knee = new FakeParam(); ratio = new FakeParam(); attack = new FakeParam(); release = new FakeParam(); type = ''; buffer: unknown = null; connect(n?: unknown) { return n ?? this; } disconnect() {} start() {} stop() {} }
const contexts: FakeContext[] = [];
class FakeContext {
  state: string = 'running';
  currentTime = 0;
  sampleRate = 8000;
  destination = new FakeNode();
  nodes = 0;
  closed = false;
  resumes = 0;
  constructor() { contexts.push(this); }
  private node() { this.nodes++; return new FakeNode(); }
  createGain() { return this.node(); }
  createOscillator() { return this.node(); }
  createBiquadFilter() { return this.node(); }
  createStereoPanner() { return this.node(); }
  createDynamicsCompressor() { return this.node(); }
  createConvolver() { return this.node(); }
  createBufferSource() { return this.node(); }
  createBuffer(ch: number, len: number) { return { getChannelData: () => new Float32Array(len), numberOfChannels: ch }; }
  resume() { this.resumes++; this.state = 'running'; return Promise.resolve(); }
  suspend() { this.state = 'suspended'; return Promise.resolve(); }
  close() { this.closed = true; this.state = 'closed'; return Promise.resolve(); }
}

let visibility: DocumentVisibilityState = 'visible';
async function load() {
  vi.resetModules();
  return import('../audio/sound');
}
function setVisibility(v: DocumentVisibilityState) {
  visibility = v;
  document.dispatchEvent(new Event('visibilitychange'));
}

describe('Estate Wars sound after switching apps (iOS Safari)', () => {
  beforeEach(() => {
    contexts.length = 0;
    localStorage.removeItem('estate-wars:sound');
    vi.stubGlobal('AudioContext', FakeContext);
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => visibility });
    visibility = 'visible';
  });
  afterEach(() => vi.unstubAllGlobals());

  it('builds a fresh context on the first tap after the page was hidden, and closes the old one', async () => {
    const { play, unlockAudio } = await load();
    unlockAudio();
    expect(contexts).toHaveLength(1);
    const first = contexts[0];
    const built = first.nodes; // the master bus, compressor and reverb exist before any sound plays
    play('dice');
    const before = first.nodes;
    expect(before).toBeGreaterThan(built);

    setVisibility('hidden'); // WhatsApp, a call, the lock screen…
    expect(first.state).toBe('suspended');
    setVisibility('visible');
    play('dice'); // a remote event before any tap: stays silent, never on the dead context
    expect(first.nodes).toBe(before);

    window.dispatchEvent(new Event('touchend')); // the next tap anywhere on the page
    expect(contexts).toHaveLength(2);
    expect(first.closed).toBe(true);
    const fresh = contexts[1].nodes;
    play('dice');
    expect(contexts[1].nodes).toBeGreaterThan(fresh);
  });

  it('resumes Safari\'s "interrupted" state on the next tap', async () => {
    const { unlockAudio } = await load();
    unlockAudio();
    contexts[0].state = 'interrupted';
    unlockAudio();
    expect(contexts).toHaveLength(1);
    expect(contexts[0].resumes).toBe(1);
    expect(contexts[0].state).toBe('running');
  });

  it('never creates a context without a tap', async () => {
    const { play } = await load();
    play('win');
    window.dispatchEvent(new Event('touchend'));
    expect(contexts).toHaveLength(0);
  });
});
