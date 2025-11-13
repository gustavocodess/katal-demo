const MINOR_VERSION = BRAZIL_PACKAGE_VERSION.replace(/\.\d+\.\d+$/, '');
export function loadCSS(url, metricsId) {
  const element = createCSSElement(url);
  loadElement(element, metricsId);
}
export function loadScript(url, metricsId) {
  const script = document.createElement('script');
  script.src = url;
  script.crossOrigin = 'anonymous';
  loadElement(script, metricsId);
}
export function getAssetLoaderDomain(prefix) {
  const scriptTag = document.querySelector(`script[src*="${prefix}"]`);
  if (scriptTag) {
    return scriptTag.src.split(prefix)[0];
  }
  return 'https://d1uznvntk80v7s.cloudfront.net/';
}
export function loadElement(element, metricsId, onSuccess) {
  logCounter(metricsId, 'loaded');
  logCounter(metricsId, `loaded:${MINOR_VERSION}`);
  element.addEventListener('error', evt => {
    logCounter(metricsId, 'error');
    logCounter(metricsId, `error:${MINOR_VERSION}`);
    if (evt) {
      logError(evt);
      evt.stopPropagation?.();
    }
  });
  if (onSuccess) {
    element.addEventListener('load', onSuccess);
  }
  document.head.appendChild(element);
}
function logError(evt) {
  const target = evt.target;
  const baseURI = target?.baseURI;
  if (baseURI) {
    const errorMessage = `Error loading component assets for ${JSON.stringify(target.outerHTML)} from ${baseURI}`;
    if (window.Katal.internalAssetCWErrorLogger) {
      window.Katal.internalAssetCWErrorLogger(errorMessage);
    } else {
      if (!window.Katal.deferredErrorLogs) {
        window.Katal.deferredErrorLogs = [];
      }
      window.Katal.deferredErrorLogs.push(errorMessage);
    }
  }
}
function logCounter(id, state) {
  const metric = id + 'Asset:' + state;
  if (window.Katal.internalMetricsAssetLogger) {
    window.Katal.internalMetricsAssetLogger(metric, 1);
  } else {
    if (!window.Katal.deferredAssetMetrics) {
      window.Katal.deferredAssetMetrics = {};
    }
    window.Katal.deferredAssetMetrics[metric] = 1;
  }
}
function createCSSElement(url) {
  const el = document.createElement('link');
  el.rel = 'stylesheet';
  el.href = url;
  el.className = 'katal-style-api';
  return el;
}
//# sourceMappingURL=script.js.map