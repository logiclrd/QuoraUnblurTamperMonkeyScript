// ==UserScript==
// @name         Quora unblur
// @namespace    http://tampermonkey.net/
// @version      2025-06-02
// @description  try to take over the world!
// @author       You
// @match        https://*.quora.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=quora.com
// @run-at       document-start
// @grant        unsafeWindow
// @grant        GM_log
// ==/UserScript==

(function() {
    'use strict';

    var observeDOM = (
        function()
        {
            var MutationObserver = window.MutationObserver || window.WebKitMutationObserver;

            return function(obj, callback)
            {
                if (!obj || obj.nodeType !== 1)
                    return;

                if (MutationObserver)
                {
                    // define a new observer
                    var mutationObserver = new MutationObserver(callback);

                    // have the observer observe for changes in children
                    mutationObserver.observe(obj, {childList: true, subtree: true});
                    return mutationObserver;
                }
            }
        })();

    function checkForPee(node)
    {
        if (!node)
            node = document;

        if (node.querySelectorAll)
        {
            var pees = node.querySelectorAll(".c1n1h34g");

            if (pees)
            {
                for (let j = 0; j < pees.length; j++)
                {
                    GM_log("GOT ONE");
                    pees[j].classList.remove("c1n1h34g");
                }
            }

            var pees = node.querySelectorAll(".q-box");

            if (pees)
            {
                for (let j = 0; j < pees.length; j++)
                {
                    if (pees[j].style.filter.startsWith("blur"))
                    {
                        GM_log("GOT ONE (2)");
                        pees[j].style.transition = "";
                        pees[j].style.filter = "none";
                    }
                }
            }
        }
    }

    observeDOM(
        document.documentElement,
        function (mutations)
        {
            setTimeout(checkForPee, 100);

            mutations.forEach(
                function (mutation)
                {
                    for (let i = 0; i < mutation.addedNodes.length; i++)
                        checkForPee(mutation.addedNodes[i]);
                });
        });

    document.addEventListener(
        "DOMContentLoaded",
        checkForPee);

    window.checkForPee = checkForPee;
})();
