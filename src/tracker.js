import nrvideo, { getRegisteredHarvester } from '@newrelic/video-core';
import pkg from '../package.json';
import Html5ImaAdsTracker from './ads/ima';

export default class Html5Tracker extends nrvideo.VideoTracker {
  constructor(player, options) {
    super(player, options);

    nrvideo.Core.addTracker(this, options);
  }

   /**
   * Look up the Browser harvester via core's registry. The registry is
   * populated as a side effect of `agent.js`'s static import in
   * `@newrelic/video-core` (default and `/browser` subpath entries).
   * Returns `undefined` on `/vega` builds — VegaTracker overrides this.
   *
   * Used by `videotracker.js` for QoE-drain wiring on `sendStart`/`sendEnd`
   * and by `tracker.js` (core) for `setHarvestInterval`.
   */
  getHarvester() {
    return getRegisteredHarvester('Browser');
  }

  getTrackerName() {
    return 'html5';
  }

  getPlayerName() {
    return 'HTML5';
  }

  getInstrumentationProvider() {
    return 'New Relic';
  }

  getInstrumentationName() {
    return this.getPlayerName();
  }

  getInstrumentationVersion() {
    return this.getPlayerVersion();
  }

  getPlayerVersion() {
    return pkg.version;
  }

  getPlayhead() {
    return this.player.currentTime * 1000;
  }

  getDuration() {
    return this.player.duration * 1000;
  }

  isLive() {
    // HTMLMediaElement reports Infinity for live streams and NaN until
    // metadata loads; return null while unknown rather than guessing VOD.
    const duration = this.player.duration;
    if (Number.isNaN(duration)) return null;
    if (duration === Infinity) return true;
    // MSE players (hls.js by default) give live streams a finite, growing
    // duration, so a finite value only proves VOD for native playback.
    const isMse =
      (this.player.currentSrc || '').startsWith('blob:') ||
      Boolean(this.player.srcObject);
    return isMse ? null : false;
  }

  getSrc() {
    return this.player.currentSrc;
  }

  isMuted() {
    return this.player.muted;
  }

  getRenditionHeight() {
    return this.player.videoHeight;
  }

  getRenditionWidth() {
    return this.player.videoWidth;
  }

  getPlayrate() {
    return this.player.playbackRate;
  }

  isAutoplayed() {
    return this.player.autoplay;
  }

  getPreload() {
    return this.player.preload;
  }

  onAdsready() {
    if (!this.adsTracker) {
      if(Html5ImaAdsTracker.isUsing(this.player)) {
        this.setAdsTracker(new Html5ImaAdsTracker(this.player));
      }
      // no generic tracker
    }
  }

  onAdStart() {
    this.currentAdPlaying = true;

    /* get the array with all the cue points which will be played */
    if (!this.imaAdCuePoints) {
      this.imaAdCuePoints = this.player?.ima?.getAdsManager().getCuePoints();
    }
  }

  onAdEnd() {
    if (this.isContentEnd) {
      this.sendEnd();
    }
  }

  registerListeners() {
    nrvideo.Log.debugCommonVideoEvents(this.player);

    // BIND LISTENER METHODS
    this.onDownload = this.onDownload.bind(this);
    this.onAdsready = this.onAdsready.bind(this);
    this.onAdStart = this.onAdStart.bind(this);
    this.onAdEnd = this.onAdEnd.bind(this);
    this.onPlay = this.onPlay.bind(this);
    this.onPlaying = this.onPlaying.bind(this);
    this.onPause = this.onPause.bind(this);
    this.onSeeking = this.onSeeking.bind(this);
    this.onSeeked = this.onSeeked.bind(this);
    this.onError = this.onError.bind(this);
    this.onEnded = this.onEnded.bind(this);
    this.onWaiting = this.onWaiting.bind(this);
    this.onProgress = this.onProgress.bind(this);

    this.player.addEventListener('loadstart', this.onDownload);
    this.player.addEventListener('loadedmetadata', this.onDownload);
    this.player.addEventListener('loadeddata', this.onDownload);
    this.player.addEventListener('adsready', this.onAdsready);
    this.player.addEventListener('adstart', this.onAdStart);
    this.player.addEventListener('adend', this.onAdEnd);
    this.player.addEventListener('canplay', this.onDownload);
    this.player.addEventListener('play', this.onPlay);
    this.player.addEventListener('playing', this.onPlaying);
    this.player.addEventListener('pause', this.onPause);
    this.player.addEventListener('seeking', this.onSeeking);
    this.player.addEventListener('seeked', this.onSeeked);
    this.player.addEventListener('error', this.onError);
    this.player.addEventListener('ended', this.onEnded);
    this.player.addEventListener('waiting', this.onWaiting);
    this.player.addEventListener('progress', this.onProgress);
  }

  unregisterListeners() {
    this.player.removeEventListener('loadstart', this.onDownload);
    this.player.removeEventListener('loadedmetadata', this.onDownload);
    this.player.removeEventListener('loadeddata', this.onDownload);
    this.player.removeEventListener('adsready', this.onAdsready);
    this.player.removeEventListener('adstart', this.onAdStart);
    this.player.removeEventListener('adend', this.onAdEnd);
    this.player.removeEventListener('canplay', this.onDownload);
    this.player.removeEventListener('play', this.onPlay);
    this.player.removeEventListener('playing', this.onPlaying);
    this.player.removeEventListener('pause', this.onPause);
    this.player.removeEventListener('seeking', this.onSeeking);
    this.player.removeEventListener('seeked', this.onSeeked);
    this.player.removeEventListener('error', this.onError);
    this.player.removeEventListener('ended', this.onEnded);
    this.player.removeEventListener('waiting', this.onWaiting);
    this.player.removeEventListener('progress', this.onProgress);
  }

  onDownload(e) {
    this.sendDownload({ state: e.type });
  }

  onPlay() {
    this.sendRequest();
  }

  onPlaying() {
    this.sendBufferEnd();
    this.sendResume();
    this.sendStart();
  }

  onPause() {
    this.sendPause();
  }

  onSeeking() {
    this.sendSeekStart();
  }

  onSeeked() {
    this.sendSeekEnd();
  }

  onError(e) {
    // not getting errorcode and error message;
    const { code: errorCode, message: errorMessage } = e;
    if (errorCode || errorMessage) {
      this.sendError({ errorCode, errorMessage });
    } else {
      this.sendError({ error: e });
    }
  }

  onEnded() {
    this.sendEnd();
  }

  onWaiting() {
    if (
      this.player.networkState === this.player.NETWORK_LOADING &&
      this.player.readyState < this.player.HAVE_FUTURE_DATA
    ) {
      this.sendBufferStart();
    }
  }

  onProgress() {
    // Detect buffer recovery while paused
    // When paused and readyState indicates enough data is buffered,
    // fire BUFFER_END immediately rather than waiting for resume
    if (!this.player.paused) return;

    if (this.player.readyState >= this.player.HAVE_FUTURE_DATA) {
      this.sendBufferEnd();
    }
  }
}
