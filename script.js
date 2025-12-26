// ==UserScript==
// @name         Instagram Clean Following
// @namespace    http://tampermonkey.net/
// @version      2025-12-26
// @description  try to take over the world!
// @author       You
// @match        https://www.instagram.com/*/following/
// @icon         https://www.google.com/s2/favicons?sz=64&domain=instagram.com
// @grant        none
// ==/UserScript==

(async function() {
    'use strict';

    const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

    await delay(3060)

    let running = true
    localStorage.setItem('count', 3)

    while (running) {
        let el = document.querySelector('main button')

        if (!el) {
            window.location.reload()
        }

        await delay(600)
        el.click()
        el.remove()

        await delay(400)
        document.querySelector('.x1cy8zhl button').click()
    }
})();