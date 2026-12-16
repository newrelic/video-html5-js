import Html5Tracker from '../tracker';

const makePlayer = (duration, currentSrc = 'https://example.com/video.mp4') => ({
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
  duration,
  currentSrc,
});

describe('Html5Tracker', () => {
  describe('isLive', () => {
    it('returns true for a live stream (Infinity duration)', () => {
      expect(new Html5Tracker(makePlayer(Infinity)).isLive()).toBe(true);
    });

    it('returns false for native VOD (finite duration)', () => {
      expect(new Html5Tracker(makePlayer(120.5)).isLive()).toBe(false);
    });

    it('returns null before metadata loads (NaN duration)', () => {
      expect(new Html5Tracker(makePlayer(NaN)).isLive()).toBeNull();
    });

    it('returns true for an MSE live stream reporting Infinity', () => {
      const player = makePlayer(Infinity, 'blob:https://example.com/abc');
      expect(new Html5Tracker(player).isLive()).toBe(true);
    });

    it('returns null for a finite MSE duration (live or VOD is ambiguous)', () => {
      const player = makePlayer(38.08, 'blob:https://example.com/abc');
      expect(new Html5Tracker(player).isLive()).toBeNull();
    });

    it('returns null for a finite duration from srcObject', () => {
      const player = { ...makePlayer(20, ''), srcObject: {} };
      expect(new Html5Tracker(player).isLive()).toBeNull();
    });
  });
});
