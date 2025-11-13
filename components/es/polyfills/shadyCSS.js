import CustomStyleInterface from '@webcomponents/shadycss/entrypoints/custom-style-interface';
(function () {
  'use strict';
  var testEl = document.createElement('i');
  testEl.style.setProperty('--x', 'y');
  if (testEl.style.getPropertyValue('--x') === 'y') {
    return;
  }
  var CustomStyleInterface = window.ShadyCSS.CustomStyleInterface;
  function shouldAddDocumentStyle(n) {
    return n.nodeType === Node.ELEMENT_NODE && n.localName === 'style' && !n.hasAttribute('scope') && n.classList.contains('katal-style-api');
  }
  function shouldAddRemoteStyle(n) {
    return n.nodeType === Node.ELEMENT_NODE && n.localName === 'link' && n.getAttribute('rel') === 'stylesheet' && n.classList.contains('katal-style-api');
  }
  function processElementNode(node) {
    if (node.localName !== 'style' && node.localName !== 'link') return;
    if (shouldAddDocumentStyle(node)) {
      CustomStyleInterface.addCustomStyle(node);
      return;
    }
    if (shouldAddRemoteStyle(node)) {
      fetchCss(node.href, function (css) {
        var subContentPresent = isStyleApiCommentBlockPresent(css);
        css = getStyleApiCommentBlockContent(css);
        var styleNode = document.createElement('style');
        styleNode.innerText = css.replace('<br>', '');
        styleNode.classList.add('katal-style-api');
        styleNode.classList.add('injected-at-runtime');
        node.parentNode.insertBefore(styleNode, node);
        if (!subContentPresent) {
          node.rel = 'processedStyleSheet';
        }
      });
      return;
    }
  }
  function cssHandler(mxns) {
    for (var i = 0; i < mxns.length; i++) {
      var mxn = mxns[i];
      for (var j = 0; j < mxn.addedNodes.length; j++) {
        var n = mxn.addedNodes[j];
        processElementNode(n);
      }
    }
  }
  function katAttributeChangeHandler(mutationList) {
    mutationList.forEach(function (mutation) {
      switch (mutation.type) {
        case 'attributes':
          if (mutation.target.localName.match(/^kat-/) != null) {
            window.ShadyCSS.styleElement(mutation.target);
          }
          break;
      }
    });
  }
  function fetchCss(url, callback) {
    var request = new XMLHttpRequest();
    request.open('GET', url);
    request.overrideMimeType('text/css');
    request.onload = function () {
      if (request.status >= 200 && request.status < 400) {
        callback(request.responseText);
      }
    };
    request.send();
  }
  function isStyleApiCommentBlockPresent(cssContent) {
    return cssContent.indexOf('/*! katal-style-api */') != -1 && cssContent.indexOf('/*! katal-style-api-end */') != -1;
  }
  function getStyleApiCommentBlockContent(cssContent) {
    var styleApiCommentBlock = /\/\*\!\ katal\-style\-api\ \*\/(.*)\/\*\!\ katal\-style\-api\-end\ \*\//g;
    return isStyleApiCommentBlockPresent(cssContent) ? cssContent.match(styleApiCommentBlock).join(' ') : cssContent;
  }
  var cssObserver = new MutationObserver(cssHandler);
  cssObserver.observe(document, {
    childList: true,
    subtree: true
  });
  var katalCompObserver = new MutationObserver(katAttributeChangeHandler);
  katalCompObserver.observe(document, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['type', 'variant']
  });
  function jumpStart() {
    var candidates = document.querySelectorAll('.katal-style-api');
    for (var i = 0; i < candidates.length; i++) {
      processElementNode(candidates[i]);
    }
  }
  document.addEventListener('DOMContentLoaded', jumpStart);
  if (document.readyState != 'loading') {
    jumpStart();
  }
  window.documentStyleFlush = function () {
    cssHandler(cssObserver.takeRecords());
    katAttributeChangeHandler(katalCompObserver.takeRecords());
  };
})();
//# sourceMappingURL=shadyCSS.js.map