require('nodelist-foreach-polyfill');
require('./shadyCSS');
function polyfill(obj, name, value) {
  if (!obj[name]) {
    Object.defineProperty(obj, name, {
      configurable: true,
      writable: true,
      value
    });
  }
}
polyfill(Array.prototype, 'includes', function (searchElement, fromIndex) {
  if (this == null) {
    throw new TypeError('"this" is null or not defined');
  }
  var o = Object(this);
  var len = o.length >>> 0;
  if (len === 0) {
    return false;
  }
  var n = fromIndex | 0;
  var k = Math.max(n >= 0 ? n : len - Math.abs(n), 0);
  function sameValueZero(x, y) {
    return x === y || typeof x === 'number' && typeof y === 'number' && isNaN(x) && isNaN(y);
  }
  while (k < len) {
    if (sameValueZero(o[k], searchElement)) {
      return true;
    }
    k++;
  }
  return false;
});
polyfill(String.prototype, 'includes', function (search, start) {
  'use strict';

  if (typeof start !== 'number') {
    start = 0;
  }
  if (start + search.length > this.length) {
    return false;
  } else {
    return this.indexOf(search, start) !== -1;
  }
});
polyfill(String.prototype, 'startsWith', function (search, pos) {
  return this.substr(!pos || pos < 0 ? 0 : +pos, search.length) === search;
});
polyfill(String.prototype, 'padStart', function padStart(targetLength, padString) {
  targetLength = targetLength >> 0;
  padString = String(typeof padString !== 'undefined' ? padString : ' ');
  if (this.length > targetLength) {
    return String(this);
  } else {
    targetLength = targetLength - this.length;
    if (targetLength > padString.length) {
      padString += padString.repeat(targetLength / padString.length);
    }
    return padString.slice(0, targetLength) + String(this);
  }
});
polyfill(String, 'fromCodePoint', function (_) {
  var MAX_SIZE = 0x4000;
  var codeUnits = [];
  var highSurrogate;
  var lowSurrogate;
  var index = -1;
  var length = arguments.length;
  if (!length) {
    return '';
  }
  var result = '';
  while (++index < length) {
    var codePoint = Number(arguments[index]);
    if (!isFinite(codePoint) || codePoint < 0 || codePoint > 0x10ffff || Math.floor(codePoint) != codePoint) {
      throw RangeError('Invalid code point: ' + codePoint);
    }
    if (codePoint <= 0xffff) {
      codeUnits.push(codePoint);
    } else {
      codePoint -= 0x10000;
      highSurrogate = (codePoint >> 10) + 0xd800;
      lowSurrogate = codePoint % 0x400 + 0xdc00;
      codeUnits.push(highSurrogate, lowSurrogate);
    }
    if (index + 1 == length || codeUnits.length > MAX_SIZE) {
      result += String.fromCharCode.apply(null, codeUnits);
      codeUnits.length = 0;
    }
  }
  return result;
});
polyfill(Array.prototype, 'find', function (predicate) {
  if (this == null) {
    throw TypeError('"this" is null or not defined');
  }
  var o = Object(this);
  var len = o.length >>> 0;
  if (typeof predicate !== 'function') {
    throw TypeError('predicate must be a function');
  }
  var thisArg = arguments[1];
  var k = 0;
  while (k < len) {
    var kValue = o[k];
    if (predicate.call(thisArg, kValue, k, o)) {
      return kValue;
    }
    k++;
  }
  return undefined;
});
(function (ElementProto) {
  if (typeof ElementProto.closest !== 'function') {
    ElementProto.closest = function closest(selector) {
      var element = this;
      while (element && element.nodeType === 1) {
        if (element.matches(selector)) {
          return element;
        }
        element = element.parentNode;
      }
      return null;
    };
  }
})(window.Element.prototype);
//# sourceMappingURL=index.js.map