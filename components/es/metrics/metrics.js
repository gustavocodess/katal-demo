import katalReady from '@amzn/katal-components-ready';
import { domReady } from '../utils/dom-ready';
import { createMetricsPublisher } from './metrics-publisher';
import { collectComponentMetrics } from './component-metrics';
export function logMetrics() {
  const {
    publisher,
    sushiDriver
  } = createMetricsPublisher();
  const logger = createLogger();
  collectComponentMetrics(publisher, sushiDriver);
  window.Katal.internalMetricsAssetLogger = function (counterMetric, value) {
    publisher.publishCounterMonitor(counterMetric, value);
  };
  window.Katal.internalAssetCWErrorLogger = function (message) {
    logger.error(message);
  };
  if (window.Katal.deferredAssetMetrics) {
    for (const metric in window.Katal.deferredAssetMetrics) {
      window.Katal.internalMetricsAssetLogger(metric, window.Katal.deferredAssetMetrics[metric]);
    }
    window.Katal.deferredAssetMetrics = {};
  }
  if (window.Katal.deferredErrorLogs) {
    window.Katal.deferredErrorLogs.forEach(errorMessage => {
      window.Katal.internalAssetCWErrorLogger(errorMessage);
    });
    window.Katal.deferredErrorLogs = [];
  }
  logScriptErrors(publisher);
  logAssetStatus(publisher, sushiDriver);
  logger.addErrorListener(filterError);
  katalReady(() => {
    let katalReadyTime = null;
    if (performance.now) {
      katalReadyTime = Math.round(performance.now());
    }
    const {
      ComponentsStart,
      ComponentsEnd
    } = window.Katal.Performance;
    if (ComponentsStart && ComponentsEnd) {
      publisher.publishTimerMonitor('katalComponentsExecuteStart', ComponentsStart);
      publisher.publishTimerMonitor('katalComponentsExecuteEnd', ComponentsEnd);
      publisher.publishTimerMonitor('katalComponentsExecute', ComponentsEnd - ComponentsStart);
    }
    domReady(() => {
      if (katalReadyTime) {
        publisher.publishTimerMonitor('katalReady', katalReadyTime);
      }
      logBrowserMetrics(publisher);
      logBrowserPerformanceMetrics(publisher);
    });
  });
}
function logScriptErrors(publisher) {
  window.addEventListener('error', evt => {
    const {
      filename,
      error
    } = evt;
    if (filename.match(/katal.*components/) || error?.stack?.match(/katal.*components/)) {
      publisher.publishCounterMonitor('KatalComponentsJSError:count', 1);
    } else if (filename.match('custom-elements_1_2_2.min.js')) {
      publisher.publishCounterMonitor('KatalCustomElementsJSError:count', 1);
    }
  });
}
function logAssetStatus(publisher, sushiDriver) {
  if (!window.performance || !window.performance.getEntriesByType) {
    return;
  }
  sushiDriver.beforeUnload(() => {
    const resources = performance.getEntriesByType('resource');
    if (!resources) {
      return;
    }
    const found = [];
    resources.forEach(entry => {
      const type = getResourceType(entry);
      if (type) {
        found.push(type);
      }
    });
    ['KatalCSS', 'KatalComponentJS', 'KatalPolyfill'].forEach(resourceType => {
      publisher.publishCounterMonitor(`Unload.${resourceType}.Loaded`, found.indexOf(resourceType) !== -1 ? 1 : 0);
    });
  });
}
function logBrowserMetrics(publisher) {
  if (!window.WebComponents || !window.WebComponents.requiredPolyfills) {
    return;
  }
  const logPolyfillMetric = (alias, metricName) => {
    publisher.publishCounterMonitor(metricName, window.WebComponents.requiredPolyfills.indexOf(alias) !== -1 ? 1 : 0);
  };
  logPolyfillMetric('sd', 'shadyDom');
  logPolyfillMetric('ce', 'customElements');
  logPolyfillMetric('pf', 'platform');
}
function logBrowserPerformanceMetrics(publisher) {
  if (!window.performance || !window.performance.getEntriesByType) {
    publisher.publishCounterMonitor('PerformanceApiSupported', 0);
    return;
  }
  publisher.publishCounterMonitor('PerformanceApiSupported', 1);
  logNavigationMetrics(publisher);
  logResourceMetrics(publisher);
  logPaintMetrics(publisher);
}
function logNavigationMetrics(publisher) {
  const navEntries = performance.getEntriesByType('navigation');
  if (navEntries != null && navEntries.length > 0) {
    const navMetrics = navEntries[0];
    if (navMetrics.domInteractive !== null && navMetrics.domInteractive !== undefined) {
      publisher.publishTimerMonitor('tti', Math.round(navMetrics.domInteractive));
    }
  }
}
function logResourceMetrics(publisher) {
  const resources = performance.getEntriesByType('resource');
  if (!resources) {
    return;
  }
  resources.forEach(r => {
    const resourceType = getResourceType(r);
    if (!resourceType) {
      return;
    }
    if (r.transferSize > 0) {
      publisher.publishCounterMonitor(`${resourceType}.transferSize`, r.transferSize);
    }
    if (r.encodedBodySize > 0) {
      publisher.publishCounterMonitor(`${resourceType}.encodedBodySize`, r.encodedBodySize);
    }
    if (r.decodedBodySize > 0) {
      publisher.publishCounterMonitor(`${resourceType}.decodedBodySize`, r.decodedBodySize);
    }
    publisher.publishTimerMonitor(`${resourceType}.duration`, Math.round(r.duration));
  });
}
function logPaintMetrics(publisher) {
  if (!performance.getEntriesByName) {
    return;
  }
  const firstPaint = performance.getEntriesByName('first-paint');
  if (firstPaint && firstPaint.length > 0) {
    publisher.publishTimerMonitor('FirstPaint', Math.round(firstPaint[0].startTime));
  }
  const firstContentfulPaint = performance.getEntriesByName('first-contentful-paint');
  if (firstContentfulPaint && firstContentfulPaint.length > 0) {
    publisher.publishTimerMonitor('FirstContentfulPaint', Math.round(firstContentfulPaint[0].startTime));
  }
}
const ASSET_MATCHERS = {
  KatalCSS: /.+katal\.flo\.components.+css$/,
  KatalAssetLoader: /.+katal\.assetloader.+js$/,
  KatalComponentJS: /.+katal\.flo.components.+js$/,
  KatalPolyfill: /webcomponents-.+\.js$/
};
function getResourceType(resource) {
  if (resource.name?.startsWith('data:')) {
    return null;
  }
  for (const key in ASSET_MATCHERS) {
    if (ASSET_MATCHERS[key].test(resource.name)) {
      return key;
    }
  }
  return null;
}
//# sourceMappingURL=metrics.js.map