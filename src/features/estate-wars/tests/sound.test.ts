import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { play, setSoundOn, setSoundVolume, soundOn, soundVolume, unlockAudio } from '../audio/sound';

describe('Estate Wars audio preferences and safe fallback', () => {
  beforeEach(() => {
    localStorage.removeItem('estate-wars:sound');
    localStorage.removeItem('estate-wars:volume');
  });

  afterEach(() => {
    localStorage.removeItem('estate-wars:sound');
    localStorage.removeItem('estate-wars:volume');
  });

  it('is audible by default with a comfortable volume', () => {
    expect(soundOn()).toBe(true);
    expect(soundVolume()).toBe(75);
  });

  it('stores mute locally and restores it without changing the level', () => {
    setSoundVolume(35);
    setSoundOn(false);
    expect(soundOn()).toBe(false);
    expect(soundVolume()).toBe(35);
    expect(localStorage.getItem('estate-wars:sound')).toBe('off');
    setSoundOn(true);
    expect(soundOn()).toBe(true);
    expect(soundVolume()).toBe(35);
  });

  it('limits the volume to 0-100 and handles invalid settings', () => {
    setSoundVolume(150);
    expect(soundVolume()).toBe(100);
    setSoundVolume(-10);
    expect(soundVolume()).toBe(0);
    setSoundVolume(Number.NaN);
    expect(soundVolume()).toBe(75);
    localStorage.setItem('estate-wars:volume', 'invalid');
    expect(soundVolume()).toBe(75);
  });

  it('does not throw before audio is unlocked or if Web Audio is unavailable', () => {
    expect(() => play('dice')).not.toThrow();
    expect(() => play('win')).not.toThrow();
    expect(() => unlockAudio()).not.toThrow();
    setSoundOn(false);
    expect(() => play('buy')).not.toThrow();
  });
});
