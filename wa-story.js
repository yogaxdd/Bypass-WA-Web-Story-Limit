// ==UserScript==
// @name         Bypass WA Web Story Limit
// @match        https://web.whatsapp.com/*
// @grant        none
// ==/UserScript==
(function() {
  const orig = Object.getOwnPropertyDescriptor(File.prototype, 'size');
  Object.defineProperty(File.prototype, 'size', {
    get() {
      if (this.name.endsWith('.mp4')) {
        // pura-pura cuma 9.5 MB
        return 9.2 * 1024 * 1024;
      }
      return orig.get.call(this);
    }
  });
})();
