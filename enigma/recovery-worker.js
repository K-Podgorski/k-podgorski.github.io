/* Enigma M3 | Karol Podgorski | www.k-podgorski.com */
"use strict";
importScripts("core.js");
self.onmessage = function (event) {
    try {
        const {data,parallel,orders} = event.data;
        self.postMessage({result:Enigma.search(data,parallel,orders)});
    } catch (error) {
        self.postMessage({error:error.message});
    }
};
