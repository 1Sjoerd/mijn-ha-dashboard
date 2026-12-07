var Dr = { exports: {} }, an = {}, Br = { exports: {} }, l0 = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var E4;
function pu() {
  if (E4) return l0;
  E4 = 1;
  var l = Symbol.for("react.element"), o = Symbol.for("react.portal"), c = Symbol.for("react.fragment"), m = Symbol.for("react.strict_mode"), p = Symbol.for("react.profiler"), f = Symbol.for("react.provider"), M = Symbol.for("react.context"), A = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), V = Symbol.for("react.memo"), T = Symbol.for("react.lazy"), N = Symbol.iterator;
  function P(x) {
    return x === null || typeof x != "object" ? null : (x = N && x[N] || x["@@iterator"], typeof x == "function" ? x : null);
  }
  var C = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, z = Object.assign, k = {};
  function b(x, L, r0) {
    this.props = x, this.context = L, this.refs = k, this.updater = r0 || C;
  }
  b.prototype.isReactComponent = {}, b.prototype.setState = function(x, L) {
    if (typeof x != "object" && typeof x != "function" && x != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, x, L, "setState");
  }, b.prototype.forceUpdate = function(x) {
    this.updater.enqueueForceUpdate(this, x, "forceUpdate");
  };
  function W() {
  }
  W.prototype = b.prototype;
  function u0(x, L, r0) {
    this.props = x, this.context = L, this.refs = k, this.updater = r0 || C;
  }
  var n0 = u0.prototype = new W();
  n0.constructor = u0, z(n0, b.prototype), n0.isPureReactComponent = !0;
  var d0 = Array.isArray, v0 = Object.prototype.hasOwnProperty, A0 = { current: null }, a0 = { key: !0, ref: !0, __self: !0, __source: !0 };
  function D(x, L, r0) {
    var i0, p0 = {}, f0 = null, E0 = null;
    if (L != null) for (i0 in L.ref !== void 0 && (E0 = L.ref), L.key !== void 0 && (f0 = "" + L.key), L) v0.call(L, i0) && !a0.hasOwnProperty(i0) && (p0[i0] = L[i0]);
    var x0 = arguments.length - 2;
    if (x0 === 1) p0.children = r0;
    else if (1 < x0) {
      for (var k0 = Array(x0), oe = 0; oe < x0; oe++) k0[oe] = arguments[oe + 2];
      p0.children = k0;
    }
    if (x && x.defaultProps) for (i0 in x0 = x.defaultProps, x0) p0[i0] === void 0 && (p0[i0] = x0[i0]);
    return { $$typeof: l, type: x, key: f0, ref: E0, props: p0, _owner: A0.current };
  }
  function K(x, L) {
    return { $$typeof: l, type: x.type, key: L, ref: x.ref, props: x.props, _owner: x._owner };
  }
  function Z(x) {
    return typeof x == "object" && x !== null && x.$$typeof === l;
  }
  function _(x) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + x.replace(/[=:]/g, function(r0) {
      return L[r0];
    });
  }
  var Y = /\/+/g;
  function m0(x, L) {
    return typeof x == "object" && x !== null && x.key != null ? _("" + x.key) : L.toString(36);
  }
  function T0(x, L, r0, i0, p0) {
    var f0 = typeof x;
    (f0 === "undefined" || f0 === "boolean") && (x = null);
    var E0 = !1;
    if (x === null) E0 = !0;
    else switch (f0) {
      case "string":
      case "number":
        E0 = !0;
        break;
      case "object":
        switch (x.$$typeof) {
          case l:
          case o:
            E0 = !0;
        }
    }
    if (E0) return E0 = x, p0 = p0(E0), x = i0 === "" ? "." + m0(E0, 0) : i0, d0(p0) ? (r0 = "", x != null && (r0 = x.replace(Y, "$&/") + "/"), T0(p0, L, r0, "", function(oe) {
      return oe;
    })) : p0 != null && (Z(p0) && (p0 = K(p0, r0 + (!p0.key || E0 && E0.key === p0.key ? "" : ("" + p0.key).replace(Y, "$&/") + "/") + x)), L.push(p0)), 1;
    if (E0 = 0, i0 = i0 === "" ? "." : i0 + ":", d0(x)) for (var x0 = 0; x0 < x.length; x0++) {
      f0 = x[x0];
      var k0 = i0 + m0(f0, x0);
      E0 += T0(f0, L, r0, k0, p0);
    }
    else if (k0 = P(x), typeof k0 == "function") for (x = k0.call(x), x0 = 0; !(f0 = x.next()).done; ) f0 = f0.value, k0 = i0 + m0(f0, x0++), E0 += T0(f0, L, r0, k0, p0);
    else if (f0 === "object") throw L = String(x), Error("Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(x).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead.");
    return E0;
  }
  function D0(x, L, r0) {
    if (x == null) return x;
    var i0 = [], p0 = 0;
    return T0(x, i0, "", "", function(f0) {
      return L.call(r0, f0, p0++);
    }), i0;
  }
  function C0(x) {
    if (x._status === -1) {
      var L = x._result;
      L = L(), L.then(function(r0) {
        (x._status === 0 || x._status === -1) && (x._status = 1, x._result = r0);
      }, function(r0) {
        (x._status === 0 || x._status === -1) && (x._status = 2, x._result = r0);
      }), x._status === -1 && (x._status = 0, x._result = L);
    }
    if (x._status === 1) return x._result.default;
    throw x._result;
  }
  var y0 = { current: null }, $ = { transition: null }, B = { ReactCurrentDispatcher: y0, ReactCurrentBatchConfig: $, ReactCurrentOwner: A0 };
  function I() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return l0.Children = { map: D0, forEach: function(x, L, r0) {
    D0(x, function() {
      L.apply(this, arguments);
    }, r0);
  }, count: function(x) {
    var L = 0;
    return D0(x, function() {
      L++;
    }), L;
  }, toArray: function(x) {
    return D0(x, function(L) {
      return L;
    }) || [];
  }, only: function(x) {
    if (!Z(x)) throw Error("React.Children.only expected to receive a single React element child.");
    return x;
  } }, l0.Component = b, l0.Fragment = c, l0.Profiler = p, l0.PureComponent = u0, l0.StrictMode = m, l0.Suspense = y, l0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = B, l0.act = I, l0.cloneElement = function(x, L, r0) {
    if (x == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + x + ".");
    var i0 = z({}, x.props), p0 = x.key, f0 = x.ref, E0 = x._owner;
    if (L != null) {
      if (L.ref !== void 0 && (f0 = L.ref, E0 = A0.current), L.key !== void 0 && (p0 = "" + L.key), x.type && x.type.defaultProps) var x0 = x.type.defaultProps;
      for (k0 in L) v0.call(L, k0) && !a0.hasOwnProperty(k0) && (i0[k0] = L[k0] === void 0 && x0 !== void 0 ? x0[k0] : L[k0]);
    }
    var k0 = arguments.length - 2;
    if (k0 === 1) i0.children = r0;
    else if (1 < k0) {
      x0 = Array(k0);
      for (var oe = 0; oe < k0; oe++) x0[oe] = arguments[oe + 2];
      i0.children = x0;
    }
    return { $$typeof: l, type: x.type, key: p0, ref: f0, props: i0, _owner: E0 };
  }, l0.createContext = function(x) {
    return x = { $$typeof: M, _currentValue: x, _currentValue2: x, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, x.Provider = { $$typeof: f, _context: x }, x.Consumer = x;
  }, l0.createElement = D, l0.createFactory = function(x) {
    var L = D.bind(null, x);
    return L.type = x, L;
  }, l0.createRef = function() {
    return { current: null };
  }, l0.forwardRef = function(x) {
    return { $$typeof: A, render: x };
  }, l0.isValidElement = Z, l0.lazy = function(x) {
    return { $$typeof: T, _payload: { _status: -1, _result: x }, _init: C0 };
  }, l0.memo = function(x, L) {
    return { $$typeof: V, type: x, compare: L === void 0 ? null : L };
  }, l0.startTransition = function(x) {
    var L = $.transition;
    $.transition = {};
    try {
      x();
    } finally {
      $.transition = L;
    }
  }, l0.unstable_act = I, l0.useCallback = function(x, L) {
    return y0.current.useCallback(x, L);
  }, l0.useContext = function(x) {
    return y0.current.useContext(x);
  }, l0.useDebugValue = function() {
  }, l0.useDeferredValue = function(x) {
    return y0.current.useDeferredValue(x);
  }, l0.useEffect = function(x, L) {
    return y0.current.useEffect(x, L);
  }, l0.useId = function() {
    return y0.current.useId();
  }, l0.useImperativeHandle = function(x, L, r0) {
    return y0.current.useImperativeHandle(x, L, r0);
  }, l0.useInsertionEffect = function(x, L) {
    return y0.current.useInsertionEffect(x, L);
  }, l0.useLayoutEffect = function(x, L) {
    return y0.current.useLayoutEffect(x, L);
  }, l0.useMemo = function(x, L) {
    return y0.current.useMemo(x, L);
  }, l0.useReducer = function(x, L, r0) {
    return y0.current.useReducer(x, L, r0);
  }, l0.useRef = function(x) {
    return y0.current.useRef(x);
  }, l0.useState = function(x) {
    return y0.current.useState(x);
  }, l0.useSyncExternalStore = function(x, L, r0) {
    return y0.current.useSyncExternalStore(x, L, r0);
  }, l0.useTransition = function() {
    return y0.current.useTransition();
  }, l0.version = "18.3.1", l0;
}
var H4;
function dl() {
  return H4 || (H4 = 1, Br.exports = pu()), Br.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var M4;
function fu() {
  if (M4) return an;
  M4 = 1;
  var l = dl(), o = Symbol.for("react.element"), c = Symbol.for("react.fragment"), m = Object.prototype.hasOwnProperty, p = l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, f = { key: !0, ref: !0, __self: !0, __source: !0 };
  function M(A, y, V) {
    var T, N = {}, P = null, C = null;
    V !== void 0 && (P = "" + V), y.key !== void 0 && (P = "" + y.key), y.ref !== void 0 && (C = y.ref);
    for (T in y) m.call(y, T) && !f.hasOwnProperty(T) && (N[T] = y[T]);
    if (A && A.defaultProps) for (T in y = A.defaultProps, y) N[T] === void 0 && (N[T] = y[T]);
    return { $$typeof: o, type: A, key: P, ref: C, props: N, _owner: p.current };
  }
  return an.Fragment = c, an.jsx = M, an.jsxs = M, an;
}
var V4;
function hu() {
  return V4 || (V4 = 1, Dr.exports = fu()), Dr.exports;
}
var u = hu(), _a = {}, Ur = { exports: {} }, ie = {}, Wr = { exports: {} }, Kr = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var k4;
function gu() {
  return k4 || (k4 = 1, (function(l) {
    function o($, B) {
      var I = $.length;
      $.push(B);
      e: for (; 0 < I; ) {
        var x = I - 1 >>> 1, L = $[x];
        if (0 < p(L, B)) $[x] = B, $[I] = L, I = x;
        else break e;
      }
    }
    function c($) {
      return $.length === 0 ? null : $[0];
    }
    function m($) {
      if ($.length === 0) return null;
      var B = $[0], I = $.pop();
      if (I !== B) {
        $[0] = I;
        e: for (var x = 0, L = $.length, r0 = L >>> 1; x < r0; ) {
          var i0 = 2 * (x + 1) - 1, p0 = $[i0], f0 = i0 + 1, E0 = $[f0];
          if (0 > p(p0, I)) f0 < L && 0 > p(E0, p0) ? ($[x] = E0, $[f0] = I, x = f0) : ($[x] = p0, $[i0] = I, x = i0);
          else if (f0 < L && 0 > p(E0, I)) $[x] = E0, $[f0] = I, x = f0;
          else break e;
        }
      }
      return B;
    }
    function p($, B) {
      var I = $.sortIndex - B.sortIndex;
      return I !== 0 ? I : $.id - B.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      l.unstable_now = function() {
        return f.now();
      };
    } else {
      var M = Date, A = M.now();
      l.unstable_now = function() {
        return M.now() - A;
      };
    }
    var y = [], V = [], T = 1, N = null, P = 3, C = !1, z = !1, k = !1, b = typeof setTimeout == "function" ? setTimeout : null, W = typeof clearTimeout == "function" ? clearTimeout : null, u0 = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function n0($) {
      for (var B = c(V); B !== null; ) {
        if (B.callback === null) m(V);
        else if (B.startTime <= $) m(V), B.sortIndex = B.expirationTime, o(y, B);
        else break;
        B = c(V);
      }
    }
    function d0($) {
      if (k = !1, n0($), !z) if (c(y) !== null) z = !0, C0(v0);
      else {
        var B = c(V);
        B !== null && y0(d0, B.startTime - $);
      }
    }
    function v0($, B) {
      z = !1, k && (k = !1, W(D), D = -1), C = !0;
      var I = P;
      try {
        for (n0(B), N = c(y); N !== null && (!(N.expirationTime > B) || $ && !_()); ) {
          var x = N.callback;
          if (typeof x == "function") {
            N.callback = null, P = N.priorityLevel;
            var L = x(N.expirationTime <= B);
            B = l.unstable_now(), typeof L == "function" ? N.callback = L : N === c(y) && m(y), n0(B);
          } else m(y);
          N = c(y);
        }
        if (N !== null) var r0 = !0;
        else {
          var i0 = c(V);
          i0 !== null && y0(d0, i0.startTime - B), r0 = !1;
        }
        return r0;
      } finally {
        N = null, P = I, C = !1;
      }
    }
    var A0 = !1, a0 = null, D = -1, K = 5, Z = -1;
    function _() {
      return !(l.unstable_now() - Z < K);
    }
    function Y() {
      if (a0 !== null) {
        var $ = l.unstable_now();
        Z = $;
        var B = !0;
        try {
          B = a0(!0, $);
        } finally {
          B ? m0() : (A0 = !1, a0 = null);
        }
      } else A0 = !1;
    }
    var m0;
    if (typeof u0 == "function") m0 = function() {
      u0(Y);
    };
    else if (typeof MessageChannel < "u") {
      var T0 = new MessageChannel(), D0 = T0.port2;
      T0.port1.onmessage = Y, m0 = function() {
        D0.postMessage(null);
      };
    } else m0 = function() {
      b(Y, 0);
    };
    function C0($) {
      a0 = $, A0 || (A0 = !0, m0());
    }
    function y0($, B) {
      D = b(function() {
        $(l.unstable_now());
      }, B);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function($) {
      $.callback = null;
    }, l.unstable_continueExecution = function() {
      z || C || (z = !0, C0(v0));
    }, l.unstable_forceFrameRate = function($) {
      0 > $ || 125 < $ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : K = 0 < $ ? Math.floor(1e3 / $) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return P;
    }, l.unstable_getFirstCallbackNode = function() {
      return c(y);
    }, l.unstable_next = function($) {
      switch (P) {
        case 1:
        case 2:
        case 3:
          var B = 3;
          break;
        default:
          B = P;
      }
      var I = P;
      P = B;
      try {
        return $();
      } finally {
        P = I;
      }
    }, l.unstable_pauseExecution = function() {
    }, l.unstable_requestPaint = function() {
    }, l.unstable_runWithPriority = function($, B) {
      switch ($) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          $ = 3;
      }
      var I = P;
      P = $;
      try {
        return B();
      } finally {
        P = I;
      }
    }, l.unstable_scheduleCallback = function($, B, I) {
      var x = l.unstable_now();
      switch (typeof I == "object" && I !== null ? (I = I.delay, I = typeof I == "number" && 0 < I ? x + I : x) : I = x, $) {
        case 1:
          var L = -1;
          break;
        case 2:
          L = 250;
          break;
        case 5:
          L = 1073741823;
          break;
        case 4:
          L = 1e4;
          break;
        default:
          L = 5e3;
      }
      return L = I + L, $ = { id: T++, callback: B, priorityLevel: $, startTime: I, expirationTime: L, sortIndex: -1 }, I > x ? ($.sortIndex = I, o(V, $), c(y) === null && $ === c(V) && (k ? (W(D), D = -1) : k = !0, y0(d0, I - x))) : ($.sortIndex = L, o(y, $), z || C || (z = !0, C0(v0))), $;
    }, l.unstable_shouldYield = _, l.unstable_wrapCallback = function($) {
      var B = P;
      return function() {
        var I = P;
        P = B;
        try {
          return $.apply(this, arguments);
        } finally {
          P = I;
        }
      };
    };
  })(Kr)), Kr;
}
var b4;
function vu() {
  return b4 || (b4 = 1, Wr.exports = gu()), Wr.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var _4;
function Au() {
  if (_4) return ie;
  _4 = 1;
  var l = dl(), o = vu();
  function c(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, a = 1; a < arguments.length; a++) t += "&args[]=" + encodeURIComponent(arguments[a]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var m = /* @__PURE__ */ new Set(), p = {};
  function f(e, t) {
    M(e, t), M(e + "Capture", t);
  }
  function M(e, t) {
    for (p[e] = t, e = 0; e < t.length; e++) m.add(t[e]);
  }
  var A = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), y = Object.prototype.hasOwnProperty, V = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, T = {}, N = {};
  function P(e) {
    return y.call(N, e) ? !0 : y.call(T, e) ? !1 : V.test(e) ? N[e] = !0 : (T[e] = !0, !1);
  }
  function C(e, t, a, r) {
    if (a !== null && a.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : a !== null ? !a.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function z(e, t, a, r) {
    if (t === null || typeof t > "u" || C(e, t, a, r)) return !0;
    if (r) return !1;
    if (a !== null) switch (a.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function k(e, t, a, r, i, s, d) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = a, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = d;
  }
  var b = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    b[e] = new k(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    b[t] = new k(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    b[e] = new k(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    b[e] = new k(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    b[e] = new k(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    b[e] = new k(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    b[e] = new k(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    b[e] = new k(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    b[e] = new k(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var W = /[\-:]([a-z])/g;
  function u0(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      W,
      u0
    );
    b[t] = new k(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(W, u0);
    b[t] = new k(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(W, u0);
    b[t] = new k(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    b[e] = new k(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), b.xlinkHref = new k("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    b[e] = new k(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function n0(e, t, a, r) {
    var i = b.hasOwnProperty(t) ? b[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (z(t, a, i, r) && (a = null), r || i === null ? P(t) && (a === null ? e.removeAttribute(t) : e.setAttribute(t, "" + a)) : i.mustUseProperty ? e[i.propertyName] = a === null ? i.type === 3 ? !1 : "" : a : (t = i.attributeName, r = i.attributeNamespace, a === null ? e.removeAttribute(t) : (i = i.type, a = i === 3 || i === 4 && a === !0 ? "" : "" + a, r ? e.setAttributeNS(r, t, a) : e.setAttribute(t, a))));
  }
  var d0 = l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, v0 = Symbol.for("react.element"), A0 = Symbol.for("react.portal"), a0 = Symbol.for("react.fragment"), D = Symbol.for("react.strict_mode"), K = Symbol.for("react.profiler"), Z = Symbol.for("react.provider"), _ = Symbol.for("react.context"), Y = Symbol.for("react.forward_ref"), m0 = Symbol.for("react.suspense"), T0 = Symbol.for("react.suspense_list"), D0 = Symbol.for("react.memo"), C0 = Symbol.for("react.lazy"), y0 = Symbol.for("react.offscreen"), $ = Symbol.iterator;
  function B(e) {
    return e === null || typeof e != "object" ? null : (e = $ && e[$] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var I = Object.assign, x;
  function L(e) {
    if (x === void 0) try {
      throw Error();
    } catch (a) {
      var t = a.stack.trim().match(/\n( *(at )?)/);
      x = t && t[1] || "";
    }
    return `
` + x + e;
  }
  var r0 = !1;
  function i0(e, t) {
    if (!e || r0) return "";
    r0 = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (H) {
          var r = H;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (H) {
          r = H;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (H) {
          r = H;
        }
        e();
      }
    } catch (H) {
      if (H && r && typeof H.stack == "string") {
        for (var i = H.stack.split(`
`), s = r.stack.split(`
`), d = i.length - 1, h = s.length - 1; 1 <= d && 0 <= h && i[d] !== s[h]; ) h--;
        for (; 1 <= d && 0 <= h; d--, h--) if (i[d] !== s[h]) {
          if (d !== 1 || h !== 1)
            do
              if (d--, h--, 0 > h || i[d] !== s[h]) {
                var g = `
` + i[d].replace(" at new ", " at ");
                return e.displayName && g.includes("<anonymous>") && (g = g.replace("<anonymous>", e.displayName)), g;
              }
            while (1 <= d && 0 <= h);
          break;
        }
      }
    } finally {
      r0 = !1, Error.prepareStackTrace = a;
    }
    return (e = e ? e.displayName || e.name : "") ? L(e) : "";
  }
  function p0(e) {
    switch (e.tag) {
      case 5:
        return L(e.type);
      case 16:
        return L("Lazy");
      case 13:
        return L("Suspense");
      case 19:
        return L("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = i0(e.type, !1), e;
      case 11:
        return e = i0(e.type.render, !1), e;
      case 1:
        return e = i0(e.type, !0), e;
      default:
        return "";
    }
  }
  function f0(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case a0:
        return "Fragment";
      case A0:
        return "Portal";
      case K:
        return "Profiler";
      case D:
        return "StrictMode";
      case m0:
        return "Suspense";
      case T0:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case _:
        return (e.displayName || "Context") + ".Consumer";
      case Z:
        return (e._context.displayName || "Context") + ".Provider";
      case Y:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case D0:
        return t = e.displayName || null, t !== null ? t : f0(e.type) || "Memo";
      case C0:
        t = e._payload, e = e._init;
        try {
          return f0(e(t));
        } catch {
        }
    }
    return null;
  }
  function E0(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return f0(t);
      case 8:
        return t === D ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function x0(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function k0(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function oe(e) {
    var t = k0(e) ? "checked" : "value", a = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var i = a.get, s = a.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return i.call(this);
      }, set: function(d) {
        r = "" + d, s.call(this, d);
      } }), Object.defineProperty(e, t, { enumerable: a.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(d) {
        r = "" + d;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function xn(e) {
    e._valueTracker || (e._valueTracker = oe(e));
  }
  function _l(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var a = t.getValue(), r = "";
    return e && (r = k0(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== a ? (t.setValue(e), !0) : !1;
  }
  function Zn(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function qa(e, t) {
    var a = t.checked;
    return I({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: a ?? e._wrapperState.initialChecked });
  }
  function Ll(e, t) {
    var a = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    a = x0(t.value != null ? t.value : a), e._wrapperState = { initialChecked: r, initialValue: a, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function jl(e, t) {
    t = t.checked, t != null && n0(e, "checked", t, !1);
  }
  function Ya(e, t) {
    jl(e, t);
    var a = x0(t.value), r = t.type;
    if (a != null) r === "number" ? (a === 0 && e.value === "" || e.value != a) && (e.value = "" + a) : e.value !== "" + a && (e.value = "" + a);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Xa(e, t.type, a) : t.hasOwnProperty("defaultValue") && Xa(e, t.type, x0(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Sl(e, t, a) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, a || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = e.name, a !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, a !== "" && (e.name = a);
  }
  function Xa(e, t, a) {
    (t !== "number" || Zn(e.ownerDocument) !== e) && (a == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + a && (e.defaultValue = "" + a));
  }
  var At = Array.isArray;
  function $1(e, t, a, r) {
    if (e = e.options, t) {
      t = {};
      for (var i = 0; i < a.length; i++) t["$" + a[i]] = !0;
      for (a = 0; a < e.length; a++) i = t.hasOwnProperty("$" + e[a].value), e[a].selected !== i && (e[a].selected = i), i && r && (e[a].defaultSelected = !0);
    } else {
      for (a = "" + x0(a), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === a) {
          e[i].selected = !0, r && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ja(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(c(91));
    return I({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Nl(e, t) {
    var a = t.value;
    if (a == null) {
      if (a = t.children, t = t.defaultValue, a != null) {
        if (t != null) throw Error(c(92));
        if (At(a)) {
          if (1 < a.length) throw Error(c(93));
          a = a[0];
        }
        t = a;
      }
      t == null && (t = ""), a = t;
    }
    e._wrapperState = { initialValue: x0(a) };
  }
  function Fl(e, t) {
    var a = x0(t.value), r = x0(t.defaultValue);
    a != null && (a = "" + a, a !== e.value && (e.value = a), t.defaultValue == null && e.defaultValue !== a && (e.defaultValue = a)), r != null && (e.defaultValue = "" + r);
  }
  function Cl(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function zl(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function e2(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? zl(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var yn, $l = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, a, r, i) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, a, r, i);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (yn = yn || document.createElement("div"), yn.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = yn.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function xt(e, t) {
    if (t) {
      var a = e.firstChild;
      if (a && a === e.lastChild && a.nodeType === 3) {
        a.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Zt = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, vs = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Zt).forEach(function(e) {
    vs.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Zt[t] = Zt[e];
    });
  });
  function Rl(e, t, a) {
    return t == null || typeof t == "boolean" || t === "" ? "" : a || typeof t != "number" || t === 0 || Zt.hasOwnProperty(e) && Zt[e] ? ("" + t).trim() : t + "px";
  }
  function Tl(e, t) {
    e = e.style;
    for (var a in t) if (t.hasOwnProperty(a)) {
      var r = a.indexOf("--") === 0, i = Rl(a, t[a], r);
      a === "float" && (a = "cssFloat"), r ? e.setProperty(a, i) : e[a] = i;
    }
  }
  var As = I({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function t2(e, t) {
    if (t) {
      if (As[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(c(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(c(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(c(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(c(62));
    }
  }
  function n2(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var a2 = null;
  function r2(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var l2 = null, R1 = null, T1 = null;
  function Pl(e) {
    if (e = Ot(e)) {
      if (typeof l2 != "function") throw Error(c(280));
      var t = e.stateNode;
      t && (t = Bn(t), l2(e.stateNode, e.type, t));
    }
  }
  function Il(e) {
    R1 ? T1 ? T1.push(e) : T1 = [e] : R1 = e;
  }
  function Ol() {
    if (R1) {
      var e = R1, t = T1;
      if (T1 = R1 = null, Pl(e), t) for (e = 0; e < t.length; e++) Pl(t[e]);
    }
  }
  function Dl(e, t) {
    return e(t);
  }
  function Bl() {
  }
  var i2 = !1;
  function Ul(e, t, a) {
    if (i2) return e(t, a);
    i2 = !0;
    try {
      return Dl(e, t, a);
    } finally {
      i2 = !1, (R1 !== null || T1 !== null) && (Bl(), Ol());
    }
  }
  function yt(e, t) {
    var a = e.stateNode;
    if (a === null) return null;
    var r = Bn(a);
    if (r === null) return null;
    a = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (a && typeof a != "function") throw Error(c(231, t, typeof a));
    return a;
  }
  var o2 = !1;
  if (A) try {
    var wt = {};
    Object.defineProperty(wt, "passive", { get: function() {
      o2 = !0;
    } }), window.addEventListener("test", wt, wt), window.removeEventListener("test", wt, wt);
  } catch {
    o2 = !1;
  }
  function xs(e, t, a, r, i, s, d, h, g) {
    var H = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(a, H);
    } catch (S) {
      this.onError(S);
    }
  }
  var Et = !1, wn = null, En = !1, s2 = null, Zs = { onError: function(e) {
    Et = !0, wn = e;
  } };
  function ys(e, t, a, r, i, s, d, h, g) {
    Et = !1, wn = null, xs.apply(Zs, arguments);
  }
  function ws(e, t, a, r, i, s, d, h, g) {
    if (ys.apply(this, arguments), Et) {
      if (Et) {
        var H = wn;
        Et = !1, wn = null;
      } else throw Error(c(198));
      En || (En = !0, s2 = H);
    }
  }
  function A1(e) {
    var t = e, a = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (a = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? a : null;
  }
  function Wl(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function Kl(e) {
    if (A1(e) !== e) throw Error(c(188));
  }
  function Es(e) {
    var t = e.alternate;
    if (!t) {
      if (t = A1(e), t === null) throw Error(c(188));
      return t !== e ? null : e;
    }
    for (var a = e, r = t; ; ) {
      var i = a.return;
      if (i === null) break;
      var s = i.alternate;
      if (s === null) {
        if (r = i.return, r !== null) {
          a = r;
          continue;
        }
        break;
      }
      if (i.child === s.child) {
        for (s = i.child; s; ) {
          if (s === a) return Kl(i), e;
          if (s === r) return Kl(i), t;
          s = s.sibling;
        }
        throw Error(c(188));
      }
      if (a.return !== r.return) a = i, r = s;
      else {
        for (var d = !1, h = i.child; h; ) {
          if (h === a) {
            d = !0, a = i, r = s;
            break;
          }
          if (h === r) {
            d = !0, r = i, a = s;
            break;
          }
          h = h.sibling;
        }
        if (!d) {
          for (h = s.child; h; ) {
            if (h === a) {
              d = !0, a = s, r = i;
              break;
            }
            if (h === r) {
              d = !0, r = s, a = i;
              break;
            }
            h = h.sibling;
          }
          if (!d) throw Error(c(189));
        }
      }
      if (a.alternate !== r) throw Error(c(190));
    }
    if (a.tag !== 3) throw Error(c(188));
    return a.stateNode.current === a ? e : t;
  }
  function Ql(e) {
    return e = Es(e), e !== null ? Gl(e) : null;
  }
  function Gl(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Gl(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var ql = o.unstable_scheduleCallback, Yl = o.unstable_cancelCallback, Hs = o.unstable_shouldYield, Ms = o.unstable_requestPaint, S0 = o.unstable_now, Vs = o.unstable_getCurrentPriorityLevel, c2 = o.unstable_ImmediatePriority, Xl = o.unstable_UserBlockingPriority, Hn = o.unstable_NormalPriority, ks = o.unstable_LowPriority, Jl = o.unstable_IdlePriority, Mn = null, Le = null;
  function bs(e) {
    if (Le && typeof Le.onCommitFiberRoot == "function") try {
      Le.onCommitFiberRoot(Mn, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var we = Math.clz32 ? Math.clz32 : js, _s = Math.log, Ls = Math.LN2;
  function js(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (_s(e) / Ls | 0) | 0;
  }
  var Vn = 64, kn = 4194304;
  function Ht(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function bn(e, t) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var r = 0, i = e.suspendedLanes, s = e.pingedLanes, d = a & 268435455;
    if (d !== 0) {
      var h = d & ~i;
      h !== 0 ? r = Ht(h) : (s &= d, s !== 0 && (r = Ht(s)));
    } else d = a & ~i, d !== 0 ? r = Ht(d) : s !== 0 && (r = Ht(s));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r, s = t & -t, i >= s || i === 16 && (s & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= a & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) a = 31 - we(t), i = 1 << a, r |= e[a], t &= ~i;
    return r;
  }
  function Ss(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Ns(e, t) {
    for (var a = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes; 0 < s; ) {
      var d = 31 - we(s), h = 1 << d, g = i[d];
      g === -1 ? ((h & a) === 0 || (h & r) !== 0) && (i[d] = Ss(h, t)) : g <= t && (e.expiredLanes |= h), s &= ~h;
    }
  }
  function u2(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function e8() {
    var e = Vn;
    return Vn <<= 1, (Vn & 4194240) === 0 && (Vn = 64), e;
  }
  function d2(e) {
    for (var t = [], a = 0; 31 > a; a++) t.push(e);
    return t;
  }
  function Mt(e, t, a) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - we(t), e[t] = a;
  }
  function Fs(e, t) {
    var a = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < a; ) {
      var i = 31 - we(a), s = 1 << i;
      t[i] = 0, r[i] = -1, e[i] = -1, a &= ~s;
    }
  }
  function m2(e, t) {
    var a = e.entangledLanes |= t;
    for (e = e.entanglements; a; ) {
      var r = 31 - we(a), i = 1 << r;
      i & t | e[r] & t && (e[r] |= t), a &= ~i;
    }
  }
  var Z0 = 0;
  function t8(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var n8, p2, a8, r8, l8, f2 = !1, _n = [], Ge = null, qe = null, Ye = null, Vt = /* @__PURE__ */ new Map(), kt = /* @__PURE__ */ new Map(), Xe = [], Cs = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function i8(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ge = null;
        break;
      case "dragenter":
      case "dragleave":
        qe = null;
        break;
      case "mouseover":
      case "mouseout":
        Ye = null;
        break;
      case "pointerover":
      case "pointerout":
        Vt.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        kt.delete(t.pointerId);
    }
  }
  function bt(e, t, a, r, i, s) {
    return e === null || e.nativeEvent !== s ? (e = { blockedOn: t, domEventName: a, eventSystemFlags: r, nativeEvent: s, targetContainers: [i] }, t !== null && (t = Ot(t), t !== null && p2(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
  }
  function zs(e, t, a, r, i) {
    switch (t) {
      case "focusin":
        return Ge = bt(Ge, e, t, a, r, i), !0;
      case "dragenter":
        return qe = bt(qe, e, t, a, r, i), !0;
      case "mouseover":
        return Ye = bt(Ye, e, t, a, r, i), !0;
      case "pointerover":
        var s = i.pointerId;
        return Vt.set(s, bt(Vt.get(s) || null, e, t, a, r, i)), !0;
      case "gotpointercapture":
        return s = i.pointerId, kt.set(s, bt(kt.get(s) || null, e, t, a, r, i)), !0;
    }
    return !1;
  }
  function o8(e) {
    var t = x1(e.target);
    if (t !== null) {
      var a = A1(t);
      if (a !== null) {
        if (t = a.tag, t === 13) {
          if (t = Wl(a), t !== null) {
            e.blockedOn = t, l8(e.priority, function() {
              a8(a);
            });
            return;
          }
        } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Ln(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var a = g2(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (a === null) {
        a = e.nativeEvent;
        var r = new a.constructor(a.type, a);
        a2 = r, a.target.dispatchEvent(r), a2 = null;
      } else return t = Ot(a), t !== null && p2(t), e.blockedOn = a, !1;
      t.shift();
    }
    return !0;
  }
  function s8(e, t, a) {
    Ln(e) && a.delete(t);
  }
  function $s() {
    f2 = !1, Ge !== null && Ln(Ge) && (Ge = null), qe !== null && Ln(qe) && (qe = null), Ye !== null && Ln(Ye) && (Ye = null), Vt.forEach(s8), kt.forEach(s8);
  }
  function _t(e, t) {
    e.blockedOn === t && (e.blockedOn = null, f2 || (f2 = !0, o.unstable_scheduleCallback(o.unstable_NormalPriority, $s)));
  }
  function Lt(e) {
    function t(i) {
      return _t(i, e);
    }
    if (0 < _n.length) {
      _t(_n[0], e);
      for (var a = 1; a < _n.length; a++) {
        var r = _n[a];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Ge !== null && _t(Ge, e), qe !== null && _t(qe, e), Ye !== null && _t(Ye, e), Vt.forEach(t), kt.forEach(t), a = 0; a < Xe.length; a++) r = Xe[a], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Xe.length && (a = Xe[0], a.blockedOn === null); ) o8(a), a.blockedOn === null && Xe.shift();
  }
  var P1 = d0.ReactCurrentBatchConfig, jn = !0;
  function Rs(e, t, a, r) {
    var i = Z0, s = P1.transition;
    P1.transition = null;
    try {
      Z0 = 1, h2(e, t, a, r);
    } finally {
      Z0 = i, P1.transition = s;
    }
  }
  function Ts(e, t, a, r) {
    var i = Z0, s = P1.transition;
    P1.transition = null;
    try {
      Z0 = 4, h2(e, t, a, r);
    } finally {
      Z0 = i, P1.transition = s;
    }
  }
  function h2(e, t, a, r) {
    if (jn) {
      var i = g2(e, t, a, r);
      if (i === null) N2(e, t, r, Sn, a), i8(e, r);
      else if (zs(i, e, t, a, r)) r.stopPropagation();
      else if (i8(e, r), t & 4 && -1 < Cs.indexOf(e)) {
        for (; i !== null; ) {
          var s = Ot(i);
          if (s !== null && n8(s), s = g2(e, t, a, r), s === null && N2(e, t, r, Sn, a), s === i) break;
          i = s;
        }
        i !== null && r.stopPropagation();
      } else N2(e, t, r, null, a);
    }
  }
  var Sn = null;
  function g2(e, t, a, r) {
    if (Sn = null, e = r2(r), e = x1(e), e !== null) if (t = A1(e), t === null) e = null;
    else if (a = t.tag, a === 13) {
      if (e = Wl(t), e !== null) return e;
      e = null;
    } else if (a === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Sn = e, null;
  }
  function c8(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Vs()) {
          case c2:
            return 1;
          case Xl:
            return 4;
          case Hn:
          case ks:
            return 16;
          case Jl:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Je = null, v2 = null, Nn = null;
  function u8() {
    if (Nn) return Nn;
    var e, t = v2, a = t.length, r, i = "value" in Je ? Je.value : Je.textContent, s = i.length;
    for (e = 0; e < a && t[e] === i[e]; e++) ;
    var d = a - e;
    for (r = 1; r <= d && t[a - r] === i[s - r]; r++) ;
    return Nn = i.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Fn(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Cn() {
    return !0;
  }
  function d8() {
    return !1;
  }
  function se(e) {
    function t(a, r, i, s, d) {
      this._reactName = a, this._targetInst = i, this.type = r, this.nativeEvent = s, this.target = d, this.currentTarget = null;
      for (var h in e) e.hasOwnProperty(h) && (a = e[h], this[h] = a ? a(s) : s[h]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Cn : d8, this.isPropagationStopped = d8, this;
    }
    return I(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var a = this.nativeEvent;
      a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Cn);
    }, stopPropagation: function() {
      var a = this.nativeEvent;
      a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Cn);
    }, persist: function() {
    }, isPersistent: Cn }), t;
  }
  var I1 = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, A2 = se(I1), jt = I({}, I1, { view: 0, detail: 0 }), Ps = se(jt), x2, Z2, St, zn = I({}, jt, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: w2, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== St && (St && e.type === "mousemove" ? (x2 = e.screenX - St.screenX, Z2 = e.screenY - St.screenY) : Z2 = x2 = 0, St = e), x2);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Z2;
  } }), m8 = se(zn), Is = I({}, zn, { dataTransfer: 0 }), Os = se(Is), Ds = I({}, jt, { relatedTarget: 0 }), y2 = se(Ds), Bs = I({}, I1, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Us = se(Bs), Ws = I({}, I1, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), Ks = se(Ws), Qs = I({}, I1, { data: 0 }), p8 = se(Qs), Gs = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, qs = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Ys = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Xs(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Ys[e]) ? !!t[e] : !1;
  }
  function w2() {
    return Xs;
  }
  var Js = I({}, jt, { key: function(e) {
    if (e.key) {
      var t = Gs[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Fn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? qs[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: w2, charCode: function(e) {
    return e.type === "keypress" ? Fn(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Fn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), ec = se(Js), tc = I({}, zn, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), f8 = se(tc), nc = I({}, jt, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: w2 }), ac = se(nc), rc = I({}, I1, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), lc = se(rc), ic = I({}, zn, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), oc = se(ic), sc = [9, 13, 27, 32], E2 = A && "CompositionEvent" in window, Nt = null;
  A && "documentMode" in document && (Nt = document.documentMode);
  var cc = A && "TextEvent" in window && !Nt, h8 = A && (!E2 || Nt && 8 < Nt && 11 >= Nt), g8 = " ", v8 = !1;
  function A8(e, t) {
    switch (e) {
      case "keyup":
        return sc.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function x8(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var O1 = !1;
  function uc(e, t) {
    switch (e) {
      case "compositionend":
        return x8(t);
      case "keypress":
        return t.which !== 32 ? null : (v8 = !0, g8);
      case "textInput":
        return e = t.data, e === g8 && v8 ? null : e;
      default:
        return null;
    }
  }
  function dc(e, t) {
    if (O1) return e === "compositionend" || !E2 && A8(e, t) ? (e = u8(), Nn = v2 = Je = null, O1 = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return h8 && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var mc = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Z8(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!mc[e.type] : t === "textarea";
  }
  function y8(e, t, a, r) {
    Il(r), t = In(t, "onChange"), 0 < t.length && (a = new A2("onChange", "change", null, a, r), e.push({ event: a, listeners: t }));
  }
  var Ft = null, Ct = null;
  function pc(e) {
    T8(e, 0);
  }
  function $n(e) {
    var t = K1(e);
    if (_l(t)) return e;
  }
  function fc(e, t) {
    if (e === "change") return t;
  }
  var w8 = !1;
  if (A) {
    var H2;
    if (A) {
      var M2 = "oninput" in document;
      if (!M2) {
        var E8 = document.createElement("div");
        E8.setAttribute("oninput", "return;"), M2 = typeof E8.oninput == "function";
      }
      H2 = M2;
    } else H2 = !1;
    w8 = H2 && (!document.documentMode || 9 < document.documentMode);
  }
  function H8() {
    Ft && (Ft.detachEvent("onpropertychange", M8), Ct = Ft = null);
  }
  function M8(e) {
    if (e.propertyName === "value" && $n(Ct)) {
      var t = [];
      y8(t, Ct, e, r2(e)), Ul(pc, t);
    }
  }
  function hc(e, t, a) {
    e === "focusin" ? (H8(), Ft = t, Ct = a, Ft.attachEvent("onpropertychange", M8)) : e === "focusout" && H8();
  }
  function gc(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return $n(Ct);
  }
  function vc(e, t) {
    if (e === "click") return $n(t);
  }
  function Ac(e, t) {
    if (e === "input" || e === "change") return $n(t);
  }
  function xc(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Ee = typeof Object.is == "function" ? Object.is : xc;
  function zt(e, t) {
    if (Ee(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var a = Object.keys(e), r = Object.keys(t);
    if (a.length !== r.length) return !1;
    for (r = 0; r < a.length; r++) {
      var i = a[r];
      if (!y.call(t, i) || !Ee(e[i], t[i])) return !1;
    }
    return !0;
  }
  function V8(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function k8(e, t) {
    var a = V8(e);
    e = 0;
    for (var r; a; ) {
      if (a.nodeType === 3) {
        if (r = e + a.textContent.length, e <= t && r >= t) return { node: a, offset: t - e };
        e = r;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = V8(a);
    }
  }
  function b8(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? b8(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function _8() {
    for (var e = window, t = Zn(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var a = typeof t.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) e = t.contentWindow;
      else break;
      t = Zn(e.document);
    }
    return t;
  }
  function V2(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Zc(e) {
    var t = _8(), a = e.focusedElem, r = e.selectionRange;
    if (t !== a && a && a.ownerDocument && b8(a.ownerDocument.documentElement, a)) {
      if (r !== null && V2(a)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in a) a.selectionStart = t, a.selectionEnd = Math.min(e, a.value.length);
        else if (e = (t = a.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var i = a.textContent.length, s = Math.min(r.start, i);
          r = r.end === void 0 ? s : Math.min(r.end, i), !e.extend && s > r && (i = r, r = s, s = i), i = k8(a, s);
          var d = k8(
            a,
            r
          );
          i && d && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== d.node || e.focusOffset !== d.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), s > r ? (e.addRange(t), e.extend(d.node, d.offset)) : (t.setEnd(d.node, d.offset), e.addRange(t)));
        }
      }
      for (t = [], e = a; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof a.focus == "function" && a.focus(), a = 0; a < t.length; a++) e = t[a], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var yc = A && "documentMode" in document && 11 >= document.documentMode, D1 = null, k2 = null, $t = null, b2 = !1;
  function L8(e, t, a) {
    var r = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    b2 || D1 == null || D1 !== Zn(r) || (r = D1, "selectionStart" in r && V2(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), $t && zt($t, r) || ($t = r, r = In(k2, "onSelect"), 0 < r.length && (t = new A2("onSelect", "select", null, t, a), e.push({ event: t, listeners: r }), t.target = D1)));
  }
  function Rn(e, t) {
    var a = {};
    return a[e.toLowerCase()] = t.toLowerCase(), a["Webkit" + e] = "webkit" + t, a["Moz" + e] = "moz" + t, a;
  }
  var B1 = { animationend: Rn("Animation", "AnimationEnd"), animationiteration: Rn("Animation", "AnimationIteration"), animationstart: Rn("Animation", "AnimationStart"), transitionend: Rn("Transition", "TransitionEnd") }, _2 = {}, j8 = {};
  A && (j8 = document.createElement("div").style, "AnimationEvent" in window || (delete B1.animationend.animation, delete B1.animationiteration.animation, delete B1.animationstart.animation), "TransitionEvent" in window || delete B1.transitionend.transition);
  function Tn(e) {
    if (_2[e]) return _2[e];
    if (!B1[e]) return e;
    var t = B1[e], a;
    for (a in t) if (t.hasOwnProperty(a) && a in j8) return _2[e] = t[a];
    return e;
  }
  var S8 = Tn("animationend"), N8 = Tn("animationiteration"), F8 = Tn("animationstart"), C8 = Tn("transitionend"), z8 = /* @__PURE__ */ new Map(), $8 = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function e1(e, t) {
    z8.set(e, t), f(t, [e]);
  }
  for (var L2 = 0; L2 < $8.length; L2++) {
    var j2 = $8[L2], wc = j2.toLowerCase(), Ec = j2[0].toUpperCase() + j2.slice(1);
    e1(wc, "on" + Ec);
  }
  e1(S8, "onAnimationEnd"), e1(N8, "onAnimationIteration"), e1(F8, "onAnimationStart"), e1("dblclick", "onDoubleClick"), e1("focusin", "onFocus"), e1("focusout", "onBlur"), e1(C8, "onTransitionEnd"), M("onMouseEnter", ["mouseout", "mouseover"]), M("onMouseLeave", ["mouseout", "mouseover"]), M("onPointerEnter", ["pointerout", "pointerover"]), M("onPointerLeave", ["pointerout", "pointerover"]), f("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), f("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), f("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), f("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), f("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Rt = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Hc = new Set("cancel close invalid load scroll toggle".split(" ").concat(Rt));
  function R8(e, t, a) {
    var r = e.type || "unknown-event";
    e.currentTarget = a, ws(r, t, void 0, e), e.currentTarget = null;
  }
  function T8(e, t) {
    t = (t & 4) !== 0;
    for (var a = 0; a < e.length; a++) {
      var r = e[a], i = r.event;
      r = r.listeners;
      e: {
        var s = void 0;
        if (t) for (var d = r.length - 1; 0 <= d; d--) {
          var h = r[d], g = h.instance, H = h.currentTarget;
          if (h = h.listener, g !== s && i.isPropagationStopped()) break e;
          R8(i, h, H), s = g;
        }
        else for (d = 0; d < r.length; d++) {
          if (h = r[d], g = h.instance, H = h.currentTarget, h = h.listener, g !== s && i.isPropagationStopped()) break e;
          R8(i, h, H), s = g;
        }
      }
    }
    if (En) throw e = s2, En = !1, s2 = null, e;
  }
  function M0(e, t) {
    var a = t[T2];
    a === void 0 && (a = t[T2] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    a.has(r) || (P8(t, e, 2, !1), a.add(r));
  }
  function S2(e, t, a) {
    var r = 0;
    t && (r |= 4), P8(a, e, r, t);
  }
  var Pn = "_reactListening" + Math.random().toString(36).slice(2);
  function Tt(e) {
    if (!e[Pn]) {
      e[Pn] = !0, m.forEach(function(a) {
        a !== "selectionchange" && (Hc.has(a) || S2(a, !1, e), S2(a, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Pn] || (t[Pn] = !0, S2("selectionchange", !1, t));
    }
  }
  function P8(e, t, a, r) {
    switch (c8(t)) {
      case 1:
        var i = Rs;
        break;
      case 4:
        i = Ts;
        break;
      default:
        i = h2;
    }
    a = i.bind(null, t, a, e), i = void 0, !o2 || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i !== void 0 ? e.addEventListener(t, a, { capture: !0, passive: i }) : e.addEventListener(t, a, !0) : i !== void 0 ? e.addEventListener(t, a, { passive: i }) : e.addEventListener(t, a, !1);
  }
  function N2(e, t, a, r, i) {
    var s = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var d = r.tag;
      if (d === 3 || d === 4) {
        var h = r.stateNode.containerInfo;
        if (h === i || h.nodeType === 8 && h.parentNode === i) break;
        if (d === 4) for (d = r.return; d !== null; ) {
          var g = d.tag;
          if ((g === 3 || g === 4) && (g = d.stateNode.containerInfo, g === i || g.nodeType === 8 && g.parentNode === i)) return;
          d = d.return;
        }
        for (; h !== null; ) {
          if (d = x1(h), d === null) return;
          if (g = d.tag, g === 5 || g === 6) {
            r = s = d;
            continue e;
          }
          h = h.parentNode;
        }
      }
      r = r.return;
    }
    Ul(function() {
      var H = s, S = r2(a), F = [];
      e: {
        var j = z8.get(e);
        if (j !== void 0) {
          var U = A2, G = e;
          switch (e) {
            case "keypress":
              if (Fn(a) === 0) break e;
            case "keydown":
            case "keyup":
              U = ec;
              break;
            case "focusin":
              G = "focus", U = y2;
              break;
            case "focusout":
              G = "blur", U = y2;
              break;
            case "beforeblur":
            case "afterblur":
              U = y2;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              U = m8;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              U = Os;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              U = ac;
              break;
            case S8:
            case N8:
            case F8:
              U = Us;
              break;
            case C8:
              U = lc;
              break;
            case "scroll":
              U = Ps;
              break;
            case "wheel":
              U = oc;
              break;
            case "copy":
            case "cut":
            case "paste":
              U = Ks;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              U = f8;
          }
          var q = (t & 4) !== 0, N0 = !q && e === "scroll", w = q ? j !== null ? j + "Capture" : null : j;
          q = [];
          for (var v = H, E; v !== null; ) {
            E = v;
            var R = E.stateNode;
            if (E.tag === 5 && R !== null && (E = R, w !== null && (R = yt(v, w), R != null && q.push(Pt(v, R, E)))), N0) break;
            v = v.return;
          }
          0 < q.length && (j = new U(j, G, null, a, S), F.push({ event: j, listeners: q }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (j = e === "mouseover" || e === "pointerover", U = e === "mouseout" || e === "pointerout", j && a !== a2 && (G = a.relatedTarget || a.fromElement) && (x1(G) || G[Re])) break e;
          if ((U || j) && (j = S.window === S ? S : (j = S.ownerDocument) ? j.defaultView || j.parentWindow : window, U ? (G = a.relatedTarget || a.toElement, U = H, G = G ? x1(G) : null, G !== null && (N0 = A1(G), G !== N0 || G.tag !== 5 && G.tag !== 6) && (G = null)) : (U = null, G = H), U !== G)) {
            if (q = m8, R = "onMouseLeave", w = "onMouseEnter", v = "mouse", (e === "pointerout" || e === "pointerover") && (q = f8, R = "onPointerLeave", w = "onPointerEnter", v = "pointer"), N0 = U == null ? j : K1(U), E = G == null ? j : K1(G), j = new q(R, v + "leave", U, a, S), j.target = N0, j.relatedTarget = E, R = null, x1(S) === H && (q = new q(w, v + "enter", G, a, S), q.target = E, q.relatedTarget = N0, R = q), N0 = R, U && G) t: {
              for (q = U, w = G, v = 0, E = q; E; E = U1(E)) v++;
              for (E = 0, R = w; R; R = U1(R)) E++;
              for (; 0 < v - E; ) q = U1(q), v--;
              for (; 0 < E - v; ) w = U1(w), E--;
              for (; v--; ) {
                if (q === w || w !== null && q === w.alternate) break t;
                q = U1(q), w = U1(w);
              }
              q = null;
            }
            else q = null;
            U !== null && I8(F, j, U, q, !1), G !== null && N0 !== null && I8(F, N0, G, q, !0);
          }
        }
        e: {
          if (j = H ? K1(H) : window, U = j.nodeName && j.nodeName.toLowerCase(), U === "select" || U === "input" && j.type === "file") var X = fc;
          else if (Z8(j)) if (w8) X = Ac;
          else {
            X = gc;
            var J = hc;
          }
          else (U = j.nodeName) && U.toLowerCase() === "input" && (j.type === "checkbox" || j.type === "radio") && (X = vc);
          if (X && (X = X(e, H))) {
            y8(F, X, a, S);
            break e;
          }
          J && J(e, j, H), e === "focusout" && (J = j._wrapperState) && J.controlled && j.type === "number" && Xa(j, "number", j.value);
        }
        switch (J = H ? K1(H) : window, e) {
          case "focusin":
            (Z8(J) || J.contentEditable === "true") && (D1 = J, k2 = H, $t = null);
            break;
          case "focusout":
            $t = k2 = D1 = null;
            break;
          case "mousedown":
            b2 = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            b2 = !1, L8(F, a, S);
            break;
          case "selectionchange":
            if (yc) break;
          case "keydown":
          case "keyup":
            L8(F, a, S);
        }
        var e0;
        if (E2) e: {
          switch (e) {
            case "compositionstart":
              var t0 = "onCompositionStart";
              break e;
            case "compositionend":
              t0 = "onCompositionEnd";
              break e;
            case "compositionupdate":
              t0 = "onCompositionUpdate";
              break e;
          }
          t0 = void 0;
        }
        else O1 ? A8(e, a) && (t0 = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (t0 = "onCompositionStart");
        t0 && (h8 && a.locale !== "ko" && (O1 || t0 !== "onCompositionStart" ? t0 === "onCompositionEnd" && O1 && (e0 = u8()) : (Je = S, v2 = "value" in Je ? Je.value : Je.textContent, O1 = !0)), J = In(H, t0), 0 < J.length && (t0 = new p8(t0, e, null, a, S), F.push({ event: t0, listeners: J }), e0 ? t0.data = e0 : (e0 = x8(a), e0 !== null && (t0.data = e0)))), (e0 = cc ? uc(e, a) : dc(e, a)) && (H = In(H, "onBeforeInput"), 0 < H.length && (S = new p8("onBeforeInput", "beforeinput", null, a, S), F.push({ event: S, listeners: H }), S.data = e0));
      }
      T8(F, t);
    });
  }
  function Pt(e, t, a) {
    return { instance: e, listener: t, currentTarget: a };
  }
  function In(e, t) {
    for (var a = t + "Capture", r = []; e !== null; ) {
      var i = e, s = i.stateNode;
      i.tag === 5 && s !== null && (i = s, s = yt(e, a), s != null && r.unshift(Pt(e, s, i)), s = yt(e, t), s != null && r.push(Pt(e, s, i))), e = e.return;
    }
    return r;
  }
  function U1(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function I8(e, t, a, r, i) {
    for (var s = t._reactName, d = []; a !== null && a !== r; ) {
      var h = a, g = h.alternate, H = h.stateNode;
      if (g !== null && g === r) break;
      h.tag === 5 && H !== null && (h = H, i ? (g = yt(a, s), g != null && d.unshift(Pt(a, g, h))) : i || (g = yt(a, s), g != null && d.push(Pt(a, g, h)))), a = a.return;
    }
    d.length !== 0 && e.push({ event: t, listeners: d });
  }
  var Mc = /\r\n?/g, Vc = /\u0000|\uFFFD/g;
  function O8(e) {
    return (typeof e == "string" ? e : "" + e).replace(Mc, `
`).replace(Vc, "");
  }
  function On(e, t, a) {
    if (t = O8(t), O8(e) !== t && a) throw Error(c(425));
  }
  function Dn() {
  }
  var F2 = null, C2 = null;
  function z2(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var $2 = typeof setTimeout == "function" ? setTimeout : void 0, kc = typeof clearTimeout == "function" ? clearTimeout : void 0, D8 = typeof Promise == "function" ? Promise : void 0, bc = typeof queueMicrotask == "function" ? queueMicrotask : typeof D8 < "u" ? function(e) {
    return D8.resolve(null).then(e).catch(_c);
  } : $2;
  function _c(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function R2(e, t) {
    var a = t, r = 0;
    do {
      var i = a.nextSibling;
      if (e.removeChild(a), i && i.nodeType === 8) if (a = i.data, a === "/$") {
        if (r === 0) {
          e.removeChild(i), Lt(t);
          return;
        }
        r--;
      } else a !== "$" && a !== "$?" && a !== "$!" || r++;
      a = i;
    } while (a);
    Lt(t);
  }
  function t1(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function B8(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var a = e.data;
        if (a === "$" || a === "$!" || a === "$?") {
          if (t === 0) return e;
          t--;
        } else a === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var W1 = Math.random().toString(36).slice(2), je = "__reactFiber$" + W1, It = "__reactProps$" + W1, Re = "__reactContainer$" + W1, T2 = "__reactEvents$" + W1, Lc = "__reactListeners$" + W1, jc = "__reactHandles$" + W1;
  function x1(e) {
    var t = e[je];
    if (t) return t;
    for (var a = e.parentNode; a; ) {
      if (t = a[Re] || a[je]) {
        if (a = t.alternate, t.child !== null || a !== null && a.child !== null) for (e = B8(e); e !== null; ) {
          if (a = e[je]) return a;
          e = B8(e);
        }
        return t;
      }
      e = a, a = e.parentNode;
    }
    return null;
  }
  function Ot(e) {
    return e = e[je] || e[Re], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function K1(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(c(33));
  }
  function Bn(e) {
    return e[It] || null;
  }
  var P2 = [], Q1 = -1;
  function n1(e) {
    return { current: e };
  }
  function V0(e) {
    0 > Q1 || (e.current = P2[Q1], P2[Q1] = null, Q1--);
  }
  function H0(e, t) {
    Q1++, P2[Q1] = e.current, e.current = t;
  }
  var a1 = {}, Q0 = n1(a1), te = n1(!1), Z1 = a1;
  function G1(e, t) {
    var a = e.type.contextTypes;
    if (!a) return a1;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var i = {}, s;
    for (s in a) i[s] = t[s];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
  }
  function ne(e) {
    return e = e.childContextTypes, e != null;
  }
  function Un() {
    V0(te), V0(Q0);
  }
  function U8(e, t, a) {
    if (Q0.current !== a1) throw Error(c(168));
    H0(Q0, t), H0(te, a);
  }
  function W8(e, t, a) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return a;
    r = r.getChildContext();
    for (var i in r) if (!(i in t)) throw Error(c(108, E0(e) || "Unknown", i));
    return I({}, a, r);
  }
  function Wn(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || a1, Z1 = Q0.current, H0(Q0, e), H0(te, te.current), !0;
  }
  function K8(e, t, a) {
    var r = e.stateNode;
    if (!r) throw Error(c(169));
    a ? (e = W8(e, t, Z1), r.__reactInternalMemoizedMergedChildContext = e, V0(te), V0(Q0), H0(Q0, e)) : V0(te), H0(te, a);
  }
  var Te = null, Kn = !1, I2 = !1;
  function Q8(e) {
    Te === null ? Te = [e] : Te.push(e);
  }
  function Sc(e) {
    Kn = !0, Q8(e);
  }
  function r1() {
    if (!I2 && Te !== null) {
      I2 = !0;
      var e = 0, t = Z0;
      try {
        var a = Te;
        for (Z0 = 1; e < a.length; e++) {
          var r = a[e];
          do
            r = r(!0);
          while (r !== null);
        }
        Te = null, Kn = !1;
      } catch (i) {
        throw Te !== null && (Te = Te.slice(e + 1)), ql(c2, r1), i;
      } finally {
        Z0 = t, I2 = !1;
      }
    }
    return null;
  }
  var q1 = [], Y1 = 0, Qn = null, Gn = 0, fe = [], he = 0, y1 = null, Pe = 1, Ie = "";
  function w1(e, t) {
    q1[Y1++] = Gn, q1[Y1++] = Qn, Qn = e, Gn = t;
  }
  function G8(e, t, a) {
    fe[he++] = Pe, fe[he++] = Ie, fe[he++] = y1, y1 = e;
    var r = Pe;
    e = Ie;
    var i = 32 - we(r) - 1;
    r &= ~(1 << i), a += 1;
    var s = 32 - we(t) + i;
    if (30 < s) {
      var d = i - i % 5;
      s = (r & (1 << d) - 1).toString(32), r >>= d, i -= d, Pe = 1 << 32 - we(t) + i | a << i | r, Ie = s + e;
    } else Pe = 1 << s | a << i | r, Ie = e;
  }
  function O2(e) {
    e.return !== null && (w1(e, 1), G8(e, 1, 0));
  }
  function D2(e) {
    for (; e === Qn; ) Qn = q1[--Y1], q1[Y1] = null, Gn = q1[--Y1], q1[Y1] = null;
    for (; e === y1; ) y1 = fe[--he], fe[he] = null, Ie = fe[--he], fe[he] = null, Pe = fe[--he], fe[he] = null;
  }
  var ce = null, ue = null, b0 = !1, He = null;
  function q8(e, t) {
    var a = xe(5, null, null, 0);
    a.elementType = "DELETED", a.stateNode = t, a.return = e, t = e.deletions, t === null ? (e.deletions = [a], e.flags |= 16) : t.push(a);
  }
  function Y8(e, t) {
    switch (e.tag) {
      case 5:
        var a = e.type;
        return t = t.nodeType !== 1 || a.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, ce = e, ue = t1(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, ce = e, ue = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (a = y1 !== null ? { id: Pe, overflow: Ie } : null, e.memoizedState = { dehydrated: t, treeContext: a, retryLane: 1073741824 }, a = xe(18, null, null, 0), a.stateNode = t, a.return = e, e.child = a, ce = e, ue = null, !0) : !1;
      default:
        return !1;
    }
  }
  function B2(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function U2(e) {
    if (b0) {
      var t = ue;
      if (t) {
        var a = t;
        if (!Y8(e, t)) {
          if (B2(e)) throw Error(c(418));
          t = t1(a.nextSibling);
          var r = ce;
          t && Y8(e, t) ? q8(r, a) : (e.flags = e.flags & -4097 | 2, b0 = !1, ce = e);
        }
      } else {
        if (B2(e)) throw Error(c(418));
        e.flags = e.flags & -4097 | 2, b0 = !1, ce = e;
      }
    }
  }
  function X8(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    ce = e;
  }
  function qn(e) {
    if (e !== ce) return !1;
    if (!b0) return X8(e), b0 = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !z2(e.type, e.memoizedProps)), t && (t = ue)) {
      if (B2(e)) throw J8(), Error(c(418));
      for (; t; ) q8(e, t), t = t1(t.nextSibling);
    }
    if (X8(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var a = e.data;
            if (a === "/$") {
              if (t === 0) {
                ue = t1(e.nextSibling);
                break e;
              }
              t--;
            } else a !== "$" && a !== "$!" && a !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        ue = null;
      }
    } else ue = ce ? t1(e.stateNode.nextSibling) : null;
    return !0;
  }
  function J8() {
    for (var e = ue; e; ) e = t1(e.nextSibling);
  }
  function X1() {
    ue = ce = null, b0 = !1;
  }
  function W2(e) {
    He === null ? He = [e] : He.push(e);
  }
  var Nc = d0.ReactCurrentBatchConfig;
  function Dt(e, t, a) {
    if (e = a.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (a._owner) {
        if (a = a._owner, a) {
          if (a.tag !== 1) throw Error(c(309));
          var r = a.stateNode;
        }
        if (!r) throw Error(c(147, e));
        var i = r, s = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function(d) {
          var h = i.refs;
          d === null ? delete h[s] : h[s] = d;
        }, t._stringRef = s, t);
      }
      if (typeof e != "string") throw Error(c(284));
      if (!a._owner) throw Error(c(290, e));
    }
    return e;
  }
  function Yn(e, t) {
    throw e = Object.prototype.toString.call(t), Error(c(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function e6(e) {
    var t = e._init;
    return t(e._payload);
  }
  function t6(e) {
    function t(w, v) {
      if (e) {
        var E = w.deletions;
        E === null ? (w.deletions = [v], w.flags |= 16) : E.push(v);
      }
    }
    function a(w, v) {
      if (!e) return null;
      for (; v !== null; ) t(w, v), v = v.sibling;
      return null;
    }
    function r(w, v) {
      for (w = /* @__PURE__ */ new Map(); v !== null; ) v.key !== null ? w.set(v.key, v) : w.set(v.index, v), v = v.sibling;
      return w;
    }
    function i(w, v) {
      return w = m1(w, v), w.index = 0, w.sibling = null, w;
    }
    function s(w, v, E) {
      return w.index = E, e ? (E = w.alternate, E !== null ? (E = E.index, E < v ? (w.flags |= 2, v) : E) : (w.flags |= 2, v)) : (w.flags |= 1048576, v);
    }
    function d(w) {
      return e && w.alternate === null && (w.flags |= 2), w;
    }
    function h(w, v, E, R) {
      return v === null || v.tag !== 6 ? (v = $r(E, w.mode, R), v.return = w, v) : (v = i(v, E), v.return = w, v);
    }
    function g(w, v, E, R) {
      var X = E.type;
      return X === a0 ? S(w, v, E.props.children, R, E.key) : v !== null && (v.elementType === X || typeof X == "object" && X !== null && X.$$typeof === C0 && e6(X) === v.type) ? (R = i(v, E.props), R.ref = Dt(w, v, E), R.return = w, R) : (R = ya(E.type, E.key, E.props, null, w.mode, R), R.ref = Dt(w, v, E), R.return = w, R);
    }
    function H(w, v, E, R) {
      return v === null || v.tag !== 4 || v.stateNode.containerInfo !== E.containerInfo || v.stateNode.implementation !== E.implementation ? (v = Rr(E, w.mode, R), v.return = w, v) : (v = i(v, E.children || []), v.return = w, v);
    }
    function S(w, v, E, R, X) {
      return v === null || v.tag !== 7 ? (v = L1(E, w.mode, R, X), v.return = w, v) : (v = i(v, E), v.return = w, v);
    }
    function F(w, v, E) {
      if (typeof v == "string" && v !== "" || typeof v == "number") return v = $r("" + v, w.mode, E), v.return = w, v;
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case v0:
            return E = ya(v.type, v.key, v.props, null, w.mode, E), E.ref = Dt(w, null, v), E.return = w, E;
          case A0:
            return v = Rr(v, w.mode, E), v.return = w, v;
          case C0:
            var R = v._init;
            return F(w, R(v._payload), E);
        }
        if (At(v) || B(v)) return v = L1(v, w.mode, E, null), v.return = w, v;
        Yn(w, v);
      }
      return null;
    }
    function j(w, v, E, R) {
      var X = v !== null ? v.key : null;
      if (typeof E == "string" && E !== "" || typeof E == "number") return X !== null ? null : h(w, v, "" + E, R);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case v0:
            return E.key === X ? g(w, v, E, R) : null;
          case A0:
            return E.key === X ? H(w, v, E, R) : null;
          case C0:
            return X = E._init, j(
              w,
              v,
              X(E._payload),
              R
            );
        }
        if (At(E) || B(E)) return X !== null ? null : S(w, v, E, R, null);
        Yn(w, E);
      }
      return null;
    }
    function U(w, v, E, R, X) {
      if (typeof R == "string" && R !== "" || typeof R == "number") return w = w.get(E) || null, h(v, w, "" + R, X);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case v0:
            return w = w.get(R.key === null ? E : R.key) || null, g(v, w, R, X);
          case A0:
            return w = w.get(R.key === null ? E : R.key) || null, H(v, w, R, X);
          case C0:
            var J = R._init;
            return U(w, v, E, J(R._payload), X);
        }
        if (At(R) || B(R)) return w = w.get(E) || null, S(v, w, R, X, null);
        Yn(v, R);
      }
      return null;
    }
    function G(w, v, E, R) {
      for (var X = null, J = null, e0 = v, t0 = v = 0, O0 = null; e0 !== null && t0 < E.length; t0++) {
        e0.index > t0 ? (O0 = e0, e0 = null) : O0 = e0.sibling;
        var h0 = j(w, e0, E[t0], R);
        if (h0 === null) {
          e0 === null && (e0 = O0);
          break;
        }
        e && e0 && h0.alternate === null && t(w, e0), v = s(h0, v, t0), J === null ? X = h0 : J.sibling = h0, J = h0, e0 = O0;
      }
      if (t0 === E.length) return a(w, e0), b0 && w1(w, t0), X;
      if (e0 === null) {
        for (; t0 < E.length; t0++) e0 = F(w, E[t0], R), e0 !== null && (v = s(e0, v, t0), J === null ? X = e0 : J.sibling = e0, J = e0);
        return b0 && w1(w, t0), X;
      }
      for (e0 = r(w, e0); t0 < E.length; t0++) O0 = U(e0, w, t0, E[t0], R), O0 !== null && (e && O0.alternate !== null && e0.delete(O0.key === null ? t0 : O0.key), v = s(O0, v, t0), J === null ? X = O0 : J.sibling = O0, J = O0);
      return e && e0.forEach(function(p1) {
        return t(w, p1);
      }), b0 && w1(w, t0), X;
    }
    function q(w, v, E, R) {
      var X = B(E);
      if (typeof X != "function") throw Error(c(150));
      if (E = X.call(E), E == null) throw Error(c(151));
      for (var J = X = null, e0 = v, t0 = v = 0, O0 = null, h0 = E.next(); e0 !== null && !h0.done; t0++, h0 = E.next()) {
        e0.index > t0 ? (O0 = e0, e0 = null) : O0 = e0.sibling;
        var p1 = j(w, e0, h0.value, R);
        if (p1 === null) {
          e0 === null && (e0 = O0);
          break;
        }
        e && e0 && p1.alternate === null && t(w, e0), v = s(p1, v, t0), J === null ? X = p1 : J.sibling = p1, J = p1, e0 = O0;
      }
      if (h0.done) return a(
        w,
        e0
      ), b0 && w1(w, t0), X;
      if (e0 === null) {
        for (; !h0.done; t0++, h0 = E.next()) h0 = F(w, h0.value, R), h0 !== null && (v = s(h0, v, t0), J === null ? X = h0 : J.sibling = h0, J = h0);
        return b0 && w1(w, t0), X;
      }
      for (e0 = r(w, e0); !h0.done; t0++, h0 = E.next()) h0 = U(e0, w, t0, h0.value, R), h0 !== null && (e && h0.alternate !== null && e0.delete(h0.key === null ? t0 : h0.key), v = s(h0, v, t0), J === null ? X = h0 : J.sibling = h0, J = h0);
      return e && e0.forEach(function(mu) {
        return t(w, mu);
      }), b0 && w1(w, t0), X;
    }
    function N0(w, v, E, R) {
      if (typeof E == "object" && E !== null && E.type === a0 && E.key === null && (E = E.props.children), typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case v0:
            e: {
              for (var X = E.key, J = v; J !== null; ) {
                if (J.key === X) {
                  if (X = E.type, X === a0) {
                    if (J.tag === 7) {
                      a(w, J.sibling), v = i(J, E.props.children), v.return = w, w = v;
                      break e;
                    }
                  } else if (J.elementType === X || typeof X == "object" && X !== null && X.$$typeof === C0 && e6(X) === J.type) {
                    a(w, J.sibling), v = i(J, E.props), v.ref = Dt(w, J, E), v.return = w, w = v;
                    break e;
                  }
                  a(w, J);
                  break;
                } else t(w, J);
                J = J.sibling;
              }
              E.type === a0 ? (v = L1(E.props.children, w.mode, R, E.key), v.return = w, w = v) : (R = ya(E.type, E.key, E.props, null, w.mode, R), R.ref = Dt(w, v, E), R.return = w, w = R);
            }
            return d(w);
          case A0:
            e: {
              for (J = E.key; v !== null; ) {
                if (v.key === J) if (v.tag === 4 && v.stateNode.containerInfo === E.containerInfo && v.stateNode.implementation === E.implementation) {
                  a(w, v.sibling), v = i(v, E.children || []), v.return = w, w = v;
                  break e;
                } else {
                  a(w, v);
                  break;
                }
                else t(w, v);
                v = v.sibling;
              }
              v = Rr(E, w.mode, R), v.return = w, w = v;
            }
            return d(w);
          case C0:
            return J = E._init, N0(w, v, J(E._payload), R);
        }
        if (At(E)) return G(w, v, E, R);
        if (B(E)) return q(w, v, E, R);
        Yn(w, E);
      }
      return typeof E == "string" && E !== "" || typeof E == "number" ? (E = "" + E, v !== null && v.tag === 6 ? (a(w, v.sibling), v = i(v, E), v.return = w, w = v) : (a(w, v), v = $r(E, w.mode, R), v.return = w, w = v), d(w)) : a(w, v);
    }
    return N0;
  }
  var J1 = t6(!0), n6 = t6(!1), Xn = n1(null), Jn = null, et = null, K2 = null;
  function Q2() {
    K2 = et = Jn = null;
  }
  function G2(e) {
    var t = Xn.current;
    V0(Xn), e._currentValue = t;
  }
  function q2(e, t, a) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === a) break;
      e = e.return;
    }
  }
  function tt(e, t) {
    Jn = e, K2 = et = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (ae = !0), e.firstContext = null);
  }
  function ge(e) {
    var t = e._currentValue;
    if (K2 !== e) if (e = { context: e, memoizedValue: t, next: null }, et === null) {
      if (Jn === null) throw Error(c(308));
      et = e, Jn.dependencies = { lanes: 0, firstContext: e };
    } else et = et.next = e;
    return t;
  }
  var E1 = null;
  function Y2(e) {
    E1 === null ? E1 = [e] : E1.push(e);
  }
  function a6(e, t, a, r) {
    var i = t.interleaved;
    return i === null ? (a.next = a, Y2(t)) : (a.next = i.next, i.next = a), t.interleaved = a, Oe(e, r);
  }
  function Oe(e, t) {
    e.lanes |= t;
    var a = e.alternate;
    for (a !== null && (a.lanes |= t), a = e, e = e.return; e !== null; ) e.childLanes |= t, a = e.alternate, a !== null && (a.childLanes |= t), a = e, e = e.return;
    return a.tag === 3 ? a.stateNode : null;
  }
  var l1 = !1;
  function X2(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function r6(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function De(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function i1(e, t, a) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (c0 & 2) !== 0) {
      var i = r.pending;
      return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, Oe(e, a);
    }
    return i = r.interleaved, i === null ? (t.next = t, Y2(r)) : (t.next = i.next, i.next = t), r.interleaved = t, Oe(e, a);
  }
  function ea(e, t, a) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (a & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, a |= r, t.lanes = a, m2(e, a);
    }
  }
  function l6(e, t) {
    var a = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, a === r)) {
      var i = null, s = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var d = { eventTime: a.eventTime, lane: a.lane, tag: a.tag, payload: a.payload, callback: a.callback, next: null };
          s === null ? i = s = d : s = s.next = d, a = a.next;
        } while (a !== null);
        s === null ? i = s = t : s = s.next = t;
      } else i = s = t;
      a = { baseState: r.baseState, firstBaseUpdate: i, lastBaseUpdate: s, shared: r.shared, effects: r.effects }, e.updateQueue = a;
      return;
    }
    e = a.lastBaseUpdate, e === null ? a.firstBaseUpdate = t : e.next = t, a.lastBaseUpdate = t;
  }
  function ta(e, t, a, r) {
    var i = e.updateQueue;
    l1 = !1;
    var s = i.firstBaseUpdate, d = i.lastBaseUpdate, h = i.shared.pending;
    if (h !== null) {
      i.shared.pending = null;
      var g = h, H = g.next;
      g.next = null, d === null ? s = H : d.next = H, d = g;
      var S = e.alternate;
      S !== null && (S = S.updateQueue, h = S.lastBaseUpdate, h !== d && (h === null ? S.firstBaseUpdate = H : h.next = H, S.lastBaseUpdate = g));
    }
    if (s !== null) {
      var F = i.baseState;
      d = 0, S = H = g = null, h = s;
      do {
        var j = h.lane, U = h.eventTime;
        if ((r & j) === j) {
          S !== null && (S = S.next = {
            eventTime: U,
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          });
          e: {
            var G = e, q = h;
            switch (j = t, U = a, q.tag) {
              case 1:
                if (G = q.payload, typeof G == "function") {
                  F = G.call(U, F, j);
                  break e;
                }
                F = G;
                break e;
              case 3:
                G.flags = G.flags & -65537 | 128;
              case 0:
                if (G = q.payload, j = typeof G == "function" ? G.call(U, F, j) : G, j == null) break e;
                F = I({}, F, j);
                break e;
              case 2:
                l1 = !0;
            }
          }
          h.callback !== null && h.lane !== 0 && (e.flags |= 64, j = i.effects, j === null ? i.effects = [h] : j.push(h));
        } else U = { eventTime: U, lane: j, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, S === null ? (H = S = U, g = F) : S = S.next = U, d |= j;
        if (h = h.next, h === null) {
          if (h = i.shared.pending, h === null) break;
          j = h, h = j.next, j.next = null, i.lastBaseUpdate = j, i.shared.pending = null;
        }
      } while (!0);
      if (S === null && (g = F), i.baseState = g, i.firstBaseUpdate = H, i.lastBaseUpdate = S, t = i.shared.interleaved, t !== null) {
        i = t;
        do
          d |= i.lane, i = i.next;
        while (i !== t);
      } else s === null && (i.shared.lanes = 0);
      V1 |= d, e.lanes = d, e.memoizedState = F;
    }
  }
  function i6(e, t, a) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], i = r.callback;
      if (i !== null) {
        if (r.callback = null, r = a, typeof i != "function") throw Error(c(191, i));
        i.call(r);
      }
    }
  }
  var Bt = {}, Se = n1(Bt), Ut = n1(Bt), Wt = n1(Bt);
  function H1(e) {
    if (e === Bt) throw Error(c(174));
    return e;
  }
  function J2(e, t) {
    switch (H0(Wt, t), H0(Ut, e), H0(Se, Bt), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : e2(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = e2(t, e);
    }
    V0(Se), H0(Se, t);
  }
  function nt() {
    V0(Se), V0(Ut), V0(Wt);
  }
  function o6(e) {
    H1(Wt.current);
    var t = H1(Se.current), a = e2(t, e.type);
    t !== a && (H0(Ut, e), H0(Se, a));
  }
  function er(e) {
    Ut.current === e && (V0(Se), V0(Ut));
  }
  var _0 = n1(0);
  function na(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var a = t.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || a.data === "$?" || a.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var tr = [];
  function nr() {
    for (var e = 0; e < tr.length; e++) tr[e]._workInProgressVersionPrimary = null;
    tr.length = 0;
  }
  var aa = d0.ReactCurrentDispatcher, ar = d0.ReactCurrentBatchConfig, M1 = 0, L0 = null, z0 = null, P0 = null, ra = !1, Kt = !1, Qt = 0, Fc = 0;
  function G0() {
    throw Error(c(321));
  }
  function rr(e, t) {
    if (t === null) return !1;
    for (var a = 0; a < t.length && a < e.length; a++) if (!Ee(e[a], t[a])) return !1;
    return !0;
  }
  function lr(e, t, a, r, i, s) {
    if (M1 = s, L0 = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, aa.current = e === null || e.memoizedState === null ? Rc : Tc, e = a(r, i), Kt) {
      s = 0;
      do {
        if (Kt = !1, Qt = 0, 25 <= s) throw Error(c(301));
        s += 1, P0 = z0 = null, t.updateQueue = null, aa.current = Pc, e = a(r, i);
      } while (Kt);
    }
    if (aa.current = oa, t = z0 !== null && z0.next !== null, M1 = 0, P0 = z0 = L0 = null, ra = !1, t) throw Error(c(300));
    return e;
  }
  function ir() {
    var e = Qt !== 0;
    return Qt = 0, e;
  }
  function Ne() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return P0 === null ? L0.memoizedState = P0 = e : P0 = P0.next = e, P0;
  }
  function ve() {
    if (z0 === null) {
      var e = L0.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = z0.next;
    var t = P0 === null ? L0.memoizedState : P0.next;
    if (t !== null) P0 = t, z0 = e;
    else {
      if (e === null) throw Error(c(310));
      z0 = e, e = { memoizedState: z0.memoizedState, baseState: z0.baseState, baseQueue: z0.baseQueue, queue: z0.queue, next: null }, P0 === null ? L0.memoizedState = P0 = e : P0 = P0.next = e;
    }
    return P0;
  }
  function Gt(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function or(e) {
    var t = ve(), a = t.queue;
    if (a === null) throw Error(c(311));
    a.lastRenderedReducer = e;
    var r = z0, i = r.baseQueue, s = a.pending;
    if (s !== null) {
      if (i !== null) {
        var d = i.next;
        i.next = s.next, s.next = d;
      }
      r.baseQueue = i = s, a.pending = null;
    }
    if (i !== null) {
      s = i.next, r = r.baseState;
      var h = d = null, g = null, H = s;
      do {
        var S = H.lane;
        if ((M1 & S) === S) g !== null && (g = g.next = { lane: 0, action: H.action, hasEagerState: H.hasEagerState, eagerState: H.eagerState, next: null }), r = H.hasEagerState ? H.eagerState : e(r, H.action);
        else {
          var F = {
            lane: S,
            action: H.action,
            hasEagerState: H.hasEagerState,
            eagerState: H.eagerState,
            next: null
          };
          g === null ? (h = g = F, d = r) : g = g.next = F, L0.lanes |= S, V1 |= S;
        }
        H = H.next;
      } while (H !== null && H !== s);
      g === null ? d = r : g.next = h, Ee(r, t.memoizedState) || (ae = !0), t.memoizedState = r, t.baseState = d, t.baseQueue = g, a.lastRenderedState = r;
    }
    if (e = a.interleaved, e !== null) {
      i = e;
      do
        s = i.lane, L0.lanes |= s, V1 |= s, i = i.next;
      while (i !== e);
    } else i === null && (a.lanes = 0);
    return [t.memoizedState, a.dispatch];
  }
  function sr(e) {
    var t = ve(), a = t.queue;
    if (a === null) throw Error(c(311));
    a.lastRenderedReducer = e;
    var r = a.dispatch, i = a.pending, s = t.memoizedState;
    if (i !== null) {
      a.pending = null;
      var d = i = i.next;
      do
        s = e(s, d.action), d = d.next;
      while (d !== i);
      Ee(s, t.memoizedState) || (ae = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), a.lastRenderedState = s;
    }
    return [s, r];
  }
  function s6() {
  }
  function c6(e, t) {
    var a = L0, r = ve(), i = t(), s = !Ee(r.memoizedState, i);
    if (s && (r.memoizedState = i, ae = !0), r = r.queue, cr(m6.bind(null, a, r, e), [e]), r.getSnapshot !== t || s || P0 !== null && P0.memoizedState.tag & 1) {
      if (a.flags |= 2048, qt(9, d6.bind(null, a, r, i, t), void 0, null), I0 === null) throw Error(c(349));
      (M1 & 30) !== 0 || u6(a, t, i);
    }
    return i;
  }
  function u6(e, t, a) {
    e.flags |= 16384, e = { getSnapshot: t, value: a }, t = L0.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, L0.updateQueue = t, t.stores = [e]) : (a = t.stores, a === null ? t.stores = [e] : a.push(e));
  }
  function d6(e, t, a, r) {
    t.value = a, t.getSnapshot = r, p6(t) && f6(e);
  }
  function m6(e, t, a) {
    return a(function() {
      p6(t) && f6(e);
    });
  }
  function p6(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var a = t();
      return !Ee(e, a);
    } catch {
      return !0;
    }
  }
  function f6(e) {
    var t = Oe(e, 1);
    t !== null && be(t, e, 1, -1);
  }
  function h6(e) {
    var t = Ne();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Gt, lastRenderedState: e }, t.queue = e, e = e.dispatch = $c.bind(null, L0, e), [t.memoizedState, e];
  }
  function qt(e, t, a, r) {
    return e = { tag: e, create: t, destroy: a, deps: r, next: null }, t = L0.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, L0.updateQueue = t, t.lastEffect = e.next = e) : (a = t.lastEffect, a === null ? t.lastEffect = e.next = e : (r = a.next, a.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function g6() {
    return ve().memoizedState;
  }
  function la(e, t, a, r) {
    var i = Ne();
    L0.flags |= e, i.memoizedState = qt(1 | t, a, void 0, r === void 0 ? null : r);
  }
  function ia(e, t, a, r) {
    var i = ve();
    r = r === void 0 ? null : r;
    var s = void 0;
    if (z0 !== null) {
      var d = z0.memoizedState;
      if (s = d.destroy, r !== null && rr(r, d.deps)) {
        i.memoizedState = qt(t, a, s, r);
        return;
      }
    }
    L0.flags |= e, i.memoizedState = qt(1 | t, a, s, r);
  }
  function v6(e, t) {
    return la(8390656, 8, e, t);
  }
  function cr(e, t) {
    return ia(2048, 8, e, t);
  }
  function A6(e, t) {
    return ia(4, 2, e, t);
  }
  function x6(e, t) {
    return ia(4, 4, e, t);
  }
  function Z6(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function y6(e, t, a) {
    return a = a != null ? a.concat([e]) : null, ia(4, 4, Z6.bind(null, t, e), a);
  }
  function ur() {
  }
  function w6(e, t) {
    var a = ve();
    t = t === void 0 ? null : t;
    var r = a.memoizedState;
    return r !== null && t !== null && rr(t, r[1]) ? r[0] : (a.memoizedState = [e, t], e);
  }
  function E6(e, t) {
    var a = ve();
    t = t === void 0 ? null : t;
    var r = a.memoizedState;
    return r !== null && t !== null && rr(t, r[1]) ? r[0] : (e = e(), a.memoizedState = [e, t], e);
  }
  function H6(e, t, a) {
    return (M1 & 21) === 0 ? (e.baseState && (e.baseState = !1, ae = !0), e.memoizedState = a) : (Ee(a, t) || (a = e8(), L0.lanes |= a, V1 |= a, e.baseState = !0), t);
  }
  function Cc(e, t) {
    var a = Z0;
    Z0 = a !== 0 && 4 > a ? a : 4, e(!0);
    var r = ar.transition;
    ar.transition = {};
    try {
      e(!1), t();
    } finally {
      Z0 = a, ar.transition = r;
    }
  }
  function M6() {
    return ve().memoizedState;
  }
  function zc(e, t, a) {
    var r = u1(e);
    if (a = { lane: r, action: a, hasEagerState: !1, eagerState: null, next: null }, V6(e)) k6(t, a);
    else if (a = a6(e, t, a, r), a !== null) {
      var i = J0();
      be(a, e, r, i), b6(a, t, r);
    }
  }
  function $c(e, t, a) {
    var r = u1(e), i = { lane: r, action: a, hasEagerState: !1, eagerState: null, next: null };
    if (V6(e)) k6(t, i);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null)) try {
        var d = t.lastRenderedState, h = s(d, a);
        if (i.hasEagerState = !0, i.eagerState = h, Ee(h, d)) {
          var g = t.interleaved;
          g === null ? (i.next = i, Y2(t)) : (i.next = g.next, g.next = i), t.interleaved = i;
          return;
        }
      } catch {
      } finally {
      }
      a = a6(e, t, i, r), a !== null && (i = J0(), be(a, e, r, i), b6(a, t, r));
    }
  }
  function V6(e) {
    var t = e.alternate;
    return e === L0 || t !== null && t === L0;
  }
  function k6(e, t) {
    Kt = ra = !0;
    var a = e.pending;
    a === null ? t.next = t : (t.next = a.next, a.next = t), e.pending = t;
  }
  function b6(e, t, a) {
    if ((a & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, a |= r, t.lanes = a, m2(e, a);
    }
  }
  var oa = { readContext: ge, useCallback: G0, useContext: G0, useEffect: G0, useImperativeHandle: G0, useInsertionEffect: G0, useLayoutEffect: G0, useMemo: G0, useReducer: G0, useRef: G0, useState: G0, useDebugValue: G0, useDeferredValue: G0, useTransition: G0, useMutableSource: G0, useSyncExternalStore: G0, useId: G0, unstable_isNewReconciler: !1 }, Rc = { readContext: ge, useCallback: function(e, t) {
    return Ne().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: ge, useEffect: v6, useImperativeHandle: function(e, t, a) {
    return a = a != null ? a.concat([e]) : null, la(
      4194308,
      4,
      Z6.bind(null, t, e),
      a
    );
  }, useLayoutEffect: function(e, t) {
    return la(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return la(4, 2, e, t);
  }, useMemo: function(e, t) {
    var a = Ne();
    return t = t === void 0 ? null : t, e = e(), a.memoizedState = [e, t], e;
  }, useReducer: function(e, t, a) {
    var r = Ne();
    return t = a !== void 0 ? a(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = zc.bind(null, L0, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Ne();
    return e = { current: e }, t.memoizedState = e;
  }, useState: h6, useDebugValue: ur, useDeferredValue: function(e) {
    return Ne().memoizedState = e;
  }, useTransition: function() {
    var e = h6(!1), t = e[0];
    return e = Cc.bind(null, e[1]), Ne().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, a) {
    var r = L0, i = Ne();
    if (b0) {
      if (a === void 0) throw Error(c(407));
      a = a();
    } else {
      if (a = t(), I0 === null) throw Error(c(349));
      (M1 & 30) !== 0 || u6(r, t, a);
    }
    i.memoizedState = a;
    var s = { value: a, getSnapshot: t };
    return i.queue = s, v6(m6.bind(
      null,
      r,
      s,
      e
    ), [e]), r.flags |= 2048, qt(9, d6.bind(null, r, s, a, t), void 0, null), a;
  }, useId: function() {
    var e = Ne(), t = I0.identifierPrefix;
    if (b0) {
      var a = Ie, r = Pe;
      a = (r & ~(1 << 32 - we(r) - 1)).toString(32) + a, t = ":" + t + "R" + a, a = Qt++, 0 < a && (t += "H" + a.toString(32)), t += ":";
    } else a = Fc++, t = ":" + t + "r" + a.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Tc = {
    readContext: ge,
    useCallback: w6,
    useContext: ge,
    useEffect: cr,
    useImperativeHandle: y6,
    useInsertionEffect: A6,
    useLayoutEffect: x6,
    useMemo: E6,
    useReducer: or,
    useRef: g6,
    useState: function() {
      return or(Gt);
    },
    useDebugValue: ur,
    useDeferredValue: function(e) {
      var t = ve();
      return H6(t, z0.memoizedState, e);
    },
    useTransition: function() {
      var e = or(Gt)[0], t = ve().memoizedState;
      return [e, t];
    },
    useMutableSource: s6,
    useSyncExternalStore: c6,
    useId: M6,
    unstable_isNewReconciler: !1
  }, Pc = { readContext: ge, useCallback: w6, useContext: ge, useEffect: cr, useImperativeHandle: y6, useInsertionEffect: A6, useLayoutEffect: x6, useMemo: E6, useReducer: sr, useRef: g6, useState: function() {
    return sr(Gt);
  }, useDebugValue: ur, useDeferredValue: function(e) {
    var t = ve();
    return z0 === null ? t.memoizedState = e : H6(t, z0.memoizedState, e);
  }, useTransition: function() {
    var e = sr(Gt)[0], t = ve().memoizedState;
    return [e, t];
  }, useMutableSource: s6, useSyncExternalStore: c6, useId: M6, unstable_isNewReconciler: !1 };
  function Me(e, t) {
    if (e && e.defaultProps) {
      t = I({}, t), e = e.defaultProps;
      for (var a in e) t[a] === void 0 && (t[a] = e[a]);
      return t;
    }
    return t;
  }
  function dr(e, t, a, r) {
    t = e.memoizedState, a = a(r, t), a = a == null ? t : I({}, t, a), e.memoizedState = a, e.lanes === 0 && (e.updateQueue.baseState = a);
  }
  var sa = { isMounted: function(e) {
    return (e = e._reactInternals) ? A1(e) === e : !1;
  }, enqueueSetState: function(e, t, a) {
    e = e._reactInternals;
    var r = J0(), i = u1(e), s = De(r, i);
    s.payload = t, a != null && (s.callback = a), t = i1(e, s, i), t !== null && (be(t, e, i, r), ea(t, e, i));
  }, enqueueReplaceState: function(e, t, a) {
    e = e._reactInternals;
    var r = J0(), i = u1(e), s = De(r, i);
    s.tag = 1, s.payload = t, a != null && (s.callback = a), t = i1(e, s, i), t !== null && (be(t, e, i, r), ea(t, e, i));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var a = J0(), r = u1(e), i = De(a, r);
    i.tag = 2, t != null && (i.callback = t), t = i1(e, i, r), t !== null && (be(t, e, r, a), ea(t, e, r));
  } };
  function _6(e, t, a, r, i, s, d) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, d) : t.prototype && t.prototype.isPureReactComponent ? !zt(a, r) || !zt(i, s) : !0;
  }
  function L6(e, t, a) {
    var r = !1, i = a1, s = t.contextType;
    return typeof s == "object" && s !== null ? s = ge(s) : (i = ne(t) ? Z1 : Q0.current, r = t.contextTypes, s = (r = r != null) ? G1(e, i) : a1), t = new t(a, s), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = sa, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = s), t;
  }
  function j6(e, t, a, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, r), t.state !== e && sa.enqueueReplaceState(t, t.state, null);
  }
  function mr(e, t, a, r) {
    var i = e.stateNode;
    i.props = a, i.state = e.memoizedState, i.refs = {}, X2(e);
    var s = t.contextType;
    typeof s == "object" && s !== null ? i.context = ge(s) : (s = ne(t) ? Z1 : Q0.current, i.context = G1(e, s)), i.state = e.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (dr(e, t, s, a), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && sa.enqueueReplaceState(i, i.state, null), ta(e, a, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function at(e, t) {
    try {
      var a = "", r = t;
      do
        a += p0(r), r = r.return;
      while (r);
      var i = a;
    } catch (s) {
      i = `
Error generating stack: ` + s.message + `
` + s.stack;
    }
    return { value: e, source: t, stack: i, digest: null };
  }
  function pr(e, t, a) {
    return { value: e, source: null, stack: a ?? null, digest: t ?? null };
  }
  function fr(e, t) {
    try {
      console.error(t.value);
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  var Ic = typeof WeakMap == "function" ? WeakMap : Map;
  function S6(e, t, a) {
    a = De(-1, a), a.tag = 3, a.payload = { element: null };
    var r = t.value;
    return a.callback = function() {
      ha || (ha = !0, _r = r), fr(e, t);
    }, a;
  }
  function N6(e, t, a) {
    a = De(-1, a), a.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var i = t.value;
      a.payload = function() {
        return r(i);
      }, a.callback = function() {
        fr(e, t);
      };
    }
    var s = e.stateNode;
    return s !== null && typeof s.componentDidCatch == "function" && (a.callback = function() {
      fr(e, t), typeof r != "function" && (s1 === null ? s1 = /* @__PURE__ */ new Set([this]) : s1.add(this));
      var d = t.stack;
      this.componentDidCatch(t.value, { componentStack: d !== null ? d : "" });
    }), a;
  }
  function F6(e, t, a) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Ic();
      var i = /* @__PURE__ */ new Set();
      r.set(t, i);
    } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
    i.has(a) || (i.add(a), e = tu.bind(null, e, t, a), t.then(e, e));
  }
  function C6(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function z6(e, t, a, r, i) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, a.flags |= 131072, a.flags &= -52805, a.tag === 1 && (a.alternate === null ? a.tag = 17 : (t = De(-1, 1), t.tag = 2, i1(a, t, 1))), a.lanes |= 1), e) : (e.flags |= 65536, e.lanes = i, e);
  }
  var Oc = d0.ReactCurrentOwner, ae = !1;
  function X0(e, t, a, r) {
    t.child = e === null ? n6(t, null, a, r) : J1(t, e.child, a, r);
  }
  function $6(e, t, a, r, i) {
    a = a.render;
    var s = t.ref;
    return tt(t, i), r = lr(e, t, a, r, s, i), a = ir(), e !== null && !ae ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Be(e, t, i)) : (b0 && a && O2(t), t.flags |= 1, X0(e, t, r, i), t.child);
  }
  function R6(e, t, a, r, i) {
    if (e === null) {
      var s = a.type;
      return typeof s == "function" && !zr(s) && s.defaultProps === void 0 && a.compare === null && a.defaultProps === void 0 ? (t.tag = 15, t.type = s, T6(e, t, s, r, i)) : (e = ya(a.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, (e.lanes & i) === 0) {
      var d = s.memoizedProps;
      if (a = a.compare, a = a !== null ? a : zt, a(d, r) && e.ref === t.ref) return Be(e, t, i);
    }
    return t.flags |= 1, e = m1(s, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function T6(e, t, a, r, i) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (zt(s, r) && e.ref === t.ref) if (ae = !1, t.pendingProps = r = s, (e.lanes & i) !== 0) (e.flags & 131072) !== 0 && (ae = !0);
      else return t.lanes = e.lanes, Be(e, t, i);
    }
    return hr(e, t, a, r, i);
  }
  function P6(e, t, a) {
    var r = t.pendingProps, i = r.children, s = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, H0(lt, de), de |= a;
    else {
      if ((a & 1073741824) === 0) return e = s !== null ? s.baseLanes | a : a, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, H0(lt, de), de |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = s !== null ? s.baseLanes : a, H0(lt, de), de |= r;
    }
    else s !== null ? (r = s.baseLanes | a, t.memoizedState = null) : r = a, H0(lt, de), de |= r;
    return X0(e, t, i, a), t.child;
  }
  function I6(e, t) {
    var a = t.ref;
    (e === null && a !== null || e !== null && e.ref !== a) && (t.flags |= 512, t.flags |= 2097152);
  }
  function hr(e, t, a, r, i) {
    var s = ne(a) ? Z1 : Q0.current;
    return s = G1(t, s), tt(t, i), a = lr(e, t, a, r, s, i), r = ir(), e !== null && !ae ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, Be(e, t, i)) : (b0 && r && O2(t), t.flags |= 1, X0(e, t, a, i), t.child);
  }
  function O6(e, t, a, r, i) {
    if (ne(a)) {
      var s = !0;
      Wn(t);
    } else s = !1;
    if (tt(t, i), t.stateNode === null) ua(e, t), L6(t, a, r), mr(t, a, r, i), r = !0;
    else if (e === null) {
      var d = t.stateNode, h = t.memoizedProps;
      d.props = h;
      var g = d.context, H = a.contextType;
      typeof H == "object" && H !== null ? H = ge(H) : (H = ne(a) ? Z1 : Q0.current, H = G1(t, H));
      var S = a.getDerivedStateFromProps, F = typeof S == "function" || typeof d.getSnapshotBeforeUpdate == "function";
      F || typeof d.UNSAFE_componentWillReceiveProps != "function" && typeof d.componentWillReceiveProps != "function" || (h !== r || g !== H) && j6(t, d, r, H), l1 = !1;
      var j = t.memoizedState;
      d.state = j, ta(t, r, d, i), g = t.memoizedState, h !== r || j !== g || te.current || l1 ? (typeof S == "function" && (dr(t, a, S, r), g = t.memoizedState), (h = l1 || _6(t, a, h, r, j, g, H)) ? (F || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount()), typeof d.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof d.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = g), d.props = r, d.state = g, d.context = H, r = h) : (typeof d.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      d = t.stateNode, r6(e, t), h = t.memoizedProps, H = t.type === t.elementType ? h : Me(t.type, h), d.props = H, F = t.pendingProps, j = d.context, g = a.contextType, typeof g == "object" && g !== null ? g = ge(g) : (g = ne(a) ? Z1 : Q0.current, g = G1(t, g));
      var U = a.getDerivedStateFromProps;
      (S = typeof U == "function" || typeof d.getSnapshotBeforeUpdate == "function") || typeof d.UNSAFE_componentWillReceiveProps != "function" && typeof d.componentWillReceiveProps != "function" || (h !== F || j !== g) && j6(t, d, r, g), l1 = !1, j = t.memoizedState, d.state = j, ta(t, r, d, i);
      var G = t.memoizedState;
      h !== F || j !== G || te.current || l1 ? (typeof U == "function" && (dr(t, a, U, r), G = t.memoizedState), (H = l1 || _6(t, a, H, r, j, G, g) || !1) ? (S || typeof d.UNSAFE_componentWillUpdate != "function" && typeof d.componentWillUpdate != "function" || (typeof d.componentWillUpdate == "function" && d.componentWillUpdate(r, G, g), typeof d.UNSAFE_componentWillUpdate == "function" && d.UNSAFE_componentWillUpdate(r, G, g)), typeof d.componentDidUpdate == "function" && (t.flags |= 4), typeof d.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof d.componentDidUpdate != "function" || h === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof d.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = G), d.props = r, d.state = G, d.context = g, r = H) : (typeof d.componentDidUpdate != "function" || h === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof d.getSnapshotBeforeUpdate != "function" || h === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return gr(e, t, a, r, s, i);
  }
  function gr(e, t, a, r, i, s) {
    I6(e, t);
    var d = (t.flags & 128) !== 0;
    if (!r && !d) return i && K8(t, a, !1), Be(e, t, s);
    r = t.stateNode, Oc.current = t;
    var h = d && typeof a.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && d ? (t.child = J1(t, e.child, null, s), t.child = J1(t, null, h, s)) : X0(e, t, h, s), t.memoizedState = r.state, i && K8(t, a, !0), t.child;
  }
  function D6(e) {
    var t = e.stateNode;
    t.pendingContext ? U8(e, t.pendingContext, t.pendingContext !== t.context) : t.context && U8(e, t.context, !1), J2(e, t.containerInfo);
  }
  function B6(e, t, a, r, i) {
    return X1(), W2(i), t.flags |= 256, X0(e, t, a, r), t.child;
  }
  var vr = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Ar(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function U6(e, t, a) {
    var r = t.pendingProps, i = _0.current, s = !1, d = (t.flags & 128) !== 0, h;
    if ((h = d) || (h = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0), h ? (s = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), H0(_0, i & 1), e === null)
      return U2(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (d = r.children, e = r.fallback, s ? (r = t.mode, s = t.child, d = { mode: "hidden", children: d }, (r & 1) === 0 && s !== null ? (s.childLanes = 0, s.pendingProps = d) : s = wa(d, r, 0, null), e = L1(e, r, a, null), s.return = t, e.return = t, s.sibling = e, t.child = s, t.child.memoizedState = Ar(a), t.memoizedState = vr, e) : xr(t, d));
    if (i = e.memoizedState, i !== null && (h = i.dehydrated, h !== null)) return Dc(e, t, d, r, h, i, a);
    if (s) {
      s = r.fallback, d = t.mode, i = e.child, h = i.sibling;
      var g = { mode: "hidden", children: r.children };
      return (d & 1) === 0 && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = g, t.deletions = null) : (r = m1(i, g), r.subtreeFlags = i.subtreeFlags & 14680064), h !== null ? s = m1(h, s) : (s = L1(s, d, a, null), s.flags |= 2), s.return = t, r.return = t, r.sibling = s, t.child = r, r = s, s = t.child, d = e.child.memoizedState, d = d === null ? Ar(a) : { baseLanes: d.baseLanes | a, cachePool: null, transitions: d.transitions }, s.memoizedState = d, s.childLanes = e.childLanes & ~a, t.memoizedState = vr, r;
    }
    return s = e.child, e = s.sibling, r = m1(s, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = a), r.return = t, r.sibling = null, e !== null && (a = t.deletions, a === null ? (t.deletions = [e], t.flags |= 16) : a.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function xr(e, t) {
    return t = wa({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function ca(e, t, a, r) {
    return r !== null && W2(r), J1(t, e.child, null, a), e = xr(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Dc(e, t, a, r, i, s, d) {
    if (a)
      return t.flags & 256 ? (t.flags &= -257, r = pr(Error(c(422))), ca(e, t, d, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (s = r.fallback, i = t.mode, r = wa({ mode: "visible", children: r.children }, i, 0, null), s = L1(s, i, d, null), s.flags |= 2, r.return = t, s.return = t, r.sibling = s, t.child = r, (t.mode & 1) !== 0 && J1(t, e.child, null, d), t.child.memoizedState = Ar(d), t.memoizedState = vr, s);
    if ((t.mode & 1) === 0) return ca(e, t, d, null);
    if (i.data === "$!") {
      if (r = i.nextSibling && i.nextSibling.dataset, r) var h = r.dgst;
      return r = h, s = Error(c(419)), r = pr(s, r, void 0), ca(e, t, d, r);
    }
    if (h = (d & e.childLanes) !== 0, ae || h) {
      if (r = I0, r !== null) {
        switch (d & -d) {
          case 4:
            i = 2;
            break;
          case 16:
            i = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            i = 32;
            break;
          case 536870912:
            i = 268435456;
            break;
          default:
            i = 0;
        }
        i = (i & (r.suspendedLanes | d)) !== 0 ? 0 : i, i !== 0 && i !== s.retryLane && (s.retryLane = i, Oe(e, i), be(r, e, i, -1));
      }
      return Cr(), r = pr(Error(c(421))), ca(e, t, d, r);
    }
    return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = nu.bind(null, e), i._reactRetry = t, null) : (e = s.treeContext, ue = t1(i.nextSibling), ce = t, b0 = !0, He = null, e !== null && (fe[he++] = Pe, fe[he++] = Ie, fe[he++] = y1, Pe = e.id, Ie = e.overflow, y1 = t), t = xr(t, r.children), t.flags |= 4096, t);
  }
  function W6(e, t, a) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), q2(e.return, t, a);
  }
  function Zr(e, t, a, r, i) {
    var s = e.memoizedState;
    s === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: a, tailMode: i } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = r, s.tail = a, s.tailMode = i);
  }
  function K6(e, t, a) {
    var r = t.pendingProps, i = r.revealOrder, s = r.tail;
    if (X0(e, t, r.children, a), r = _0.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && W6(e, a, t);
        else if (e.tag === 19) W6(e, a, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (H0(_0, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (i) {
      case "forwards":
        for (a = t.child, i = null; a !== null; ) e = a.alternate, e !== null && na(e) === null && (i = a), a = a.sibling;
        a = i, a === null ? (i = t.child, t.child = null) : (i = a.sibling, a.sibling = null), Zr(t, !1, i, a, s);
        break;
      case "backwards":
        for (a = null, i = t.child, t.child = null; i !== null; ) {
          if (e = i.alternate, e !== null && na(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling, i.sibling = a, a = i, i = e;
        }
        Zr(t, !0, a, null, s);
        break;
      case "together":
        Zr(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function ua(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Be(e, t, a) {
    if (e !== null && (t.dependencies = e.dependencies), V1 |= t.lanes, (a & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(c(153));
    if (t.child !== null) {
      for (e = t.child, a = m1(e, e.pendingProps), t.child = a, a.return = t; e.sibling !== null; ) e = e.sibling, a = a.sibling = m1(e, e.pendingProps), a.return = t;
      a.sibling = null;
    }
    return t.child;
  }
  function Bc(e, t, a) {
    switch (t.tag) {
      case 3:
        D6(t), X1();
        break;
      case 5:
        o6(t);
        break;
      case 1:
        ne(t.type) && Wn(t);
        break;
      case 4:
        J2(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, i = t.memoizedProps.value;
        H0(Xn, r._currentValue), r._currentValue = i;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (H0(_0, _0.current & 1), t.flags |= 128, null) : (a & t.child.childLanes) !== 0 ? U6(e, t, a) : (H0(_0, _0.current & 1), e = Be(e, t, a), e !== null ? e.sibling : null);
        H0(_0, _0.current & 1);
        break;
      case 19:
        if (r = (a & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return K6(e, t, a);
          t.flags |= 128;
        }
        if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), H0(_0, _0.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, P6(e, t, a);
    }
    return Be(e, t, a);
  }
  var Q6, yr, G6, q6;
  Q6 = function(e, t) {
    for (var a = t.child; a !== null; ) {
      if (a.tag === 5 || a.tag === 6) e.appendChild(a.stateNode);
      else if (a.tag !== 4 && a.child !== null) {
        a.child.return = a, a = a.child;
        continue;
      }
      if (a === t) break;
      for (; a.sibling === null; ) {
        if (a.return === null || a.return === t) return;
        a = a.return;
      }
      a.sibling.return = a.return, a = a.sibling;
    }
  }, yr = function() {
  }, G6 = function(e, t, a, r) {
    var i = e.memoizedProps;
    if (i !== r) {
      e = t.stateNode, H1(Se.current);
      var s = null;
      switch (a) {
        case "input":
          i = qa(e, i), r = qa(e, r), s = [];
          break;
        case "select":
          i = I({}, i, { value: void 0 }), r = I({}, r, { value: void 0 }), s = [];
          break;
        case "textarea":
          i = Ja(e, i), r = Ja(e, r), s = [];
          break;
        default:
          typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Dn);
      }
      t2(a, r);
      var d;
      a = null;
      for (H in i) if (!r.hasOwnProperty(H) && i.hasOwnProperty(H) && i[H] != null) if (H === "style") {
        var h = i[H];
        for (d in h) h.hasOwnProperty(d) && (a || (a = {}), a[d] = "");
      } else H !== "dangerouslySetInnerHTML" && H !== "children" && H !== "suppressContentEditableWarning" && H !== "suppressHydrationWarning" && H !== "autoFocus" && (p.hasOwnProperty(H) ? s || (s = []) : (s = s || []).push(H, null));
      for (H in r) {
        var g = r[H];
        if (h = i != null ? i[H] : void 0, r.hasOwnProperty(H) && g !== h && (g != null || h != null)) if (H === "style") if (h) {
          for (d in h) !h.hasOwnProperty(d) || g && g.hasOwnProperty(d) || (a || (a = {}), a[d] = "");
          for (d in g) g.hasOwnProperty(d) && h[d] !== g[d] && (a || (a = {}), a[d] = g[d]);
        } else a || (s || (s = []), s.push(
          H,
          a
        )), a = g;
        else H === "dangerouslySetInnerHTML" ? (g = g ? g.__html : void 0, h = h ? h.__html : void 0, g != null && h !== g && (s = s || []).push(H, g)) : H === "children" ? typeof g != "string" && typeof g != "number" || (s = s || []).push(H, "" + g) : H !== "suppressContentEditableWarning" && H !== "suppressHydrationWarning" && (p.hasOwnProperty(H) ? (g != null && H === "onScroll" && M0("scroll", e), s || h === g || (s = [])) : (s = s || []).push(H, g));
      }
      a && (s = s || []).push("style", a);
      var H = s;
      (t.updateQueue = H) && (t.flags |= 4);
    }
  }, q6 = function(e, t, a, r) {
    a !== r && (t.flags |= 4);
  };
  function Yt(e, t) {
    if (!b0) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var a = null; t !== null; ) t.alternate !== null && (a = t), t = t.sibling;
        a === null ? e.tail = null : a.sibling = null;
        break;
      case "collapsed":
        a = e.tail;
        for (var r = null; a !== null; ) a.alternate !== null && (r = a), a = a.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function q0(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, a = 0, r = 0;
    if (t) for (var i = e.child; i !== null; ) a |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
    else for (i = e.child; i !== null; ) a |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
    return e.subtreeFlags |= r, e.childLanes = a, t;
  }
  function Uc(e, t, a) {
    var r = t.pendingProps;
    switch (D2(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return q0(t), null;
      case 1:
        return ne(t.type) && Un(), q0(t), null;
      case 3:
        return r = t.stateNode, nt(), V0(te), V0(Q0), nr(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (qn(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, He !== null && (Sr(He), He = null))), yr(e, t), q0(t), null;
      case 5:
        er(t);
        var i = H1(Wt.current);
        if (a = t.type, e !== null && t.stateNode != null) G6(e, t, a, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(c(166));
            return q0(t), null;
          }
          if (e = H1(Se.current), qn(t)) {
            r = t.stateNode, a = t.type;
            var s = t.memoizedProps;
            switch (r[je] = t, r[It] = s, e = (t.mode & 1) !== 0, a) {
              case "dialog":
                M0("cancel", r), M0("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                M0("load", r);
                break;
              case "video":
              case "audio":
                for (i = 0; i < Rt.length; i++) M0(Rt[i], r);
                break;
              case "source":
                M0("error", r);
                break;
              case "img":
              case "image":
              case "link":
                M0(
                  "error",
                  r
                ), M0("load", r);
                break;
              case "details":
                M0("toggle", r);
                break;
              case "input":
                Ll(r, s), M0("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!s.multiple }, M0("invalid", r);
                break;
              case "textarea":
                Nl(r, s), M0("invalid", r);
            }
            t2(a, s), i = null;
            for (var d in s) if (s.hasOwnProperty(d)) {
              var h = s[d];
              d === "children" ? typeof h == "string" ? r.textContent !== h && (s.suppressHydrationWarning !== !0 && On(r.textContent, h, e), i = ["children", h]) : typeof h == "number" && r.textContent !== "" + h && (s.suppressHydrationWarning !== !0 && On(
                r.textContent,
                h,
                e
              ), i = ["children", "" + h]) : p.hasOwnProperty(d) && h != null && d === "onScroll" && M0("scroll", r);
            }
            switch (a) {
              case "input":
                xn(r), Sl(r, s, !0);
                break;
              case "textarea":
                xn(r), Cl(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof s.onClick == "function" && (r.onclick = Dn);
            }
            r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            d = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = zl(a)), e === "http://www.w3.org/1999/xhtml" ? a === "script" ? (e = d.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = d.createElement(a, { is: r.is }) : (e = d.createElement(a), a === "select" && (d = e, r.multiple ? d.multiple = !0 : r.size && (d.size = r.size))) : e = d.createElementNS(e, a), e[je] = t, e[It] = r, Q6(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (d = n2(a, r), a) {
                case "dialog":
                  M0("cancel", e), M0("close", e), i = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  M0("load", e), i = r;
                  break;
                case "video":
                case "audio":
                  for (i = 0; i < Rt.length; i++) M0(Rt[i], e);
                  i = r;
                  break;
                case "source":
                  M0("error", e), i = r;
                  break;
                case "img":
                case "image":
                case "link":
                  M0(
                    "error",
                    e
                  ), M0("load", e), i = r;
                  break;
                case "details":
                  M0("toggle", e), i = r;
                  break;
                case "input":
                  Ll(e, r), i = qa(e, r), M0("invalid", e);
                  break;
                case "option":
                  i = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, i = I({}, r, { value: void 0 }), M0("invalid", e);
                  break;
                case "textarea":
                  Nl(e, r), i = Ja(e, r), M0("invalid", e);
                  break;
                default:
                  i = r;
              }
              t2(a, i), h = i;
              for (s in h) if (h.hasOwnProperty(s)) {
                var g = h[s];
                s === "style" ? Tl(e, g) : s === "dangerouslySetInnerHTML" ? (g = g ? g.__html : void 0, g != null && $l(e, g)) : s === "children" ? typeof g == "string" ? (a !== "textarea" || g !== "") && xt(e, g) : typeof g == "number" && xt(e, "" + g) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (p.hasOwnProperty(s) ? g != null && s === "onScroll" && M0("scroll", e) : g != null && n0(e, s, g, d));
              }
              switch (a) {
                case "input":
                  xn(e), Sl(e, r, !1);
                  break;
                case "textarea":
                  xn(e), Cl(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + x0(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, s = r.value, s != null ? $1(e, !!r.multiple, s, !1) : r.defaultValue != null && $1(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof i.onClick == "function" && (e.onclick = Dn);
              }
              switch (a) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return q0(t), null;
      case 6:
        if (e && t.stateNode != null) q6(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(c(166));
          if (a = H1(Wt.current), H1(Se.current), qn(t)) {
            if (r = t.stateNode, a = t.memoizedProps, r[je] = t, (s = r.nodeValue !== a) && (e = ce, e !== null)) switch (e.tag) {
              case 3:
                On(r.nodeValue, a, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && On(r.nodeValue, a, (e.mode & 1) !== 0);
            }
            s && (t.flags |= 4);
          } else r = (a.nodeType === 9 ? a : a.ownerDocument).createTextNode(r), r[je] = t, t.stateNode = r;
        }
        return q0(t), null;
      case 13:
        if (V0(_0), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (b0 && ue !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) J8(), X1(), t.flags |= 98560, s = !1;
          else if (s = qn(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(c(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(c(317));
              s[je] = t;
            } else X1(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            q0(t), s = !1;
          } else He !== null && (Sr(He), He = null), s = !0;
          if (!s) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = a, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (_0.current & 1) !== 0 ? $0 === 0 && ($0 = 3) : Cr())), t.updateQueue !== null && (t.flags |= 4), q0(t), null);
      case 4:
        return nt(), yr(e, t), e === null && Tt(t.stateNode.containerInfo), q0(t), null;
      case 10:
        return G2(t.type._context), q0(t), null;
      case 17:
        return ne(t.type) && Un(), q0(t), null;
      case 19:
        if (V0(_0), s = t.memoizedState, s === null) return q0(t), null;
        if (r = (t.flags & 128) !== 0, d = s.rendering, d === null) if (r) Yt(s, !1);
        else {
          if ($0 !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (d = na(e), d !== null) {
              for (t.flags |= 128, Yt(s, !1), r = d.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = a, a = t.child; a !== null; ) s = a, e = r, s.flags &= 14680066, d = s.alternate, d === null ? (s.childLanes = 0, s.lanes = e, s.child = null, s.subtreeFlags = 0, s.memoizedProps = null, s.memoizedState = null, s.updateQueue = null, s.dependencies = null, s.stateNode = null) : (s.childLanes = d.childLanes, s.lanes = d.lanes, s.child = d.child, s.subtreeFlags = 0, s.deletions = null, s.memoizedProps = d.memoizedProps, s.memoizedState = d.memoizedState, s.updateQueue = d.updateQueue, s.type = d.type, e = d.dependencies, s.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), a = a.sibling;
              return H0(_0, _0.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          s.tail !== null && S0() > it && (t.flags |= 128, r = !0, Yt(s, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = na(d), e !== null) {
            if (t.flags |= 128, r = !0, a = e.updateQueue, a !== null && (t.updateQueue = a, t.flags |= 4), Yt(s, !0), s.tail === null && s.tailMode === "hidden" && !d.alternate && !b0) return q0(t), null;
          } else 2 * S0() - s.renderingStartTime > it && a !== 1073741824 && (t.flags |= 128, r = !0, Yt(s, !1), t.lanes = 4194304);
          s.isBackwards ? (d.sibling = t.child, t.child = d) : (a = s.last, a !== null ? a.sibling = d : t.child = d, s.last = d);
        }
        return s.tail !== null ? (t = s.tail, s.rendering = t, s.tail = t.sibling, s.renderingStartTime = S0(), t.sibling = null, a = _0.current, H0(_0, r ? a & 1 | 2 : a & 1), t) : (q0(t), null);
      case 22:
      case 23:
        return Fr(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (de & 1073741824) !== 0 && (q0(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : q0(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(c(156, t.tag));
  }
  function Wc(e, t) {
    switch (D2(t), t.tag) {
      case 1:
        return ne(t.type) && Un(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return nt(), V0(te), V0(Q0), nr(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return er(t), null;
      case 13:
        if (V0(_0), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(c(340));
          X1();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return V0(_0), null;
      case 4:
        return nt(), null;
      case 10:
        return G2(t.type._context), null;
      case 22:
      case 23:
        return Fr(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var da = !1, Y0 = !1, Kc = typeof WeakSet == "function" ? WeakSet : Set, Q = null;
  function rt(e, t) {
    var a = e.ref;
    if (a !== null) if (typeof a == "function") try {
      a(null);
    } catch (r) {
      j0(e, t, r);
    }
    else a.current = null;
  }
  function wr(e, t, a) {
    try {
      a();
    } catch (r) {
      j0(e, t, r);
    }
  }
  var Y6 = !1;
  function Qc(e, t) {
    if (F2 = jn, e = _8(), V2(e)) {
      if ("selectionStart" in e) var a = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        a = (a = e.ownerDocument) && a.defaultView || window;
        var r = a.getSelection && a.getSelection();
        if (r && r.rangeCount !== 0) {
          a = r.anchorNode;
          var i = r.anchorOffset, s = r.focusNode;
          r = r.focusOffset;
          try {
            a.nodeType, s.nodeType;
          } catch {
            a = null;
            break e;
          }
          var d = 0, h = -1, g = -1, H = 0, S = 0, F = e, j = null;
          t: for (; ; ) {
            for (var U; F !== a || i !== 0 && F.nodeType !== 3 || (h = d + i), F !== s || r !== 0 && F.nodeType !== 3 || (g = d + r), F.nodeType === 3 && (d += F.nodeValue.length), (U = F.firstChild) !== null; )
              j = F, F = U;
            for (; ; ) {
              if (F === e) break t;
              if (j === a && ++H === i && (h = d), j === s && ++S === r && (g = d), (U = F.nextSibling) !== null) break;
              F = j, j = F.parentNode;
            }
            F = U;
          }
          a = h === -1 || g === -1 ? null : { start: h, end: g };
        } else a = null;
      }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (C2 = { focusedElem: e, selectionRange: a }, jn = !1, Q = t; Q !== null; ) if (t = Q, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, Q = e;
    else for (; Q !== null; ) {
      t = Q;
      try {
        var G = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (G !== null) {
              var q = G.memoizedProps, N0 = G.memoizedState, w = t.stateNode, v = w.getSnapshotBeforeUpdate(t.elementType === t.type ? q : Me(t.type, q), N0);
              w.__reactInternalSnapshotBeforeUpdate = v;
            }
            break;
          case 3:
            var E = t.stateNode.containerInfo;
            E.nodeType === 1 ? E.textContent = "" : E.nodeType === 9 && E.documentElement && E.removeChild(E.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(c(163));
        }
      } catch (R) {
        j0(t, t.return, R);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, Q = e;
        break;
      }
      Q = t.return;
    }
    return G = Y6, Y6 = !1, G;
  }
  function Xt(e, t, a) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var i = r = r.next;
      do {
        if ((i.tag & e) === e) {
          var s = i.destroy;
          i.destroy = void 0, s !== void 0 && wr(t, a, s);
        }
        i = i.next;
      } while (i !== r);
    }
  }
  function ma(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var a = t = t.next;
      do {
        if ((a.tag & e) === e) {
          var r = a.create;
          a.destroy = r();
        }
        a = a.next;
      } while (a !== t);
    }
  }
  function Er(e) {
    var t = e.ref;
    if (t !== null) {
      var a = e.stateNode;
      switch (e.tag) {
        case 5:
          e = a;
          break;
        default:
          e = a;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function X6(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, X6(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[je], delete t[It], delete t[T2], delete t[Lc], delete t[jc])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function J6(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function e4(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || J6(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Hr(e, t, a) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? a.nodeType === 8 ? a.parentNode.insertBefore(e, t) : a.insertBefore(e, t) : (a.nodeType === 8 ? (t = a.parentNode, t.insertBefore(e, a)) : (t = a, t.appendChild(e)), a = a._reactRootContainer, a != null || t.onclick !== null || (t.onclick = Dn));
    else if (r !== 4 && (e = e.child, e !== null)) for (Hr(e, t, a), e = e.sibling; e !== null; ) Hr(e, t, a), e = e.sibling;
  }
  function Mr(e, t, a) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? a.insertBefore(e, t) : a.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Mr(e, t, a), e = e.sibling; e !== null; ) Mr(e, t, a), e = e.sibling;
  }
  var B0 = null, Ve = !1;
  function o1(e, t, a) {
    for (a = a.child; a !== null; ) t4(e, t, a), a = a.sibling;
  }
  function t4(e, t, a) {
    if (Le && typeof Le.onCommitFiberUnmount == "function") try {
      Le.onCommitFiberUnmount(Mn, a);
    } catch {
    }
    switch (a.tag) {
      case 5:
        Y0 || rt(a, t);
      case 6:
        var r = B0, i = Ve;
        B0 = null, o1(e, t, a), B0 = r, Ve = i, B0 !== null && (Ve ? (e = B0, a = a.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(a) : e.removeChild(a)) : B0.removeChild(a.stateNode));
        break;
      case 18:
        B0 !== null && (Ve ? (e = B0, a = a.stateNode, e.nodeType === 8 ? R2(e.parentNode, a) : e.nodeType === 1 && R2(e, a), Lt(e)) : R2(B0, a.stateNode));
        break;
      case 4:
        r = B0, i = Ve, B0 = a.stateNode.containerInfo, Ve = !0, o1(e, t, a), B0 = r, Ve = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Y0 && (r = a.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          i = r = r.next;
          do {
            var s = i, d = s.destroy;
            s = s.tag, d !== void 0 && ((s & 2) !== 0 || (s & 4) !== 0) && wr(a, t, d), i = i.next;
          } while (i !== r);
        }
        o1(e, t, a);
        break;
      case 1:
        if (!Y0 && (rt(a, t), r = a.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = a.memoizedProps, r.state = a.memoizedState, r.componentWillUnmount();
        } catch (h) {
          j0(a, t, h);
        }
        o1(e, t, a);
        break;
      case 21:
        o1(e, t, a);
        break;
      case 22:
        a.mode & 1 ? (Y0 = (r = Y0) || a.memoizedState !== null, o1(e, t, a), Y0 = r) : o1(e, t, a);
        break;
      default:
        o1(e, t, a);
    }
  }
  function n4(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var a = e.stateNode;
      a === null && (a = e.stateNode = new Kc()), t.forEach(function(r) {
        var i = au.bind(null, e, r);
        a.has(r) || (a.add(r), r.then(i, i));
      });
    }
  }
  function ke(e, t) {
    var a = t.deletions;
    if (a !== null) for (var r = 0; r < a.length; r++) {
      var i = a[r];
      try {
        var s = e, d = t, h = d;
        e: for (; h !== null; ) {
          switch (h.tag) {
            case 5:
              B0 = h.stateNode, Ve = !1;
              break e;
            case 3:
              B0 = h.stateNode.containerInfo, Ve = !0;
              break e;
            case 4:
              B0 = h.stateNode.containerInfo, Ve = !0;
              break e;
          }
          h = h.return;
        }
        if (B0 === null) throw Error(c(160));
        t4(s, d, i), B0 = null, Ve = !1;
        var g = i.alternate;
        g !== null && (g.return = null), i.return = null;
      } catch (H) {
        j0(i, t, H);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) a4(t, e), t = t.sibling;
  }
  function a4(e, t) {
    var a = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (ke(t, e), Fe(e), r & 4) {
          try {
            Xt(3, e, e.return), ma(3, e);
          } catch (q) {
            j0(e, e.return, q);
          }
          try {
            Xt(5, e, e.return);
          } catch (q) {
            j0(e, e.return, q);
          }
        }
        break;
      case 1:
        ke(t, e), Fe(e), r & 512 && a !== null && rt(a, a.return);
        break;
      case 5:
        if (ke(t, e), Fe(e), r & 512 && a !== null && rt(a, a.return), e.flags & 32) {
          var i = e.stateNode;
          try {
            xt(i, "");
          } catch (q) {
            j0(e, e.return, q);
          }
        }
        if (r & 4 && (i = e.stateNode, i != null)) {
          var s = e.memoizedProps, d = a !== null ? a.memoizedProps : s, h = e.type, g = e.updateQueue;
          if (e.updateQueue = null, g !== null) try {
            h === "input" && s.type === "radio" && s.name != null && jl(i, s), n2(h, d);
            var H = n2(h, s);
            for (d = 0; d < g.length; d += 2) {
              var S = g[d], F = g[d + 1];
              S === "style" ? Tl(i, F) : S === "dangerouslySetInnerHTML" ? $l(i, F) : S === "children" ? xt(i, F) : n0(i, S, F, H);
            }
            switch (h) {
              case "input":
                Ya(i, s);
                break;
              case "textarea":
                Fl(i, s);
                break;
              case "select":
                var j = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!s.multiple;
                var U = s.value;
                U != null ? $1(i, !!s.multiple, U, !1) : j !== !!s.multiple && (s.defaultValue != null ? $1(
                  i,
                  !!s.multiple,
                  s.defaultValue,
                  !0
                ) : $1(i, !!s.multiple, s.multiple ? [] : "", !1));
            }
            i[It] = s;
          } catch (q) {
            j0(e, e.return, q);
          }
        }
        break;
      case 6:
        if (ke(t, e), Fe(e), r & 4) {
          if (e.stateNode === null) throw Error(c(162));
          i = e.stateNode, s = e.memoizedProps;
          try {
            i.nodeValue = s;
          } catch (q) {
            j0(e, e.return, q);
          }
        }
        break;
      case 3:
        if (ke(t, e), Fe(e), r & 4 && a !== null && a.memoizedState.isDehydrated) try {
          Lt(t.containerInfo);
        } catch (q) {
          j0(e, e.return, q);
        }
        break;
      case 4:
        ke(t, e), Fe(e);
        break;
      case 13:
        ke(t, e), Fe(e), i = e.child, i.flags & 8192 && (s = i.memoizedState !== null, i.stateNode.isHidden = s, !s || i.alternate !== null && i.alternate.memoizedState !== null || (br = S0())), r & 4 && n4(e);
        break;
      case 22:
        if (S = a !== null && a.memoizedState !== null, e.mode & 1 ? (Y0 = (H = Y0) || S, ke(t, e), Y0 = H) : ke(t, e), Fe(e), r & 8192) {
          if (H = e.memoizedState !== null, (e.stateNode.isHidden = H) && !S && (e.mode & 1) !== 0) for (Q = e, S = e.child; S !== null; ) {
            for (F = Q = S; Q !== null; ) {
              switch (j = Q, U = j.child, j.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Xt(4, j, j.return);
                  break;
                case 1:
                  rt(j, j.return);
                  var G = j.stateNode;
                  if (typeof G.componentWillUnmount == "function") {
                    r = j, a = j.return;
                    try {
                      t = r, G.props = t.memoizedProps, G.state = t.memoizedState, G.componentWillUnmount();
                    } catch (q) {
                      j0(r, a, q);
                    }
                  }
                  break;
                case 5:
                  rt(j, j.return);
                  break;
                case 22:
                  if (j.memoizedState !== null) {
                    i4(F);
                    continue;
                  }
              }
              U !== null ? (U.return = j, Q = U) : i4(F);
            }
            S = S.sibling;
          }
          e: for (S = null, F = e; ; ) {
            if (F.tag === 5) {
              if (S === null) {
                S = F;
                try {
                  i = F.stateNode, H ? (s = i.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (h = F.stateNode, g = F.memoizedProps.style, d = g != null && g.hasOwnProperty("display") ? g.display : null, h.style.display = Rl("display", d));
                } catch (q) {
                  j0(e, e.return, q);
                }
              }
            } else if (F.tag === 6) {
              if (S === null) try {
                F.stateNode.nodeValue = H ? "" : F.memoizedProps;
              } catch (q) {
                j0(e, e.return, q);
              }
            } else if ((F.tag !== 22 && F.tag !== 23 || F.memoizedState === null || F === e) && F.child !== null) {
              F.child.return = F, F = F.child;
              continue;
            }
            if (F === e) break e;
            for (; F.sibling === null; ) {
              if (F.return === null || F.return === e) break e;
              S === F && (S = null), F = F.return;
            }
            S === F && (S = null), F.sibling.return = F.return, F = F.sibling;
          }
        }
        break;
      case 19:
        ke(t, e), Fe(e), r & 4 && n4(e);
        break;
      case 21:
        break;
      default:
        ke(
          t,
          e
        ), Fe(e);
    }
  }
  function Fe(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var a = e.return; a !== null; ) {
            if (J6(a)) {
              var r = a;
              break e;
            }
            a = a.return;
          }
          throw Error(c(160));
        }
        switch (r.tag) {
          case 5:
            var i = r.stateNode;
            r.flags & 32 && (xt(i, ""), r.flags &= -33);
            var s = e4(e);
            Mr(e, s, i);
            break;
          case 3:
          case 4:
            var d = r.stateNode.containerInfo, h = e4(e);
            Hr(e, h, d);
            break;
          default:
            throw Error(c(161));
        }
      } catch (g) {
        j0(e, e.return, g);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Gc(e, t, a) {
    Q = e, r4(e);
  }
  function r4(e, t, a) {
    for (var r = (e.mode & 1) !== 0; Q !== null; ) {
      var i = Q, s = i.child;
      if (i.tag === 22 && r) {
        var d = i.memoizedState !== null || da;
        if (!d) {
          var h = i.alternate, g = h !== null && h.memoizedState !== null || Y0;
          h = da;
          var H = Y0;
          if (da = d, (Y0 = g) && !H) for (Q = i; Q !== null; ) d = Q, g = d.child, d.tag === 22 && d.memoizedState !== null ? o4(i) : g !== null ? (g.return = d, Q = g) : o4(i);
          for (; s !== null; ) Q = s, r4(s), s = s.sibling;
          Q = i, da = h, Y0 = H;
        }
        l4(e);
      } else (i.subtreeFlags & 8772) !== 0 && s !== null ? (s.return = i, Q = s) : l4(e);
    }
  }
  function l4(e) {
    for (; Q !== null; ) {
      var t = Q;
      if ((t.flags & 8772) !== 0) {
        var a = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Y0 || ma(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Y0) if (a === null) r.componentDidMount();
              else {
                var i = t.elementType === t.type ? a.memoizedProps : Me(t.type, a.memoizedProps);
                r.componentDidUpdate(i, a.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var s = t.updateQueue;
              s !== null && i6(t, s, r);
              break;
            case 3:
              var d = t.updateQueue;
              if (d !== null) {
                if (a = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    a = t.child.stateNode;
                    break;
                  case 1:
                    a = t.child.stateNode;
                }
                i6(t, d, a);
              }
              break;
            case 5:
              var h = t.stateNode;
              if (a === null && t.flags & 4) {
                a = h;
                var g = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    g.autoFocus && a.focus();
                    break;
                  case "img":
                    g.src && (a.src = g.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var H = t.alternate;
                if (H !== null) {
                  var S = H.memoizedState;
                  if (S !== null) {
                    var F = S.dehydrated;
                    F !== null && Lt(F);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(c(163));
          }
          Y0 || t.flags & 512 && Er(t);
        } catch (j) {
          j0(t, t.return, j);
        }
      }
      if (t === e) {
        Q = null;
        break;
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, Q = a;
        break;
      }
      Q = t.return;
    }
  }
  function i4(e) {
    for (; Q !== null; ) {
      var t = Q;
      if (t === e) {
        Q = null;
        break;
      }
      var a = t.sibling;
      if (a !== null) {
        a.return = t.return, Q = a;
        break;
      }
      Q = t.return;
    }
  }
  function o4(e) {
    for (; Q !== null; ) {
      var t = Q;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var a = t.return;
            try {
              ma(4, t);
            } catch (g) {
              j0(t, a, g);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var i = t.return;
              try {
                r.componentDidMount();
              } catch (g) {
                j0(t, i, g);
              }
            }
            var s = t.return;
            try {
              Er(t);
            } catch (g) {
              j0(t, s, g);
            }
            break;
          case 5:
            var d = t.return;
            try {
              Er(t);
            } catch (g) {
              j0(t, d, g);
            }
        }
      } catch (g) {
        j0(t, t.return, g);
      }
      if (t === e) {
        Q = null;
        break;
      }
      var h = t.sibling;
      if (h !== null) {
        h.return = t.return, Q = h;
        break;
      }
      Q = t.return;
    }
  }
  var qc = Math.ceil, pa = d0.ReactCurrentDispatcher, Vr = d0.ReactCurrentOwner, Ae = d0.ReactCurrentBatchConfig, c0 = 0, I0 = null, F0 = null, U0 = 0, de = 0, lt = n1(0), $0 = 0, Jt = null, V1 = 0, fa = 0, kr = 0, en = null, re = null, br = 0, it = 1 / 0, Ue = null, ha = !1, _r = null, s1 = null, ga = !1, c1 = null, va = 0, tn = 0, Lr = null, Aa = -1, xa = 0;
  function J0() {
    return (c0 & 6) !== 0 ? S0() : Aa !== -1 ? Aa : Aa = S0();
  }
  function u1(e) {
    return (e.mode & 1) === 0 ? 1 : (c0 & 2) !== 0 && U0 !== 0 ? U0 & -U0 : Nc.transition !== null ? (xa === 0 && (xa = e8()), xa) : (e = Z0, e !== 0 || (e = window.event, e = e === void 0 ? 16 : c8(e.type)), e);
  }
  function be(e, t, a, r) {
    if (50 < tn) throw tn = 0, Lr = null, Error(c(185));
    Mt(e, a, r), ((c0 & 2) === 0 || e !== I0) && (e === I0 && ((c0 & 2) === 0 && (fa |= a), $0 === 4 && d1(e, U0)), le(e, r), a === 1 && c0 === 0 && (t.mode & 1) === 0 && (it = S0() + 500, Kn && r1()));
  }
  function le(e, t) {
    var a = e.callbackNode;
    Ns(e, t);
    var r = bn(e, e === I0 ? U0 : 0);
    if (r === 0) a !== null && Yl(a), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (a != null && Yl(a), t === 1) e.tag === 0 ? Sc(c4.bind(null, e)) : Q8(c4.bind(null, e)), bc(function() {
        (c0 & 6) === 0 && r1();
      }), a = null;
      else {
        switch (t8(r)) {
          case 1:
            a = c2;
            break;
          case 4:
            a = Xl;
            break;
          case 16:
            a = Hn;
            break;
          case 536870912:
            a = Jl;
            break;
          default:
            a = Hn;
        }
        a = v4(a, s4.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = a;
    }
  }
  function s4(e, t) {
    if (Aa = -1, xa = 0, (c0 & 6) !== 0) throw Error(c(327));
    var a = e.callbackNode;
    if (ot() && e.callbackNode !== a) return null;
    var r = bn(e, e === I0 ? U0 : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = Za(e, r);
    else {
      t = r;
      var i = c0;
      c0 |= 2;
      var s = d4();
      (I0 !== e || U0 !== t) && (Ue = null, it = S0() + 500, b1(e, t));
      do
        try {
          Jc();
          break;
        } catch (h) {
          u4(e, h);
        }
      while (!0);
      Q2(), pa.current = s, c0 = i, F0 !== null ? t = 0 : (I0 = null, U0 = 0, t = $0);
    }
    if (t !== 0) {
      if (t === 2 && (i = u2(e), i !== 0 && (r = i, t = jr(e, i))), t === 1) throw a = Jt, b1(e, 0), d1(e, r), le(e, S0()), a;
      if (t === 6) d1(e, r);
      else {
        if (i = e.current.alternate, (r & 30) === 0 && !Yc(i) && (t = Za(e, r), t === 2 && (s = u2(e), s !== 0 && (r = s, t = jr(e, s))), t === 1)) throw a = Jt, b1(e, 0), d1(e, r), le(e, S0()), a;
        switch (e.finishedWork = i, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(c(345));
          case 2:
            _1(e, re, Ue);
            break;
          case 3:
            if (d1(e, r), (r & 130023424) === r && (t = br + 500 - S0(), 10 < t)) {
              if (bn(e, 0) !== 0) break;
              if (i = e.suspendedLanes, (i & r) !== r) {
                J0(), e.pingedLanes |= e.suspendedLanes & i;
                break;
              }
              e.timeoutHandle = $2(_1.bind(null, e, re, Ue), t);
              break;
            }
            _1(e, re, Ue);
            break;
          case 4:
            if (d1(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, i = -1; 0 < r; ) {
              var d = 31 - we(r);
              s = 1 << d, d = t[d], d > i && (i = d), r &= ~s;
            }
            if (r = i, r = S0() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * qc(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = $2(_1.bind(null, e, re, Ue), r);
              break;
            }
            _1(e, re, Ue);
            break;
          case 5:
            _1(e, re, Ue);
            break;
          default:
            throw Error(c(329));
        }
      }
    }
    return le(e, S0()), e.callbackNode === a ? s4.bind(null, e) : null;
  }
  function jr(e, t) {
    var a = en;
    return e.current.memoizedState.isDehydrated && (b1(e, t).flags |= 256), e = Za(e, t), e !== 2 && (t = re, re = a, t !== null && Sr(t)), e;
  }
  function Sr(e) {
    re === null ? re = e : re.push.apply(re, e);
  }
  function Yc(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var a = t.updateQueue;
        if (a !== null && (a = a.stores, a !== null)) for (var r = 0; r < a.length; r++) {
          var i = a[r], s = i.getSnapshot;
          i = i.value;
          try {
            if (!Ee(s(), i)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (a = t.child, t.subtreeFlags & 16384 && a !== null) a.return = t, t = a;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function d1(e, t) {
    for (t &= ~kr, t &= ~fa, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var a = 31 - we(t), r = 1 << a;
      e[a] = -1, t &= ~r;
    }
  }
  function c4(e) {
    if ((c0 & 6) !== 0) throw Error(c(327));
    ot();
    var t = bn(e, 0);
    if ((t & 1) === 0) return le(e, S0()), null;
    var a = Za(e, t);
    if (e.tag !== 0 && a === 2) {
      var r = u2(e);
      r !== 0 && (t = r, a = jr(e, r));
    }
    if (a === 1) throw a = Jt, b1(e, 0), d1(e, t), le(e, S0()), a;
    if (a === 6) throw Error(c(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, _1(e, re, Ue), le(e, S0()), null;
  }
  function Nr(e, t) {
    var a = c0;
    c0 |= 1;
    try {
      return e(t);
    } finally {
      c0 = a, c0 === 0 && (it = S0() + 500, Kn && r1());
    }
  }
  function k1(e) {
    c1 !== null && c1.tag === 0 && (c0 & 6) === 0 && ot();
    var t = c0;
    c0 |= 1;
    var a = Ae.transition, r = Z0;
    try {
      if (Ae.transition = null, Z0 = 1, e) return e();
    } finally {
      Z0 = r, Ae.transition = a, c0 = t, (c0 & 6) === 0 && r1();
    }
  }
  function Fr() {
    de = lt.current, V0(lt);
  }
  function b1(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var a = e.timeoutHandle;
    if (a !== -1 && (e.timeoutHandle = -1, kc(a)), F0 !== null) for (a = F0.return; a !== null; ) {
      var r = a;
      switch (D2(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Un();
          break;
        case 3:
          nt(), V0(te), V0(Q0), nr();
          break;
        case 5:
          er(r);
          break;
        case 4:
          nt();
          break;
        case 13:
          V0(_0);
          break;
        case 19:
          V0(_0);
          break;
        case 10:
          G2(r.type._context);
          break;
        case 22:
        case 23:
          Fr();
      }
      a = a.return;
    }
    if (I0 = e, F0 = e = m1(e.current, null), U0 = de = t, $0 = 0, Jt = null, kr = fa = V1 = 0, re = en = null, E1 !== null) {
      for (t = 0; t < E1.length; t++) if (a = E1[t], r = a.interleaved, r !== null) {
        a.interleaved = null;
        var i = r.next, s = a.pending;
        if (s !== null) {
          var d = s.next;
          s.next = i, r.next = d;
        }
        a.pending = r;
      }
      E1 = null;
    }
    return e;
  }
  function u4(e, t) {
    do {
      var a = F0;
      try {
        if (Q2(), aa.current = oa, ra) {
          for (var r = L0.memoizedState; r !== null; ) {
            var i = r.queue;
            i !== null && (i.pending = null), r = r.next;
          }
          ra = !1;
        }
        if (M1 = 0, P0 = z0 = L0 = null, Kt = !1, Qt = 0, Vr.current = null, a === null || a.return === null) {
          $0 = 1, Jt = t, F0 = null;
          break;
        }
        e: {
          var s = e, d = a.return, h = a, g = t;
          if (t = U0, h.flags |= 32768, g !== null && typeof g == "object" && typeof g.then == "function") {
            var H = g, S = h, F = S.tag;
            if ((S.mode & 1) === 0 && (F === 0 || F === 11 || F === 15)) {
              var j = S.alternate;
              j ? (S.updateQueue = j.updateQueue, S.memoizedState = j.memoizedState, S.lanes = j.lanes) : (S.updateQueue = null, S.memoizedState = null);
            }
            var U = C6(d);
            if (U !== null) {
              U.flags &= -257, z6(U, d, h, s, t), U.mode & 1 && F6(s, H, t), t = U, g = H;
              var G = t.updateQueue;
              if (G === null) {
                var q = /* @__PURE__ */ new Set();
                q.add(g), t.updateQueue = q;
              } else G.add(g);
              break e;
            } else {
              if ((t & 1) === 0) {
                F6(s, H, t), Cr();
                break e;
              }
              g = Error(c(426));
            }
          } else if (b0 && h.mode & 1) {
            var N0 = C6(d);
            if (N0 !== null) {
              (N0.flags & 65536) === 0 && (N0.flags |= 256), z6(N0, d, h, s, t), W2(at(g, h));
              break e;
            }
          }
          s = g = at(g, h), $0 !== 4 && ($0 = 2), en === null ? en = [s] : en.push(s), s = d;
          do {
            switch (s.tag) {
              case 3:
                s.flags |= 65536, t &= -t, s.lanes |= t;
                var w = S6(s, g, t);
                l6(s, w);
                break e;
              case 1:
                h = g;
                var v = s.type, E = s.stateNode;
                if ((s.flags & 128) === 0 && (typeof v.getDerivedStateFromError == "function" || E !== null && typeof E.componentDidCatch == "function" && (s1 === null || !s1.has(E)))) {
                  s.flags |= 65536, t &= -t, s.lanes |= t;
                  var R = N6(s, h, t);
                  l6(s, R);
                  break e;
                }
            }
            s = s.return;
          } while (s !== null);
        }
        p4(a);
      } catch (X) {
        t = X, F0 === a && a !== null && (F0 = a = a.return);
        continue;
      }
      break;
    } while (!0);
  }
  function d4() {
    var e = pa.current;
    return pa.current = oa, e === null ? oa : e;
  }
  function Cr() {
    ($0 === 0 || $0 === 3 || $0 === 2) && ($0 = 4), I0 === null || (V1 & 268435455) === 0 && (fa & 268435455) === 0 || d1(I0, U0);
  }
  function Za(e, t) {
    var a = c0;
    c0 |= 2;
    var r = d4();
    (I0 !== e || U0 !== t) && (Ue = null, b1(e, t));
    do
      try {
        Xc();
        break;
      } catch (i) {
        u4(e, i);
      }
    while (!0);
    if (Q2(), c0 = a, pa.current = r, F0 !== null) throw Error(c(261));
    return I0 = null, U0 = 0, $0;
  }
  function Xc() {
    for (; F0 !== null; ) m4(F0);
  }
  function Jc() {
    for (; F0 !== null && !Hs(); ) m4(F0);
  }
  function m4(e) {
    var t = g4(e.alternate, e, de);
    e.memoizedProps = e.pendingProps, t === null ? p4(e) : F0 = t, Vr.current = null;
  }
  function p4(e) {
    var t = e;
    do {
      var a = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (a = Uc(a, t, de), a !== null) {
          F0 = a;
          return;
        }
      } else {
        if (a = Wc(a, t), a !== null) {
          a.flags &= 32767, F0 = a;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          $0 = 6, F0 = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        F0 = t;
        return;
      }
      F0 = t = e;
    } while (t !== null);
    $0 === 0 && ($0 = 5);
  }
  function _1(e, t, a) {
    var r = Z0, i = Ae.transition;
    try {
      Ae.transition = null, Z0 = 1, eu(e, t, a, r);
    } finally {
      Ae.transition = i, Z0 = r;
    }
    return null;
  }
  function eu(e, t, a, r) {
    do
      ot();
    while (c1 !== null);
    if ((c0 & 6) !== 0) throw Error(c(327));
    a = e.finishedWork;
    var i = e.finishedLanes;
    if (a === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, a === e.current) throw Error(c(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var s = a.lanes | a.childLanes;
    if (Fs(e, s), e === I0 && (F0 = I0 = null, U0 = 0), (a.subtreeFlags & 2064) === 0 && (a.flags & 2064) === 0 || ga || (ga = !0, v4(Hn, function() {
      return ot(), null;
    })), s = (a.flags & 15990) !== 0, (a.subtreeFlags & 15990) !== 0 || s) {
      s = Ae.transition, Ae.transition = null;
      var d = Z0;
      Z0 = 1;
      var h = c0;
      c0 |= 4, Vr.current = null, Qc(e, a), a4(a, e), Zc(C2), jn = !!F2, C2 = F2 = null, e.current = a, Gc(a), Ms(), c0 = h, Z0 = d, Ae.transition = s;
    } else e.current = a;
    if (ga && (ga = !1, c1 = e, va = i), s = e.pendingLanes, s === 0 && (s1 = null), bs(a.stateNode), le(e, S0()), t !== null) for (r = e.onRecoverableError, a = 0; a < t.length; a++) i = t[a], r(i.value, { componentStack: i.stack, digest: i.digest });
    if (ha) throw ha = !1, e = _r, _r = null, e;
    return (va & 1) !== 0 && e.tag !== 0 && ot(), s = e.pendingLanes, (s & 1) !== 0 ? e === Lr ? tn++ : (tn = 0, Lr = e) : tn = 0, r1(), null;
  }
  function ot() {
    if (c1 !== null) {
      var e = t8(va), t = Ae.transition, a = Z0;
      try {
        if (Ae.transition = null, Z0 = 16 > e ? 16 : e, c1 === null) var r = !1;
        else {
          if (e = c1, c1 = null, va = 0, (c0 & 6) !== 0) throw Error(c(331));
          var i = c0;
          for (c0 |= 4, Q = e.current; Q !== null; ) {
            var s = Q, d = s.child;
            if ((Q.flags & 16) !== 0) {
              var h = s.deletions;
              if (h !== null) {
                for (var g = 0; g < h.length; g++) {
                  var H = h[g];
                  for (Q = H; Q !== null; ) {
                    var S = Q;
                    switch (S.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Xt(8, S, s);
                    }
                    var F = S.child;
                    if (F !== null) F.return = S, Q = F;
                    else for (; Q !== null; ) {
                      S = Q;
                      var j = S.sibling, U = S.return;
                      if (X6(S), S === H) {
                        Q = null;
                        break;
                      }
                      if (j !== null) {
                        j.return = U, Q = j;
                        break;
                      }
                      Q = U;
                    }
                  }
                }
                var G = s.alternate;
                if (G !== null) {
                  var q = G.child;
                  if (q !== null) {
                    G.child = null;
                    do {
                      var N0 = q.sibling;
                      q.sibling = null, q = N0;
                    } while (q !== null);
                  }
                }
                Q = s;
              }
            }
            if ((s.subtreeFlags & 2064) !== 0 && d !== null) d.return = s, Q = d;
            else e: for (; Q !== null; ) {
              if (s = Q, (s.flags & 2048) !== 0) switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  Xt(9, s, s.return);
              }
              var w = s.sibling;
              if (w !== null) {
                w.return = s.return, Q = w;
                break e;
              }
              Q = s.return;
            }
          }
          var v = e.current;
          for (Q = v; Q !== null; ) {
            d = Q;
            var E = d.child;
            if ((d.subtreeFlags & 2064) !== 0 && E !== null) E.return = d, Q = E;
            else e: for (d = v; Q !== null; ) {
              if (h = Q, (h.flags & 2048) !== 0) try {
                switch (h.tag) {
                  case 0:
                  case 11:
                  case 15:
                    ma(9, h);
                }
              } catch (X) {
                j0(h, h.return, X);
              }
              if (h === d) {
                Q = null;
                break e;
              }
              var R = h.sibling;
              if (R !== null) {
                R.return = h.return, Q = R;
                break e;
              }
              Q = h.return;
            }
          }
          if (c0 = i, r1(), Le && typeof Le.onPostCommitFiberRoot == "function") try {
            Le.onPostCommitFiberRoot(Mn, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        Z0 = a, Ae.transition = t;
      }
    }
    return !1;
  }
  function f4(e, t, a) {
    t = at(a, t), t = S6(e, t, 1), e = i1(e, t, 1), t = J0(), e !== null && (Mt(e, 1, t), le(e, t));
  }
  function j0(e, t, a) {
    if (e.tag === 3) f4(e, e, a);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        f4(t, e, a);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (s1 === null || !s1.has(r))) {
          e = at(a, e), e = N6(t, e, 1), t = i1(t, e, 1), e = J0(), t !== null && (Mt(t, 1, e), le(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function tu(e, t, a) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = J0(), e.pingedLanes |= e.suspendedLanes & a, I0 === e && (U0 & a) === a && ($0 === 4 || $0 === 3 && (U0 & 130023424) === U0 && 500 > S0() - br ? b1(e, 0) : kr |= a), le(e, t);
  }
  function h4(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = kn, kn <<= 1, (kn & 130023424) === 0 && (kn = 4194304)));
    var a = J0();
    e = Oe(e, t), e !== null && (Mt(e, t, a), le(e, a));
  }
  function nu(e) {
    var t = e.memoizedState, a = 0;
    t !== null && (a = t.retryLane), h4(e, a);
  }
  function au(e, t) {
    var a = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, i = e.memoizedState;
        i !== null && (a = i.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(c(314));
    }
    r !== null && r.delete(t), h4(e, a);
  }
  var g4;
  g4 = function(e, t, a) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || te.current) ae = !0;
    else {
      if ((e.lanes & a) === 0 && (t.flags & 128) === 0) return ae = !1, Bc(e, t, a);
      ae = (e.flags & 131072) !== 0;
    }
    else ae = !1, b0 && (t.flags & 1048576) !== 0 && G8(t, Gn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        ua(e, t), e = t.pendingProps;
        var i = G1(t, Q0.current);
        tt(t, a), i = lr(null, t, r, e, i, a);
        var s = ir();
        return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, ne(r) ? (s = !0, Wn(t)) : s = !1, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, X2(t), i.updater = sa, t.stateNode = i, i._reactInternals = t, mr(t, r, e, a), t = gr(null, t, r, !0, s, a)) : (t.tag = 0, b0 && s && O2(t), X0(null, t, i, a), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (ua(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = lu(r), e = Me(r, e), i) {
            case 0:
              t = hr(null, t, r, e, a);
              break e;
            case 1:
              t = O6(null, t, r, e, a);
              break e;
            case 11:
              t = $6(null, t, r, e, a);
              break e;
            case 14:
              t = R6(null, t, r, Me(r.type, e), a);
              break e;
          }
          throw Error(c(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Me(r, i), hr(e, t, r, i, a);
      case 1:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Me(r, i), O6(e, t, r, i, a);
      case 3:
        e: {
          if (D6(t), e === null) throw Error(c(387));
          r = t.pendingProps, s = t.memoizedState, i = s.element, r6(e, t), ta(t, r, null, a);
          var d = t.memoizedState;
          if (r = d.element, s.isDehydrated) if (s = { element: r, isDehydrated: !1, cache: d.cache, pendingSuspenseBoundaries: d.pendingSuspenseBoundaries, transitions: d.transitions }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
            i = at(Error(c(423)), t), t = B6(e, t, r, a, i);
            break e;
          } else if (r !== i) {
            i = at(Error(c(424)), t), t = B6(e, t, r, a, i);
            break e;
          } else for (ue = t1(t.stateNode.containerInfo.firstChild), ce = t, b0 = !0, He = null, a = n6(t, null, r, a), t.child = a; a; ) a.flags = a.flags & -3 | 4096, a = a.sibling;
          else {
            if (X1(), r === i) {
              t = Be(e, t, a);
              break e;
            }
            X0(e, t, r, a);
          }
          t = t.child;
        }
        return t;
      case 5:
        return o6(t), e === null && U2(t), r = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, d = i.children, z2(r, i) ? d = null : s !== null && z2(r, s) && (t.flags |= 32), I6(e, t), X0(e, t, d, a), t.child;
      case 6:
        return e === null && U2(t), null;
      case 13:
        return U6(e, t, a);
      case 4:
        return J2(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = J1(t, null, r, a) : X0(e, t, r, a), t.child;
      case 11:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Me(r, i), $6(e, t, r, i, a);
      case 7:
        return X0(e, t, t.pendingProps, a), t.child;
      case 8:
        return X0(e, t, t.pendingProps.children, a), t.child;
      case 12:
        return X0(e, t, t.pendingProps.children, a), t.child;
      case 10:
        e: {
          if (r = t.type._context, i = t.pendingProps, s = t.memoizedProps, d = i.value, H0(Xn, r._currentValue), r._currentValue = d, s !== null) if (Ee(s.value, d)) {
            if (s.children === i.children && !te.current) {
              t = Be(e, t, a);
              break e;
            }
          } else for (s = t.child, s !== null && (s.return = t); s !== null; ) {
            var h = s.dependencies;
            if (h !== null) {
              d = s.child;
              for (var g = h.firstContext; g !== null; ) {
                if (g.context === r) {
                  if (s.tag === 1) {
                    g = De(-1, a & -a), g.tag = 2;
                    var H = s.updateQueue;
                    if (H !== null) {
                      H = H.shared;
                      var S = H.pending;
                      S === null ? g.next = g : (g.next = S.next, S.next = g), H.pending = g;
                    }
                  }
                  s.lanes |= a, g = s.alternate, g !== null && (g.lanes |= a), q2(
                    s.return,
                    a,
                    t
                  ), h.lanes |= a;
                  break;
                }
                g = g.next;
              }
            } else if (s.tag === 10) d = s.type === t.type ? null : s.child;
            else if (s.tag === 18) {
              if (d = s.return, d === null) throw Error(c(341));
              d.lanes |= a, h = d.alternate, h !== null && (h.lanes |= a), q2(d, a, t), d = s.sibling;
            } else d = s.child;
            if (d !== null) d.return = s;
            else for (d = s; d !== null; ) {
              if (d === t) {
                d = null;
                break;
              }
              if (s = d.sibling, s !== null) {
                s.return = d.return, d = s;
                break;
              }
              d = d.return;
            }
            s = d;
          }
          X0(e, t, i.children, a), t = t.child;
        }
        return t;
      case 9:
        return i = t.type, r = t.pendingProps.children, tt(t, a), i = ge(i), r = r(i), t.flags |= 1, X0(e, t, r, a), t.child;
      case 14:
        return r = t.type, i = Me(r, t.pendingProps), i = Me(r.type, i), R6(e, t, r, i, a);
      case 15:
        return T6(e, t, t.type, t.pendingProps, a);
      case 17:
        return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Me(r, i), ua(e, t), t.tag = 1, ne(r) ? (e = !0, Wn(t)) : e = !1, tt(t, a), L6(t, r, i), mr(t, r, i, a), gr(null, t, r, !0, e, a);
      case 19:
        return K6(e, t, a);
      case 22:
        return P6(e, t, a);
    }
    throw Error(c(156, t.tag));
  };
  function v4(e, t) {
    return ql(e, t);
  }
  function ru(e, t, a, r) {
    this.tag = e, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xe(e, t, a, r) {
    return new ru(e, t, a, r);
  }
  function zr(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function lu(e) {
    if (typeof e == "function") return zr(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === Y) return 11;
      if (e === D0) return 14;
    }
    return 2;
  }
  function m1(e, t) {
    var a = e.alternate;
    return a === null ? (a = xe(e.tag, t, e.key, e.mode), a.elementType = e.elementType, a.type = e.type, a.stateNode = e.stateNode, a.alternate = e, e.alternate = a) : (a.pendingProps = t, a.type = e.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = e.flags & 14680064, a.childLanes = e.childLanes, a.lanes = e.lanes, a.child = e.child, a.memoizedProps = e.memoizedProps, a.memoizedState = e.memoizedState, a.updateQueue = e.updateQueue, t = e.dependencies, a.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, a.sibling = e.sibling, a.index = e.index, a.ref = e.ref, a;
  }
  function ya(e, t, a, r, i, s) {
    var d = 2;
    if (r = e, typeof e == "function") zr(e) && (d = 1);
    else if (typeof e == "string") d = 5;
    else e: switch (e) {
      case a0:
        return L1(a.children, i, s, t);
      case D:
        d = 8, i |= 8;
        break;
      case K:
        return e = xe(12, a, t, i | 2), e.elementType = K, e.lanes = s, e;
      case m0:
        return e = xe(13, a, t, i), e.elementType = m0, e.lanes = s, e;
      case T0:
        return e = xe(19, a, t, i), e.elementType = T0, e.lanes = s, e;
      case y0:
        return wa(a, i, s, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case Z:
            d = 10;
            break e;
          case _:
            d = 9;
            break e;
          case Y:
            d = 11;
            break e;
          case D0:
            d = 14;
            break e;
          case C0:
            d = 16, r = null;
            break e;
        }
        throw Error(c(130, e == null ? e : typeof e, ""));
    }
    return t = xe(d, a, t, i), t.elementType = e, t.type = r, t.lanes = s, t;
  }
  function L1(e, t, a, r) {
    return e = xe(7, e, r, t), e.lanes = a, e;
  }
  function wa(e, t, a, r) {
    return e = xe(22, e, r, t), e.elementType = y0, e.lanes = a, e.stateNode = { isHidden: !1 }, e;
  }
  function $r(e, t, a) {
    return e = xe(6, e, null, t), e.lanes = a, e;
  }
  function Rr(e, t, a) {
    return t = xe(4, e.children !== null ? e.children : [], e.key, t), t.lanes = a, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function iu(e, t, a, r, i) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = d2(0), this.expirationTimes = d2(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = d2(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
  }
  function Tr(e, t, a, r, i, s, d, h, g) {
    return e = new iu(e, t, a, h, g), t === 1 ? (t = 1, s === !0 && (t |= 8)) : t = 0, s = xe(3, null, null, t), e.current = s, s.stateNode = e, s.memoizedState = { element: r, isDehydrated: a, cache: null, transitions: null, pendingSuspenseBoundaries: null }, X2(s), e;
  }
  function ou(e, t, a) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: A0, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: a };
  }
  function A4(e) {
    if (!e) return a1;
    e = e._reactInternals;
    e: {
      if (A1(e) !== e || e.tag !== 1) throw Error(c(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (ne(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(c(171));
    }
    if (e.tag === 1) {
      var a = e.type;
      if (ne(a)) return W8(e, a, t);
    }
    return t;
  }
  function x4(e, t, a, r, i, s, d, h, g) {
    return e = Tr(a, r, !0, e, i, s, d, h, g), e.context = A4(null), a = e.current, r = J0(), i = u1(a), s = De(r, i), s.callback = t ?? null, i1(a, s, i), e.current.lanes = i, Mt(e, i, r), le(e, r), e;
  }
  function Ea(e, t, a, r) {
    var i = t.current, s = J0(), d = u1(i);
    return a = A4(a), t.context === null ? t.context = a : t.pendingContext = a, t = De(s, d), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = i1(i, t, d), e !== null && (be(e, i, d, s), ea(e, i, d)), d;
  }
  function Ha(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Z4(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var a = e.retryLane;
      e.retryLane = a !== 0 && a < t ? a : t;
    }
  }
  function Pr(e, t) {
    Z4(e, t), (e = e.alternate) && Z4(e, t);
  }
  function su() {
    return null;
  }
  var y4 = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Ir(e) {
    this._internalRoot = e;
  }
  Ma.prototype.render = Ir.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    Ea(e, t, null, null);
  }, Ma.prototype.unmount = Ir.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      k1(function() {
        Ea(null, e, null, null);
      }), t[Re] = null;
    }
  };
  function Ma(e) {
    this._internalRoot = e;
  }
  Ma.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = r8();
      e = { blockedOn: null, target: e, priority: t };
      for (var a = 0; a < Xe.length && t !== 0 && t < Xe[a].priority; a++) ;
      Xe.splice(a, 0, e), a === 0 && o8(e);
    }
  };
  function Or(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function Va(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function w4() {
  }
  function cu(e, t, a, r, i) {
    if (i) {
      if (typeof r == "function") {
        var s = r;
        r = function() {
          var H = Ha(d);
          s.call(H);
        };
      }
      var d = x4(t, r, e, 0, null, !1, !1, "", w4);
      return e._reactRootContainer = d, e[Re] = d.current, Tt(e.nodeType === 8 ? e.parentNode : e), k1(), d;
    }
    for (; i = e.lastChild; ) e.removeChild(i);
    if (typeof r == "function") {
      var h = r;
      r = function() {
        var H = Ha(g);
        h.call(H);
      };
    }
    var g = Tr(e, 0, !1, null, null, !1, !1, "", w4);
    return e._reactRootContainer = g, e[Re] = g.current, Tt(e.nodeType === 8 ? e.parentNode : e), k1(function() {
      Ea(t, g, a, r);
    }), g;
  }
  function ka(e, t, a, r, i) {
    var s = a._reactRootContainer;
    if (s) {
      var d = s;
      if (typeof i == "function") {
        var h = i;
        i = function() {
          var g = Ha(d);
          h.call(g);
        };
      }
      Ea(t, d, e, i);
    } else d = cu(a, t, e, i, r);
    return Ha(d);
  }
  n8 = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var a = Ht(t.pendingLanes);
          a !== 0 && (m2(t, a | 1), le(t, S0()), (c0 & 6) === 0 && (it = S0() + 500, r1()));
        }
        break;
      case 13:
        k1(function() {
          var r = Oe(e, 1);
          if (r !== null) {
            var i = J0();
            be(r, e, 1, i);
          }
        }), Pr(e, 1);
    }
  }, p2 = function(e) {
    if (e.tag === 13) {
      var t = Oe(e, 134217728);
      if (t !== null) {
        var a = J0();
        be(t, e, 134217728, a);
      }
      Pr(e, 134217728);
    }
  }, a8 = function(e) {
    if (e.tag === 13) {
      var t = u1(e), a = Oe(e, t);
      if (a !== null) {
        var r = J0();
        be(a, e, t, r);
      }
      Pr(e, t);
    }
  }, r8 = function() {
    return Z0;
  }, l8 = function(e, t) {
    var a = Z0;
    try {
      return Z0 = e, t();
    } finally {
      Z0 = a;
    }
  }, l2 = function(e, t, a) {
    switch (t) {
      case "input":
        if (Ya(e, a), t = a.name, a.type === "radio" && t != null) {
          for (a = e; a.parentNode; ) a = a.parentNode;
          for (a = a.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < a.length; t++) {
            var r = a[t];
            if (r !== e && r.form === e.form) {
              var i = Bn(r);
              if (!i) throw Error(c(90));
              _l(r), Ya(r, i);
            }
          }
        }
        break;
      case "textarea":
        Fl(e, a);
        break;
      case "select":
        t = a.value, t != null && $1(e, !!a.multiple, t, !1);
    }
  }, Dl = Nr, Bl = k1;
  var uu = { usingClientEntryPoint: !1, Events: [Ot, K1, Bn, Il, Ol, Nr] }, nn = { findFiberByHostInstance: x1, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, du = { bundleType: nn.bundleType, version: nn.version, rendererPackageName: nn.rendererPackageName, rendererConfig: nn.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: d0.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Ql(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: nn.findFiberByHostInstance || su, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ba = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ba.isDisabled && ba.supportsFiber) try {
      Mn = ba.inject(du), Le = ba;
    } catch {
    }
  }
  return ie.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = uu, ie.createPortal = function(e, t) {
    var a = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Or(t)) throw Error(c(200));
    return ou(e, t, null, a);
  }, ie.createRoot = function(e, t) {
    if (!Or(e)) throw Error(c(299));
    var a = !1, r = "", i = y4;
    return t != null && (t.unstable_strictMode === !0 && (a = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = Tr(e, 1, !1, null, null, a, !1, r, i), e[Re] = t.current, Tt(e.nodeType === 8 ? e.parentNode : e), new Ir(t);
  }, ie.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
    return e = Ql(t), e = e === null ? null : e.stateNode, e;
  }, ie.flushSync = function(e) {
    return k1(e);
  }, ie.hydrate = function(e, t, a) {
    if (!Va(t)) throw Error(c(200));
    return ka(null, e, t, !0, a);
  }, ie.hydrateRoot = function(e, t, a) {
    if (!Or(e)) throw Error(c(405));
    var r = a != null && a.hydratedSources || null, i = !1, s = "", d = y4;
    if (a != null && (a.unstable_strictMode === !0 && (i = !0), a.identifierPrefix !== void 0 && (s = a.identifierPrefix), a.onRecoverableError !== void 0 && (d = a.onRecoverableError)), t = x4(t, null, e, 1, a ?? null, i, !1, s, d), e[Re] = t.current, Tt(e), r) for (e = 0; e < r.length; e++) a = r[e], i = a._getVersion, i = i(a._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [a, i] : t.mutableSourceEagerHydrationData.push(
      a,
      i
    );
    return new Ma(t);
  }, ie.render = function(e, t, a) {
    if (!Va(t)) throw Error(c(200));
    return ka(null, e, t, !1, a);
  }, ie.unmountComponentAtNode = function(e) {
    if (!Va(e)) throw Error(c(40));
    return e._reactRootContainer ? (k1(function() {
      ka(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Re] = null;
      });
    }), !0) : !1;
  }, ie.unstable_batchedUpdates = Nr, ie.unstable_renderSubtreeIntoContainer = function(e, t, a, r) {
    if (!Va(a)) throw Error(c(200));
    if (e == null || e._reactInternals === void 0) throw Error(c(38));
    return ka(e, t, a, !1, r);
  }, ie.version = "18.3.1-next-f1338f8080-20240426", ie;
}
var L4;
function xu() {
  if (L4) return Ur.exports;
  L4 = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (o) {
        console.error(o);
      }
  }
  return l(), Ur.exports = Au(), Ur.exports;
}
var j4;
function Zu() {
  if (j4) return _a;
  j4 = 1;
  var l = xu();
  return _a.createRoot = l.createRoot, _a.hydrateRoot = l.hydrateRoot, _a;
}
var yu = Zu(), n = dl();
const wu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M220,78.53V72a44.05,44.05,0,0,0-44-44H80A44.05,44.05,0,0,0,36,72v6.53a52,52,0,0,0,0,99V200a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V177.51a52,52,0,0,0,0-99ZM80,52h96a20,20,0,0,1,20,20v4.62A52.09,52.09,0,0,0,152.17,124H103.83A52.09,52.09,0,0,0,60,76.62V72A20,20,0,0,1,80,52ZM206.81,155.86A12,12,0,0,0,196,167.8V196H60V167.8a12,12,0,0,0-10.81-11.94A28,28,0,1,1,80,128v36a12,12,0,0,0,24,0V148h48v16a12,12,0,0,0,24,0V128a28,28,0,1,1,30.81,27.86Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M240,128a32,32,0,0,1-32,32v40a8,8,0,0,1-8,8H56a8,8,0,0,1-8-8V160a32,32,0,0,1,0-64V72A32,32,0,0,1,80,40h96a32,32,0,0,1,32,32V96A32,32,0,0,1,240,128Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M216,88.8V72a40,40,0,0,0-40-40H80A40,40,0,0,0,40,72V88.8a40,40,0,0,0,0,78.4V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V167.2a40,40,0,0,0,0-78.4ZM80,48h96a24,24,0,0,1,24,24V88.8A40.07,40.07,0,0,0,168,128H88A40.07,40.07,0,0,0,56,88.8V72A24,24,0,0,1,80,48ZM208.39,152H208a8,8,0,0,0-8,8v40H56V160a8,8,0,0,0-8-8h-.39A24,24,0,1,1,72,128v40a8,8,0,0,0,16,0V144h80v24a8,8,0,0,0,16,0V128a24,24,0,1,1,24.39,24Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,132a28,28,0,0,1-24,27.71V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V159.71A28,28,0,1,1,72,132v36a8,8,0,0,0,16,0V144h80v24a8,8,0,0,0,16,0V132a28,28,0,0,1,56,0ZM44,88a44.06,44.06,0,0,1,43.81,40h80.38A44.06,44.06,0,0,1,212,88a4,4,0,0,0,4-4V72a40,40,0,0,0-40-40H80A40,40,0,0,0,40,72V84A4,4,0,0,0,44,88Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M214,90.48V72a38,38,0,0,0-38-38H80A38,38,0,0,0,42,72V90.48a38,38,0,0,0,0,75.05V200a14,14,0,0,0,14,14H200a14,14,0,0,0,14-14V165.53a38,38,0,0,0,0-75ZM80,46h96a26,26,0,0,1,26,26V90.48A38.05,38.05,0,0,0,170,128v2H86v-2A38.05,38.05,0,0,0,54,90.48V72A26,26,0,0,1,80,46ZM208.35,154H208a6,6,0,0,0-6,6v40a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V160h0a6,6,0,0,0-6-6h-.35A26,26,0,1,1,74,128v40a6,6,0,0,0,12,0V142h84v26a6,6,0,0,0,12,0V128a26,26,0,1,1,26.35,26Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,88.8V72a40,40,0,0,0-40-40H80A40,40,0,0,0,40,72V88.8a40,40,0,0,0,0,78.4V200a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V167.2a40,40,0,0,0,0-78.4ZM80,48h96a24,24,0,0,1,24,24V88.8A40.07,40.07,0,0,0,168,128H88A40.07,40.07,0,0,0,56,88.8V72A24,24,0,0,1,80,48ZM208.39,152H208a8,8,0,0,0-8,8v40H56V160a8,8,0,0,0-8-8h-.39A24,24,0,1,1,72,128v40a8,8,0,0,0,16,0V144h80v24a8,8,0,0,0,16,0V128a24,24,0,1,1,24.39,24Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M212,92.23V72a36,36,0,0,0-36-36H80A36,36,0,0,0,44,72V92.23a36,36,0,0,0,0,71.55V200a12,12,0,0,0,12,12H200a12,12,0,0,0,12-12V163.78a36,36,0,0,0,0-71.55ZM80,44h96a28,28,0,0,1,28,28V92.23A36,36,0,0,0,172,128v4H84v-4A36,36,0,0,0,52,92.23V72A28,28,0,0,1,80,44ZM208.3,156H208a4,4,0,0,0-4,4v40a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V160h0a4,4,0,0,0-4-4h-.3A28,28,0,1,1,76,128v40a4,4,0,0,0,8,0V140h88v28a4,4,0,0,0,8,0V128a28,28,0,1,1,28.3,28Z" }))
  ]
]), Eu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M228,128a100,100,0,0,1-98.66,100H128a99.39,99.39,0,0,1-68.62-27.29,12,12,0,0,1,16.48-17.45,76,76,0,1,0-1.57-109c-.13.13-.25.25-.39.37L54.89,92H72a12,12,0,0,1,0,24H24a12,12,0,0,1-12-12V56a12,12,0,0,1,24,0V76.72L57.48,57.06A100,100,0,0,1,228,128Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L60.63,81.29l17,17A8,8,0,0,1,72,112H24a8,8,0,0,1-8-8V56A8,8,0,0,1,29.66,50.3L49.31,70,60.25,60A96,96,0,0,1,224,128Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M222,128a94,94,0,0,1-92.74,94H128a93.43,93.43,0,0,1-64.5-25.65,6,6,0,1,1,8.24-8.72A82,82,0,1,0,70,70l-.19.19L39.44,98H72a6,6,0,0,1,0,12H24a6,6,0,0,1-6-6V56a6,6,0,0,1,12,0V90.34L61.63,61.4A94,94,0,0,1,222,128Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M220,128a92,92,0,0,1-90.77,92H128a91.47,91.47,0,0,1-63.13-25.1,4,4,0,1,1,5.5-5.82A84,84,0,1,0,68.6,68.57l-.13.12L34.3,100H72a4,4,0,0,1,0,8H24a4,4,0,0,1-4-4V56a4,4,0,0,1,8,0V94.89l35-32A92,92,0,0,1,220,128Z" }))
  ]
]), Hu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216.49,184.49l-32,32a12,12,0,0,1-17-17L179,188H48a12,12,0,0,1,0-24H179l-11.52-11.51a12,12,0,0,1,17-17l32,32A12,12,0,0,1,216.49,184.49Zm-145-64a12,12,0,0,0,17-17L77,92H208a12,12,0,0,0,0-24H77L88.49,56.49a12,12,0,0,0-17-17l-32,32a12,12,0,0,0,0,17Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,80v96H48V80Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M42.34,85.66a8,8,0,0,1,0-11.32l32-32A8,8,0,0,1,88,48V72H208a8,8,0,0,1,0,16H88v24a8,8,0,0,1-13.66,5.66Zm171.32,84.68-32-32A8,8,0,0,0,168,144v24H48a8,8,0,0,0,0,16H168v24a8,8,0,0,0,13.66,5.66l32-32A8,8,0,0,0,213.66,170.34Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M212.24,171.76a6,6,0,0,1,0,8.48l-32,32a6,6,0,0,1-8.48-8.48L193.51,182H48a6,6,0,0,1,0-12H193.51l-21.75-21.76a6,6,0,0,1,8.48-8.48ZM75.76,116.24a6,6,0,0,0,8.48-8.48L62.49,86H208a6,6,0,0,0,0-12H62.49L84.24,52.24a6,6,0,0,0-8.48-8.48l-32,32a6,6,0,0,0,0,8.48Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M210.83,173.17a4,4,0,0,1,0,5.66l-32,32a4,4,0,0,1-5.66-5.66L198.34,180H48a4,4,0,0,1,0-8H198.34l-25.17-25.17a4,4,0,0,1,5.66-5.66ZM77.17,114.83a4,4,0,0,0,5.66-5.66L57.66,84H208a4,4,0,0,0,0-8H57.66L82.83,50.83a4,4,0,0,0-5.66-5.66l-32,32a4,4,0,0,0,0,5.66Z" }))
  ]
]), Mu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M92,144a16,16,0,1,1,16-16A16,16,0,0,1,92,144Zm72-32a16,16,0,1,0,16,16A16,16,0,0,0,164,112Zm-14.4,49.85a41,41,0,0,1-43.2,0,12,12,0,1,0-12.8,20.3,65,65,0,0,0,68.8,0,12,12,0,1,0-12.8-20.3ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84.08,84.08,0,0,0-82-83.95c-9.46,14.2-10,27.28-10,28A8,8,0,0,0,136,72a12,12,0,0,1,24,0,32,32,0,0,1-64,0c0-.63.1-10.48,5-23.52A84,84,0,1,0,212,128Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M92,140a12,12,0,1,1,12-12A12,12,0,0,1,92,140Zm72-24a12,12,0,1,0,12,12A12,12,0,0,0,164,116Zm-12.27,45.23a45,45,0,0,1-47.46,0,8,8,0,0,0-8.54,13.54,61,61,0,0,0,64.54,0,8,8,0,0,0-8.54-13.54ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.11,88.11,0,0,0-84.09-87.91C120.32,56.38,120,71.88,120,72a8,8,0,0,0,16,0,8,8,0,0,1,16,0,24,24,0,0,1-48,0c0-.73.13-14.3,8.46-30.63A88,88,0,1,0,216,128Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M134.16,24.1a4,4,0,0,0-3.56,1.81C120.3,41.48,120,55.79,120,56a8,8,0,0,0,9.68,7.79A8.24,8.24,0,0,0,136,55.68,8,8,0,0,1,144.8,48a8.14,8.14,0,0,1,7.2,8.23,24,24,0,0,1-48-.27c0-.63.09-10.78,5.44-24a4,4,0,0,0-4.59-5.39A104.16,104.16,0,0,0,24.07,131.66C26,186.72,71.23,231,126.32,231.9a104,104,0,0,0,7.84-207.8ZM80,127.91a12,12,0,1,1,12,12A12,12,0,0,1,80,127.91Zm80.27,54.77a61,61,0,0,1-64.54,0,8,8,0,0,1,8.54-13.54,45,45,0,0,0,47.46,0,8,8,0,0,1,8.54,13.54ZM164,139.91a12,12,0,1,1,12-12A12,12,0,0,1,164,139.91Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M92,138a10,10,0,1,1,10-10A10,10,0,0,1,92,138Zm72-20a10,10,0,1,0,10,10A10,10,0,0,0,164,118Zm-11.2,44.92a47,47,0,0,1-49.6,0,6,6,0,0,0-6.4,10.16,59,59,0,0,0,62.4,0,6,6,0,1,0-6.4-10.16ZM230,128A102,102,0,1,1,128,26,102.12,102.12,0,0,1,230,128Zm-12,0a90.11,90.11,0,0,0-87.07-89.95C118.3,55.23,118,71.85,118,72a10,10,0,0,0,20,0,6,6,0,0,1,12,0,22,22,0,0,1-44,0c0-.75.15-15.82,10.14-33.22A90,90,0,1,0,218,128Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M92,140a12,12,0,1,1,12-12A12,12,0,0,1,92,140Zm72-24a12,12,0,1,0,12,12A12,12,0,0,0,164,116Zm-12.27,45.23a45,45,0,0,1-47.46,0,8,8,0,0,0-8.54,13.54,61,61,0,0,0,64.54,0,8,8,0,0,0-8.54-13.54ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.11,88.11,0,0,0-84.09-87.91C120.32,56.38,120,71.88,120,72a8,8,0,0,0,16,0,8,8,0,0,1,16,0,24,24,0,0,1-48,0c0-.73.13-14.3,8.46-30.63A88,88,0,1,0,216,128Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M92,136a8,8,0,1,1,8-8A8,8,0,0,1,92,136Zm72-16a8,8,0,1,0,8,8A8,8,0,0,0,164,120Zm-10.13,44.62a49,49,0,0,1-51.74,0,4,4,0,0,0-4.26,6.76,57,57,0,0,0,60.26,0,4,4,0,1,0-4.26-6.76ZM228,128A100,100,0,1,1,128,28,100.11,100.11,0,0,1,228,128Zm-8,0a92.11,92.11,0,0,0-90.06-92C116.26,54.07,116,71.83,116,72a12,12,0,0,0,24,0,4,4,0,0,1,8,0,20,20,0,0,1-40,0c0-.78.16-17.31,12-35.64A92,92,0,1,0,220,128Z" }))
  ]
]), Vu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M244,116V88a20,20,0,0,0-20-20H208V64a20,20,0,0,0-20-20H164a20,20,0,0,0-20,20v52H112V64A20,20,0,0,0,92,44H68A20,20,0,0,0,48,64v4H32A20,20,0,0,0,12,88v28a12,12,0,0,0,0,24v28a20,20,0,0,0,20,20H48v4a20,20,0,0,0,20,20H92a20,20,0,0,0,20-20V140h32v52a20,20,0,0,0,20,20h24a20,20,0,0,0,20-20v-4h16a20,20,0,0,0,20-20V140a12,12,0,0,0,0-24ZM36,164V92H48v72Zm52,24H72V68H88Zm96,0H168V68h16Zm36-24H208V92h12Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M96,64V192a8,8,0,0,1-8,8H64a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H88A8,8,0,0,1,96,64Zm96-8H168a8,8,0,0,0-8,8V192a8,8,0,0,0,8,8h24a8,8,0,0,0,8-8V64A8,8,0,0,0,192,56Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M248,120h-8V88a16,16,0,0,0-16-16H208V64a16,16,0,0,0-16-16H168a16,16,0,0,0-16,16v56H104V64A16,16,0,0,0,88,48H64A16,16,0,0,0,48,64v8H32A16,16,0,0,0,16,88v32H8a8,8,0,0,0,0,16h8v32a16,16,0,0,0,16,16H48v8a16,16,0,0,0,16,16H88a16,16,0,0,0,16-16V136h48v56a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16v-8h16a16,16,0,0,0,16-16V136h8a8,8,0,0,0,0-16ZM32,168V88H48v80Zm56,24H64V64H88V192Zm104,0H168V64h24V175.83c0,.06,0,.11,0,.17s0,.12,0,.17V192Zm32-24H208V88h16Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,64V192a16,16,0,0,1-16,16H168a16,16,0,0,1-16-16V136H104v56a16,16,0,0,1-16,16H72a16,16,0,0,1-16-16V64A16,16,0,0,1,72,48H88a16,16,0,0,1,16,16v56h48V64a16,16,0,0,1,16-16h16A16,16,0,0,1,200,64ZM36,72H32A16,16,0,0,0,16,88v32H8.27A8.18,8.18,0,0,0,0,127.47,8,8,0,0,0,8,136h8v32a16,16,0,0,0,16,16h4a4,4,0,0,0,4-4V76A4,4,0,0,0,36,72Zm220,55.47a8.18,8.18,0,0,0-8.25-7.47H240V88a16,16,0,0,0-16-16h-4a4,4,0,0,0-4,4V180a4,4,0,0,0,4,4h4a16,16,0,0,0,16-16V136h8A8,8,0,0,0,256,127.47Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M248,122H238V88a14,14,0,0,0-14-14H206V64a14,14,0,0,0-14-14H168a14,14,0,0,0-14,14v58H102V64A14,14,0,0,0,88,50H64A14,14,0,0,0,50,64V74H32A14,14,0,0,0,18,88v34H8a6,6,0,0,0,0,12H18v34a14,14,0,0,0,14,14H50v10a14,14,0,0,0,14,14H88a14,14,0,0,0,14-14V134h52v58a14,14,0,0,0,14,14h24a14,14,0,0,0,14-14V182h18a14,14,0,0,0,14-14V134h10a6,6,0,0,0,0-12ZM32,170a2,2,0,0,1-2-2V88a2,2,0,0,1,2-2H50v84Zm58,22a2,2,0,0,1-2,2H64a2,2,0,0,1-2-2V64a2,2,0,0,1,2-2H88a2,2,0,0,1,2,2Zm104,0a2,2,0,0,1-2,2H168a2,2,0,0,1-2-2V64a2,2,0,0,1,2-2h24a2,2,0,0,1,2,2Zm32-24a2,2,0,0,1-2,2H206V86h18a2,2,0,0,1,2,2Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M248,120h-8V88a16,16,0,0,0-16-16H208V64a16,16,0,0,0-16-16H168a16,16,0,0,0-16,16v56H104V64A16,16,0,0,0,88,48H64A16,16,0,0,0,48,64v8H32A16,16,0,0,0,16,88v32H8a8,8,0,0,0,0,16h8v32a16,16,0,0,0,16,16H48v8a16,16,0,0,0,16,16H88a16,16,0,0,0,16-16V136h48v56a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16v-8h16a16,16,0,0,0,16-16V136h8a8,8,0,0,0,0-16ZM32,168V88H48v80Zm56,24H64V64H88V192Zm104,0H168V64h24V175.82c0,.06,0,.12,0,.18s0,.12,0,.18V192Zm32-24H208V88h16Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M248,124H236V88a12,12,0,0,0-12-12H204V64a12,12,0,0,0-12-12H168a12,12,0,0,0-12,12v60H100V64A12,12,0,0,0,88,52H64A12,12,0,0,0,52,64V76H32A12,12,0,0,0,20,88v36H8a4,4,0,0,0,0,8H20v36a12,12,0,0,0,12,12H52v12a12,12,0,0,0,12,12H88a12,12,0,0,0,12-12V132h56v60a12,12,0,0,0,12,12h24a12,12,0,0,0,12-12V180h20a12,12,0,0,0,12-12V132h12a4,4,0,0,0,0-8ZM32,172a4,4,0,0,1-4-4V88a4,4,0,0,1,4-4H52v88Zm60,20a4,4,0,0,1-4,4H64a4,4,0,0,1-4-4V64a4,4,0,0,1,4-4H88a4,4,0,0,1,4,4Zm104,0a4,4,0,0,1-4,4H168a4,4,0,0,1-4-4V64a4,4,0,0,1,4-4h24a4,4,0,0,1,4,4Zm32-24a4,4,0,0,1-4,4H204V84h20a4,4,0,0,1,4,4Z" }))
  ]
]), ku = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,92H211.3A12,12,0,0,0,200,84H136a12,12,0,0,0-11.3,8H68V52a8,8,0,0,1,8-8,8.5,8.5,0,0,1,8.24,6.39,12,12,0,0,0,23.52-4.78A32.22,32.22,0,0,0,44,52V92H16A12,12,0,0,0,4,104v40a60.07,60.07,0,0,0,56,59.85V216a12,12,0,0,0,24,0V204h88v12a12,12,0,0,0,24,0V203.85A60.07,60.07,0,0,0,252,144V104A12,12,0,0,0,240,92Zm-92,16h40v24H148Zm80,36a36,36,0,0,1-36,36H64a36,36,0,0,1-36-36V116h96v28a12,12,0,0,0,12,12h64a12,12,0,0,0,12-12V116h16Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M240,104v40a48,48,0,0,1-48,48H64a48,48,0,0,1-48-48V104H136v40h64V104Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M240,96H208a8,8,0,0,0-8-8H136a8,8,0,0,0-8,8H64V52A12,12,0,0,1,76,40a12.44,12.44,0,0,1,12.16,9.59,8,8,0,0,0,15.68-3.18A28.32,28.32,0,0,0,76,24,28,28,0,0,0,48,52V96H16a8,8,0,0,0-8,8v40a56.06,56.06,0,0,0,56,56v16a8,8,0,0,0,16,0V200h96v16a8,8,0,0,0,16,0V200a56.06,56.06,0,0,0,56-56V104A8,8,0,0,0,240,96Zm-48,8v32H144V104Zm40,40a40,40,0,0,1-40,40H64a40,40,0,0,1-40-40V112H128v32a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V112h24Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,96H216a8,8,0,0,0-8-8H136a8,8,0,0,0-8,8H64V52A12,12,0,0,1,76,40a12.44,12.44,0,0,1,12.16,9.59,8,8,0,0,0,15.68-3.18A28.32,28.32,0,0,0,76,24,28,28,0,0,0,48,52V96H16a8,8,0,0,0-8,8v40a56.06,56.06,0,0,0,56,56v16a8,8,0,0,0,16,0V200h96v16a8,8,0,0,0,16,0V200a56.06,56.06,0,0,0,56-56V104A8,8,0,0,0,240,96Zm-40,8v40H144V104Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,98H206V96a6,6,0,0,0-6-6H136a6,6,0,0,0-6,6v2H62V52A14,14,0,0,1,76,38,14.47,14.47,0,0,1,90.12,49.19a6,6,0,1,0,11.76-2.38A26.32,26.32,0,0,0,76,26,26,26,0,0,0,50,52V98H16a6,6,0,0,0-6,6v40a54.06,54.06,0,0,0,54,54h2v18a6,6,0,0,0,12,0V198H178v18a6,6,0,0,0,12,0V198h2a54.06,54.06,0,0,0,54-54V104A6,6,0,0,0,240,98Zm-98,4h52v36H142Zm92,42a42,42,0,0,1-42,42H64a42,42,0,0,1-42-42V110H130v34a6,6,0,0,0,6,6h64a6,6,0,0,0,6-6V110h28Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,96H208a8,8,0,0,0-8-8H136a8,8,0,0,0-8,8H64V52A12,12,0,0,1,76,40a12.44,12.44,0,0,1,12.16,9.59,8,8,0,0,0,15.68-3.18A28.32,28.32,0,0,0,76,24,28,28,0,0,0,48,52V96H16a8,8,0,0,0-8,8v40a56.06,56.06,0,0,0,56,56v16a8,8,0,0,0,16,0V200h96v16a8,8,0,0,0,16,0V200a56.06,56.06,0,0,0,56-56V104A8,8,0,0,0,240,96Zm-48,8v32H144V104Zm40,40a40,40,0,0,1-40,40H64a40,40,0,0,1-40-40V112H128v32a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V112h24Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,100H204V96a4,4,0,0,0-4-4H136a4,4,0,0,0-4,4v4H60V52A16,16,0,0,1,76,36,16.49,16.49,0,0,1,92.08,48.8a4,4,0,1,0,7.84-1.6A24.32,24.32,0,0,0,76,28,24,24,0,0,0,52,52v48H16a4,4,0,0,0-4,4v40a52.06,52.06,0,0,0,52,52h4v20a4,4,0,0,0,8,0V196H180v20a4,4,0,0,0,8,0V196h4a52.06,52.06,0,0,0,52-52V104A4,4,0,0,0,240,100Zm-100,0h56v40H140Zm96,44a44.05,44.05,0,0,1-44,44H64a44.05,44.05,0,0,1-44-44V108H132v36a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4V108h32Z" }))
  ]
]), bu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M212,68H36V48a12,12,0,0,0-24,0V208a12,12,0,0,0,24,0V180H232v28a12,12,0,0,0,24,0V112A44.05,44.05,0,0,0,212,68ZM100,156H36V92h64Zm132,0H124V92h88a20,20,0,0,1,20,20Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M248,112v56H112V80H216A32,32,0,0,1,248,112Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M216,72H32V48a8,8,0,0,0-16,0V208a8,8,0,0,0,16,0V176H240v32a8,8,0,0,0,16,0V112A40,40,0,0,0,216,72ZM32,88h72v72H32Zm88,72V88h96a24,24,0,0,1,24,24v48Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,72H32V48a8,8,0,0,0-16,0V208a8,8,0,0,0,16,0V176H240v32a8,8,0,0,0,16,0V112A40,40,0,0,0,216,72ZM32,88h72v72H32Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,74H30V48a6,6,0,0,0-12,0V208a6,6,0,0,0,12,0V174H242v34a6,6,0,0,0,12,0V112A38,38,0,0,0,216,74ZM30,86h76v76H30Zm88,76V86h98a26,26,0,0,1,26,26v50Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,72H32V48a8,8,0,0,0-16,0V208a8,8,0,0,0,16,0V176H240v32a8,8,0,0,0,16,0V112A40,40,0,0,0,216,72ZM32,88h72v72H32Zm88,72V88h96a24,24,0,0,1,24,24v48Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,76H28V48a4,4,0,0,0-8,0V208a4,4,0,0,0,8,0V172H244v36a4,4,0,0,0,8,0V112A36,36,0,0,0,216,76ZM28,84h80v80H28Zm88,80V84H216a28,28,0,0,1,28,28v52Z" }))
  ]
]), _u = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232,44H160a43.86,43.86,0,0,0-32,13.85A43.86,43.86,0,0,0,96,44H24A12,12,0,0,0,12,56V200a12,12,0,0,0,12,12H96a20,20,0,0,1,20,20,12,12,0,0,0,24,0,20,20,0,0,1,20-20h72a12,12,0,0,0,12-12V56A12,12,0,0,0,232,44ZM96,188H36V68H96a20,20,0,0,1,20,20V192.81A43.79,43.79,0,0,0,96,188Zm124,0H160a43.71,43.71,0,0,0-20,4.83V88a20,20,0,0,1,20-20h60Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M232,56V200H160a32,32,0,0,0-32,32,32,32,0,0,0-32-32H24V56H96a32,32,0,0,1,32,32,32,32,0,0,1,32-32Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,56V200a8,8,0,0,1-8,8H160a24,24,0,0,0-24,23.94,7.9,7.9,0,0,1-5.12,7.55A8,8,0,0,1,120,232a24,24,0,0,0-24-24H24a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H88a32,32,0,0,1,32,32v87.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V80a32,32,0,0,1,32-32h64A8,8,0,0,1,240,56Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232,50H160a38,38,0,0,0-32,17.55A38,38,0,0,0,96,50H24a6,6,0,0,0-6,6V200a6,6,0,0,0,6,6H96a26,26,0,0,1,26,26,6,6,0,0,0,12,0,26,26,0,0,1,26-26h72a6,6,0,0,0,6-6V56A6,6,0,0,0,232,50ZM96,194H30V62H96a26,26,0,0,1,26,26V204.31A37.86,37.86,0,0,0,96,194Zm130,0H160a37.87,37.87,0,0,0-26,10.32V88a26,26,0,0,1,26-26h66Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232,52H160a36,36,0,0,0-32,19.54A36,36,0,0,0,96,52H24a4,4,0,0,0-4,4V200a4,4,0,0,0,4,4H96a28,28,0,0,1,28,28,4,4,0,0,0,8,0,28,28,0,0,1,28-28h72a4,4,0,0,0,4-4V56A4,4,0,0,0,232,52ZM96,196H28V60H96a28,28,0,0,1,28,28V209.4A35.93,35.93,0,0,0,96,196Zm132,0H160a35.94,35.94,0,0,0-28,13.41V88a28,28,0,0,1,28-28h68Z" }))
  ]
]), Lu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,100h-8.2L205.08,39.88A20,20,0,0,0,186.8,28H69.2A20,20,0,0,0,50.92,39.88L24.2,100H16a12,12,0,0,0,0,24h4v76a20,20,0,0,0,20,20H68a20,20,0,0,0,20-20V180h80v20a20,20,0,0,0,20,20h28a20,20,0,0,0,20-20V124h4a12,12,0,0,0,0-24ZM71.8,52H184.2l21.33,48H50.47ZM64,196H44V180H64Zm128,0V180h20v16Zm20-40H44V124H212Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M184,176h40v24a8,8,0,0,1-8,8H192a8,8,0,0,1-8-8ZM32,200a8,8,0,0,0,8,8H64a8,8,0,0,0,8-8V176H32ZM194.11,44.75A8,8,0,0,0,186.8,40H69.2a8,8,0,0,0-7.31,4.75L32,112H224Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16v-8h96v8a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM80,152H56a8,8,0,0,1,0-16H80a8,8,0,0,1,0,16Zm120,0H176a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM44.31,104,69.2,48H186.8l24.89,56Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,106H227.9L199.59,42.31A14,14,0,0,0,186.8,34H69.2a14,14,0,0,0-12.79,8.31L28.1,106H16a6,6,0,0,0,0,12H26v82a14,14,0,0,0,14,14H64a14,14,0,0,0,14-14V182H178v18a14,14,0,0,0,14,14h24a14,14,0,0,0,14-14V118h10a6,6,0,0,0,0-12ZM67.37,47.19A2,2,0,0,1,69.2,46H186.8a2,2,0,0,1,1.83,1.19L214.77,106H41.23ZM66,200a2,2,0,0,1-2,2H40a2,2,0,0,1-2-2V182H66Zm150,2H192a2,2,0,0,1-2-2V182h28v18A2,2,0,0,1,216,202Zm2-32H38V118H218ZM58,144a6,6,0,0,1,6-6H80a6,6,0,0,1,0,12H64A6,6,0,0,1,58,144Zm112,0a6,6,0,0,1,6-6h16a6,6,0,0,1,0,12H176A6,6,0,0,1,170,144Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,104H229.2L201.42,41.5A16,16,0,0,0,186.8,32H69.2a16,16,0,0,0-14.62,9.5L26.8,104H16a8,8,0,0,0,0,16h8v80a16,16,0,0,0,16,16H64a16,16,0,0,0,16-16V184h96v16a16,16,0,0,0,16,16h24a16,16,0,0,0,16-16V120h8a8,8,0,0,0,0-16ZM69.2,48H186.8l24.89,56H44.31ZM64,200H40V184H64Zm128,0V184h24v16Zm24-32H40V120H216ZM56,144a8,8,0,0,1,8-8H80a8,8,0,0,1,0,16H64A8,8,0,0,1,56,144Zm112,0a8,8,0,0,1,8-8h16a8,8,0,0,1,0,16H176A8,8,0,0,1,168,144Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,108H226.6L197.77,43.13a12,12,0,0,0-11-7.13H69.2a12,12,0,0,0-11,7.13L29.4,108H16a4,4,0,0,0,0,8H28v84a12,12,0,0,0,12,12H64a12,12,0,0,0,12-12V180H180v20a12,12,0,0,0,12,12h24a12,12,0,0,0,12-12V116h12a4,4,0,0,0,0-8ZM65.54,46.38A4,4,0,0,1,69.2,44H186.8a4,4,0,0,1,3.66,2.38L217.84,108H38.16ZM68,200a4,4,0,0,1-4,4H40a4,4,0,0,1-4-4V180H68Zm148,4H192a4,4,0,0,1-4-4V180h32v20A4,4,0,0,1,216,204Zm4-32H36V116H220ZM60,144a4,4,0,0,1,4-4H80a4,4,0,0,1,0,8H64A4,4,0,0,1,60,144Zm112,0a4,4,0,0,1,4-4h16a4,4,0,0,1,0,8H176A4,4,0,0,1,172,144Z" }))
  ]
]), ju = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,96l-80,80L48,96Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M215.39,92.94A8,8,0,0,0,208,88H48a8,8,0,0,0-5.66,13.66l80,80a8,8,0,0,0,11.32,0l80-80A8,8,0,0,0,215.39,92.94ZM128,164.69,67.31,104H188.69Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M212.24,100.24l-80,80a6,6,0,0,1-8.48,0l-80-80a6,6,0,0,1,8.48-8.48L128,167.51l75.76-75.75a6,6,0,0,1,8.48,8.48Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M210.83,98.83l-80,80a4,4,0,0,1-5.66,0l-80-80a4,4,0,0,1,5.66-5.66L128,170.34l77.17-77.17a4,4,0,1,1,5.66,5.66Z" }))
  ]
]), Su = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M160,48V208L80,128Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M163.06,40.61a8,8,0,0,0-8.72,1.73l-80,80a8,8,0,0,0,0,11.32l80,80A8,8,0,0,0,168,208V48A8,8,0,0,0,163.06,40.61ZM152,188.69,91.31,128,152,67.31Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M168,48V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,168,48Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M162.83,205.17a4,4,0,0,1-5.66,5.66l-80-80a4,4,0,0,1,0-5.66l80-80a4,4,0,1,1,5.66,5.66L85.66,128Z" }))
  ]
]), Nu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176,128,96,208V48Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M181.66,122.34l-80-80A8,8,0,0,0,88,48V208a8,8,0,0,0,13.66,5.66l80-80A8,8,0,0,0,181.66,122.34ZM104,188.69V67.31L164.69,128Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M178.83,130.83l-80,80a4,4,0,0,1-5.66-5.66L170.34,128,93.17,50.83a4,4,0,0,1,5.66-5.66l80,80A4,4,0,0,1,178.83,130.83Z" }))
  ]
]), Fu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M184.49,167.51a12,12,0,0,1,0,17l-48,48a12,12,0,0,1-17,0l-48-48a12,12,0,0,1,17-17L128,207l39.51-39.52A12,12,0,0,1,184.49,167.51Zm-96-79L128,49l39.51,39.52a12,12,0,0,0,17-17l-48-48a12,12,0,0,0-17,0l-48,48a12,12,0,0,0,17,17Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M80,176h96l-48,48ZM128,32,80,80h96Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M176,168H80a8,8,0,0,0-5.66,13.66l48,48a8,8,0,0,0,11.32,0l48-48A8,8,0,0,0,176,168Zm-48,44.69L99.31,184h57.38ZM80,88h96a8,8,0,0,0,5.66-13.66l-48-48a8,8,0,0,0-11.32,0l-48,48A8,8,0,0,0,80,88Zm48-44.69L156.69,72H99.31Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M72.61,83.06a8,8,0,0,1,1.73-8.72l48-48a8,8,0,0,1,11.32,0l48,48A8,8,0,0,1,176,88H80A8,8,0,0,1,72.61,83.06ZM176,168H80a8,8,0,0,0-5.66,13.66l48,48a8,8,0,0,0,11.32,0l48-48A8,8,0,0,0,176,168Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M180.24,171.76a6,6,0,0,1,0,8.48l-48,48a6,6,0,0,1-8.48,0l-48-48a6,6,0,0,1,8.48-8.48L128,215.51l43.76-43.75A6,6,0,0,1,180.24,171.76Zm-96-87.52L128,40.49l43.76,43.75a6,6,0,0,0,8.48-8.48l-48-48a6,6,0,0,0-8.48,0l-48,48a6,6,0,0,0,8.48,8.48Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M181.66,170.34a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-48-48a8,8,0,0,1,11.32-11.32L128,212.69l42.34-42.35A8,8,0,0,1,181.66,170.34Zm-96-84.68L128,43.31l42.34,42.35a8,8,0,0,0,11.32-11.32l-48-48a8,8,0,0,0-11.32,0l-48,48A8,8,0,0,0,85.66,85.66Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M178.83,173.17a4,4,0,0,1,0,5.66l-48,48a4,4,0,0,1-5.66,0l-48-48a4,4,0,0,1,5.66-5.66L128,218.34l45.17-45.17A4,4,0,0,1,178.83,173.17Zm-96-90.34L128,37.66l45.17,45.17a4,4,0,1,0,5.66-5.66l-48-48a4,4,0,0,0-5.66,0l-48,48a4,4,0,0,0,5.66,5.66Z" }))
  ]
]), Cu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,196h-4V40a12,12,0,0,0-12-12H152a12,12,0,0,0-12,12V76H96A12,12,0,0,0,84,88v36H48a12,12,0,0,0-12,12v60H32a12,12,0,0,0,0,24H224a12,12,0,0,0,0-24ZM164,52h32V196H164Zm-56,48h32v96H108ZM60,148H84v48H60Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,40V208H152V40Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1,0-16h8V136a8,8,0,0,1,8-8H72a8,8,0,0,1,8,8v64H96V88a8,8,0,0,1,8-8h32a8,8,0,0,1,8,8V200h16V40a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8V200h8A8,8,0,0,1,232,208Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,202H214V40a6,6,0,0,0-6-6H152a6,6,0,0,0-6,6V82H96a6,6,0,0,0-6,6v42H48a6,6,0,0,0-6,6v66H32a6,6,0,0,0,0,12H224a6,6,0,0,0,0-12ZM158,46h44V202H158ZM102,94h44V202H102ZM54,142H90v60H54Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,204H212V40a4,4,0,0,0-4-4H152a4,4,0,0,0-4,4V84H96a4,4,0,0,0-4,4v44H48a4,4,0,0,0-4,4v68H32a4,4,0,0,0,0,8H224a4,4,0,0,0,0-8ZM156,44h48V204H156ZM100,92h48V204H100ZM52,140H92v64H52Z" }))
  ]
]), zu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M228.24,76.24l-128,128a6,6,0,0,1-8.48,0l-56-56a6,6,0,0,1,8.48-8.48L96,191.51,219.76,67.76a6,6,0,0,1,8.48,8.48Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M226.83,74.83l-128,128a4,4,0,0,1-5.66,0l-56-56a4,4,0,0,1,5.66-5.66L96,194.34,221.17,69.17a4,4,0,1,1,5.66,5.66Z" }))
  ]
]), $u = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M172.24,99.76a6,6,0,0,1,0,8.48l-56,56a6,6,0,0,1-8.48,0l-24-24a6,6,0,0,1,8.48-8.48L112,151.51l51.76-51.75A6,6,0,0,1,172.24,99.76ZM230,128A102,102,0,1,1,128,26,102.12,102.12,0,0,1,230,128Zm-12,0a90,90,0,1,0-90,90A90.1,90.1,0,0,0,218,128Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M170.83,101.17a4,4,0,0,1,0,5.66l-56,56a4,4,0,0,1-5.66,0l-24-24a4,4,0,0,1,5.66-5.66L112,154.34l53.17-53.17A4,4,0,0,1,170.83,101.17ZM228,128A100,100,0,1,1,128,28,100.11,100.11,0,0,1,228,128Zm-8,0a92,92,0,1,0-92,92A92.1,92.1,0,0,0,220,128Z" }))
  ]
]), Ru = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232,128A104,104,0,1,1,128,24,104.13,104.13,0,0,1,232,128Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm0,192a90,90,0,1,1,90-90A90.1,90.1,0,0,1,128,218Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,28A100,100,0,1,0,228,128,100.11,100.11,0,0,0,128,28Zm0,192a92,92,0,1,1,92-92A92.1,92.1,0,0,1,128,220Z" }))
  ]
]), Tu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm0,192a90,90,0,1,1,90-90A90.1,90.1,0,0,1,128,218Zm62-90a6,6,0,0,1-6,6H128a6,6,0,0,1-6-6V72a6,6,0,0,1,12,0v50h50A6,6,0,0,1,190,128Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,28A100,100,0,1,0,228,128,100.11,100.11,0,0,0,128,28Zm0,192a92,92,0,1,1,92-92A92.1,92.1,0,0,1,128,220Zm60-92a4,4,0,0,1-4,4H128a4,4,0,0,1-4-4V72a4,4,0,0,1,8,0v52h52A4,4,0,0,1,188,128Z" }))
  ]
]), Pu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M160,36A92.09,92.09,0,0,0,79,84.36,68,68,0,1,0,72,220h88a92,92,0,0,0,0-184Zm0,160H72a44,44,0,0,1-1.82-88A91.86,91.86,0,0,0,68,128a12,12,0,0,0,24,0,68,68,0,1,1,68,68Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M240,128a80,80,0,0,1-80,80H72A56,56,0,1,1,85.92,97.74l0,.1A80,80,0,0,1,240,128Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M160.06,40A88.1,88.1,0,0,0,81.29,88.67h0A87.48,87.48,0,0,0,72,127.73,8.18,8.18,0,0,1,64.57,136,8,8,0,0,1,56,128a103.66,103.66,0,0,1,5.34-32.92,4,4,0,0,0-4.75-5.18A64.09,64.09,0,0,0,8,152c0,35.19,29.75,64,65,64H160a88.09,88.09,0,0,0,87.93-91.48C246.11,77.54,207.07,40,160.06,40Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M160,42A86.11,86.11,0,0,0,82.43,90.88,62,62,0,1,0,72,214h88a86,86,0,0,0,0-172Zm0,160H72a50,50,0,0,1,0-100,50.67,50.67,0,0,1,5.91.35A85.61,85.61,0,0,0,74,128a6,6,0,0,0,12,0,74,74,0,1,1,74,74Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M160,44A84.11,84.11,0,0,0,83.59,93.12,60.71,60.71,0,0,0,72,92a60,60,0,0,0,0,120h88a84,84,0,0,0,0-168Zm0,160H72a52,52,0,1,1,8.55-103.3A83.66,83.66,0,0,0,76,128a4,4,0,0,0,8,0,76,76,0,1,1,76,76Z" }))
  ]
]), Iu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M120,208H72a12,12,0,0,1,0-24h48a12,12,0,0,1,0,24Zm64-24H160a12,12,0,0,0,0,24h24a12,12,0,0,0,0-24Zm-24,36H104a12,12,0,0,0,0,24h56a12,12,0,0,0,0-24ZM232,96a76.08,76.08,0,0,1-76,76H76A52,52,0,1,1,85,68.78,76,76,0,0,1,232,96Zm-24,0a52,52,0,0,0-104,0,12,12,0,0,1-24,0c0-1.24,0-2.48.09-3.71A29.28,29.28,0,0,0,76,92a28,28,0,0,0,0,56h80A52.06,52.06,0,0,0,208,96Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M224,100a68,68,0,0,1-68,68H76A44,44,0,1,1,90.2,82.34v.11A68.06,68.06,0,0,1,224,100Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M120,208H72a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm64-16H160a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Zm-24,32H104a8,8,0,0,0,0,16h56a8,8,0,0,0,0-16Zm72-124a76.08,76.08,0,0,1-76,76H76A52,52,0,0,1,76,72a53.26,53.26,0,0,1,8.92.76A76.08,76.08,0,0,1,232,100Zm-16,0A60.06,60.06,0,0,0,96,96.46a8,8,0,0,1-16-.92q.21-3.66.77-7.23A38.11,38.11,0,0,0,76,88a36,36,0,0,0,0,72h80A60.07,60.07,0,0,0,216,100Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M168,232a8,8,0,0,1-8,8H104a8,8,0,0,1,0-16h56A8,8,0,0,1,168,232Zm-40-32a8,8,0,0,0-8-8H72a8,8,0,0,0,0,16h48A8,8,0,0,0,128,200Zm56-8H160a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Zm47.87-96.45a76,76,0,0,0-151.78.73A8.18,8.18,0,0,1,72,104l-.6,0A8.14,8.14,0,0,1,64,95.39a92.48,92.48,0,0,1,2.33-16.51,4,4,0,0,0-5-4.78A52.09,52.09,0,0,0,24,124.36C24.2,153.07,48.12,176,76.84,176H156A76.08,76.08,0,0,0,231.87,95.55Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M120,206H72a6,6,0,0,1,0-12h48a6,6,0,0,1,0,12Zm64-12H160a6,6,0,0,0,0,12h24a6,6,0,0,0,0-12Zm-24,32H104a6,6,0,0,0,0,12h56a6,6,0,0,0,0-12Zm70-126a74.09,74.09,0,0,1-74,74H76A50,50,0,1,1,86.2,75,74.08,74.08,0,0,1,230,100Zm-12,0A62.06,62.06,0,0,0,94,96.35a6,6,0,0,1-12-.7,75.84,75.84,0,0,1,1.07-9A38,38,0,1,0,76,162h80A62.07,62.07,0,0,0,218,100Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M120,208H72a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm64-16H160a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Zm-24,32H104a8,8,0,0,0,0,16h56a8,8,0,0,0,0-16Zm72-124a76.08,76.08,0,0,1-76,76H76A52,52,0,0,1,76,72a53.26,53.26,0,0,1,8.92.76A76.08,76.08,0,0,1,232,100Zm-16,0A60.06,60.06,0,0,0,96,96.46a8,8,0,0,1-16-.92q.21-3.66.77-7.23A38.11,38.11,0,0,0,76,88a36,36,0,0,0,0,72h80A60.07,60.07,0,0,0,216,100Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M120,204H72a4,4,0,0,1,0-8h48a4,4,0,0,1,0,8Zm64-8H160a4,4,0,0,0,0,8h24a4,4,0,0,0,0-8Zm-24,32H104a4,4,0,0,0,0,8h56a4,4,0,0,0,0-8Zm68-128a72.08,72.08,0,0,1-72,72H76A48,48,0,1,1,87.51,77.39,72.08,72.08,0,0,1,228,100Zm-8,0A64.06,64.06,0,0,0,92,96.23a4,4,0,0,1-8-.46,71.63,71.63,0,0,1,1.42-10.65A40,40,0,1,0,76,164h80A64.07,64.07,0,0,0,220,100Z" }))
  ]
]), Ou = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M156,12A80.22,80.22,0,0,0,82.39,60.36,56.76,56.76,0,0,0,76,60a56,56,0,0,0,0,112h30.81l-13.1,21.82A12,12,0,0,0,104,212h18.81l-13.1,21.82a12,12,0,1,0,20.58,12.35l24-40A12,12,0,0,0,144,188H125.19l9.6-16H156a80,80,0,0,0,0-160Zm0,136H76a32,32,0,0,1,0-64h.28c-.11,1.1-.2,2.2-.26,3.3a12,12,0,1,0,24,1.39A56.06,56.06,0,1,1,156,148Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M224,92a68,68,0,0,1-68,68H76A44,44,0,1,1,90.2,74.34v.11A68.06,68.06,0,0,1,224,92Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M156,16A76.2,76.2,0,0,0,84.92,64.76,53.26,53.26,0,0,0,76,64a52,52,0,0,0,0,104h37.87L97.14,195.88A8,8,0,0,0,104,208h25.87l-16.73,27.88a8,8,0,0,0,13.72,8.24l24-40A8,8,0,0,0,144,192H118.13l14.4-24H156a76,76,0,0,0,0-152Zm0,136H76a36,36,0,0,1,0-72,38.11,38.11,0,0,1,4.78.31q-.56,3.57-.77,7.23a8,8,0,0,0,16,.92A60.06,60.06,0,1,1,156,152Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M156,168H132.53l-14.4,24H144a8,8,0,0,1,6.86,12.12l-24,40a8,8,0,0,1-13.72-8.24L129.87,208H104a8,8,0,0,1-6.86-12.12L113.87,168h-37C48.12,168,24.2,145.07,24,116.36A52.09,52.09,0,0,1,61.35,66.1a4,4,0,0,1,5,4.78A92.48,92.48,0,0,0,64,87.39,8.14,8.14,0,0,0,71.41,96l.6,0a8.18,8.18,0,0,0,8.08-7.72A76,76,0,1,1,156,168Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M156,18A74.21,74.21,0,0,0,86.11,67.3a6.18,6.18,0,0,0-1.83-.62A50.83,50.83,0,0,0,76,66a50,50,0,0,0,0,100h41.4L98.85,196.91A6,6,0,0,0,104,206h29.4l-18.55,30.91a6,6,0,0,0,10.3,6.18l24-40A6,6,0,0,0,144,194H114.6l16.8-28H156a74,74,0,0,0,0-148Zm0,136H76a38,38,0,1,1,6.31-75.48,6.82,6.82,0,0,0,.79.08A72.86,72.86,0,0,0,82,87.65a6,6,0,0,0,12,.7A62.06,62.06,0,1,1,156,154Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M156,16A76.2,76.2,0,0,0,84.92,64.76,53.26,53.26,0,0,0,76,64a52,52,0,0,0,0,104h37.87L97.14,195.88A8,8,0,0,0,104,208h25.87l-16.73,27.88a8,8,0,0,0,13.72,8.24l24-40A8,8,0,0,0,144,192H118.13l14.4-24H156a76,76,0,0,0,0-152Zm0,136H76a36,36,0,0,1,0-72,38.11,38.11,0,0,1,4.78.31q-.56,3.57-.77,7.23a8,8,0,0,0,16,.92A60.06,60.06,0,1,1,156,152Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M156,20A72.19,72.19,0,0,0,87.51,69.39,48,48,0,1,0,76,164h44.94l-20.37,33.94A4,4,0,0,0,104,204h32.94l-20.37,33.94a4,4,0,0,0,6.86,4.12l24-40A4,4,0,0,0,144,196H111.06l19.2-32H156a72,72,0,0,0,0-144Zm0,136H76a40,40,0,1,1,9.43-78.88A71.63,71.63,0,0,0,84,87.77a4,4,0,0,0,8,.46A64.06,64.06,0,1,1,156,156Z" }))
  ]
]), Du = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M172,68c-1.66,0-3.31.06-4.95.16a75.93,75.93,0,0,0-58-62.23A12,12,0,0,0,94.68,20.31,52.05,52.05,0,0,1,32.3,82.68,12,12,0,0,0,17.93,97.07a76.61,76.61,0,0,0,27.91,43.27A56,56,0,0,0,92,228h80a80,80,0,0,0,0-160ZM119.89,36a51.64,51.64,0,0,1,23.68,37.17,80.39,80.39,0,0,0-45.18,43.15A56.5,56.5,0,0,0,92,116a55.69,55.69,0,0,0-28.23,7.66,52.69,52.69,0,0,1-15.63-15.77A76.11,76.11,0,0,0,119.89,36ZM172,204H92a32,32,0,0,1,0-64h.28c-.11,1.1-.2,2.2-.26,3.3a12,12,0,0,0,24,1.4,55.78,55.78,0,0,1,1.74-11l.15-.55A56.06,56.06,0,1,1,172,204Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M106.31,130.38ZM102.38,17.62h0A64.06,64.06,0,0,1,25.62,94.38h0A64.12,64.12,0,0,0,63,138.93h0a44.08,44.08,0,0,1,43.33-8.54,68.13,68.13,0,0,1,45.47-47.32l.15,0c0-1,.07-2,.07-3A64,64,0,0,0,102.38,17.62Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M172,72a76.45,76.45,0,0,0-12.36,1A71.93,71.93,0,0,0,104.17,9.83a8,8,0,0,0-9.59,9.58A56.05,56.05,0,0,1,40,88a56.45,56.45,0,0,1-12.59-1.42,8,8,0,0,0-9.59,9.59,72.22,72.22,0,0,0,32.29,45.06A52,52,0,0,0,92,224h80a76,76,0,0,0,0-152ZM37.37,104c.87,0,1.75,0,2.63,0a72.08,72.08,0,0,0,72-72c0-.89,0-1.78,0-2.67a55.63,55.63,0,0,1,32,48,76.28,76.28,0,0,0-43,43.4A52,52,0,0,0,62,129.59,56.22,56.22,0,0,1,37.37,104ZM172,208H92a36,36,0,1,1,4.78-71.69c-.37,2.37-.63,4.79-.77,7.23a8,8,0,0,0,16,.92,58.91,58.91,0,0,1,1.88-11.81c0-.16.09-.32.12-.48A60.06,60.06,0,1,1,172,208Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M172,72a76.35,76.35,0,0,0-12.36,1A71.93,71.93,0,0,0,104.17,9.83a8,8,0,0,0-9.59,9.58A56.05,56.05,0,0,1,40,88a56.45,56.45,0,0,1-12.59-1.42,8,8,0,0,0-9.59,9.59,72.22,72.22,0,0,0,32.29,45.06A52,52,0,0,0,92,224h80a76,76,0,0,0,0-152ZM37.37,104c.87,0,1.75,0,2.63,0a72.08,72.08,0,0,0,72-72c0-.89,0-1.78,0-2.67a55.64,55.64,0,0,1,32,48.05A76.4,76.4,0,0,0,101,120.78a52.38,52.38,0,0,0-9-.78,51.69,51.69,0,0,0-30,9.59A56.22,56.22,0,0,1,37.37,104Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M172,74a74.41,74.41,0,0,0-14.17,1.36,70,70,0,0,0-54.11-63.59A6,6,0,0,0,96.53,19,58.06,58.06,0,0,1,27,88.53a6,6,0,0,0-7.19,7.19,70.22,70.22,0,0,0,33.3,44.95A50,50,0,0,0,92,222h80a74,74,0,0,0,0-148ZM34.22,101.76Q37.1,102,40,102a70.08,70.08,0,0,0,70-70c0-1.94-.08-3.88-.24-5.8A57.64,57.64,0,0,1,146,78.71,74.32,74.32,0,0,0,102.2,123,50.36,50.36,0,0,0,92,122a49.74,49.74,0,0,0-29.86,9.92A58.24,58.24,0,0,1,34.22,101.76ZM172,210H92a38,38,0,1,1,7.08-75.34,75.84,75.84,0,0,0-1.07,9,6,6,0,0,0,12,.7,61.54,61.54,0,0,1,2-12.24c0-.15.08-.29.11-.43A62.06,62.06,0,1,1,172,210Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M172,72a76.45,76.45,0,0,0-12.36,1A71.93,71.93,0,0,0,104.17,9.83a8,8,0,0,0-9.59,9.58A56.05,56.05,0,0,1,40,88a56.45,56.45,0,0,1-12.59-1.42,8,8,0,0,0-9.59,9.59,72.22,72.22,0,0,0,32.29,45.06A52,52,0,0,0,92,224h80a76,76,0,0,0,0-152ZM37.37,104c.87,0,1.75,0,2.63,0a72.08,72.08,0,0,0,72-72c0-.89,0-1.78,0-2.67a55.63,55.63,0,0,1,32,48,76.28,76.28,0,0,0-43,43.4A52,52,0,0,0,62,129.59,56.22,56.22,0,0,1,37.37,104ZM172,208H92a36,36,0,1,1,4.78-71.69c-.37,2.37-.63,4.79-.77,7.23a8,8,0,0,0,16,.92,58.91,58.91,0,0,1,1.88-11.81c0-.16.09-.32.12-.48A60.06,60.06,0,1,1,172,208Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M172,76A72,72,0,0,0,156,77.81a68,68,0,0,0-52.68-64.09,4,4,0,0,0-4.79,4.8,60.05,60.05,0,0,1-72,72,4,4,0,0,0-4.8,4.8A68.2,68.2,0,0,0,56.17,140.1,48,48,0,0,0,92,220h80a72,72,0,0,0,0-144ZM31.22,99.44A69.46,69.46,0,0,0,40,100a68.07,68.07,0,0,0,68-68,69.74,69.74,0,0,0-.56-8.79A59.66,59.66,0,0,1,148,80v.11a72.27,72.27,0,0,0-44.49,45.28A48.28,48.28,0,0,0,92,124a47.75,47.75,0,0,0-29.61,10.26A60.21,60.21,0,0,1,31.22,99.44ZM172,212H92a40,40,0,1,1,9.43-78.88A71.63,71.63,0,0,0,100,143.77a4,4,0,0,0,8,.46,64.3,64.3,0,0,1,2-12.67c0-.12.07-.24.09-.36A64.06,64.06,0,1,1,172,212Z" }))
  ]
]), Bu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M156,12A80.22,80.22,0,0,0,82.39,60.36,56.76,56.76,0,0,0,76,60a56,56,0,0,0,0,112h29.58L86,201.34a12,12,0,1,0,20,13.32L134.42,172H156a80,80,0,0,0,0-160Zm0,136H76a32,32,0,0,1,0-64h.28c-.11,1.1-.2,2.2-.26,3.3a12,12,0,1,0,24,1.39A56.06,56.06,0,1,1,156,148Zm.65,58.66-26.67,40a12,12,0,1,1-20-13.32l26.66-40a12,12,0,1,1,20,13.32Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M224,92a68,68,0,0,1-68,68H76A44,44,0,1,1,90.2,74.34v.11A68.06,68.06,0,0,1,224,92Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M158.66,196.44l-32,48a8,8,0,1,1-13.32-8.88l32-48a8,8,0,0,1,13.32,8.88ZM232,92a76.08,76.08,0,0,1-76,76H132.28l-29.62,44.44a8,8,0,1,1-13.32-8.88L113.05,168H76A52,52,0,0,1,76,64a53.26,53.26,0,0,1,8.92.76A76.08,76.08,0,0,1,232,92Zm-16,0A60.06,60.06,0,0,0,96,88.46a8,8,0,0,1-16-.92q.21-3.66.77-7.23A38.11,38.11,0,0,0,76,80a36,36,0,0,0,0,72h80A60.07,60.07,0,0,0,216,92Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M158.66,196.44l-32,48a8,8,0,1,1-13.32-8.88l32-48a8,8,0,0,1,13.32,8.88ZM231.87,87.55a76,76,0,0,0-151.78.73A8.18,8.18,0,0,1,72,96l-.6,0A8.14,8.14,0,0,1,64,87.39a92.48,92.48,0,0,1,2.33-16.51,4,4,0,0,0-5-4.78A52.09,52.09,0,0,0,24,116.36C24.2,145.07,48.12,168,76.84,168h36.21L89.34,203.56a8,8,0,0,0,13.32,8.88L132.28,168H156A76.08,76.08,0,0,0,231.87,87.55Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M157,195.33l-32,48a6,6,0,1,1-10-6.66l32-48a6,6,0,0,1,10,6.66ZM230,92a74.09,74.09,0,0,1-74,74H131.21L101,211.33a6,6,0,1,1-10-6.66L116.79,166H76A50,50,0,1,1,86.2,67,74.08,74.08,0,0,1,230,92Zm-12,0A62.06,62.06,0,0,0,94,88.35a6,6,0,0,1-12-.7,75.84,75.84,0,0,1,1.07-9A38,38,0,1,0,76,154h80A62.07,62.07,0,0,0,218,92Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M158.66,196.44l-32,48a8,8,0,1,1-13.32-8.88l32-48a8,8,0,0,1,13.32,8.88ZM232,92a76.08,76.08,0,0,1-76,76H132.28l-29.62,44.44a8,8,0,1,1-13.32-8.88L113.05,168H76A52,52,0,0,1,76,64a53.26,53.26,0,0,1,8.92.76A76.08,76.08,0,0,1,232,92Zm-16,0A60.06,60.06,0,0,0,96,88.46a8,8,0,0,1-16-.92q.21-3.66.77-7.23A38.11,38.11,0,0,0,76,80a36,36,0,0,0,0,72h80A60.07,60.07,0,0,0,216,92Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M155.33,194.22l-32,48a4,4,0,1,1-6.66-4.44l32-48a4,4,0,0,1,6.66,4.44ZM228,92a72.08,72.08,0,0,1-72,72H130.14L99.33,210.22a4,4,0,1,1-6.66-4.44L120.53,164H76A48,48,0,1,1,87.51,69.39,72.08,72.08,0,0,1,228,92Zm-8,0A64.06,64.06,0,0,0,92,88.23a4,4,0,0,1-8-.46,71.63,71.63,0,0,1,1.42-10.65A40,40,0,1,0,76,156h80A64.07,64.07,0,0,0,220,92Z" }))
  ]
]), Uu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M184,208a16,16,0,1,1-16-16A16,16,0,0,1,184,208Zm-64-16a16,16,0,1,0,16,16A16,16,0,0,0,120,192Zm-48,0a16,16,0,1,0,16,16A16,16,0,0,0,72,192ZM236,92a80.09,80.09,0,0,1-80,80H76A56,56,0,0,1,76,60a56.76,56.76,0,0,1,6.39.36A80.08,80.08,0,0,1,236,92Zm-24,0a56.06,56.06,0,0,0-112-3.31,12,12,0,1,1-24-1.38c.06-1.11.15-2.21.26-3.31H76a32,32,0,0,0,0,64h80A56.06,56.06,0,0,0,212,92Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M224,92a68,68,0,0,1-68,68H76A44,44,0,1,1,90.2,74.34v.11A68.06,68.06,0,0,1,224,92Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M88,196a12,12,0,1,1-12-12A12,12,0,0,1,88,196Zm28,4a12,12,0,1,0,12,12A12,12,0,0,0,116,200Zm48-16a12,12,0,1,0,12,12A12,12,0,0,0,164,184ZM68,224a12,12,0,1,0,12,12A12,12,0,0,0,68,224Zm88,0a12,12,0,1,0,12,12A12,12,0,0,0,156,224ZM232,92a76.08,76.08,0,0,1-76,76H76A52,52,0,0,1,76,64a53.26,53.26,0,0,1,8.92.76A76.08,76.08,0,0,1,232,92Zm-16,0A60.06,60.06,0,0,0,96,88.46a8,8,0,0,1-16-.92q.21-3.66.77-7.23A38.11,38.11,0,0,0,76,80a36,36,0,0,0,0,72h80A60.07,60.07,0,0,0,216,92Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M88,196a12,12,0,1,1-12-12A12,12,0,0,1,88,196Zm28,4a12,12,0,1,0,12,12A12,12,0,0,0,116,200Zm48-16a12,12,0,1,0,12,12A12,12,0,0,0,164,184ZM68,224a12,12,0,1,0,12,12A12,12,0,0,0,68,224Zm88,0a12,12,0,1,0,12,12A12,12,0,0,0,156,224ZM231.87,87.55a76,76,0,0,0-151.78.73A8.18,8.18,0,0,1,72,96l-.6,0A8.14,8.14,0,0,1,64,87.39a92.48,92.48,0,0,1,2.33-16.51,4,4,0,0,0-5-4.78A52.09,52.09,0,0,0,24,116.36C24.2,145.07,48.12,168,76.84,168H156A76.08,76.08,0,0,0,231.87,87.55Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M86,196a10,10,0,1,1-10-10A10,10,0,0,1,86,196Zm30,6a10,10,0,1,0,10,10A10,10,0,0,0,116,202Zm48-16a10,10,0,1,0,10,10A10,10,0,0,0,164,186ZM68,226a10,10,0,1,0,10,10A10,10,0,0,0,68,226Zm88,0a10,10,0,1,0,10,10A10,10,0,0,0,156,226ZM230,92a74.09,74.09,0,0,1-74,74H76A50,50,0,1,1,86.2,67,74.08,74.08,0,0,1,230,92Zm-12,0A62.06,62.06,0,0,0,94,88.35a6,6,0,0,1-12-.7,75.84,75.84,0,0,1,1.07-9A38,38,0,1,0,76,154h80A62.07,62.07,0,0,0,218,92Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M88,196a12,12,0,1,1-12-12A12,12,0,0,1,88,196Zm28,4a12,12,0,1,0,12,12A12,12,0,0,0,116,200Zm48-16a12,12,0,1,0,12,12A12,12,0,0,0,164,184ZM68,224a12,12,0,1,0,12,12A12,12,0,0,0,68,224Zm88,0a12,12,0,1,0,12,12A12,12,0,0,0,156,224ZM232,92a76.08,76.08,0,0,1-76,76H76A52,52,0,0,1,76,64a53.26,53.26,0,0,1,8.92.76A76.08,76.08,0,0,1,232,92Zm-16,0A60.06,60.06,0,0,0,96,88.46a8,8,0,0,1-16-.92q.21-3.66.77-7.23A38.11,38.11,0,0,0,76,80a36,36,0,0,0,0,72h80A60.07,60.07,0,0,0,216,92Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M84,196a8,8,0,1,1-8-8A8,8,0,0,1,84,196Zm32,8a8,8,0,1,0,8,8A8,8,0,0,0,116,204Zm48-16a8,8,0,1,0,8,8A8,8,0,0,0,164,188ZM68,228a8,8,0,1,0,8,8A8,8,0,0,0,68,228Zm88,0a8,8,0,1,0,8,8A8,8,0,0,0,156,228ZM228,92a72.08,72.08,0,0,1-72,72H76A48,48,0,1,1,87.51,69.39,72.08,72.08,0,0,1,228,92Zm-8,0A64.06,64.06,0,0,0,92,88.23a4,4,0,0,1-8-.46,71.63,71.63,0,0,1,1.42-10.65A40,40,0,1,0,76,156h80A64.07,64.07,0,0,0,220,92Z" }))
  ]
]), Wu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M164,68a80.39,80.39,0,0,0-18.46,2.15,59.87,59.87,0,0,0-6-7.42l7.57-10.82a12,12,0,0,0-19.66-13.77L119.87,49A59.85,59.85,0,0,0,97.61,44l-2.3-13a12,12,0,0,0-23.63,4.17l2.3,13A60,60,0,0,0,54.77,60.47L43.91,52.86A12,12,0,0,0,30.14,72.52L41,80.11A59.45,59.45,0,0,0,36,102.36l-13,2.3a12,12,0,0,0,2.07,23.82,12.59,12.59,0,0,0,2.1-.18l13-2.3a59.29,59.29,0,0,0,3.44,7.25A56,56,0,0,0,84,228h80a80,80,0,0,0,0-160ZM96,68a36,36,0,0,1,26.45,11.61,80.37,80.37,0,0,0-32.06,36.75A56.5,56.5,0,0,0,84,116a55.84,55.84,0,0,0-20.33,3.83A36,36,0,0,1,96,68Zm68,136H84a32,32,0,0,1,0-64h.28c-.11,1.1-.2,2.2-.26,3.3a12,12,0,0,0,24,1.4,55.78,55.78,0,0,1,1.74-11l.15-.55A56.06,56.06,0,1,1,164,204Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M139.84,84.41v0a68.22,68.22,0,0,0-41.65,46v-.11a44.08,44.08,0,0,0-38.54,5h0a48,48,0,1,1,80.19-50.94Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M164,72a76.2,76.2,0,0,0-20.26,2.73,55.63,55.63,0,0,0-9.41-11.54l9.51-13.57a8,8,0,1,0-13.11-9.18L121.22,54A55.9,55.9,0,0,0,96,48c-.58,0-1.16,0-1.74,0L91.37,31.71a8,8,0,1,0-15.75,2.77L78.5,50.82A56.1,56.1,0,0,0,55.23,65.67L41.61,56.14a8,8,0,1,0-9.17,13.11L46,78.77A55.55,55.55,0,0,0,40,104c0,.57,0,1.15,0,1.72L23.71,108.6a8,8,0,0,0,1.38,15.88,8.24,8.24,0,0,0,1.39-.12l16.32-2.88a55.74,55.74,0,0,0,5.86,12.42A52,52,0,0,0,84,224h80a76,76,0,0,0,0-152ZM56,104a40,40,0,0,1,72.54-23.24,76.26,76.26,0,0,0-35.62,40,52.14,52.14,0,0,0-31,4.17A40,40,0,0,1,56,104ZM164,208H84a36,36,0,1,1,4.78-71.69c-.37,2.37-.63,4.79-.77,7.23a8,8,0,0,0,16,.92,58.91,58.91,0,0,1,1.88-11.81c0-.16.09-.32.12-.48A60.06,60.06,0,1,1,164,208Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M164,72a76.2,76.2,0,0,0-20.26,2.73,55.63,55.63,0,0,0-9.41-11.54l9.51-13.57a8,8,0,1,0-13.11-9.18L121.22,54A55.9,55.9,0,0,0,96,48c-.59,0-1.16,0-1.74,0L91.37,31.71a8,8,0,1,0-15.75,2.77L78.5,50.82A56.1,56.1,0,0,0,55.23,65.67L41.61,56.14a8,8,0,1,0-9.17,13.11L46,78.77A55.55,55.55,0,0,0,40,104c0,.57,0,1.15,0,1.72L23.71,108.6a8,8,0,0,0,1.38,15.88,8.24,8.24,0,0,0,1.39-.12l16.32-2.88a55.74,55.74,0,0,0,5.86,12.42A52,52,0,0,0,84,224h80a76,76,0,0,0,0-152ZM92.92,120.76a52.14,52.14,0,0,0-31,4.17,40,40,0,0,1,66.62-44.17A76.26,76.26,0,0,0,92.92,120.76Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M164,74a74.15,74.15,0,0,0-21.18,3.09,54.08,54.08,0,0,0-11.14-13.61l10.52-15a6,6,0,1,0-9.83-6.89l-10.52,15A53.9,53.9,0,0,0,96,50c-1.15,0-2.28,0-3.41.12L89.4,32.05a6,6,0,1,0-11.81,2.09L80.77,52.2A54,54,0,0,0,55.52,68.32L40.47,57.78a6,6,0,0,0-6.89,9.83l15,10.52A53.7,53.7,0,0,0,42,104c0,1.13,0,2.26.12,3.39l-18.07,3.18a6,6,0,0,0,1,11.91,6.38,6.38,0,0,0,1.05-.09L44.2,119.2a53.51,53.51,0,0,0,7.08,15A50,50,0,0,0,84,222h80a74,74,0,0,0,0-148ZM54,104a42,42,0,0,1,77.48-22.49A74.29,74.29,0,0,0,94.2,123,50.36,50.36,0,0,0,84,122a49.65,49.65,0,0,0-22.79,5.52A42,42,0,0,1,54,104ZM164,210H84a38,38,0,1,1,7.08-75.34,75.84,75.84,0,0,0-1.07,9,6,6,0,0,0,12,.7,61.54,61.54,0,0,1,2-12.24c0-.15.08-.29.11-.43A62.06,62.06,0,1,1,164,210Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M164,72a76.2,76.2,0,0,0-20.26,2.73,55.63,55.63,0,0,0-9.41-11.54l9.51-13.57a8,8,0,1,0-13.11-9.18L121.22,54A55.9,55.9,0,0,0,96,48c-.58,0-1.16,0-1.74,0L91.37,31.71a8,8,0,1,0-15.75,2.77L78.5,50.82A56.1,56.1,0,0,0,55.23,65.67L41.61,56.14a8,8,0,1,0-9.17,13.11L46,78.77A55.55,55.55,0,0,0,40,104c0,.57,0,1.15,0,1.72L23.71,108.6a8,8,0,0,0,1.38,15.88,8.24,8.24,0,0,0,1.39-.12l16.32-2.88a55.74,55.74,0,0,0,5.86,12.42A52,52,0,0,0,84,224h80a76,76,0,0,0,0-152ZM56,104a40,40,0,0,1,72.54-23.24,76.26,76.26,0,0,0-35.62,40,52.14,52.14,0,0,0-31,4.17A40,40,0,0,1,56,104ZM164,208H84a36,36,0,1,1,4.78-71.69c-.37,2.37-.63,4.79-.77,7.23a8,8,0,0,0,16,.92,58.91,58.91,0,0,1,1.88-11.81c0-.16.09-.32.12-.48A60.06,60.06,0,1,1,164,208Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M164,76a71.85,71.85,0,0,0-22.14,3.48A51.78,51.78,0,0,0,129,63.83l11.56-16.51A4,4,0,0,0,134,42.73L122.45,59.24A52,52,0,0,0,96,52c-1.71,0-3.4.09-5.06.25L87.44,32.4a4,4,0,0,0-7.88,1.39l3.5,19.84A52.19,52.19,0,0,0,55.85,71L39.32,59.42A4,4,0,0,0,34.73,66L51.26,77.54A51.63,51.63,0,0,0,44,104c0,1.69.09,3.37.25,5l-19.85,3.5a4,4,0,0,0,.69,7.94,4.23,4.23,0,0,0,.7-.06l19.85-3.5A52.07,52.07,0,0,0,54,134.6,48,48,0,0,0,84,220h80a72,72,0,0,0,0-144ZM52,104a44,44,0,0,1,82.33-21.61,72.23,72.23,0,0,0-38.82,43A48.28,48.28,0,0,0,84,124a47.76,47.76,0,0,0-23.4,6.11A44,44,0,0,1,52,104ZM164,212H84a40,40,0,1,1,9.43-78.88A71.63,71.63,0,0,0,92,143.77a4,4,0,0,0,8,.46,64.3,64.3,0,0,1,2-12.67c0-.12.07-.24.09-.36A64.06,64.06,0,1,1,164,212Z" }))
  ]
]), Ku = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M253.76,93A12,12,0,0,0,237,90.24l-9,6.44V80a12,12,0,0,0-12-12H40A12,12,0,0,0,28,80V96.68l-9-6.44A12,12,0,1,0,5,109.76l23,16.42V184a36,36,0,0,0,36,36H192a36,36,0,0,0,36-36V126.18l23-16.42A12,12,0,0,0,253.76,93ZM204,184a12,12,0,0,1-12,12H64a12,12,0,0,1-12-12V92H204ZM76,40V16a12,12,0,0,1,24,0V40a12,12,0,0,1-24,0Zm40,0V16a12,12,0,0,1,24,0V40a12,12,0,0,1-24,0Zm40,0V16a12,12,0,0,1,24,0V40a12,12,0,0,1-24,0Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M216,80V184a24,24,0,0,1-24,24H64a24,24,0,0,1-24-24V80Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm92.8,46.4L224,124v60a32,32,0,0,1-32,32H64a32,32,0,0,1-32-32V124L3.2,102.4a8,8,0,0,1,9.6-12.8L32,104V80a8,8,0,0,1,8-8H216a8,8,0,0,1,8,8v24l19.2-14.4a8,8,0,0,1,9.6,12.8ZM208,88H48v96a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm94.4,35.2a8,8,0,0,0-11.2-1.6L224,104V80a8,8,0,0,0-8-8H40a8,8,0,0,0-8,8v24L12.8,89.6a8,8,0,0,0-9.6,12.8L32,124v60a32,32,0,0,0,32,32H192a32,32,0,0,0,32-32V124l28.8-21.6A8,8,0,0,0,254.4,91.2Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M90,48V16a6,6,0,0,1,12,0V48a6,6,0,0,1-12,0Zm38,6a6,6,0,0,0,6-6V16a6,6,0,0,0-12,0V48A6,6,0,0,0,128,54Zm32,0a6,6,0,0,0,6-6V16a6,6,0,0,0-12,0V48A6,6,0,0,0,160,54Zm91.6,46.8L222,123v61a30,30,0,0,1-30,30H64a30,30,0,0,1-30-30V123L4.4,100.8a6,6,0,0,1,7.2-9.6L34,108V80a6,6,0,0,1,6-6H216a6,6,0,0,1,6,6v28l22.4-16.8a6,6,0,0,1,7.2,9.6ZM210,86H46v98a18,18,0,0,0,18,18H192a18,18,0,0,0,18-18Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm92.8,46.4L224,124v60a32,32,0,0,1-32,32H64a32,32,0,0,1-32-32V124L3.2,102.4a8,8,0,0,1,9.6-12.8L32,104V80a8,8,0,0,1,8-8H216a8,8,0,0,1,8,8v24l19.2-14.4a8,8,0,0,1,9.6,12.8ZM208,88H48v96a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M92,48V16a4,4,0,0,1,8,0V48a4,4,0,0,1-8,0Zm36,4a4,4,0,0,0,4-4V16a4,4,0,0,0-8,0V48A4,4,0,0,0,128,52Zm32,0a4,4,0,0,0,4-4V16a4,4,0,0,0-8,0V48A4,4,0,0,0,160,52Zm90.4,47.2L220,122v62a28,28,0,0,1-28,28H64a28,28,0,0,1-28-28V122L5.6,99.2a4,4,0,0,1,4.8-6.4L36,112V80a4,4,0,0,1,4-4H216a4,4,0,0,1,4,4v32l25.6-19.2a4,4,0,1,1,4.8,6.4ZM212,84H44V184a20,20,0,0,0,20,20H192a20,20,0,0,0,20-20Z" }))
  ]
]), Qu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M244,104V72a20,20,0,0,0-20-20H32A20,20,0,0,0,12,72v32a20,20,0,0,0-8,16v48a20,20,0,0,0,20,20h4v12a12,12,0,0,0,24,0V188H204v12a12,12,0,0,0,24,0V188h4a20,20,0,0,0,20-20V120A20,20,0,0,0,244,104Zm-24-4H208a20,20,0,0,0-20,20v4H140V76h80ZM116,76v48H68v-4a20,20,0,0,0-20-20H36V76Zm112,88H28V124H44v12a12,12,0,0,0,12,12H200a12,12,0,0,0,12-12V124h16Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M240,120v48a8,8,0,0,1-8,8H24a8,8,0,0,1-8-8V120a8,8,0,0,1,8-8V72a8,8,0,0,1,8-8H224a8,8,0,0,1,8,8v40A8,8,0,0,1,240,120Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M240,106.17V72a16,16,0,0,0-16-16H32A16,16,0,0,0,16,72v34.17A16,16,0,0,0,8,120v48a16,16,0,0,0,16,16h8v16a8,8,0,0,0,16,0V184H208v16a8,8,0,0,0,16,0V184h8a16,16,0,0,0,16-16V120A16,16,0,0,0,240,106.17ZM224,104h-8a16,16,0,0,0-16,16v16H136V72h88ZM120,72v64H56V120a16,16,0,0,0-16-16H32V72Zm112,96H24V120H40v24a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V120h16Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M16,100V72A16,16,0,0,1,32,56h84a4,4,0,0,1,4,4v76H64a32,32,0,0,0-32-32H20A4,4,0,0,1,16,100Zm208,4h12a4,4,0,0,0,4-4V72a16,16,0,0,0-16-16H140a4,4,0,0,0-4,4v76h56A32,32,0,0,1,224,104Zm8,16h-8a16,16,0,0,0-16,16v8a8,8,0,0,1-8,8H56a8,8,0,0,1-8-8v-8a16,16,0,0,0-16-16H24A16,16,0,0,0,8,136v32a16,16,0,0,0,16,16h8v15.73A8.18,8.18,0,0,0,39.47,208,8,8,0,0,0,48,200V184H208v15.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V184h8a16,16,0,0,0,16-16V136A16,16,0,0,0,232,120Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M238,107.37V72a14,14,0,0,0-14-14H32A14,14,0,0,0,18,72v35.37A14,14,0,0,0,10,120v48a14,14,0,0,0,14,14H34v18a6,6,0,0,0,12,0V182H210v18a6,6,0,0,0,12,0V182h10a14,14,0,0,0,14-14V120A14,14,0,0,0,238,107.37ZM226,72v34H216a14,14,0,0,0-14,14v18H134V70h90A2,2,0,0,1,226,72ZM32,70h90v68H54V120a14,14,0,0,0-14-14H30V72A2,2,0,0,1,32,70Zm202,98a2,2,0,0,1-2,2H24a2,2,0,0,1-2-2V120a2,2,0,0,1,2-2H40a2,2,0,0,1,2,2v24a6,6,0,0,0,6,6H208a6,6,0,0,0,6-6V120a2,2,0,0,1,2-2h16a2,2,0,0,1,2,2Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,106.17V72a16,16,0,0,0-16-16H32A16,16,0,0,0,16,72v34.17A16,16,0,0,0,8,120v48a16,16,0,0,0,16,16h8v16a8,8,0,0,0,16,0V184H208v16a8,8,0,0,0,16,0V184h8a16,16,0,0,0,16-16V120A16,16,0,0,0,240,106.17ZM224,104h-8a16,16,0,0,0-16,16v16H136V72h88ZM120,72v64H56V120a16,16,0,0,0-16-16H32V72Zm112,96H24V120H40v24a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V120h16Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M236,108.7V72a12,12,0,0,0-12-12H32A12,12,0,0,0,20,72v36.7A12,12,0,0,0,12,120v48a12,12,0,0,0,12,12H36v20a4,4,0,0,0,8,0V180H212v20a4,4,0,0,0,8,0V180h12a12,12,0,0,0,12-12V120A12,12,0,0,0,236,108.7ZM228,72v36H216a12,12,0,0,0-12,12v20H132V68h92A4,4,0,0,1,228,72ZM32,68h92v72H52V120a12,12,0,0,0-12-12H28V72A4,4,0,0,1,32,68ZM236,168a4,4,0,0,1-4,4H24a4,4,0,0,1-4-4V120a4,4,0,0,1,4-4H40a4,4,0,0,1,4,4v24a4,4,0,0,0,4,4H208a4,4,0,0,0,4-4V120a4,4,0,0,1,4-4h16a4,4,0,0,1,4,4Z" }))
  ]
]), Gu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M244,60H12a12,12,0,0,0,0,24h4V192a12,12,0,0,0,24,0V156H216v36a12,12,0,0,0,24,0V84h4a12,12,0,0,0,0-24ZM40,84h76v48H40Zm176,48H140V84h76ZM100,108a12,12,0,0,1-12,12H68a12,12,0,0,1,0-24H88A12,12,0,0,1,100,108Zm56,0a12,12,0,0,1,12-12h20a12,12,0,0,1,0,24H168A12,12,0,0,1,156,108Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232,72v64H24V72Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M248,64H8A8,8,0,0,0,8,80h8V192a8,8,0,0,0,16,0V144H224v48a8,8,0,0,0,16,0V80h8a8,8,0,0,0,0-16ZM32,80h88v48H32Zm192,48H136V80h88ZM96,104a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H88A8,8,0,0,1,96,104Zm64,0a8,8,0,0,1,8-8h24a8,8,0,0,1,0,16H168A8,8,0,0,1,160,104Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M248,64H8A8,8,0,0,0,8,80h8V192a8,8,0,0,0,16,0V144H224v48a8,8,0,0,0,16,0V80h8a8,8,0,0,0,0-16ZM80,112H56a8,8,0,0,1,0-16H80a8,8,0,0,1,0,16Zm56,8a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0Zm64-8H176a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M248,66H8A6,6,0,0,0,8,78H18V192a6,6,0,0,0,12,0V142H226v50a6,6,0,0,0,12,0V78h10a6,6,0,0,0,0-12ZM30,78h92v52H30Zm196,52H134V78h92ZM94,104a6,6,0,0,1-6,6H64a6,6,0,0,1,0-12H88A6,6,0,0,1,94,104Zm68,0a6,6,0,0,1,6-6h24a6,6,0,0,1,0,12H168A6,6,0,0,1,162,104Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M248,64H8A8,8,0,0,0,8,80h8V192a8,8,0,0,0,16,0V144H224v48a8,8,0,0,0,16,0V80h8a8,8,0,0,0,0-16ZM32,80h88v48H32Zm192,48H136V80h88ZM96,104a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H88A8,8,0,0,1,96,104Zm64,0a8,8,0,0,1,8-8h24a8,8,0,0,1,0,16H168A8,8,0,0,1,160,104Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M248,68H8a4,4,0,0,0,0,8H20V192a4,4,0,0,0,8,0V140H228v52a4,4,0,0,0,8,0V76h12a4,4,0,0,0,0-8ZM28,76h96v56H28Zm200,56H132V76h96ZM92,104a4,4,0,0,1-4,4H64a4,4,0,0,1,0-8H88A4,4,0,0,1,92,104Zm72,0a4,4,0,0,1,4-4h24a4,4,0,0,1,0,8H168A4,4,0,0,1,164,104Z" }))
  ]
]), qu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232,212H212V40a20,20,0,0,0-20-20H64A20,20,0,0,0,44,40V212H24a12,12,0,0,0,0,24H232a12,12,0,0,0,0-24ZM68,44H188V212H68Zm104,88a16,16,0,1,1-16-16A16,16,0,0,1,172,132Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M200,40V224H56V40a8,8,0,0,1,8-8H192A8,8,0,0,1,200,40Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M232,216H208V40a16,16,0,0,0-16-16H64A16,16,0,0,0,48,40V216H24a8,8,0,0,0,0,16H232a8,8,0,0,0,0-16ZM64,40H192V216H64Zm104,92a12,12,0,1,1-12-12A12,12,0,0,1,168,132Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232,216H208V40a16,16,0,0,0-16-16H64A16,16,0,0,0,48,40V216H24a8,8,0,0,0,0,16H232a8,8,0,0,0,0-16Zm-68-72a12,12,0,1,1,12-12A12,12,0,0,1,164,144Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232,218H206V40a14,14,0,0,0-14-14H64A14,14,0,0,0,50,40V218H24a6,6,0,0,0,0,12H232a6,6,0,0,0,0-12ZM62,40a2,2,0,0,1,2-2H192a2,2,0,0,1,2,2V218H62Zm104,92a10,10,0,1,1-10-10A10,10,0,0,1,166,132Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232,216H208V40a16,16,0,0,0-16-16H64A16,16,0,0,0,48,40V216H24a8,8,0,0,0,0,16H232a8,8,0,0,0,0-16ZM64,40H192V216H64Zm104,92a12,12,0,1,1-12-12A12,12,0,0,1,168,132Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232,220H204V40a12,12,0,0,0-12-12H64A12,12,0,0,0,52,40V220H24a4,4,0,0,0,0,8H232a4,4,0,0,0,0-8ZM60,40a4,4,0,0,1,4-4H192a4,4,0,0,1,4,4V220H60Zm104,92a8,8,0,1,1-8-8A8,8,0,0,1,164,132Z" }))
  ]
]), Yu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M108,60A16,16,0,1,1,92,44,16,16,0,0,1,108,60Zm56,16a16,16,0,1,0-16-16A16,16,0,0,0,164,76ZM92,112a16,16,0,1,0,16,16A16,16,0,0,0,92,112Zm72,0a16,16,0,1,0,16,16A16,16,0,0,0,164,112ZM92,180a16,16,0,1,0,16,16A16,16,0,0,0,92,180Zm72,0a16,16,0,1,0,16,16A16,16,0,0,0,164,180Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M208,32V224a16,16,0,0,1-16,16H64a16,16,0,0,1-16-16V32A16,16,0,0,1,64,16H192A16,16,0,0,1,208,32Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M192,16H64A16,16,0,0,0,48,32V224a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V32A16,16,0,0,0,192,16ZM100,200a12,12,0,1,1,12-12A12,12,0,0,1,100,200Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,100,140Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,100,80Zm56,120a12,12,0,1,1,12-12A12,12,0,0,1,156,200Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,156,140Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,156,80Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M102,60A10,10,0,1,1,92,50,10,10,0,0,1,102,60Zm62,10a10,10,0,1,0-10-10A10,10,0,0,0,164,70ZM92,118a10,10,0,1,0,10,10A10,10,0,0,0,92,118Zm72,0a10,10,0,1,0,10,10A10,10,0,0,0,164,118ZM92,186a10,10,0,1,0,10,10A10,10,0,0,0,92,186Zm72,0a10,10,0,1,0,10,10A10,10,0,0,0,164,186Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M100,60a8,8,0,1,1-8-8A8,8,0,0,1,100,60Zm64,8a8,8,0,1,0-8-8A8,8,0,0,0,164,68ZM92,120a8,8,0,1,0,8,8A8,8,0,0,0,92,120Zm72,0a8,8,0,1,0,8,8A8,8,0,0,0,164,120ZM92,188a8,8,0,1,0,8,8A8,8,0,0,0,92,188Zm72,0a8,8,0,1,0,8,8A8,8,0,0,0,164,188Z" }))
  ]
]), Xu = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M134.88,6.17a12,12,0,0,0-13.76,0,259,259,0,0,0-42.18,39C50.85,77.43,36,111.62,36,144a92,92,0,0,0,184,0C220,66.64,138.36,8.6,134.88,6.17ZM128,212a68.07,68.07,0,0,1-68-68c0-33.31,20-63.37,36.7-82.71A249.35,249.35,0,0,1,128,31.11a249.35,249.35,0,0,1,31.3,30.18C176,80.63,196,110.69,196,144A68.07,68.07,0,0,1,128,212Zm49.62-52.4a52,52,0,0,1-34,34,12.2,12.2,0,0,1-3.6.55,12,12,0,0,1-3.6-23.45,28,28,0,0,0,18.32-18.32,12,12,0,0,1,22.9,7.2Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M208,144a80,80,0,0,1-160,0c0-72,80-128,80-128S208,72,208,144Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75Zm9.85,105.59a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M172.53,49.06a252.86,252.86,0,0,0-41.09-38,6,6,0,0,0-6.88,0,252.86,252.86,0,0,0-41.09,38C56.34,80.26,42,113.09,42,144a86,86,0,0,0,172,0C214,113.09,199.66,80.26,172.53,49.06ZM128,218a74.09,74.09,0,0,1-74-74c0-59.62,59-108.93,74-120.51C143,35.07,202,84.38,202,144A74.09,74.09,0,0,1,128,218Zm53.92-65A55.58,55.58,0,0,1,137,197.92a7,7,0,0,1-1,.08,6,6,0,0,1-1-11.92c17.38-2.92,32.13-17.68,35.08-35.08a6,6,0,1,1,11.84,2Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M174,47.75a254.19,254.19,0,0,0-41.45-38.3,8,8,0,0,0-9.18,0A254.19,254.19,0,0,0,82,47.75C54.51,79.32,40,112.6,40,144a88,88,0,0,0,176,0C216,112.6,201.49,79.32,174,47.75ZM128,216a72.08,72.08,0,0,1-72-72c0-57.23,55.47-105,72-118,16.53,13,72,60.75,72,118A72.08,72.08,0,0,1,128,216Zm55.89-62.66a57.6,57.6,0,0,1-46.56,46.55A8.75,8.75,0,0,1,136,200a8,8,0,0,1-1.32-15.89c16.57-2.79,30.63-16.85,33.44-33.45a8,8,0,0,1,15.78,2.68Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M171,50.38a250,250,0,0,0-40.73-37.66,4,4,0,0,0-4.58,0A250,250,0,0,0,85,50.38C58.17,81.21,44,113.58,44,144a84,84,0,0,0,168,0C212,113.58,197.83,81.21,171,50.38ZM128,220a76.08,76.08,0,0,1-76-76c0-35.9,21.15-67.8,38.9-88.24A255,255,0,0,1,128,21a255,255,0,0,1,37.1,34.8C182.85,76.2,204,108.1,204,144A76.08,76.08,0,0,1,128,220Zm51.94-67.33a53.51,53.51,0,0,1-43.28,43.27,3.68,3.68,0,0,1-.66.06,4,4,0,0,1-.66-7.94c18.18-3.06,33.63-18.51,36.72-36.73a4,4,0,0,1,7.88,1.34Z" }))
  ]
]), Ju = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M251,123.13c-.37-.81-9.13-20.26-28.48-39.61C196.63,57.67,164,44,128,44S59.37,57.67,33.51,83.52C14.16,102.87,5.4,122.32,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212s68.63-13.66,94.48-39.51c19.36-19.35,28.12-38.79,28.49-39.61A12.08,12.08,0,0,0,251,123.13Zm-46.06,33C183.47,177.27,157.59,188,128,188s-55.47-10.73-76.91-31.88A130.36,130.36,0,0,1,29.52,128,130.45,130.45,0,0,1,51.09,99.89C72.54,78.73,98.41,68,128,68s55.46,10.73,76.91,31.89A130.36,130.36,0,0,1,226.48,128,130.45,130.45,0,0,1,204.91,156.12ZM128,84a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,84Zm0,64a20,20,0,1,1,20-20A20,20,0,0,1,128,148Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M128,56C48,56,16,128,16,128s32,72,112,72,112-72,112-72S208,56,128,56Zm0,112a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M245.48,125.57c-.34-.78-8.66-19.23-27.24-37.81C201,70.54,171.38,50,128,50S55,70.54,37.76,87.76c-18.58,18.58-26.9,37-27.24,37.81a6,6,0,0,0,0,4.88c.34.77,8.66,19.22,27.24,37.8C55,185.47,84.62,206,128,206s73-20.53,90.24-37.75c18.58-18.58,26.9-37,27.24-37.8A6,6,0,0,0,245.48,125.57ZM128,194c-31.38,0-58.78-11.42-81.45-33.93A134.77,134.77,0,0,1,22.69,128,134.56,134.56,0,0,1,46.55,95.94C69.22,73.42,96.62,62,128,62s58.78,11.42,81.45,33.94A134.56,134.56,0,0,1,233.31,128C226.94,140.21,195,194,128,194Zm0-112a46,46,0,1,0,46,46A46.06,46.06,0,0,0,128,82Zm0,80a34,34,0,1,1,34-34A34,34,0,0,1,128,162Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M243.66,126.38c-.34-.76-8.52-18.89-26.83-37.2C199.87,72.22,170.7,52,128,52S56.13,72.22,39.17,89.18c-18.31,18.31-26.49,36.44-26.83,37.2a4.08,4.08,0,0,0,0,3.25c.34.77,8.52,18.89,26.83,37.2,17,17,46.14,37.17,88.83,37.17s71.87-20.21,88.83-37.17c18.31-18.31,26.49-36.43,26.83-37.2A4.08,4.08,0,0,0,243.66,126.38Zm-32.7,35c-23.07,23-51,34.62-83,34.62s-59.89-11.65-83-34.62A135.71,135.71,0,0,1,20.44,128,135.69,135.69,0,0,1,45,94.62C68.11,71.65,96,60,128,60s59.89,11.65,83,34.62A135.79,135.79,0,0,1,235.56,128,135.71,135.71,0,0,1,211,161.38ZM128,84a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,84Zm0,80a36,36,0,1,1,36-36A36,36,0,0,1,128,164Z" }))
  ]
]), e3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M236.85,134a64,64,0,0,0-87.43-42.11l14.22-56.77a12,12,0,0,0-5.17-13A64,64,0,0,0,86,127.52L29.72,143.59a12,12,0,0,0-8.69,11,64,64,0,0,0,127.56,10l42,40.7a12,12,0,0,0,13.86,2A64,64,0,0,0,236.85,134ZM116,128a12,12,0,1,1,12,12A12,12,0,0,1,116,128Zm8-92a40,40,0,0,1,14,2.53L124.6,92.17a36,36,0,0,0-25.85,14.88A40,40,0,0,1,124,36ZM105,192.1A40,40,0,0,1,45.5,164l53.18-15.19a36,36,0,0,0,25.8,15A39.84,39.84,0,0,1,105,192.1Zm104.7-21.56a39.92,39.92,0,0,1-9.21,10.89L160.73,143a35.9,35.9,0,0,0,.05-29.83,40,40,0,0,1,48.89,57.4Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M136.5,150.45A52,52,0,1,1,33,155.13l71.91-20.54h0A24,24,0,0,0,128,152a23.75,23.75,0,0,0,8.5-1.56Zm-32.19-26.31h0a24,24,0,0,1,29.52-19.42h0L152,32.17a52,52,0,1,0-47.69,92ZM201,105.5a52,52,0,0,0-57.84,3.91h0a24,24,0,0,1,2.06,35.26h0l53.74,52a52,52,0,0,0,2-91.2Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M233,135a60,60,0,0,0-89.62-35.45l16.39-65.44a8,8,0,0,0-3.45-8.68A60,60,0,1,0,95.69,128.91L30.82,147.44a8,8,0,0,0-5.8,7.32,60,60,0,0,0,44.42,60.66,60.52,60.52,0,0,0,15.62,2.07,60.07,60.07,0,0,0,59.88-62l48.48,46.92a8,8,0,0,0,9.25,1.35A60,60,0,0,0,233,135Zm-121-7a16,16,0,1,1,16,16A16,16,0,0,1,112,128ZM80,76a44,44,0,0,1,62.75-39.82L127.77,96A32,32,0,0,0,99.85,112.8,43.85,43.85,0,0,1,80,76Zm27,119.57a44,44,0,0,1-65.86-34.43l59.31-16.94A32,32,0,0,0,128,160l.91,0A43.82,43.82,0,0,1,107,195.57Zm106.17-23a43.92,43.92,0,0,1-13,14.14l-44.32-42.89a31.91,31.91,0,0,0-.59-32.57,44,44,0,0,1,57.91,61.32Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M233,135a60,60,0,0,0-89.62-35.45l16.39-65.44a8,8,0,0,0-3.45-8.68A60,60,0,1,0,95.69,128.91L30.82,147.44a8,8,0,0,0-5.8,7.32,60,60,0,0,0,44.42,60.66,60.52,60.52,0,0,0,15.62,2.07,60.07,60.07,0,0,0,59.88-62l48.48,46.92a8,8,0,0,0,9.25,1.35A60,60,0,0,0,233,135ZM130.44,147.85a20,20,0,1,1,17.41-22.29A20,20,0,0,1,130.44,147.85Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M231.06,135.52a58,58,0,0,0-88-33.42c-.69-.41-1.41-.8-2.14-1.15l16.86-67.32a6,6,0,0,0-2.58-6.51A58,58,0,1,0,98,127.86V128c0,.77,0,1.54.1,2.3L31.37,149.36A6,6,0,0,0,27,154.85,58,58,0,1,0,142.88,154c.7-.4,1.39-.83,2.06-1.29L194.81,201a6,6,0,0,0,6.94,1,58,58,0,0,0,29.31-66.51ZM110,128a18,18,0,1,1,18,18A18,18,0,0,1,110,128ZM78,76a46,46,0,0,1,67.08-40.9L129.32,98q-.66,0-1.32,0a30,30,0,0,0-27.33,17.66A45.84,45.84,0,0,1,78,76Zm30,121.3a46,46,0,0,1-69-37.64l62.39-17.82A30,30,0,0,0,128,158a29.29,29.29,0,0,0,3-.15A45.85,45.85,0,0,1,108,197.3Zm106.9-23.76a45.91,45.91,0,0,1-15,15.7l-46.63-45.12a29.91,29.91,0,0,0-.93-33.62,46,46,0,0,1,62.52,63Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M233,135a60,60,0,0,0-89.62-35.45l16.39-65.44a8,8,0,0,0-3.45-8.68A60,60,0,1,0,95.69,128.91L30.82,147.44a8,8,0,0,0-5.8,7.32,60,60,0,0,0,44.42,60.66,60.52,60.52,0,0,0,15.62,2.07,60.07,60.07,0,0,0,59.88-62l48.48,46.92a8,8,0,0,0,9.25,1.35A60,60,0,0,0,233,135Zm-121-7a16,16,0,1,1,16,16A16,16,0,0,1,112,128ZM80,76a44,44,0,0,1,62.75-39.82L127.77,96A32,32,0,0,0,99.85,112.8,43.85,43.85,0,0,1,80,76Zm27,119.57a44,44,0,0,1-65.86-34.43l59.31-16.94A32,32,0,0,0,128,160l.91,0A43.82,43.82,0,0,1,107,195.57Zm106.17-23a43.92,43.92,0,0,1-13,14.14l-44.32-42.89a31.91,31.91,0,0,0-.59-32.57,44,44,0,0,1,57.91,61.32Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M229.12,136a56,56,0,0,0-86-31.56,28.25,28.25,0,0,0-4.56-2.39l17.27-68.94a4,4,0,0,0-1.72-4.34A56,56,0,1,0,100,126.62c0,.46,0,.92,0,1.38a27.39,27.39,0,0,0,.26,3.76L31.91,151.28A4,4,0,0,0,29,154.94a56,56,0,0,0,41.45,56.62,56.46,56.46,0,0,0,14.59,1.93,56.07,56.07,0,0,0,55.73-60.59,27.93,27.93,0,0,0,4.33-2.77l51.09,49.44A4,4,0,0,0,199,200.7a4.06,4.06,0,0,0,1.84-.45A56,56,0,0,0,229.12,136ZM128,148a20,20,0,1,1,20-20A20,20,0,0,1,128,148ZM76,76a48,48,0,0,1,71.4-41.92l-16.55,66.06c-.94-.09-1.89-.14-2.85-.14a28.06,28.06,0,0,0-26.34,18.49A47.82,47.82,0,0,1,76,76Zm33,123a48,48,0,0,1-72-40.87l65.5-18.7A28,28,0,0,0,128,156a28.81,28.81,0,0,0,4.94-.44A47.81,47.81,0,0,1,109,199ZM216.6,174.54a47.93,47.93,0,0,1-17,17.22l-49-47.37a27.91,27.91,0,0,0-1.3-34.44,48,48,0,0,1,67.22,64.59Z" }))
  ]
]), t3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,100H132.92l78.14-20.63a12,12,0,0,0,8.52-14.75l-8.16-30a19.94,19.94,0,0,0-24.3-13.95L34.79,60.87a19.74,19.74,0,0,0-12.14,9.27,19.48,19.48,0,0,0-1.95,15L28,112v88a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V112A12,12,0,0,0,216,100ZM124.89,61.91l18.29,10.56-25.95,6.85L98.94,68.76Zm64.45-17,3.91,14.35-17.13,4.52L157.83,53.21ZM66,77.46,84.29,88l-35.4,9.35L45,83ZM204,196H52V124H204Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M67.71,64.59l47.79,27.6L40.43,112,32.27,82a7.76,7.76,0,0,1,5.58-9.52ZM199.84,37.76a7.9,7.9,0,0,0-9.66-5.49L126.61,49.05,174.4,76.64,208,67.77Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M216,104H102.09L210,75.51a8,8,0,0,0,5.68-9.84l-8.16-30a15.93,15.93,0,0,0-19.42-11.13L35.81,64.74a15.75,15.75,0,0,0-9.7,7.4,15.51,15.51,0,0,0-1.55,12L32,111.56c0,.14,0,.29,0,.44v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V112A8,8,0,0,0,216,104ZM192.16,40l6,22.07-22.62,6L147.42,51.83Zm-66.69,17.6,28.12,16.24-36.94,9.75L88.53,67.37Zm-79.4,44.62-6-22.08,26.5-7L94.69,89.4ZM208,200H48V120H208v80Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,104H102.09L210,75.51a8,8,0,0,0,5.68-9.84l-8.16-30a15.93,15.93,0,0,0-19.42-11.13L35.81,64.74a15.75,15.75,0,0,0-9.7,7.4,15.51,15.51,0,0,0-1.55,12L32,111.56c0,.14,0,.29,0,.44v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V112A8,8,0,0,0,216,104ZM192.16,40l6,22.07L164.57,71,136.44,54.72ZM77.55,70.27l28.12,16.24-59.6,15.73-6-22.08Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,106H86.68L209.53,73.57a6,6,0,0,0,4.26-7.38l-8.16-30a13.94,13.94,0,0,0-17-9.72L36.32,66.67a13.77,13.77,0,0,0-8.48,6.47,13.57,13.57,0,0,0-1.36,10.42L34,111.34c0,.22,0,.44,0,.66v88a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V112A6,6,0,0,0,216,106ZM125.75,55.48l33,19.07-42.43,11.2-33-19.07Zm66-17.41a1.92,1.92,0,0,1,2.34,1.26l6.57,24.18L175.26,70.2l-33-19.07ZM38.23,79.14a1.85,1.85,0,0,1,1.15-.87L66.86,71l33,19.08L44.66,104.68l-6.6-24.27A1.63,1.63,0,0,1,38.23,79.14ZM210,200a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V118H210Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,104H102.09L210,75.51a8,8,0,0,0,5.68-9.84l-8.16-30a15.93,15.93,0,0,0-19.42-11.13L35.81,64.74a15.75,15.75,0,0,0-9.7,7.4,15.51,15.51,0,0,0-1.55,12L32,111.56c0,.14,0,.29,0,.44v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V112A8,8,0,0,0,216,104ZM192.16,40l6,22.07-22.62,6L147.42,51.83Zm-66.69,17.6,28.12,16.24-36.94,9.75L88.53,67.37Zm-79.4,44.62-6-22.08,26.5-7L94.69,89.4ZM208,200H48V120H208v80Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,108H71.26L209,71.64a4,4,0,0,0,2.84-4.92l-8.16-30a11.92,11.92,0,0,0-14.54-8.31L36.83,68.61a11.78,11.78,0,0,0-7.26,5.53A11.59,11.59,0,0,0,28.41,83l7.67,28.19A3.87,3.87,0,0,0,36,112v88a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V112A4,4,0,0,0,216,108ZM126,53.33l38,21.92L116.08,87.9,78.12,66Zm65.16-17.2a4,4,0,0,1,1-.13A3.88,3.88,0,0,1,196,38.81l7.1,26.12L175,72.35,137,50.43Zm-154.7,42a3.86,3.86,0,0,1,2.37-1.8l28.27-7.46,38,21.91L43.25,107.12,36.13,80.94A3.66,3.66,0,0,1,36.5,78.14ZM212,200a4,4,0,0,1-4,4H48a4,4,0,0,1-4-4V116H212Z" }))
  ]
]), n3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176.69,48.72a225,225,0,0,0-42.52-35,12,12,0,0,0-12.34,0,225,225,0,0,0-42.52,35C51,78.47,36,111.42,36,144a92,92,0,0,0,184,0C220,111.42,205,78.47,176.69,48.72ZM100,184c0-13.33,5.53-26.26,16.45-38.45A93,93,0,0,1,128,134.72a93,93,0,0,1,11.55,10.83C150.47,157.74,156,170.67,156,184a28,28,0,0,1-56,0Zm79.84,3.94c.09-1.3.16-2.61.16-3.94,0-46.26-44-73.17-45.83-74.29a12,12,0,0,0-12.34,0C120,110.83,76,137.74,76,184c0,1.33.07,2.64.16,3.94A67.68,67.68,0,0,1,60,144c0-26.52,12.21-52.86,36.28-78.3A213.07,213.07,0,0,1,128,38.39C145.82,50.86,196,90.71,196,144A67.68,67.68,0,0,1,179.84,187.94Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M208,144A80,80,0,0,1,130.06,224,40,40,0,0,0,168,184c0-40-40-64-40-64s-40,24-40,64A40,40,0,0,0,125.94,224,80,80,0,0,1,48,144c0-72,80-120,80-120S208,72,208,144Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M173.79,51.48a221.25,221.25,0,0,0-41.67-34.34,8,8,0,0,0-8.24,0A221.25,221.25,0,0,0,82.21,51.48C54.59,80.48,40,112.47,40,144a88,88,0,0,0,176,0C216,112.47,201.41,80.48,173.79,51.48ZM96,184c0-27.67,22.53-47.28,32-54.3,9.48,7,32,26.63,32,54.3a32,32,0,0,1-64,0Zm77.27,15.93A47.8,47.8,0,0,0,176,184c0-44-42.09-69.79-43.88-70.86a8,8,0,0,0-8.24,0C122.09,114.21,80,140,80,184a47.8,47.8,0,0,0,2.73,15.93A71.88,71.88,0,0,1,56,144c0-34.41,20.4-63.15,37.52-81.19A216.21,216.21,0,0,1,128,33.54a215.77,215.77,0,0,1,34.48,29.27C193.49,95.5,200,125,200,144A71.88,71.88,0,0,1,173.27,199.93Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M173.79,51.48a221.25,221.25,0,0,0-41.67-34.34,8,8,0,0,0-8.24,0A221.25,221.25,0,0,0,82.21,51.48C54.59,80.48,40,112.47,40,144a88,88,0,0,0,176,0C216,112.47,201.41,80.48,173.79,51.48ZM96,184c0-27.67,22.53-47.28,32-54.3,9.48,7,32,26.63,32,54.3a32,32,0,0,1-64,0Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M172.34,52.86a218.34,218.34,0,0,0-41.25-34,6,6,0,0,0-6.18,0,218.34,218.34,0,0,0-41.25,34C56.4,81.48,42,113,42,144a86,86,0,0,0,172,0C214,113,199.6,81.48,172.34,52.86ZM94,184c0-29.8,25.11-50.41,34-56.78,8.91,6.35,34,26.87,34,56.78a34.05,34.05,0,0,1-32.25,34c-.59,0-1.16,0-1.75,0s-1.16,0-1.75,0A34.05,34.05,0,0,1,94,184Zm74.42,21.94A45.68,45.68,0,0,0,174,184c0-42.9-41.16-68.09-42.91-69.14a6,6,0,0,0-6.18,0C123.16,115.91,82,141.1,82,184a45.68,45.68,0,0,0,5.58,21.94A74,74,0,0,1,54,144c0-59.83,59.62-103.26,74-112.86,14.39,9.6,74,53,74,112.86A74,74,0,0,1,168.42,205.94Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M173.79,51.48a221.25,221.25,0,0,0-41.67-34.34,8,8,0,0,0-8.24,0A221.25,221.25,0,0,0,82.21,51.48C54.59,80.48,40,112.47,40,144a88,88,0,0,0,176,0C216,112.47,201.41,80.48,173.79,51.48ZM96,184c0-27.67,22.53-47.28,32-54.3,9.48,7,32,26.63,32,54.3a32,32,0,0,1-64,0Zm77.27,15.93A47.8,47.8,0,0,0,176,184c0-44-42.09-69.79-43.88-70.86a8,8,0,0,0-8.24,0C122.09,114.21,80,140,80,184a47.8,47.8,0,0,0,2.73,15.93A71.88,71.88,0,0,1,56,144c0-34.41,20.4-63.15,37.52-81.19A216.21,216.21,0,0,1,128,33.54a215.77,215.77,0,0,1,34.48,29.27C193.49,95.5,200,125,200,144A71.88,71.88,0,0,1,173.27,199.93Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M170.9,54.24a216.79,216.79,0,0,0-40.84-33.67,4,4,0,0,0-4.12,0A216.79,216.79,0,0,0,85.1,54.24C58.21,82.48,44,113.51,44,144a84,84,0,0,0,168,0C212,113.51,197.79,82.48,170.9,54.24ZM92,184c0-32.11,28.07-53.75,36-59.21,7.93,5.47,36,27.1,36,59.21a36,36,0,0,1-72,0Zm69.94,28A43.82,43.82,0,0,0,172,184c0-41.78-40.23-66.4-41.94-67.43a4,4,0,0,0-4.12,0C124.23,117.6,84,142.22,84,184a43.82,43.82,0,0,0,10.06,28A76.07,76.07,0,0,1,52,144c0-62.48,63.64-107.17,76-115.26,12.36,8.09,76,52.78,76,115.26A76.07,76.07,0,0,1,161.94,212Z" }))
  ]
]), a3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M68,88V40a12,12,0,0,1,24,0V88a12,12,0,0,1-24,0ZM220,40V224a12,12,0,0,1-24,0V180H152a12,12,0,0,1-12-12,273.23,273.23,0,0,1,7.33-57.82C157.42,68.42,176.76,40.33,203.27,29A12,12,0,0,1,220,40ZM196,62.92C182.6,77,175,98,170.77,115.38A254.41,254.41,0,0,0,164.55,156H196ZM128,39A12,12,0,0,0,104,41l4,47.46a28,28,0,0,1-56,0L56,41A12,12,0,1,0,32,39L28,87c0,.34,0,.67,0,1a52.1,52.1,0,0,0,40,50.59V224a12,12,0,0,0,24,0V138.59A52.1,52.1,0,0,0,132,88c0-.33,0-.66,0-1Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,40V168H152S152,64,208,40Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M72,88V40a8,8,0,0,1,16,0V88a8,8,0,0,1-16,0ZM216,40V224a8,8,0,0,1-16,0V176H152a8,8,0,0,1-8-8,268.75,268.75,0,0,1,7.22-56.88c9.78-40.49,28.32-67.63,53.63-78.47A8,8,0,0,1,216,40ZM200,53.9c-32.17,24.57-38.47,84.42-39.7,106.1H200ZM119.89,38.69a8,8,0,1,0-15.78,2.63L112,88.63a32,32,0,0,1-64,0l7.88-47.31a8,8,0,1,0-15.78-2.63l-8,48A8.17,8.17,0,0,0,32,88a48.07,48.07,0,0,0,40,47.32V224a8,8,0,0,0,16,0V135.32A48.07,48.07,0,0,0,128,88a8.17,8.17,0,0,0-.11-1.31Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,40V224a8,8,0,0,1-16,0V176H152a8,8,0,0,1-8-8,268.75,268.75,0,0,1,7.22-56.88c9.78-40.49,28.32-67.63,53.63-78.47A8,8,0,0,1,216,40Zm-96.11-1.31a8,8,0,1,0-15.78,2.63L111.89,88H88V40a8,8,0,0,0-16,0V88H48.11l7.78-46.68a8,8,0,1,0-15.78-2.63l-8,48A8.17,8.17,0,0,0,32,88a48.07,48.07,0,0,0,40,47.32V224a8,8,0,0,0,16,0V135.32A48.07,48.07,0,0,0,128,88a8.17,8.17,0,0,0-.11-1.31Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M74,88V40a6,6,0,0,1,12,0V88a6,6,0,0,1-12,0ZM214,40V224a6,6,0,0,1-12,0V174H152a6,6,0,0,1-6-6c0-4.41.68-108.25,59.64-133.51A6,6,0,0,1,214,40ZM202,50c-36.79,24.29-42.82,91.48-43.81,112H202ZM117.92,39a6,6,0,1,0-11.84,2L114,88.48a34,34,0,0,1-68,0L53.92,41a6,6,0,0,0-11.84-2l-8,48A6.61,6.61,0,0,0,34,88a46.06,46.06,0,0,0,40,45.6V224a6,6,0,0,0,12,0V133.6A46.06,46.06,0,0,0,126,88a6.61,6.61,0,0,0-.08-1Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M72,88V40a8,8,0,0,1,16,0V88a8,8,0,0,1-16,0ZM216,40V224a8,8,0,0,1-16,0V176H152a8,8,0,0,1-8-8,268.75,268.75,0,0,1,7.22-56.88c9.78-40.49,28.32-67.63,53.63-78.47A8,8,0,0,1,216,40ZM200,53.9c-32.17,24.57-38.47,84.42-39.7,106.1H200ZM119.89,38.69a8,8,0,1,0-15.78,2.63L112,88.63a32,32,0,0,1-64,0l7.88-47.31a8,8,0,1,0-15.78-2.63l-8,48A8.17,8.17,0,0,0,32,88a48.07,48.07,0,0,0,40,47.32V224a8,8,0,0,0,16,0V135.32A48.07,48.07,0,0,0,128,88a8.17,8.17,0,0,0-.11-1.31Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M76,88V40a4,4,0,0,1,8,0V88a4,4,0,0,1-8,0ZM212,40V224a4,4,0,0,1-8,0V172H152a4,4,0,0,1-4-4,264.27,264.27,0,0,1,7.11-55.94c9.47-39.22,27.21-65.41,51.31-75.74A4,4,0,0,1,212,40Zm-8,6.46C162.25,70.33,156.81,145.75,156.1,164H204Zm-88-7.12a4,4,0,0,0-7.9,1.32l8,47.66a36,36,0,0,1-72,0l8-47.66a4,4,0,0,0-7.9-1.32l-8,48A4.89,4.89,0,0,0,36,88a44.06,44.06,0,0,0,40,43.81V224a4,4,0,0,0,8,0V131.81A44.06,44.06,0,0,0,124,88a4.89,4.89,0,0,0,0-.66Z" }))
  ]
]), r3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176,116H152a12,12,0,0,1,0-24h24a12,12,0,0,1,0,24ZM104,92h-4V88a12,12,0,0,0-24,0v4H72a12,12,0,0,0,0,24h4v4a12,12,0,0,0,24,0v-4h4a12,12,0,0,0,0-24ZM244.76,202.94a40,40,0,0,1-61,5.35,7,7,0,0,1-.53-.56L144.67,164H111.33L72.81,207.73c-.17.19-.35.38-.53.56A40,40,0,0,1,4.62,173.05a1.18,1.18,0,0,1,0-.2L21,88.79A63.88,63.88,0,0,1,83.88,36H172a64.08,64.08,0,0,1,62.93,52.48,1.8,1.8,0,0,1,0,.19l16.36,84.17a1.77,1.77,0,0,1,0,.2A39.74,39.74,0,0,1,244.76,202.94ZM172,140a40,40,0,0,0,0-80H83.89A39.9,39.9,0,0,0,44.62,93.06a1.55,1.55,0,0,0,0,.21l-16.34,84a16,16,0,0,0,13,18.44,16.07,16.07,0,0,0,13.86-4.21L96.9,144.07a12,12,0,0,1,9-4.07Zm55.76,37.31-7-35.95a63.84,63.84,0,0,1-44.27,22.46l24.41,27.72a16,16,0,0,0,26.85-14.23Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M216.86,207.57a28,28,0,0,1-24.66-7.77L150.09,152H172a51.94,51.94,0,0,0,51.2-61h0l16.36,84.17A28,28,0,0,1,216.86,207.57Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M176,112H152a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM104,96H96V88a8,8,0,0,0-16,0v8H72a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0v-8h8a8,8,0,0,0,0-16ZM241.48,200.65a36,36,0,0,1-54.94,4.81c-.12-.12-.24-.24-.35-.37L146.48,160h-37L69.81,205.09l-.35.37A36.08,36.08,0,0,1,44,216,36,36,0,0,1,8.56,173.75a.68.68,0,0,1,0-.14L24.93,89.52A59.88,59.88,0,0,1,83.89,40H172a60.08,60.08,0,0,1,59,49.25c0,.06,0,.12,0,.18l16.37,84.17a.68.68,0,0,1,0,.14A35.74,35.74,0,0,1,241.48,200.65ZM172,144a44,44,0,0,0,0-88H83.89A43.9,43.9,0,0,0,40.68,92.37l0,.13L24.3,176.59A20,20,0,0,0,58,194.3l41.92-47.59a8,8,0,0,1,6-2.71Zm59.7,32.59-8.74-45A60,60,0,0,1,172,160h-4.2L198,194.31a20.09,20.09,0,0,0,17.46,5.39,20,20,0,0,0,16.23-23.11Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M247.44,173.75a.68.68,0,0,0,0-.14L231.05,89.44c0-.06,0-.12,0-.18A60.08,60.08,0,0,0,172,40H83.89a59.88,59.88,0,0,0-59,49.52L8.58,173.61a.68.68,0,0,0,0,.14,36,36,0,0,0,60.9,31.71l.35-.37L109.52,160h37l39.71,45.09c.11.13.23.25.35.37A36.08,36.08,0,0,0,212,216a36,36,0,0,0,35.43-42.25ZM104,112H96v8a8,8,0,0,1-16,0v-8H72a8,8,0,0,1,0-16h8V88a8,8,0,0,1,16,0v8h8a8,8,0,0,1,0,16Zm40-8a8,8,0,0,1,8-8h24a8,8,0,0,1,0,16H152A8,8,0,0,1,144,104Zm84.37,87.47a19.84,19.84,0,0,1-12.9,8.23A20.09,20.09,0,0,1,198,194.31L167.8,160H172a60,60,0,0,0,51-28.38l8.74,45A19.82,19.82,0,0,1,228.37,191.47Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176,110H152a6,6,0,0,1,0-12h24a6,6,0,0,1,0,12ZM104,98H94V88a6,6,0,0,0-12,0V98H72a6,6,0,0,0,0,12H82v10a6,6,0,0,0,12,0V110h10a6,6,0,0,0,0-12ZM239.84,199.5A34,34,0,0,1,212,214,34.11,34.11,0,0,1,188,204.05l-.26-.28L147.38,158H108.62L68.31,203.76,68,204A34,34,0,0,1,44,214a34,34,0,0,1-33.46-39.91s0-.06,0-.1L26.9,89.88A57.89,57.89,0,0,1,83.89,42H172a58.07,58.07,0,0,1,57.05,47.63c0,.07,0,.12,0,.19L245.46,174s0,.07,0,.11A33.75,33.75,0,0,1,239.84,199.5ZM172,146a46,46,0,0,0,0-92H83.89A45.9,45.9,0,0,0,38.71,92a.36.36,0,0,0,0,.1L22.33,176.23a22,22,0,0,0,37.11,19.45l42-47.65a6,6,0,0,1,4.5-2Zm61.67,30.23-9.79-50.35A58.06,58.06,0,0,1,172,158h-8.63l33.19,37.68a22,22,0,0,0,37.11-19.45Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176,112H152a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM104,96H96V88a8,8,0,0,0-16,0v8H72a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0v-8h8a8,8,0,0,0,0-16ZM241.48,200.65a36,36,0,0,1-54.94,4.81c-.12-.12-.24-.24-.35-.37L146.48,160h-37L69.81,205.09l-.35.37A36.08,36.08,0,0,1,44,216,36,36,0,0,1,8.56,173.75a.68.68,0,0,1,0-.14L24.93,89.52A59.88,59.88,0,0,1,83.89,40H172a60.08,60.08,0,0,1,59,49.25c0,.06,0,.12,0,.18l16.37,84.17a.68.68,0,0,1,0,.14A35.74,35.74,0,0,1,241.48,200.65ZM172,144a44,44,0,0,0,0-88H83.89A43.9,43.9,0,0,0,40.68,92.37l0,.13L24.3,176.59A20,20,0,0,0,58,194.3l41.92-47.59a8,8,0,0,1,6-2.71Zm59.7,32.59-8.74-45A60,60,0,0,1,172,160h-4.2L198,194.31a20.09,20.09,0,0,0,17.46,5.39,20,20,0,0,0,16.23-23.11Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176,108H152a4,4,0,0,1,0-8h24a4,4,0,0,1,0,8Zm-72-8H92V88a4,4,0,0,0-8,0v12H72a4,4,0,0,0,0,8H84v12a4,4,0,0,0,8,0V108h12a4,4,0,0,0,0-8Zm134.21,98.36a32,32,0,0,1-48.84,4.27l-.17-.18L148.29,156H107.72L66.81,202.44l-.18.19A32.08,32.08,0,0,1,44,212a32,32,0,0,1-31.5-37.56L28.87,90.21A55.87,55.87,0,0,1,83.89,44H172a56.07,56.07,0,0,1,55.1,46.1.29.29,0,0,1,0,.1l16.37,84.16A31.86,31.86,0,0,1,238.21,198.36ZM172,148a48,48,0,1,0,0-96H83.9A47.9,47.9,0,0,0,36.74,91.67L20.36,175.9a24,24,0,0,0,19.48,27.73,24,24,0,0,0,21-6.58l42-47.69a4,4,0,0,1,3-1.36Zm63.63,27.83-11-56.66A56.09,56.09,0,0,1,172,156H159l36.16,41.06a24,24,0,0,0,40.52-21.23Z" }))
  ]
]), l3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,188h-4V98.67A20,20,0,0,0,227.09,82l-88-58.66a19.94,19.94,0,0,0-22.18,0L28.91,82A20,20,0,0,0,20,98.67V188H16a12,12,0,0,0,0,24H240a12,12,0,0,0,0-24ZM44,100.81l84-56,84,56V188H196V120a12,12,0,0,0-12-12H72a12,12,0,0,0-12,12v68H44ZM172,132v16H140V132Zm-56,16H84V132h32ZM84,172h32v16H84Zm56,0h32v16H140Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M184,136v64H72V136Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M240,192h-8V98.67a16,16,0,0,0-7.12-13.31l-88-58.67a16,16,0,0,0-17.75,0l-88,58.67A16,16,0,0,0,24,98.67V192H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM40,98.67,128,40l88,58.66V192H192V136a8,8,0,0,0-8-8H72a8,8,0,0,0-8,8v56H40ZM176,144v16H136V144Zm-56,16H80V144h40ZM80,176h40v16H80Zm56,0h40v16H136Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,192h-8V98.67a16,16,0,0,0-7.12-13.31l-88-58.67a16,16,0,0,0-17.75,0l-88,58.67A16,16,0,0,0,24,98.67V192H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM136,128h56v24H136Zm-16,24H64V128h56ZM64,168h56v24H64Zm72,0h56v24H136Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,194H230V98.67A14,14,0,0,0,223.77,87l-88-58.66a14,14,0,0,0-15.54,0L32.23,87A14,14,0,0,0,26,98.67V194H16a6,6,0,0,0,0,12H240a6,6,0,0,0,0-12ZM38,98.67A2,2,0,0,1,38.89,97l88-58.67a2,2,0,0,1,2.22,0l88,58.67a2,2,0,0,1,.89,1.66V194H190V136a6,6,0,0,0-6-6H72a6,6,0,0,0-6,6v58H38ZM178,142v20H134V142Zm-56,20H78V142h44ZM78,174h44v20H78Zm56,0h44v20H134Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,192h-8V98.67a16,16,0,0,0-7.12-13.31l-88-58.67a16,16,0,0,0-17.75,0l-88,58.67A16,16,0,0,0,24,98.67V192H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM40,98.67,128,40l88,58.66V192H192V136a8,8,0,0,0-8-8H72a8,8,0,0,0-8,8v56H40ZM176,144v16H136V144Zm-56,16H80V144h40ZM80,176h40v16H80Zm56,0h40v16H136Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,196H228V98.67a12,12,0,0,0-5.34-10L134.66,30a12,12,0,0,0-13.32,0l-88,58.67a12,12,0,0,0-5.34,10V196H16a4,4,0,0,0,0,8H240a4,4,0,0,0,0-8ZM36,98.67a4,4,0,0,1,1.78-3.33l88-58.66a4,4,0,0,1,4.44,0l88,58.66A4,4,0,0,1,220,98.67V196H188V136a4,4,0,0,0-4-4H72a4,4,0,0,0-4,4v60H36ZM180,140v24H132V140Zm-56,24H76V140h48Zm-48,8h48v24H76Zm56,0h48v24H132Z" }))
  ]
]), i3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M209.88,69.83A115.19,115.19,0,0,0,128,36h-.41C63.85,36.22,12,88.76,12,153.13V176a20,20,0,0,0,20,20H224a20,20,0,0,0,20-20V152A115.25,115.25,0,0,0,209.88,69.83ZM220,172H127.32l46.44-65A12,12,0,1,0,154.24,93L97.82,172H36V153.13c0-1.72,0-3.43.14-5.13H56a12,12,0,0,0,0-24H40.62c10.91-33.39,40-58.52,75.38-63.21V80a12,12,0,0,0,24,0V60.8A92,92,0,0,1,215.66,124H200a12,12,0,0,0,0,24h19.9c.06,1.33.1,2.66.1,4Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M232,152v24a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V153.13C24,95.65,70.15,48.2,127.63,48A104,104,0,0,1,232,152Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M207.06,72.67A111.24,111.24,0,0,0,128,40h-.4C66.07,40.21,16,91,16,153.13V176a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V152A111.25,111.25,0,0,0,207.06,72.67ZM224,176H119.71l54.76-75.3a8,8,0,0,0-12.94-9.42L99.92,176H32V153.13c0-3.08.15-6.12.43-9.13H56a8,8,0,0,0,0-16H35.27c10.32-38.86,44-68.24,84.73-71.66V80a8,8,0,0,0,16,0V56.33A96.14,96.14,0,0,1,221,128H200a8,8,0,0,0,0,16h23.67c.21,2.65.33,5.31.33,8Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,152v24a16,16,0,0,1-16,16H115.93a4,4,0,0,1-3.24-6.35L174.27,101a8.21,8.21,0,0,0-1.37-11.3,8,8,0,0,0-11.37,1.61l-72,99.06A4,4,0,0,1,86.25,192H32a16,16,0,0,1-16-16V153.13c0-1.79,0-3.57.13-5.33a4,4,0,0,1,4-3.8H48a8,8,0,0,0,8-8.53A8.17,8.17,0,0,0,47.73,128H23.92a4,4,0,0,1-3.87-5c12-43.84,49.66-77.13,95.52-82.28a4,4,0,0,1,4.43,4V72a8,8,0,0,0,8.53,8A8.17,8.17,0,0,0,136,71.73V44.67a4,4,0,0,1,4.43-4A112.18,112.18,0,0,1,236.23,123a4,4,0,0,1-3.88,5H208.27a8.17,8.17,0,0,0-8.25,7.47,8,8,0,0,0,8,8.53h27.92a4,4,0,0,1,4,3.86C240,149.23,240,150.61,240,152Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M205.65,74.08A109.26,109.26,0,0,0,128,42h-.39C67.17,42.21,18,92.06,18,153.13V176a14,14,0,0,0,14,14H224a14,14,0,0,0,14-14V152A109.3,109.3,0,0,0,205.65,74.08ZM226,176a2,2,0,0,1-2,2H115.78l57.07-78.47a6,6,0,0,0-9.7-7.06L100.94,178H32a2,2,0,0,1-2-2V153.13A102.36,102.36,0,0,1,30.62,142H56a6,6,0,0,0,0-12H32.71C42.6,88.4,78.53,56.86,122,54.19V80a6,6,0,0,0,12,0V54.19A98.05,98.05,0,0,1,223.53,130H200a6,6,0,0,0,0,12h25.5c.33,3.3.5,6.64.5,10Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M207.06,72.67A111.24,111.24,0,0,0,128,40h-.4C66.07,40.21,16,91,16,153.13V176a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V152A111.25,111.25,0,0,0,207.06,72.67ZM224,176H119.71l54.76-75.3a8,8,0,0,0-12.94-9.42L99.92,176H32V153.13c0-3.08.15-6.12.43-9.13H56a8,8,0,0,0,0-16H35.27c10.32-38.86,44-68.24,84.73-71.66V80a8,8,0,0,0,16,0V56.33A96.14,96.14,0,0,1,221,128H200a8,8,0,0,0,0,16h23.67c.21,2.65.33,5.31.33,8Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M204.23,75.5A107.37,107.37,0,0,0,127.62,44C68.28,44.21,20,93.16,20,153.13V176a12,12,0,0,0,12,12H224a12,12,0,0,0,12-12V152A107.25,107.25,0,0,0,204.23,75.5ZM228,176a4,4,0,0,1-4,4H111.85l59.38-81.65a4,4,0,1,0-6.46-4.7L102,180H32a4,4,0,0,1-4-4V153.13A103.42,103.42,0,0,1,28.84,140H56a4,4,0,0,0,0-8H30.21C39.59,87.66,77.84,53.93,124,52.09V80a4,4,0,0,0,8,0V52.08A100.08,100.08,0,0,1,226,132H200a4,4,0,0,0,0,8h27.29a101.6,101.6,0,0,1,.71,12Z" }))
  ]
]), o3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,76a52,52,0,1,0,52,52A52.06,52.06,0,0,0,128,76Zm0,80a28,28,0,1,1,28-28A28,28,0,0,1,128,156Zm92-27.21v-1.58l14-17.51a12,12,0,0,0,2.23-10.59A111.75,111.75,0,0,0,225,71.89,12,12,0,0,0,215.89,66L193.61,63.5l-1.11-1.11L190,40.1A12,12,0,0,0,184.11,31a111.67,111.67,0,0,0-27.23-11.27A12,12,0,0,0,146.3,22L128.79,36h-1.58L109.7,22a12,12,0,0,0-10.59-2.23A111.75,111.75,0,0,0,71.89,31.05,12,12,0,0,0,66,40.11L63.5,62.39,62.39,63.5,40.1,66A12,12,0,0,0,31,71.89,111.67,111.67,0,0,0,19.77,99.12,12,12,0,0,0,22,109.7l14,17.51v1.58L22,146.3a12,12,0,0,0-2.23,10.59,111.75,111.75,0,0,0,11.29,27.22A12,12,0,0,0,40.11,190l22.28,2.48,1.11,1.11L66,215.9A12,12,0,0,0,71.89,225a111.67,111.67,0,0,0,27.23,11.27A12,12,0,0,0,109.7,234l17.51-14h1.58l17.51,14a12,12,0,0,0,10.59,2.23A111.75,111.75,0,0,0,184.11,225a12,12,0,0,0,5.91-9.06l2.48-22.28,1.11-1.11L215.9,190a12,12,0,0,0,9.06-5.91,111.67,111.67,0,0,0,11.27-27.23A12,12,0,0,0,234,146.3Zm-24.12-4.89a70.1,70.1,0,0,1,0,8.2,12,12,0,0,0,2.61,8.22l12.84,16.05A86.47,86.47,0,0,1,207,166.86l-20.43,2.27a12,12,0,0,0-7.65,4,69,69,0,0,1-5.8,5.8,12,12,0,0,0-4,7.65L166.86,207a86.47,86.47,0,0,1-10.49,4.35l-16.05-12.85a12,12,0,0,0-7.5-2.62c-.24,0-.48,0-.72,0a70.1,70.1,0,0,1-8.2,0,12.06,12.06,0,0,0-8.22,2.6L99.63,211.33A86.47,86.47,0,0,1,89.14,207l-2.27-20.43a12,12,0,0,0-4-7.65,69,69,0,0,1-5.8-5.8,12,12,0,0,0-7.65-4L49,166.86a86.47,86.47,0,0,1-4.35-10.49l12.84-16.05a12,12,0,0,0,2.61-8.22,70.1,70.1,0,0,1,0-8.2,12,12,0,0,0-2.61-8.22L44.67,99.63A86.47,86.47,0,0,1,49,89.14l20.43-2.27a12,12,0,0,0,7.65-4,69,69,0,0,1,5.8-5.8,12,12,0,0,0,4-7.65L89.14,49a86.47,86.47,0,0,1,10.49-4.35l16.05,12.85a12.06,12.06,0,0,0,8.22,2.6,70.1,70.1,0,0,1,8.2,0,12,12,0,0,0,8.22-2.6l16.05-12.85A86.47,86.47,0,0,1,166.86,49l2.27,20.43a12,12,0,0,0,4,7.65,69,69,0,0,1,5.8,5.8,12,12,0,0,0,7.65,4L207,89.14a86.47,86.47,0,0,1,4.35,10.49l-12.84,16.05A12,12,0,0,0,195.88,123.9Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M207.86,123.18l16.78-21a99.14,99.14,0,0,0-10.07-24.29l-26.7-3a81,81,0,0,0-6.81-6.81l-3-26.71a99.43,99.43,0,0,0-24.3-10l-21,16.77a81.59,81.59,0,0,0-9.64,0l-21-16.78A99.14,99.14,0,0,0,77.91,41.43l-3,26.7a81,81,0,0,0-6.81,6.81l-26.71,3a99.43,99.43,0,0,0-10,24.3l16.77,21a81.59,81.59,0,0,0,0,9.64l-16.78,21a99.14,99.14,0,0,0,10.07,24.29l26.7,3a81,81,0,0,0,6.81,6.81l3,26.71a99.43,99.43,0,0,0,24.3,10l21-16.77a81.59,81.59,0,0,0,9.64,0l21,16.78a99.14,99.14,0,0,0,24.29-10.07l3-26.7a81,81,0,0,0,6.81-6.81l26.71-3a99.43,99.43,0,0,0,10-24.3l-16.77-21A81.59,81.59,0,0,0,207.86,123.18ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.6,107.6,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.29,107.29,0,0,0-26.25-10.86,8,8,0,0,0-7.06,1.48L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.6,107.6,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8.06,8.06,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8.06,8.06,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,130.16q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.6,107.6,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.29,107.29,0,0,0-26.25-10.86,8,8,0,0,0-7.06,1.48L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.6,107.6,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,82a46,46,0,1,0,46,46A46.06,46.06,0,0,0,128,82Zm0,80a34,34,0,1,1,34-34A34,34,0,0,1,128,162ZM214,130.84c.06-1.89.06-3.79,0-5.68L229.33,106a6,6,0,0,0,1.11-5.29A105.34,105.34,0,0,0,219.76,74.9a6,6,0,0,0-4.53-3l-24.45-2.71q-1.93-2.07-4-4l-2.72-24.46a6,6,0,0,0-3-4.53,105.65,105.65,0,0,0-25.77-10.66A6,6,0,0,0,150,26.68l-19.2,15.37c-1.89-.06-3.79-.06-5.68,0L106,26.67a6,6,0,0,0-5.29-1.11A105.34,105.34,0,0,0,74.9,36.24a6,6,0,0,0-3,4.53L69.23,65.22q-2.07,1.94-4,4L40.76,72a6,6,0,0,0-4.53,3,105.65,105.65,0,0,0-10.66,25.77A6,6,0,0,0,26.68,106l15.37,19.2c-.06,1.89-.06,3.79,0,5.68L26.67,150.05a6,6,0,0,0-1.11,5.29A105.34,105.34,0,0,0,36.24,181.1a6,6,0,0,0,4.53,3l24.45,2.71q1.94,2.07,4,4L72,215.24a6,6,0,0,0,3,4.53,105.65,105.65,0,0,0,25.77,10.66,6,6,0,0,0,5.29-1.11L125.16,214c1.89.06,3.79.06,5.68,0l19.21,15.38a6,6,0,0,0,3.75,1.31,6.2,6.2,0,0,0,1.54-.2,105.34,105.34,0,0,0,25.76-10.68,6,6,0,0,0,3-4.53l2.71-24.45q2.07-1.93,4-4l24.46-2.72a6,6,0,0,0,4.53-3,105.49,105.49,0,0,0,10.66-25.77,6,6,0,0,0-1.11-5.29Zm-3.1,41.63-23.64,2.63a6,6,0,0,0-3.82,2,75.14,75.14,0,0,1-6.31,6.31,6,6,0,0,0-2,3.82l-2.63,23.63A94.28,94.28,0,0,1,155.14,218l-18.57-14.86a6,6,0,0,0-3.75-1.31h-.36a78.07,78.07,0,0,1-8.92,0,6,6,0,0,0-4.11,1.3L100.87,218a94.13,94.13,0,0,1-17.34-7.17L80.9,187.21a6,6,0,0,0-2-3.82,75.14,75.14,0,0,1-6.31-6.31,6,6,0,0,0-3.82-2l-23.63-2.63A94.28,94.28,0,0,1,38,155.14l14.86-18.57a6,6,0,0,0,1.3-4.11,78.07,78.07,0,0,1,0-8.92,6,6,0,0,0-1.3-4.11L38,100.87a94.13,94.13,0,0,1,7.17-17.34L68.79,80.9a6,6,0,0,0,3.82-2,75.14,75.14,0,0,1,6.31-6.31,6,6,0,0,0,2-3.82l2.63-23.63A94.28,94.28,0,0,1,100.86,38l18.57,14.86a6,6,0,0,0,4.11,1.3,78.07,78.07,0,0,1,8.92,0,6,6,0,0,0,4.11-1.3L155.13,38a94.13,94.13,0,0,1,17.34,7.17l2.63,23.64a6,6,0,0,0,2,3.82,75.14,75.14,0,0,1,6.31,6.31,6,6,0,0,0,3.82,2l23.63,2.63A94.28,94.28,0,0,1,218,100.86l-14.86,18.57a6,6,0,0,0-1.3,4.11,78.07,78.07,0,0,1,0,8.92,6,6,0,0,0,1.3,4.11L218,155.13A94.13,94.13,0,0,1,210.85,172.47Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,84a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,84Zm0,80a36,36,0,1,1,36-36A36,36,0,0,1,128,164Zm83.93-32.49q.13-3.51,0-7l15.83-19.79a4,4,0,0,0,.75-3.53A103.64,103.64,0,0,0,218,75.9a4,4,0,0,0-3-2l-25.19-2.8c-1.58-1.71-3.24-3.37-4.95-4.95L182.07,41a4,4,0,0,0-2-3A104,104,0,0,0,154.82,27.5a4,4,0,0,0-3.53.74L131.51,44.07q-3.51-.14-7,0L104.7,28.24a4,4,0,0,0-3.53-.75A103.64,103.64,0,0,0,75.9,38a4,4,0,0,0-2,3l-2.8,25.19c-1.71,1.58-3.37,3.24-4.95,4.95L41,73.93a4,4,0,0,0-3,2A104,104,0,0,0,27.5,101.18a4,4,0,0,0,.74,3.53l15.83,19.78q-.14,3.51,0,7L28.24,151.3a4,4,0,0,0-.75,3.53A103.64,103.64,0,0,0,38,180.1a4,4,0,0,0,3,2l25.19,2.8c1.58,1.71,3.24,3.37,4.95,4.95l2.8,25.2a4,4,0,0,0,2,3,104,104,0,0,0,25.28,10.46,4,4,0,0,0,3.53-.74l19.78-15.83q3.51.13,7,0l19.79,15.83a4,4,0,0,0,2.5.88,4,4,0,0,0,1-.13A103.64,103.64,0,0,0,180.1,218a4,4,0,0,0,2-3l2.8-25.19c1.71-1.58,3.37-3.24,4.95-4.95l25.2-2.8a4,4,0,0,0,3-2,104,104,0,0,0,10.46-25.28,4,4,0,0,0-.74-3.53Zm.17,42.83-24.67,2.74a4,4,0,0,0-2.55,1.32,76.2,76.2,0,0,1-6.48,6.48,4,4,0,0,0-1.32,2.55l-2.74,24.66a95.45,95.45,0,0,1-19.64,8.15l-19.38-15.51a4,4,0,0,0-2.5-.87h-.24a73.67,73.67,0,0,1-9.16,0,4,4,0,0,0-2.74.87l-19.37,15.5a95.33,95.33,0,0,1-19.65-8.13l-2.74-24.67a4,4,0,0,0-1.32-2.55,76.2,76.2,0,0,1-6.48-6.48,4,4,0,0,0-2.55-1.32l-24.66-2.74a95.45,95.45,0,0,1-8.15-19.64l15.51-19.38a4,4,0,0,0,.87-2.74,77.76,77.76,0,0,1,0-9.16,4,4,0,0,0-.87-2.74l-15.5-19.37A95.33,95.33,0,0,1,43.9,81.66l24.67-2.74a4,4,0,0,0,2.55-1.32,76.2,76.2,0,0,1,6.48-6.48,4,4,0,0,0,1.32-2.55l2.74-24.66a95.45,95.45,0,0,1,19.64-8.15l19.38,15.51a4,4,0,0,0,2.74.87,73.67,73.67,0,0,1,9.16,0,4,4,0,0,0,2.74-.87l19.37-15.5a95.33,95.33,0,0,1,19.65,8.13l2.74,24.67a4,4,0,0,0,1.32,2.55,76.2,76.2,0,0,1,6.48,6.48,4,4,0,0,0,2.55,1.32l24.66,2.74a95.45,95.45,0,0,1,8.15,19.64l-15.51,19.38a4,4,0,0,0-.87,2.74,77.76,77.76,0,0,1,0,9.16,4,4,0,0,0,.87,2.74l15.5,19.37A95.33,95.33,0,0,1,212.1,174.34Z" }))
  ]
]), s3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,76a52,52,0,1,0,52,52A52.06,52.06,0,0,0,128,76Zm0,80a28,28,0,1,1,28-28A28,28,0,0,1,128,156Zm113.86-49.57A12,12,0,0,0,236,98.34L208.21,82.49l-.11-31.31a12,12,0,0,0-4.25-9.12,116,116,0,0,0-38-21.41,12,12,0,0,0-9.68.89L128,37.27,99.83,21.53a12,12,0,0,0-9.7-.9,116.06,116.06,0,0,0-38,21.47,12,12,0,0,0-4.24,9.1l-.14,31.34L20,98.35a12,12,0,0,0-5.85,8.11,110.7,110.7,0,0,0,0,43.11A12,12,0,0,0,20,157.66l27.82,15.85.11,31.31a12,12,0,0,0,4.25,9.12,116,116,0,0,0,38,21.41,12,12,0,0,0,9.68-.89L128,218.73l28.14,15.74a12,12,0,0,0,9.7.9,116.06,116.06,0,0,0,38-21.47,12,12,0,0,0,4.24-9.1l.14-31.34,27.81-15.81a12,12,0,0,0,5.85-8.11A110.7,110.7,0,0,0,241.86,106.43Zm-22.63,33.18-26.88,15.28a11.94,11.94,0,0,0-4.55,4.59c-.54,1-1.11,1.93-1.7,2.88a12,12,0,0,0-1.83,6.31L184.13,199a91.83,91.83,0,0,1-21.07,11.87l-27.15-15.19a12,12,0,0,0-5.86-1.53h-.29c-1.14,0-2.3,0-3.44,0a12.08,12.08,0,0,0-6.14,1.51L93,210.82A92.27,92.27,0,0,1,71.88,199l-.11-30.24a12,12,0,0,0-1.83-6.32c-.58-.94-1.16-1.91-1.7-2.88A11.92,11.92,0,0,0,63.7,155L36.8,139.63a86.53,86.53,0,0,1,0-23.24l26.88-15.28a12,12,0,0,0,4.55-4.58c.54-1,1.11-1.94,1.7-2.89a12,12,0,0,0,1.83-6.31L71.87,57A91.83,91.83,0,0,1,92.94,45.17l27.15,15.19a11.92,11.92,0,0,0,6.15,1.52c1.14,0,2.3,0,3.44,0a12.08,12.08,0,0,0,6.14-1.51L163,45.18A92.27,92.27,0,0,1,184.12,57l.11,30.24a12,12,0,0,0,1.83,6.32c.58.94,1.16,1.91,1.7,2.88A11.92,11.92,0,0,0,192.3,101l26.9,15.33A86.53,86.53,0,0,1,219.23,139.61Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M230.1,108.76,198.25,90.62c-.64-1.16-1.31-2.29-2-3.41l-.12-36A104.61,104.61,0,0,0,162,32L130,49.89c-1.34,0-2.69,0-4,0L94,32A104.58,104.58,0,0,0,59.89,51.25l-.16,36c-.7,1.12-1.37,2.26-2,3.41l-31.84,18.1a99.15,99.15,0,0,0,0,38.46l31.85,18.14c.64,1.16,1.31,2.29,2,3.41l.12,36A104.61,104.61,0,0,0,94,224l32-17.87c1.34,0,2.69,0,4,0L162,224a104.58,104.58,0,0,0,34.08-19.25l.16-36c.7-1.12,1.37-2.26,2-3.41l31.84-18.1A99.15,99.15,0,0,0,230.1,108.76ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A111.92,111.92,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.63a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.1,8.1,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8,8,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M237.94,107.21a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A111.92,111.92,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.63a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,82a46,46,0,1,0,46,46A46.06,46.06,0,0,0,128,82Zm0,80a34,34,0,1,1,34-34A34,34,0,0,1,128,162Zm108-54.4a6,6,0,0,0-2.92-4L202.64,86.22l-.42-.71L202.1,51.2A6,6,0,0,0,200,46.64a110.12,110.12,0,0,0-36.07-20.31,6,6,0,0,0-4.84.45L128.46,43.86h-1L96.91,26.76a6,6,0,0,0-4.86-.44A109.92,109.92,0,0,0,56,46.68a6,6,0,0,0-2.12,4.55l-.16,34.34c-.14.23-.28.47-.41.71L22.91,103.57A6,6,0,0,0,20,107.62a104.81,104.81,0,0,0,0,40.78,6,6,0,0,0,2.92,4l30.42,17.33.42.71.12,34.31A6,6,0,0,0,56,209.36a110.12,110.12,0,0,0,36.07,20.31,6,6,0,0,0,4.84-.45l30.61-17.08h1l30.56,17.1A6.09,6.09,0,0,0,162,230a5.83,5.83,0,0,0,1.93-.32,109.92,109.92,0,0,0,36-20.36,6,6,0,0,0,2.12-4.55l.16-34.34c.14-.23.28-.47.41-.71l30.42-17.29a6,6,0,0,0,2.92-4.05A104.81,104.81,0,0,0,236,107.6Zm-11.25,35.79L195.32,160.1a6.07,6.07,0,0,0-2.28,2.3c-.59,1-1.21,2.11-1.86,3.14a6,6,0,0,0-.91,3.16l-.16,33.21a98.15,98.15,0,0,1-27.52,15.53L133,200.88a6,6,0,0,0-2.93-.77h-.14c-1.24,0-2.5,0-3.74,0a6,6,0,0,0-3.07.76L93.45,217.43a98,98,0,0,1-27.56-15.49l-.12-33.17a6,6,0,0,0-.91-3.16c-.64-1-1.27-2.08-1.86-3.14a6,6,0,0,0-2.27-2.3L31.3,143.4a93,93,0,0,1,0-30.79L60.68,95.9A6.07,6.07,0,0,0,63,93.6c.59-1,1.21-2.11,1.86-3.14a6,6,0,0,0,.91-3.16l.16-33.21A98.15,98.15,0,0,1,93.41,38.56L123,55.12a5.81,5.81,0,0,0,3.07.76c1.24,0,2.5,0,3.74,0a6,6,0,0,0,3.07-.76l29.65-16.56a98,98,0,0,1,27.56,15.49l.12,33.17a6,6,0,0,0,.91,3.16c.64,1,1.27,2.08,1.86,3.14a6,6,0,0,0,2.27,2.3L224.7,112.6A93,93,0,0,1,224.73,143.39Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,84a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,84Zm0,80a36,36,0,1,1,36-36A36,36,0,0,1,128,164Zm106-56a4,4,0,0,0-2-2.7l-30.89-17.6q-.47-.82-1-1.62L200.1,51.2a3.94,3.94,0,0,0-1.42-3,107.8,107.8,0,0,0-35.41-19.94,4,4,0,0,0-3.23.29L129,45.87h-2l-31-17.36a4,4,0,0,0-3.23-.3,108.05,108.05,0,0,0-35.39,20,4,4,0,0,0-1.41,3l-.16,34.9-1,1.62L23.9,105.3A4,4,0,0,0,22,108a102.76,102.76,0,0,0,0,40,4,4,0,0,0,1.95,2.7l30.89,17.6q.47.83,1,1.62l.12,34.87a3.94,3.94,0,0,0,1.42,3,107.8,107.8,0,0,0,35.41,19.94,4,4,0,0,0,3.23-.29L127,210.13h2l31,17.36a4,4,0,0,0,3.23.3,108.05,108.05,0,0,0,35.39-20,4,4,0,0,0,1.41-3l.16-34.9,1-1.62L232.1,150.7a4,4,0,0,0,2-2.71A102.76,102.76,0,0,0,234,108Zm-7.48,36.67L196.3,161.84a4,4,0,0,0-1.51,1.53c-.61,1.09-1.25,2.17-1.91,3.24a3.92,3.92,0,0,0-.61,2.1l-.16,34.15a99.8,99.8,0,0,1-29.7,16.77l-30.4-17a4.06,4.06,0,0,0-2-.51H130c-1.28,0-2.57,0-3.84,0a4.1,4.1,0,0,0-2.05.51l-30.45,17A100.23,100.23,0,0,1,63.89,202.9l-.12-34.12a3.93,3.93,0,0,0-.61-2.11c-.66-1-1.3-2.14-1.91-3.23a4,4,0,0,0-1.51-1.53L29.49,144.68a94.78,94.78,0,0,1,0-33.34L59.7,94.16a4,4,0,0,0,1.51-1.53c.61-1.09,1.25-2.17,1.91-3.23a4,4,0,0,0,.61-2.11l.16-34.15a99.8,99.8,0,0,1,29.7-16.77l30.4,17a4.1,4.1,0,0,0,2.05.51c1.28,0,2.57,0,3.84,0a4,4,0,0,0,2.05-.51l30.45-17A100.23,100.23,0,0,1,192.11,53.1l.12,34.12a3.93,3.93,0,0,0,.61,2.11c.66,1,1.3,2.14,1.91,3.23a4,4,0,0,0,1.51,1.53l30.25,17.23A94.78,94.78,0,0,1,226.54,144.66Z" }))
  ]
]), c3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M222.14,105.85l-80-80a20,20,0,0,0-28.28,0l-80,80A19.86,19.86,0,0,0,28,120v96a12,12,0,0,0,12,12h64a12,12,0,0,0,12-12V164h24v52a12,12,0,0,0,12,12h64a12,12,0,0,0,12-12V120A19.86,19.86,0,0,0,222.14,105.85ZM204,204H164V152a12,12,0,0,0-12-12H104a12,12,0,0,0-12,12v52H52V121.65l76-76,76,76Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M216,120v96H152V152H104v64H40V120a8,8,0,0,1,2.34-5.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,216,120Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,120v96a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V164a4,4,0,0,0-4-4H108a4,4,0,0,0-4,4v52a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V120a16,16,0,0,1,4.69-11.31l80-80a16,16,0,0,1,22.62,0l80,80A16,16,0,0,1,224,120Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M217.9,110.1l-80-80a14,14,0,0,0-19.8,0l-80,80A13.92,13.92,0,0,0,34,120v96a6,6,0,0,0,6,6h64a6,6,0,0,0,6-6V158h36v58a6,6,0,0,0,6,6h64a6,6,0,0,0,6-6V120A13.92,13.92,0,0,0,217.9,110.1ZM210,210H158V152a6,6,0,0,0-6-6H104a6,6,0,0,0-6,6v58H46V120a2,2,0,0,1,.58-1.42l80-80a2,2,0,0,1,2.84,0l80,80A2,2,0,0,1,210,120Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216.49,111.51l-80-80a12,12,0,0,0-17,0l-80,80A12,12,0,0,0,36,120v96a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4V156h40v60a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4V120A12,12,0,0,0,216.49,111.51ZM212,212H156V152a4,4,0,0,0-4-4H104a4,4,0,0,0-4,4v60H44V120a4,4,0,0,1,1.17-2.83l80-80a4,4,0,0,1,5.66,0l80,80A4,4,0,0,1,212,120Z" }))
  ]
]), u3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M144,176a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176Zm88-48A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128ZM124,96a12,12,0,1,0-12-12A12,12,0,0,0,124,96Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-4,48a12,12,0,1,1-12,12A12,12,0,0,1,124,72Zm12,112a16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40a8,8,0,0,1,0,16Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M142,176a6,6,0,0,1-6,6,14,14,0,0,1-14-14V128a2,2,0,0,0-2-2,6,6,0,0,1,0-12,14,14,0,0,1,14,14v40a2,2,0,0,0,2,2A6,6,0,0,1,142,176ZM124,94a10,10,0,1,0-10-10A10,10,0,0,0,124,94Zm106,34A102,102,0,1,1,128,26,102.12,102.12,0,0,1,230,128Zm-12,0a90,90,0,1,0-90,90A90.1,90.1,0,0,0,218,128Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M140,176a4,4,0,0,1-4,4,12,12,0,0,1-12-12V128a4,4,0,0,0-4-4,4,4,0,0,1,0-8,12,12,0,0,1,12,12v40a4,4,0,0,0,4,4A4,4,0,0,1,140,176ZM124,92a8,8,0,1,0-8-8A8,8,0,0,0,124,92Zm104,36A100,100,0,1,1,128,28,100.11,100.11,0,0,1,228,128Zm-8,0a92,92,0,1,0-92,92A92.1,92.1,0,0,0,220,128Z" }))
  ]
]), d3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M180,232a12,12,0,0,1-12,12H88a12,12,0,0,1,0-24h80A12,12,0,0,1,180,232Zm40-128a91.51,91.51,0,0,1-35.17,72.35A12.26,12.26,0,0,0,180,186v2a20,20,0,0,1-20,20H96a20,20,0,0,1-20-20v-2a12,12,0,0,0-4.7-9.51A91.57,91.57,0,0,1,36,104.52C35.73,54.69,76,13.2,125.79,12A92,92,0,0,1,220,104Zm-24,0a68,68,0,0,0-69.65-68C89.56,36.88,59.8,67.55,60,104.38a67.71,67.71,0,0,0,26.1,53.19A35.87,35.87,0,0,1,100,184h56.1A36.13,36.13,0,0,1,170,157.49,67.68,67.68,0,0,0,196,104Zm-20.07-5.32a48.5,48.5,0,0,0-31.91-40,12,12,0,0,0-8,22.62,24.31,24.31,0,0,1,16.09,20,12,12,0,0,0,23.86-2.64Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M208,104a79.86,79.86,0,0,1-30.59,62.92A24.29,24.29,0,0,0,168,186v6a8,8,0,0,1-8,8H96a8,8,0,0,1-8-8v-6a24.11,24.11,0,0,0-9.3-19A79.87,79.87,0,0,1,48,104.45C47.76,61.09,82.72,25,126.07,24A80,80,0,0,1,208,104Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-32.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M174,232a6,6,0,0,1-6,6H88a6,6,0,0,1,0-12h80A6,6,0,0,1,174,232Zm40-128a85.56,85.56,0,0,1-32.88,67.64A18.23,18.23,0,0,0,174,186v6a14,14,0,0,1-14,14H96a14,14,0,0,1-14-14v-6a18,18,0,0,0-7-14.23h0a85.59,85.59,0,0,1-33-67.24C41.74,57.91,79.39,19.12,125.93,18A86,86,0,0,1,214,104Zm-12,0a74,74,0,0,0-75.79-74C86.17,31,53.78,64.34,54,104.42a73.67,73.67,0,0,0,28.4,57.87A29.92,29.92,0,0,1,94,186v6a2,2,0,0,0,2,2h64a2,2,0,0,0,2-2v-6a30.18,30.18,0,0,1,11.7-23.78A73.59,73.59,0,0,0,202,104Zm-20.08-9A55.58,55.58,0,0,0,137,50.08a6,6,0,1,0-2,11.84C152.38,64.84,167.13,79.6,170.08,97a6,6,0,0,0,5.91,5,6.87,6.87,0,0,0,1-.08A6,6,0,0,0,181.92,95Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M172,232a4,4,0,0,1-4,4H88a4,4,0,0,1,0-8h80A4,4,0,0,1,172,232Zm40-128a83.59,83.59,0,0,1-32.11,66.06A20.2,20.2,0,0,0,172,186v6a12,12,0,0,1-12,12H96a12,12,0,0,1-12-12v-6a20,20,0,0,0-7.76-15.81A83.58,83.58,0,0,1,44,104.47C43.75,59,80.52,21.09,126,20a84,84,0,0,1,86,84Zm-8,0a76,76,0,0,0-77.83-76C85,29,51.77,63.27,52,104.43a75.62,75.62,0,0,0,29.17,59.43A28,28,0,0,1,92,186v6a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4v-6a28.14,28.14,0,0,1,10.94-22.2A75.62,75.62,0,0,0,204,104ZM136.66,52.06a4,4,0,0,0-1.32,7.88C153.53,63,169,78.45,172.06,96.67A4,4,0,0,0,176,100a3.88,3.88,0,0,0,.67-.06,4,4,0,0,0,3.27-4.61A53.51,53.51,0,0,0,136.66,52.06Z" }))
  ]
]), m3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M219.71,117.38a12,12,0,0,0-7.25-8.52L161.28,88.39l10.59-70.61a12,12,0,0,0-20.64-10l-112,120a12,12,0,0,0,4.31,19.33l51.18,20.47L84.13,238.22a12,12,0,0,0,20.64,10l112-120A12,12,0,0,0,219.71,117.38ZM113.6,203.55l6.27-41.77a12,12,0,0,0-7.41-12.92L68.74,131.37,142.4,52.45l-6.27,41.77a12,12,0,0,0,7.41,12.92l43.72,17.49Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M96,240l16-80L48,136,160,16,144,96l64,24Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M213.84,118.63a6,6,0,0,0-3.73-4.25L150.88,92.17l15-75a6,6,0,0,0-10.27-5.27l-112,120a6,6,0,0,0,2.28,9.71l59.23,22.21-15,75a6,6,0,0,0,3.14,6.52A6.07,6.07,0,0,0,96,246a6,6,0,0,0,4.39-1.91l112-120A6,6,0,0,0,213.84,118.63ZM106,220.46l11.85-59.28a6,6,0,0,0-3.77-6.8l-55.6-20.85,91.46-98L138.12,94.82a6,6,0,0,0,3.77,6.8l55.6,20.85Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M211.89,119.09a4,4,0,0,0-2.49-2.84l-60.81-22.8,15.33-76.67a4,4,0,0,0-6.84-3.51l-112,120a4,4,0,0,0-1,3.64,4,4,0,0,0,2.49,2.84l60.81,22.8L92.08,239.22a4,4,0,0,0,6.84,3.51l112-120A4,4,0,0,0,211.89,119.09ZM102.68,227l13.24-66.2a4,4,0,0,0-2.52-4.53L55,134.36,153.32,29l-13.24,66.2a4,4,0,0,0,2.52,4.53L201,121.64Z" }))
  ]
]), p3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M168,112a56,56,0,1,1-56-56A56,56,0,0,1,168,112Zm61.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88,88,0,1,1,11.32-11.31l50.06,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M228.24,219.76l-51.38-51.38a86.15,86.15,0,1,0-8.48,8.48l51.38,51.38a6,6,0,0,0,8.48-8.48ZM38,112a74,74,0,1,1,74,74A74.09,74.09,0,0,1,38,112Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M226.83,221.17l-52.7-52.7a84.1,84.1,0,1,0-5.66,5.66l52.7,52.7a4,4,0,0,0,5.66-5.66ZM36,112a76,76,0,1,1,76,76A76.08,76.08,0,0,1,36,112Z" }))
  ]
]), f3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H72a8,8,0,0,1,0-16H184a8,8,0,0,1,0,16Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M222,128a6,6,0,0,1-6,6H40a6,6,0,0,1,0-12H216A6,6,0,0,1,222,128Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M220,128a4,4,0,0,1-4,4H40a4,4,0,0,1,0-8H216A4,4,0,0,1,220,128Z" }))
  ]
]), h3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M180,128a12,12,0,0,1-12,12H88a12,12,0,0,1,0-24h80A12,12,0,0,1,180,128Zm56,0A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M176,128a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,128Zm56,0A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm40,112H88a8,8,0,0,1,0-16h80a8,8,0,0,1,0,16Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M174,128a6,6,0,0,1-6,6H88a6,6,0,0,1,0-12h80A6,6,0,0,1,174,128Zm56,0A102,102,0,1,1,128,26,102.12,102.12,0,0,1,230,128Zm-12,0a90,90,0,1,0-90,90A90.1,90.1,0,0,0,218,128Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176,128a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,128Zm56,0A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M172,128a4,4,0,0,1-4,4H88a4,4,0,0,1,0-8h80A4,4,0,0,1,172,128Zm56,0A100,100,0,1,1,128,28,100.11,100.11,0,0,1,228,128Zm-8,0a92,92,0,1,0-92,92A92.1,92.1,0,0,0,220,128Z" }))
  ]
]), g3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M244,96a12,12,0,0,1-12,12H220v12a12,12,0,0,1-24,0V108H184a12,12,0,0,1,0-24h12V72a12,12,0,0,1,24,0V84h12A12,12,0,0,1,244,96ZM144,60h4v4a12,12,0,0,0,24,0V60h4a12,12,0,0,0,0-24h-4V32a12,12,0,0,0-24,0v4h-4a12,12,0,0,0,0,24Zm75.81,90.38A12,12,0,0,1,222,162.3,100,100,0,1,1,93.7,34a12,12,0,0,1,15.89,13.6A85.12,85.12,0,0,0,108,64a84.09,84.09,0,0,0,84,84,85.22,85.22,0,0,0,16.37-1.59A12,12,0,0,1,219.81,150.38ZM190,172A108.13,108.13,0,0,1,84,66,76,76,0,1,0,190,172Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M210.69,158.18A88,88,0,1,1,97.82,45.31,96.08,96.08,0,0,0,192,160,96.78,96.78,0,0,0,210.69,158.18Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M240,96a8,8,0,0,1-8,8H216v16a8,8,0,0,1-16,0V104H184a8,8,0,0,1,0-16h16V72a8,8,0,0,1,16,0V88h16A8,8,0,0,1,240,96ZM144,56h8v8a8,8,0,0,0,16,0V56h8a8,8,0,0,0,0-16h-8V32a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16Zm72.77,97a8,8,0,0,1,1.43,8A96,96,0,1,1,95.07,37.8a8,8,0,0,1,10.6,9.06A88.07,88.07,0,0,0,209.14,150.33,8,8,0,0,1,216.77,153Zm-19.39,14.88c-1.79.09-3.59.14-5.38.14A104.11,104.11,0,0,1,88,64c0-1.79,0-3.59.14-5.38A80,80,0,1,0,197.38,167.86Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,96a8,8,0,0,1-8,8H216v16a8,8,0,0,1-16,0V104H184a8,8,0,0,1,0-16h16V72a8,8,0,0,1,16,0V88h16A8,8,0,0,1,240,96ZM144,56h8v8a8,8,0,0,0,16,0V56h8a8,8,0,0,0,0-16h-8V32a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16Zm65.14,94.33A88.07,88.07,0,0,1,105.67,46.86a8,8,0,0,0-10.6-9.06A96,96,0,1,0,218.2,160.93a8,8,0,0,0-9.06-10.6Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M238,96a6,6,0,0,1-6,6H214v18a6,6,0,0,1-12,0V102H184a6,6,0,0,1,0-12h18V72a6,6,0,0,1,12,0V90h18A6,6,0,0,1,238,96ZM144,54h10V64a6,6,0,0,0,12,0V54h10a6,6,0,0,0,0-12H166V32a6,6,0,0,0-12,0V42H144a6,6,0,0,0,0,12Zm71.25,100.28a6,6,0,0,1,1.07,6A94,94,0,1,1,95.76,39.68a6,6,0,0,1,7.94,6.79A90.11,90.11,0,0,0,192,154a90.9,90.9,0,0,0,17.53-1.7A6,6,0,0,1,215.25,154.28Zm-14.37,11.34q-4.42.38-8.88.38A102.12,102.12,0,0,1,90,64q0-4.45.38-8.88a82,82,0,1,0,110.5,110.5Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,96a8,8,0,0,1-8,8H216v16a8,8,0,0,1-16,0V104H184a8,8,0,0,1,0-16h16V72a8,8,0,0,1,16,0V88h16A8,8,0,0,1,240,96ZM144,56h8v8a8,8,0,0,0,16,0V56h8a8,8,0,0,0,0-16h-8V32a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16Zm72.77,97a8,8,0,0,1,1.43,8A96,96,0,1,1,95.07,37.8a8,8,0,0,1,10.6,9.06A88.07,88.07,0,0,0,209.14,150.33,8,8,0,0,1,216.77,153Zm-19.39,14.88c-1.79.09-3.59.14-5.38.14A104.11,104.11,0,0,1,88,64c0-1.79,0-3.59.14-5.38A80,80,0,1,0,197.38,167.86Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M236,96a4,4,0,0,1-4,4H212v20a4,4,0,0,1-8,0V100H184a4,4,0,0,1,0-8h20V72a4,4,0,0,1,8,0V92h20A4,4,0,0,1,236,96ZM144,52h12V64a4,4,0,0,0,8,0V52h12a4,4,0,0,0,0-8H164V32a4,4,0,0,0-8,0V44H144a4,4,0,0,0,0,8Zm69.73,103.58a4,4,0,0,1,.71,4,92,92,0,1,1-118-118,4,4,0,0,1,5.29,4.54A93.18,93.18,0,0,0,100,64a92.1,92.1,0,0,0,92,92,93.18,93.18,0,0,0,17.91-1.74A4,4,0,0,1,213.73,155.58Zm-9.46,7.67A100,100,0,0,1,92.75,51.73,84,84,0,1,0,204.27,163.25Z" }))
  ]
]), v3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M215.38,14.54a12,12,0,0,0-10.29-2.18l-128,32A12,12,0,0,0,68,56V159.35A40,40,0,1,0,92,196V113.37l104-26v40A40,40,0,1,0,220,164V24A12,12,0,0,0,215.38,14.54ZM52,212a16,16,0,1,1,16-16A16,16,0,0,1,52,212ZM92,88.63V65.37l104-26V62.63ZM180,180a16,16,0,1,1,16-16A16,16,0,0,1,180,180Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M208,164a28,28,0,1,1-28-28A28,28,0,0,1,208,164ZM52,168a28,28,0,1,0,28,28A28,28,0,0,0,52,168Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M212.92,17.69a8,8,0,0,0-6.86-1.45l-128,32A8,8,0,0,0,72,56V166.08A36,36,0,1,0,88,196V110.25l112-28v51.83A36,36,0,1,0,216,164V24A8,8,0,0,0,212.92,17.69ZM52,216a20,20,0,1,1,20-20A20,20,0,0,1,52,216ZM88,93.75V62.25l112-28v31.5ZM180,184a20,20,0,1,1,20-20A20,20,0,0,1,180,184Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M212.92,17.71a7.89,7.89,0,0,0-6.86-1.46l-128,32A8,8,0,0,0,72,56V166.1A36,36,0,1,0,88,196V102.25l112-28V134.1A36,36,0,1,0,216,164V24A8,8,0,0,0,212.92,17.71Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M211.69,19.27a6,6,0,0,0-5.15-1.09l-128,32A6,6,0,0,0,74,56V170.11A34,34,0,1,0,86,196V108.68l116-29v58.43A34,34,0,1,0,214,164V24A6,6,0,0,0,211.69,19.27ZM52,218a22,22,0,1,1,22-22A22,22,0,0,1,52,218ZM86,96.32V60.68l116-29V67.32ZM180,186a22,22,0,1,1,22-22A22,22,0,0,1,180,186Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M212.92,17.69a8,8,0,0,0-6.86-1.45l-128,32A8,8,0,0,0,72,56V166.08A36,36,0,1,0,88,196V110.25l112-28v51.83A36,36,0,1,0,216,164V24A8,8,0,0,0,212.92,17.69ZM52,216a20,20,0,1,1,20-20A20,20,0,0,1,52,216ZM88,93.75V62.25l112-28v31.5ZM180,184a20,20,0,1,1,20-20A20,20,0,0,1,180,184Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M210.46,20.85a4,4,0,0,0-3.43-.73l-128,32A4,4,0,0,0,76,56V174.87A32,32,0,1,0,84,196V107.12l120-30v65.75A32,32,0,1,0,212,164V24A4,4,0,0,0,210.46,20.85ZM52,220a24,24,0,1,1,24-24A24,24,0,0,1,52,220Zm128-32a24,24,0,1,1,24-24A24,24,0,0,1,180,188ZM84,98.88V59.12l120-30V68.88Z" }))
  ]
]), A3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M208,48V208a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8h40A8,8,0,0,1,208,48ZM96,40H56a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8H96a8,8,0,0,0,8-8V48A8,8,0,0,0,96,40Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,34H160a14,14,0,0,0-14,14V208a14,14,0,0,0,14,14h40a14,14,0,0,0,14-14V48A14,14,0,0,0,200,34Zm2,174a2,2,0,0,1-2,2H160a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2h40a2,2,0,0,1,2,2ZM96,34H56A14,14,0,0,0,42,48V208a14,14,0,0,0,14,14H96a14,14,0,0,0,14-14V48A14,14,0,0,0,96,34Zm2,174a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2H96a2,2,0,0,1,2,2Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,36H160a12,12,0,0,0-12,12V208a12,12,0,0,0,12,12h40a12,12,0,0,0,12-12V48A12,12,0,0,0,200,36Zm4,172a4,4,0,0,1-4,4H160a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4h40a4,4,0,0,1,4,4ZM96,36H56A12,12,0,0,0,44,48V208a12,12,0,0,0,12,12H96a12,12,0,0,0,12-12V48A12,12,0,0,0,96,36Zm4,172a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4H96a4,4,0,0,1,4,4Z" }))
  ]
]), x3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M255.62,51.65a12,12,0,0,0-11.27-11.27c-53.27-3.13-96.2,13.36-114.84,44.14-12.14,20-12.56,44.17-1.46,67.3a75.14,75.14,0,0,0-12.28,23l-12.66-12.66c7.19-16.77,6.43-34.11-2.4-48.69C86.73,90.36,54.89,78,15.55,80.27A12,12,0,0,0,4.28,91.55C2,130.89,14.36,162.73,37.45,176.71a49.76,49.76,0,0,0,26,7.27,57.54,57.54,0,0,0,22.7-4.87L112,205v23a12,12,0,0,0,24,0V198.51a51.63,51.63,0,0,1,9.49-29.95,76.82,76.82,0,0,0,32.1,7.39,64.91,64.91,0,0,0,33.89-9.46C242.25,147.85,258.76,104.92,255.62,51.65ZM49.88,156.18c-13.19-8-21.18-27.46-21.83-52.13,24.67.65,44.14,8.64,52.13,21.83a26,26,0,0,1,3.63,17L72.48,131.51a12,12,0,0,0-17,17l11.34,11.34A26.27,26.27,0,0,1,49.88,156.18ZM199.05,146c-10.66,6.45-23,7.67-35.81,3.76l37.25-37.24a12,12,0,0,0-17-17l-37.25,37.24C142.37,120,143.59,107.61,150,97c12.7-21,42.65-33,81.32-33H232C232.14,103,220.14,133.18,199.05,146Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M138.54,149.46C106.62,96.25,149.18,43.05,239.63,48.37,245,138.82,191.75,181.39,138.54,149.46ZM16.26,88.26c-3.8,64.61,34.21,95,72.21,72.21C111.27,122.47,80.87,84.46,16.26,88.26Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M247.63,47.89a8,8,0,0,0-7.52-7.52c-51.76-3-93.32,12.74-111.18,42.22-11.8,19.48-11.78,43.16-.16,65.74a71.37,71.37,0,0,0-14.17,26.95L98.33,159c7.82-16.33,7.52-33.36-1-47.49C84.09,89.73,53.62,78,15.79,80.27a8,8,0,0,0-7.52,7.52c-2.23,37.83,9.46,68.3,31.25,81.5A45.82,45.82,0,0,0,63.44,176,54.58,54.58,0,0,0,87,170.33l25,25V224a8,8,0,0,0,16,0V194.51a55.61,55.61,0,0,1,12.27-35,73.91,73.91,0,0,0,33.31,8.4,60.9,60.9,0,0,0,31.83-8.86C234.89,141.21,250.67,99.65,247.63,47.89ZM86.06,146.74l-24.41-24.4a8,8,0,0,0-11.31,11.31l24.41,24.41c-9.61,3.18-18.93,2.39-26.94-2.46C32.47,146.31,23.79,124.32,24,96c28.31-.25,50.31,8.47,59.6,23.81C88.45,127.82,89.24,137.14,86.06,146.74Zm111.06-1.36c-13.4,8.11-29.15,8.73-45.15,2l53.69-53.7a8,8,0,0,0-11.31-11.32L140.65,136c-6.76-16-6.15-31.76,2-45.15,13.94-23,47-35.8,89.33-34.83C232.94,98.34,220.14,131.44,197.12,145.38Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M205.41,159.07a60.9,60.9,0,0,1-31.83,8.86,71.71,71.71,0,0,1-27.36-5.66A55.55,55.55,0,0,0,136,194.51V224a8,8,0,0,1-8.53,8,8.18,8.18,0,0,1-7.47-8.25V211.31L81.38,172.69A52.5,52.5,0,0,1,63.44,176a45.82,45.82,0,0,1-23.92-6.67C17.73,156.09,6,125.62,8.27,87.79a8,8,0,0,1,7.52-7.52c37.83-2.23,68.3,9.46,81.5,31.25A46,46,0,0,1,103.74,140a4,4,0,0,1-6.89,2.43l-19.2-20.1a8,8,0,0,0-11.31,11.31l53.88,55.25c.06-.78.13-1.56.21-2.33a68.56,68.56,0,0,1,18.64-39.46l50.59-53.46a8,8,0,0,0-11.31-11.32l-49,51.82a4,4,0,0,1-6.78-1.74c-4.74-17.48-2.65-34.88,6.4-49.82,17.86-29.48,59.42-45.26,111.18-42.22a8,8,0,0,1,7.52,7.52C250.67,99.65,234.89,141.21,205.41,159.07Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M245.63,48A6,6,0,0,0,240,42.37c-51-3-91.88,12.42-109.35,41.26-11.63,19.21-11.38,42.68.53,65a69.42,69.42,0,0,0-15.48,30.59L95.9,159.41c8.15-16.1,8.1-32.95-.32-46.85C82.77,91.41,53,80.07,15.9,82.27a6,6,0,0,0-5.63,5.64C8.09,125,19.41,154.77,40.56,167.58A43.75,43.75,0,0,0,63.44,174a53.17,53.17,0,0,0,24-6L114,194.48V224a6,6,0,0,0,12,0V194.51A57.55,57.55,0,0,1,139.76,157c11.21,5.93,22.72,8.91,33.82,8.91a58.9,58.9,0,0,0,30.79-8.57C233.21,139.89,248.63,99,245.63,48ZM46.78,157.31C30.47,147.44,21.39,124,22,94c30-.65,53.41,8.44,63.28,24.75,5.68,9.37,6.16,20.38,1.54,31.59L60.24,123.75a6,6,0,0,0-8.49,8.49l26.62,26.61C67.16,163.47,56.15,163,46.78,157.31Zm151.38-10.22c-14.74,8.92-32.14,9.18-49.67.9l55.76-55.75a6,6,0,0,0-8.49-8.49L140,139.51c-8.28-17.53-8-34.93.9-49.66,14.52-24,49.06-37.18,93-35.75C235.33,98,222.14,132.56,198.16,147.09Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M247.63,47.89a8,8,0,0,0-7.52-7.52c-51.76-3-93.32,12.74-111.18,42.22-11.8,19.49-11.78,43.16-.16,65.74a71.34,71.34,0,0,0-14.17,27L98.33,159c7.82-16.33,7.52-33.35-1-47.49-13.2-21.79-43.67-33.47-81.5-31.25a8,8,0,0,0-7.52,7.52c-2.23,37.83,9.46,68.3,31.25,81.5A45.82,45.82,0,0,0,63.44,176,54.58,54.58,0,0,0,87,170.33l25,25V224a8,8,0,0,0,16,0V194.51a55.61,55.61,0,0,1,12.27-35,73.91,73.91,0,0,0,33.31,8.4,60.9,60.9,0,0,0,31.83-8.86C234.89,141.21,250.67,99.65,247.63,47.89ZM47.81,155.6C32.47,146.31,23.79,124.32,24,96c28.32-.24,50.31,8.47,59.6,23.81,4.85,8,5.64,17.33,2.46,26.94L61.65,122.34a8,8,0,0,0-11.31,11.31l24.41,24.41C65.14,161.24,55.82,160.45,47.81,155.6Zm149.31-10.22c-13.4,8.11-29.15,8.73-45.15,2l53.69-53.7a8,8,0,0,0-11.31-11.31L140.65,136c-6.76-16-6.15-31.76,2-45.15,13.94-23,47-35.82,89.33-34.83C232.94,98.34,220.14,131.44,197.12,145.38Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M243.63,48.12a4,4,0,0,0-3.76-3.75c-50.25-3-90.44,12.1-107.52,40.29-11.64,19.22-11.17,41.92,1.24,64.21a67.33,67.33,0,0,0-16.65,34.41L93.45,159.79c8.63-16,8.81-32.33.42-46.19C81.45,93.09,52.35,82.13,16,84.26A4,4,0,0,0,12.26,88c-2.13,36.33,8.83,65.43,29.34,77.85a41.82,41.82,0,0,0,21.88,6.18,51.29,51.29,0,0,0,24.31-6.6L116,193.67c0,.28,0,.56,0,.84V224a4,4,0,0,0,8,0V194.51a59.57,59.57,0,0,1,15.29-40c11.49,6.36,23.07,9.56,34.24,9.56a57,57,0,0,0,29.81-8.41C231.52,138.57,246.59,98.38,243.63,48.12ZM45.74,159C28.47,148.56,19,123.69,20.08,92.08c31.61-1.09,56.48,8.39,67,25.66,6.48,10.71,6.59,23.37.46,36.09L58.82,125.17a4,4,0,0,0-5.65,5.65l28.67,28.67C69.11,165.62,56.45,165.51,45.74,159ZM199.19,148.8c-16.05,9.72-35.09,9.59-54.08-.25l57.72-57.73a4,4,0,0,0-5.65-5.66l-57.73,57.73c-9.84-19-10-38-.25-54.08,15.11-25,51.08-38.53,96.63-36.64C237.73,97.72,224.15,133.69,199.19,148.8Z" }))
  ]
]), Z3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M234.49,111.07,90.41,22.94A20,20,0,0,0,60,39.87V216.13a20,20,0,0,0,30.41,16.93l144.08-88.13a19.82,19.82,0,0,0,0-33.86ZM84,208.85V47.15L216.16,128Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M228.23,134.69,84.15,222.81A8,8,0,0,1,72,216.12V39.88a8,8,0,0,1,12.15-6.69l144.08,88.12A7.82,7.82,0,0,1,228.23,134.69Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M231.36,116.19,87.28,28.06a14,14,0,0,0-14.18-.27A13.69,13.69,0,0,0,66,39.87V216.13a13.69,13.69,0,0,0,7.1,12.08,14,14,0,0,0,14.18-.27l144.08-88.13a13.82,13.82,0,0,0,0-23.62Zm-6.26,13.38L81,217.7a2,2,0,0,1-2.06,0,1.78,1.78,0,0,1-1-1.61V39.87a1.78,1.78,0,0,1,1-1.61A2.06,2.06,0,0,1,80,38a2,2,0,0,1,1,.31L225.1,126.43a1.82,1.82,0,0,1,0,3.14Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M230.32,117.9,86.24,29.79a11.91,11.91,0,0,0-12.17-.23A11.71,11.71,0,0,0,68,39.89V216.11a11.71,11.71,0,0,0,6.07,10.33,11.91,11.91,0,0,0,12.17-.23L230.32,138.1a11.82,11.82,0,0,0,0-20.2Zm-4.18,13.37L82.06,219.39a4,4,0,0,1-4.07.07,3.77,3.77,0,0,1-2-3.35V39.89a3.77,3.77,0,0,1,2-3.35,4,4,0,0,1,4.07.07l144.08,88.12a3.8,3.8,0,0,1,0,6.54Z" }))
  ]
]), y3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240.49,63.51a12,12,0,0,0-17,0L192,95,161,64l31.52-31.51a12,12,0,0,0-17-17L144,47,120.49,23.51a12,12,0,1,0-17,17L107,44,56.89,94.14a44,44,0,0,0,0,62.23l12.88,12.88L23.51,215.51a12,12,0,0,0,17,17l46.26-46.26,12.88,12.88a44,44,0,0,0,62.23,0L212,149l3.51,3.52a12,12,0,0,0,17-17L209,112l31.52-31.51A12,12,0,0,0,240.49,63.51Zm-95.6,118.63a20,20,0,0,1-28.29,0L73.86,139.4a20,20,0,0,1,0-28.29L124,61l71,71Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M212,132l-58.63,58.63a32,32,0,0,1-45.25,0L65.37,147.88a32,32,0,0,1,0-45.25L124,44Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M237.66,66.34a8,8,0,0,0-11.32,0L192,100.69,155.31,64l34.35-34.34a8,8,0,1,0-11.32-11.32L144,52.69,117.66,26.34a8,8,0,0,0-11.32,11.32L112.69,44l-53,53a40,40,0,0,0,0,56.57l15.71,15.71L26.34,218.34a8,8,0,0,0,11.32,11.32l49.09-49.09,15.71,15.71a40,40,0,0,0,56.57,0l53-53,6.34,6.35a8,8,0,0,0,11.32-11.32L203.31,112l34.35-34.34A8,8,0,0,0,237.66,66.34ZM147.72,185a24,24,0,0,1-33.95,0L71,142.23a24,24,0,0,1,0-33.95l53-53L200.69,132Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M237.66,77.66,203.31,112l26.35,26.34a8,8,0,0,1-11.32,11.32L212,143.31l-53,53a40,40,0,0,1-56.57,0L86.75,180.57,37.66,229.66a8,8,0,0,1-11.32-11.32l49.09-49.09L59.72,153.54a40,40,0,0,1,0-56.57l53-53-6.35-6.34a8,8,0,0,1,11.32-11.32L144,52.69l34.34-34.35a8,8,0,1,1,11.32,11.32L155.31,64,192,100.69l34.34-34.35a8,8,0,0,1,11.32,11.32Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M236.24,67.76a6,6,0,0,0-8.48,0L192,103.51,152.49,64l35.75-35.76a6,6,0,0,0-8.48-8.48L144,55.51,116.24,27.76a6,6,0,1,0-8.48,8.48L115.51,44,61.13,98.38a38,38,0,0,0,0,53.75l17.13,17.12-50.5,50.51a6,6,0,1,0,8.48,8.48l50.51-50.5,17.13,17.13a38,38,0,0,0,53.74,0L212,140.49l7.76,7.75a6,6,0,0,0,8.48-8.48L200.49,112l35.75-35.76A6,6,0,0,0,236.24,67.76ZM149.13,186.38a26,26,0,0,1-36.77,0L69.62,143.64a26,26,0,0,1,0-36.77L124,52.49,203.51,132Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M237.66,66.34a8,8,0,0,0-11.32,0L192,100.69,155.31,64l34.35-34.34a8,8,0,1,0-11.32-11.32L144,52.69,117.66,26.34a8,8,0,0,0-11.32,11.32L112.69,44l-53,53a40,40,0,0,0,0,56.57l15.71,15.71L26.34,218.34a8,8,0,0,0,11.32,11.32l49.09-49.09,15.71,15.71a40,40,0,0,0,56.57,0l53-53,6.34,6.35a8,8,0,0,0,11.32-11.32L203.31,112l34.35-34.34A8,8,0,0,0,237.66,66.34ZM147.72,185a24,24,0,0,1-33.95,0L71,142.23a24,24,0,0,1,0-33.95l53-53L200.69,132Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M234.83,69.17a4,4,0,0,0-5.66,0L192,106.34,149.66,64l37.17-37.17a4,4,0,1,0-5.66-5.66L144,58.34,114.83,29.17a4,4,0,0,0-5.66,5.66L118.34,44,62.54,99.8a36.05,36.05,0,0,0,0,50.91l18.55,18.54L29.17,221.17a4,4,0,0,0,5.66,5.66l51.92-51.92,18.54,18.55a36.06,36.06,0,0,0,50.91,0l55.8-55.8,9.17,9.17a4,4,0,0,0,5.66-5.66L197.66,112l37.17-37.17A4,4,0,0,0,234.83,69.17ZM150.54,187.8a28,28,0,0,1-39.59,0L68.2,145.05a28,28,0,0,1,0-39.59L124,49.66,206.34,132Z" }))
  ]
]), w3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M222,128a6,6,0,0,1-6,6H134v82a6,6,0,0,1-12,0V134H40a6,6,0,0,1,0-12h82V40a6,6,0,0,1,12,0v82h82A6,6,0,0,1,222,128Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M220,128a4,4,0,0,1-4,4H132v84a4,4,0,0,1-8,0V132H40a4,4,0,0,1,0-8h84V40a4,4,0,0,1,8,0v84h84A4,4,0,0,1,220,128Z" }))
  ]
]), E3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M116,128V48a12,12,0,0,1,24,0v80a12,12,0,0,1-24,0Zm66.55-82a12,12,0,0,0-13.1,20.1C191.41,80.37,204,103,204,128a76,76,0,0,1-152,0c0-25,12.59-47.63,34.55-61.95A12,12,0,0,0,73.45,46C44.56,64.78,28,94.69,28,128a100,100,0,0,0,200,0C228,94.69,211.44,64.78,182.55,46Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M120,128V48a8,8,0,0,1,16,0v80a8,8,0,0,1-16,0Zm60.37-78.7a8,8,0,0,0-8.74,13.4C194.74,77.77,208,101.57,208,128a80,80,0,0,1-160,0c0-26.43,13.26-50.23,36.37-65.3a8,8,0,0,0-8.74-13.4C47.9,67.38,32,96.06,32,128a96,96,0,0,0,192,0C224,96.06,208.1,67.38,180.37,49.3Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104,104,0,0,0,128,24Zm-8,40a8,8,0,0,1,16,0v64a8,8,0,0,1-16,0Zm8,144A80,80,0,0,1,83.55,61.48a8,8,0,1,1,8.9,13.29,64,64,0,1,0,71.1,0,8,8,0,1,1,8.9-13.29A80,80,0,0,1,128,208Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M122,128V48a6,6,0,0,1,12,0v80a6,6,0,0,1-12,0Zm57.28-77A6,6,0,0,0,172.72,61C196.41,76.47,210,100.88,210,128a82,82,0,0,1-164,0c0-27.12,13.59-51.53,37.28-67A6,6,0,0,0,76.72,51C49.57,68.68,34,96.75,34,128a94,94,0,0,0,188,0C222,96.75,206.43,68.68,179.28,51Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M120,128V48a8,8,0,0,1,16,0v80a8,8,0,0,1-16,0Zm60.37-78.7a8,8,0,0,0-8.74,13.4C194.74,77.77,208,101.57,208,128a80,80,0,0,1-160,0c0-26.43,13.26-50.23,36.37-65.3a8,8,0,0,0-8.74-13.4C47.9,67.38,32,96.06,32,128a96,96,0,0,0,192,0C224,96.06,208.1,67.38,180.37,49.3Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M124,128V48a4,4,0,0,1,8,0v80a4,4,0,0,1-8,0Zm54.18-75.35a4,4,0,1,0-4.36,6.7C198.08,75.17,212,100.2,212,128a84,84,0,0,1-168,0c0-27.8,13.92-52.83,38.18-68.65a4,4,0,0,0-4.36-6.7C51.24,70,36,97.44,36,128a92,92,0,0,0,184,0C220,97.44,204.76,70,178.18,52.65Z" }))
  ]
]), H3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,136H48a20,20,0,0,0-20,20v36a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V156A20,20,0,0,0,208,136Zm-4,52H52V160H204Zm4-144H48A20,20,0,0,0,28,64v36a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V64A20,20,0,0,0,208,44Zm-4,52H52V68H204Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M216,152v40a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V152a8,8,0,0,1,8-8H208A8,8,0,0,1,216,152Zm-8-96H48a8,8,0,0,0-8,8v40a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V64A8,8,0,0,0,208,56Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M208,136H48a16,16,0,0,0-16,16v40a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V152A16,16,0,0,0,208,136Zm0,56H48V152H208v40Zm0-144H48A16,16,0,0,0,32,64v40a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V64A16,16,0,0,0,208,48Zm0,56H48V64H208v40Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,152v40a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V152a16,16,0,0,1,16-16H208A16,16,0,0,1,224,152ZM208,48H48A16,16,0,0,0,32,64v40a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V64A16,16,0,0,0,208,48Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,138H48a14,14,0,0,0-14,14v40a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V152A14,14,0,0,0,208,138Zm2,54a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V152a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2ZM208,50H48A14,14,0,0,0,34,64v40a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V64A14,14,0,0,0,208,50Zm2,54a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V64a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,136H48a16,16,0,0,0-16,16v40a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V152A16,16,0,0,0,208,136Zm0,56H48V152H208v40Zm0-144H48A16,16,0,0,0,32,64v40a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V64A16,16,0,0,0,208,48Zm0,56H48V64H208v40Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,140H48a12,12,0,0,0-12,12v40a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V152A12,12,0,0,0,208,140Zm4,52a4,4,0,0,1-4,4H48a4,4,0,0,1-4-4V152a4,4,0,0,1,4-4H208a4,4,0,0,1,4,4ZM208,52H48A12,12,0,0,0,36,64v40a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V64A12,12,0,0,0,208,52Zm4,52a4,4,0,0,1-4,4H48a4,4,0,0,1-4-4V64a4,4,0,0,1,4-4H208a4,4,0,0,1,4,4Z" }))
  ]
]), M3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,36H40A20,20,0,0,0,20,56V200a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A20,20,0,0,0,216,36ZM44,60H76V196H44ZM212,196H100V60H212Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M88,48V208H40a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM40,56H80V200H40ZM216,200H96V56H216V200Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H88V56H216V200Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,42H40A14,14,0,0,0,26,56V200a14,14,0,0,0,14,14H216a14,14,0,0,0,14-14V56A14,14,0,0,0,216,42ZM38,200V56a2,2,0,0,1,2-2H82V202H40A2,2,0,0,1,38,200Zm180,0a2,2,0,0,1-2,2H94V54H216a2,2,0,0,1,2,2Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM40,56H80V200H40ZM216,200H96V56H216V200Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,44H40A12,12,0,0,0,28,56V200a12,12,0,0,0,12,12H216a12,12,0,0,0,12-12V56A12,12,0,0,0,216,44ZM36,200V56a4,4,0,0,1,4-4H84V204H40A4,4,0,0,1,36,200Zm184,0a4,4,0,0,1-4,4H92V52H216a4,4,0,0,1,4,4Z" }))
  ]
]), V3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M201.75,30.52a20,20,0,0,0-20.3.53L68,102V40a12,12,0,0,0-24,0V216a12,12,0,0,0,24,0V154l113.45,71A20,20,0,0,0,212,208.12V47.88A19.86,19.86,0,0,0,201.75,30.52ZM188,200.73,71.7,128,188,55.27Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M200,47.88V208.12a8,8,0,0,1-12.19,6.65L59.7,134.65a7.83,7.83,0,0,1,0-13.3L187.81,41.23A8,8,0,0,1,200,47.88Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M199.81,34a16,16,0,0,0-16.24.43L64,109.23V40a8,8,0,0,0-16,0V216a8,8,0,0,0,16,0V146.77l119.57,74.78A15.95,15.95,0,0,0,208,208.12V47.88A15.86,15.86,0,0,0,199.81,34ZM192,208,64.16,128,192,48.07Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,47.88V208.12a16,16,0,0,1-24.43,13.43L64,146.77V216a8,8,0,0,1-16,0V40a8,8,0,0,1,16,0v69.23L183.57,34.45A15.95,15.95,0,0,1,208,47.88Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M198.84,35.77a14,14,0,0,0-14.21.37L62,112.83V40a6,6,0,0,0-12,0V216a6,6,0,0,0,12,0V143.16l122.63,76.7a14,14,0,0,0,14.21.37A13.69,13.69,0,0,0,206,208.12V47.88A13.69,13.69,0,0,0,198.84,35.77ZM194,208.12a1.79,1.79,0,0,1-1,1.62,2,2,0,0,1-2-.05L62.88,129.56a1.82,1.82,0,0,1,0-3.12L191,46.31a2,2,0,0,1,1-.31,2.1,2.1,0,0,1,1,.26,1.79,1.79,0,0,1,1,1.62Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M199.81,34a16,16,0,0,0-16.24.43L64,109.23V40a8,8,0,0,0-16,0V216a8,8,0,0,0,16,0V146.77l119.57,74.78A15.95,15.95,0,0,0,208,208.12V47.88A15.86,15.86,0,0,0,199.81,34ZM192,208,64.16,128,192,48.07Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M197.87,37.52a12,12,0,0,0-12.18.32L60,116.44V40a4,4,0,0,0-8,0V216a4,4,0,0,0,8,0V139.56l125.69,78.6a12,12,0,0,0,12.18.32A11.69,11.69,0,0,0,204,208.12V47.88A11.69,11.69,0,0,0,197.87,37.52ZM196,208.12a3.8,3.8,0,0,1-2,3.37,4,4,0,0,1-4.06-.11L61.82,131.26a3.83,3.83,0,0,1,0-6.52L189.94,44.62a4,4,0,0,1,2.11-.62,4,4,0,0,1,1.95.51,3.8,3.8,0,0,1,2,3.37Z" }))
  ]
]), k3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,28a12,12,0,0,0-12,12v62l-113.45-71A20,20,0,0,0,44,47.88V208.12A20,20,0,0,0,74.55,225L188,154v62a12,12,0,0,0,24,0V40A12,12,0,0,0,200,28ZM68,200.73V55.27L184.3,128Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M196.3,134.65,68.19,214.77A8,8,0,0,1,56,208.12V47.88a8,8,0,0,1,12.19-6.65L196.3,121.35A7.83,7.83,0,0,1,196.3,134.65Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M200,32a8,8,0,0,0-8,8v69.23L72.43,34.45A15.95,15.95,0,0,0,48,47.88V208.12a16,16,0,0,0,24.43,13.43L192,146.77V216a8,8,0,0,0,16,0V40A8,8,0,0,0,200,32ZM64,207.93V48.05l127.84,80Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,40V216a8,8,0,0,1-16,0V146.77L72.43,221.55A15.95,15.95,0,0,1,48,208.12V47.88A15.95,15.95,0,0,1,72.43,34.45L192,109.23V40a8,8,0,0,1,16,0Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,34a6,6,0,0,0-6,6v72.84L71.37,36.14a14,14,0,0,0-14.21-.37A13.69,13.69,0,0,0,50,47.88V208.12a13.69,13.69,0,0,0,7.16,12.11,14,14,0,0,0,14.21-.37L194,143.17V216a6,6,0,0,0,12,0V40A6,6,0,0,0,200,34Zm-6.88,95.56L65,209.69a2,2,0,0,1-2,.05,1.79,1.79,0,0,1-1-1.62V47.88a1.79,1.79,0,0,1,1-1.62A2.1,2.1,0,0,1,64,46a2,2,0,0,1,1,.31l128.12,80.13a1.82,1.82,0,0,1,0,3.12Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,32a8,8,0,0,0-8,8v69.23L72.43,34.45A15.95,15.95,0,0,0,48,47.88V208.12a16,16,0,0,0,24.43,13.43L192,146.77V216a8,8,0,0,0,16,0V40A8,8,0,0,0,200,32ZM64,207.93V48.05l127.84,80Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,36a4,4,0,0,0-4,4v76.44L70.31,37.84a12,12,0,0,0-12.18-.32A11.69,11.69,0,0,0,52,47.88V208.12a11.69,11.69,0,0,0,6.13,10.36,12,12,0,0,0,12.18-.32L196,139.56V216a4,4,0,0,0,8,0V40A4,4,0,0,0,200,36Zm-5.82,95.26L66.06,211.38a4,4,0,0,1-4.06.11,3.8,3.8,0,0,1-2-3.37V47.88a3.8,3.8,0,0,1,2-3.37A4,4,0,0,1,64,44a4,4,0,0,1,2.11.62l128.12,80.12a3.83,3.83,0,0,1,0,6.52Z" }))
  ]
]), b3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M199,125.31l-49.88-18.39L130.69,57a19.92,19.92,0,0,0-37.38,0L74.92,106.92,25,125.31a19.92,19.92,0,0,0,0,37.38l49.88,18.39L93.31,231a19.92,19.92,0,0,0,37.38,0l18.39-49.88L199,162.69a19.92,19.92,0,0,0,0-37.38Zm-63.38,35.16a12,12,0,0,0-7.11,7.11L112,212.28l-16.47-44.7a12,12,0,0,0-7.11-7.11L43.72,144l44.7-16.47a12,12,0,0,0,7.11-7.11L112,75.72l16.47,44.7a12,12,0,0,0,7.11,7.11L180.28,144ZM140,40a12,12,0,0,1,12-12h12V16a12,12,0,0,1,24,0V28h12a12,12,0,0,1,0,24H188V64a12,12,0,0,1-24,0V52H152A12,12,0,0,1,140,40ZM252,88a12,12,0,0,1-12,12h-4v4a12,12,0,0,1-24,0v-4h-4a12,12,0,0,1,0-24h4V72a12,12,0,0,1,24,0v4h4A12,12,0,0,1,252,88Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M194.82,151.43l-55.09,20.3-20.3,55.09a7.92,7.92,0,0,1-14.86,0l-20.3-55.09-55.09-20.3a7.92,7.92,0,0,1,0-14.86l55.09-20.3,20.3-55.09a7.92,7.92,0,0,1,14.86,0l20.3,55.09,55.09,20.3A7.92,7.92,0,0,1,194.82,151.43Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M196.89,130.94,144.4,111.6,125.06,59.11a13.92,13.92,0,0,0-26.12,0L79.6,111.6,27.11,130.94a13.92,13.92,0,0,0,0,26.12L79.6,176.4l19.34,52.49a13.92,13.92,0,0,0,26.12,0L144.4,176.4l52.49-19.34a13.92,13.92,0,0,0,0-26.12Zm-4.15,14.86-55.08,20.3a6,6,0,0,0-3.56,3.56l-20.3,55.08a1.92,1.92,0,0,1-3.6,0L89.9,169.66a6,6,0,0,0-3.56-3.56L31.26,145.8a1.92,1.92,0,0,1,0-3.6l55.08-20.3a6,6,0,0,0,3.56-3.56l20.3-55.08a1.92,1.92,0,0,1,3.6,0l20.3,55.08a6,6,0,0,0,3.56,3.56l55.08,20.3a1.92,1.92,0,0,1,0,3.6ZM146,40a6,6,0,0,1,6-6h18V16a6,6,0,0,1,12,0V34h18a6,6,0,0,1,0,12H182V64a6,6,0,0,1-12,0V46H152A6,6,0,0,1,146,40ZM246,88a6,6,0,0,1-6,6H230v10a6,6,0,0,1-12,0V94H208a6,6,0,0,1,0-12h10V72a6,6,0,0,1,12,0V82h10A6,6,0,0,1,246,88Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M196.2,132.81l-53.36-19.65L123.19,59.8a11.93,11.93,0,0,0-22.38,0L81.16,113.16,27.8,132.81a11.93,11.93,0,0,0,0,22.38l53.36,19.65,19.65,53.36a11.93,11.93,0,0,0,22.38,0l19.65-53.36,53.36-19.65a11.93,11.93,0,0,0,0-22.38Zm-2.77,14.87L138.35,168a4,4,0,0,0-2.37,2.37l-20.3,55.08a3.92,3.92,0,0,1-7.36,0L88,170.35A4,4,0,0,0,85.65,168l-55.08-20.3a3.92,3.92,0,0,1,0-7.36L85.65,120A4,4,0,0,0,88,117.65l20.3-55.08a3.92,3.92,0,0,1,7.36,0L136,117.65a4,4,0,0,0,2.37,2.37l55.08,20.3a3.92,3.92,0,0,1,0,7.36ZM148,40a4,4,0,0,1,4-4h20V16a4,4,0,0,1,8,0V36h20a4,4,0,0,1,0,8H180V64a4,4,0,0,1-8,0V44H152A4,4,0,0,1,148,40Zm96,48a4,4,0,0,1-4,4H228v12a4,4,0,0,1-8,0V92H208a4,4,0,0,1,0-8h12V72a4,4,0,0,1,8,0V84h12A4,4,0,0,1,244,88Z" }))
  ]
]), _3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M100,36H56A20,20,0,0,0,36,56v44a20,20,0,0,0,20,20h44a20,20,0,0,0,20-20V56A20,20,0,0,0,100,36ZM96,96H60V60H96ZM200,36H156a20,20,0,0,0-20,20v44a20,20,0,0,0,20,20h44a20,20,0,0,0,20-20V56A20,20,0,0,0,200,36Zm-4,60H160V60h36Zm-96,40H56a20,20,0,0,0-20,20v44a20,20,0,0,0,20,20h44a20,20,0,0,0,20-20V156A20,20,0,0,0,100,136Zm-4,60H60V160H96Zm104-60H156a20,20,0,0,0-20,20v44a20,20,0,0,0,20,20h44a20,20,0,0,0,20-20V156A20,20,0,0,0,200,136Zm-4,60H160V160h36Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M112,56v48a8,8,0,0,1-8,8H56a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8h48A8,8,0,0,1,112,56Zm88-8H152a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8h48a8,8,0,0,0,8-8V56A8,8,0,0,0,200,48Zm-96,96H56a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8h48a8,8,0,0,0,8-8V152A8,8,0,0,0,104,144Zm96,0H152a8,8,0,0,0-8,8v48a8,8,0,0,0,8,8h48a8,8,0,0,0,8-8V152A8,8,0,0,0,200,144Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M200,136H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48ZM104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M104,42H56A14,14,0,0,0,42,56v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V56A14,14,0,0,0,104,42Zm2,62a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V56a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Zm94-62H152a14,14,0,0,0-14,14v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V56A14,14,0,0,0,200,42Zm2,62a2,2,0,0,1-2,2H152a2,2,0,0,1-2-2V56a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Zm-98,34H56a14,14,0,0,0-14,14v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V152A14,14,0,0,0,104,138Zm2,62a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V152a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Zm94-62H152a14,14,0,0,0-14,14v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V152A14,14,0,0,0,200,138Zm2,62a2,2,0,0,1-2,2H152a2,2,0,0,1-2-2V152a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M104,44H56A12,12,0,0,0,44,56v48a12,12,0,0,0,12,12h48a12,12,0,0,0,12-12V56A12,12,0,0,0,104,44Zm4,60a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V56a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4Zm92-60H152a12,12,0,0,0-12,12v48a12,12,0,0,0,12,12h48a12,12,0,0,0,12-12V56A12,12,0,0,0,200,44Zm4,60a4,4,0,0,1-4,4H152a4,4,0,0,1-4-4V56a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4ZM104,140H56a12,12,0,0,0-12,12v48a12,12,0,0,0,12,12h48a12,12,0,0,0,12-12V152A12,12,0,0,0,104,140Zm4,60a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V152a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4Zm92-60H152a12,12,0,0,0-12,12v48a12,12,0,0,0,12,12h48a12,12,0,0,0,12-12V152A12,12,0,0,0,200,140Zm4,60a4,4,0,0,1-4,4H152a4,4,0,0,1-4-4V152a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4Z" }))
  ]
]), L3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V40A20,20,0,0,0,200,20ZM152,148h44v16H116V148Zm12-24V108h32v16Zm32-80V84H152a12,12,0,0,0-12,12v28H104a12,12,0,0,0-12,12v28H60V44ZM60,212V188H196v24Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M208,40V96H152v40H104v40H48V40a8,8,0,0,1,8-8H200A8,8,0,0,1,208,40Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24ZM152,144h48v24H112V144Zm8-16V104h40v24Zm40-88V88H152a8,8,0,0,0-8,8v32H104a8,8,0,0,0-8,8v32H56V40Zm0,176H56V184H200v32Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm-40,80h40v24H160Zm-48,40h88v24H112Zm88,72H56V184H200v32Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,26H56A14,14,0,0,0,42,40V216a14,14,0,0,0,14,14H200a14,14,0,0,0,14-14V40A14,14,0,0,0,200,26ZM152,142h50v28H110V142Zm6-12V102h44v28ZM56,38H200a2,2,0,0,1,2,2V90H152a6,6,0,0,0-6,6v34H104a6,6,0,0,0-6,6v34H54V40A2,2,0,0,1,56,38ZM200,218H56a2,2,0,0,1-2-2V182H202v34A2,2,0,0,1,200,218Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24ZM152,144h48v24H112V144Zm8-16V104h40v24Zm40-88V88H152a8,8,0,0,0-8,8v32H104a8,8,0,0,0-8,8v32H56V40Zm0,176H56V184H200v32Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,28H56A12,12,0,0,0,44,40V216a12,12,0,0,0,12,12H200a12,12,0,0,0,12-12V40A12,12,0,0,0,200,28ZM152,140h52v32H108V140Zm4-8V100h48v32ZM56,36H200a4,4,0,0,1,4,4V92H152a4,4,0,0,0-4,4v36H104a4,4,0,0,0-4,4v36H52V40A4,4,0,0,1,56,36ZM200,220H56a4,4,0,0,1-4-4V180H204v36A4,4,0,0,1,200,220Z" }))
  ]
]), j3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M116,36V20a12,12,0,0,1,24,0V36a12,12,0,0,1-24,0Zm80,92a68,68,0,1,1-68-68A68.07,68.07,0,0,1,196,128Zm-24,0a44,44,0,1,0-44,44A44.05,44.05,0,0,0,172,128ZM51.51,68.49a12,12,0,1,0,17-17l-12-12a12,12,0,0,0-17,17Zm0,119-12,12a12,12,0,0,0,17,17l12-12a12,12,0,1,0-17-17ZM196,72a12,12,0,0,0,8.49-3.51l12-12a12,12,0,0,0-17-17l-12,12A12,12,0,0,0,196,72Zm8.49,115.51a12,12,0,0,0-17,17l12,12a12,12,0,0,0,17-17ZM48,128a12,12,0,0,0-12-12H20a12,12,0,0,0,0,24H36A12,12,0,0,0,48,128Zm80,80a12,12,0,0,0-12,12v16a12,12,0,0,0,24,0V220A12,12,0,0,0,128,208Zm108-92H220a12,12,0,0,0,0,24h16a12,12,0,0,0,0-24Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M184,128a56,56,0,1,1-56-56A56,56,0,0,1,184,128Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M122,40V16a6,6,0,0,1,12,0V40a6,6,0,0,1-12,0Zm68,88a62,62,0,1,1-62-62A62.07,62.07,0,0,1,190,128Zm-12,0a50,50,0,1,0-50,50A50.06,50.06,0,0,0,178,128ZM59.76,68.24a6,6,0,1,0,8.48-8.48l-16-16a6,6,0,0,0-8.48,8.48Zm0,119.52-16,16a6,6,0,1,0,8.48,8.48l16-16a6,6,0,1,0-8.48-8.48ZM192,70a6,6,0,0,0,4.24-1.76l16-16a6,6,0,0,0-8.48-8.48l-16,16A6,6,0,0,0,192,70Zm4.24,117.76a6,6,0,0,0-8.48,8.48l16,16a6,6,0,0,0,8.48-8.48ZM46,128a6,6,0,0,0-6-6H16a6,6,0,0,0,0,12H40A6,6,0,0,0,46,128Zm82,82a6,6,0,0,0-6,6v24a6,6,0,0,0,12,0V216A6,6,0,0,0,128,210Zm112-88H216a6,6,0,0,0,0,12h24a6,6,0,0,0,0-12Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M124,40V16a4,4,0,0,1,8,0V40a4,4,0,0,1-8,0Zm64,88a60,60,0,1,1-60-60A60.07,60.07,0,0,1,188,128Zm-8,0a52,52,0,1,0-52,52A52.06,52.06,0,0,0,180,128ZM61.17,66.83a4,4,0,0,0,5.66-5.66l-16-16a4,4,0,0,0-5.66,5.66Zm0,122.34-16,16a4,4,0,0,0,5.66,5.66l16-16a4,4,0,0,0-5.66-5.66ZM192,68a4,4,0,0,0,2.83-1.17l16-16a4,4,0,1,0-5.66-5.66l-16,16A4,4,0,0,0,192,68Zm2.83,121.17a4,4,0,0,0-5.66,5.66l16,16a4,4,0,0,0,5.66-5.66ZM40,124H16a4,4,0,0,0,0,8H40a4,4,0,0,0,0-8Zm88,88a4,4,0,0,0-4,4v24a4,4,0,0,0,8,0V216A4,4,0,0,0,128,212Zm112-88H216a4,4,0,0,0,0,8h24a4,4,0,0,0,0-8Z" }))
  ]
]), S3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,148H203.89c.07-1.33.11-2.66.11-4a76,76,0,0,0-152,0c0,1.34,0,2.67.11,4H16a12,12,0,0,0,0,24H240a12,12,0,0,0,0-24ZM76,144a52,52,0,0,1,104,0c0,1.34-.07,2.67-.17,4H76.17C76.07,146.67,76,145.34,76,144Zm144,56a12,12,0,0,1-12,12H48a12,12,0,0,1,0-24H208A12,12,0,0,1,220,200ZM12.62,92.21a12,12,0,0,1,15.17-7.59l12,4a12,12,0,1,1-7.58,22.77l-12-4A12,12,0,0,1,12.62,92.21Zm56-48.41a12,12,0,1,1,22.76-7.59l4,12A12,12,0,1,1,72.62,55.8Zm140,60a12,12,0,0,1,7.59-15.18l12-4a12,12,0,0,1,7.58,22.77l-12,4a12,12,0,0,1-15.17-7.59Zm-48-55.59,4-12a12,12,0,1,1,22.76,7.59l-4,12a12,12,0,1,1-22.76-7.59Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M192,144a64.33,64.33,0,0,1-2,16H66a64,64,0,1,1,126-16Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M240,152H199.55a73.54,73.54,0,0,0,.45-8,72,72,0,0,0-144,0,73.54,73.54,0,0,0,.45,8H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM72,144a56,56,0,1,1,111.41,8H72.59A56.13,56.13,0,0,1,72,144Zm144,56a8,8,0,0,1-8,8H48a8,8,0,0,1,0-16H208A8,8,0,0,1,216,200ZM72.84,43.58a8,8,0,0,1,14.32-7.16l8,16a8,8,0,0,1-14.32,7.16Zm-56,48.84a8,8,0,0,1,10.74-3.57l16,8a8,8,0,0,1-7.16,14.31l-16-8A8,8,0,0,1,16.84,92.42Zm192,15.16a8,8,0,0,1,3.58-10.73l16-8a8,8,0,1,1,7.16,14.31l-16,8a8,8,0,0,1-10.74-3.58Zm-48-55.16,8-16a8,8,0,0,1,14.32,7.16l-8,16a8,8,0,1,1-14.32-7.16Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M248,160a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H56.45a73.54,73.54,0,0,1-.45-8,72,72,0,0,1,144,0,73.54,73.54,0,0,1-.45,8H240A8,8,0,0,1,248,160Zm-40,32H48a8,8,0,0,0,0,16H208a8,8,0,0,0,0-16ZM80.84,59.58a8,8,0,0,0,14.32-7.16l-8-16a8,8,0,0,0-14.32,7.16ZM20.42,103.16l16,8a8,8,0,1,0,7.16-14.31l-16-8a8,8,0,1,0-7.16,14.31ZM216,112a8,8,0,0,0,3.57-.84l16-8a8,8,0,1,0-7.16-14.31l-16,8A8,8,0,0,0,216,112ZM164.42,63.16a8,8,0,0,0,10.74-3.58l8-16a8,8,0,0,0-14.32-7.16l-8,16A8,8,0,0,0,164.42,63.16Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,154H197.28a70.91,70.91,0,0,0,.72-10,70,70,0,0,0-140,0,70.91,70.91,0,0,0,.72,10H16a6,6,0,0,0,0,12H240a6,6,0,0,0,0-12ZM70,144a58,58,0,1,1,115.13,10H70.87A58.63,58.63,0,0,1,70,144Zm144,56a6,6,0,0,1-6,6H48a6,6,0,0,1,0-12H208A6,6,0,0,1,214,200ZM74.63,42.69a6,6,0,0,1,10.74-5.37l8,16a6,6,0,0,1-10.74,5.36Zm-56,50.63a6,6,0,0,1,8.05-2.69l16,8a6,6,0,0,1-5.36,10.74l-16-8A6,6,0,0,1,18.63,93.32Zm192,13.36a6,6,0,0,1,2.69-8.05l16-8a6,6,0,1,1,5.36,10.74l-16,8a6,6,0,0,1-8.05-2.69Zm-48-53.36,8-16a6,6,0,0,1,10.74,5.37l-8,16a6,6,0,1,1-10.74-5.36Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,152H199.55a73.54,73.54,0,0,0,.45-8,72,72,0,0,0-144,0,73.54,73.54,0,0,0,.45,8H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM72,144a56,56,0,1,1,111.41,8H72.59A56.13,56.13,0,0,1,72,144Zm144,56a8,8,0,0,1-8,8H48a8,8,0,0,1,0-16H208A8,8,0,0,1,216,200ZM72.84,43.58a8,8,0,0,1,14.32-7.16l8,16a8,8,0,0,1-14.32,7.16Zm-56,48.84a8,8,0,0,1,10.74-3.57l16,8a8,8,0,0,1-7.16,14.31l-16-8A8,8,0,0,1,16.84,92.42Zm192,15.16a8,8,0,0,1,3.58-10.73l16-8a8,8,0,1,1,7.16,14.31l-16,8a8,8,0,0,1-10.74-3.58Zm-48-55.16,8-16a8,8,0,0,1,14.32,7.16l-8,16a8,8,0,1,1-14.32-7.16Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240,156H194.94A68,68,0,1,0,60,144a68.73,68.73,0,0,0,1.06,12H16a4,4,0,0,0,0,8H240a4,4,0,0,0,0-8ZM68,144a60,60,0,1,1,118.79,12H69.21A60.16,60.16,0,0,1,68,144Zm144,56a4,4,0,0,1-4,4H48a4,4,0,0,1,0-8H208A4,4,0,0,1,212,200ZM76.42,41.79a4,4,0,0,1,7.16-3.58l8,16a4,4,0,0,1-7.16,3.58Zm-56,52.42a4,4,0,0,1,5.37-1.79l16,8a4,4,0,0,1-3.58,7.16l-16-8A4,4,0,0,1,20.42,94.21Zm192,11.58a4,4,0,0,1,1.79-5.37l16-8a4,4,0,1,1,3.58,7.16l-16,8a4,4,0,0,1-5.37-1.79Zm-48-51.58,8-16a4,4,0,1,1,7.16,3.58l-8,16a4,4,0,0,1-7.16-3.58Z" }))
  ]
]), N3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,60H157l27.52-27.52a12,12,0,0,0-17-17L128,55,88.49,15.51a12,12,0,0,0-17,17L99,60H40A20,20,0,0,0,20,80V200a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V80A20,20,0,0,0,216,60ZM44,84h84V196H44ZM212,196H152V84h60Zm-44-80a16,16,0,1,1,16,16A16,16,0,0,1,168,116Zm32,48a16,16,0,1,1-16-16A16,16,0,0,1,200,164Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M152,72V208H40a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M216,64H147.31l34.35-34.34a8,8,0,1,0-11.32-11.32L128,60.69,85.66,18.34A8,8,0,0,0,74.34,29.66L108.69,64H40A16,16,0,0,0,24,80V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64ZM40,80H144V200H40ZM216,200H160V80h56V200Zm-16-84a12,12,0,1,1-12-12A12,12,0,0,1,200,116Zm0,48a12,12,0,1,1-12-12A12,12,0,0,1,200,164Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,64H147.31l34.35-34.34a8,8,0,1,0-11.32-11.32L128,60.69,85.66,18.34A8,8,0,0,0,74.34,29.66L108.69,64H40A16,16,0,0,0,24,80V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,136H160V80h56V200Zm-16-84a12,12,0,1,1-12-12A12,12,0,0,1,200,116Zm0,48a12,12,0,1,1-12-12A12,12,0,0,1,200,164Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,66H142.48l37.76-37.76a6,6,0,0,0-8.48-8.48L128,63.51,84.24,19.76a6,6,0,1,0-8.48,8.48L113.52,66H40A14,14,0,0,0,26,80V200a14,14,0,0,0,14,14H216a14,14,0,0,0,14-14V80A14,14,0,0,0,216,66ZM38,200V80a2,2,0,0,1,2-2H146V202H40A2,2,0,0,1,38,200Zm180,0a2,2,0,0,1-2,2H158V78h58a2,2,0,0,1,2,2Zm-20-84a10,10,0,1,1-10-10A10,10,0,0,1,198,116Zm0,48a10,10,0,1,1-10-10A10,10,0,0,1,198,164Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,64H147.31l34.35-34.34a8,8,0,1,0-11.32-11.32L128,60.69,85.66,18.34A8,8,0,0,0,74.34,29.66L108.69,64H40A16,16,0,0,0,24,80V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64ZM40,80H144V200H40ZM216,200H160V80h56V200Zm-16-84a12,12,0,1,1-12-12A12,12,0,0,1,200,116Zm0,48a12,12,0,1,1-12-12A12,12,0,0,1,200,164Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,68H137.66l41.17-41.17a4,4,0,1,0-5.66-5.66L128,66.34,82.83,21.17a4,4,0,0,0-5.66,5.66L118.34,68H40A12,12,0,0,0,28,80V200a12,12,0,0,0,12,12H216a12,12,0,0,0,12-12V80A12,12,0,0,0,216,68ZM36,200V80a4,4,0,0,1,4-4H148V204H40A4,4,0,0,1,36,200Zm184,0a4,4,0,0,1-4,4H156V76h60a4,4,0,0,1,4,4Zm-24-84a8,8,0,1,1-8-8A8,8,0,0,1,196,116Zm0,48a8,8,0,1,1-8-8A8,8,0,0,1,196,164Z" }))
  ]
]), F3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M90.86,50.89a12,12,0,0,0-21.72,0l-64,136a12,12,0,0,0,21.71,10.22L42.44,164h75.12l15.58,33.11a12,12,0,0,0,21.72-10.22ZM53.74,140,80,84.18,106.27,140ZM200,84c-13.85,0-24.77,3.86-32.45,11.48a12,12,0,1,0,16.9,17c3-3,8.26-4.52,15.55-4.52,11,0,20,7.18,20,16v4.39A47.28,47.28,0,0,0,200,124c-24.26,0-44,17.94-44,40s19.74,40,44,40a47.18,47.18,0,0,0,22-5.38A12,12,0,0,0,244,192V124C244,101.94,224.26,84,200,84Zm0,96c-11,0-20-7.18-20-16s9-16,20-16,20,7.18,20,16S211,180,200,180Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M232,164c0,15.46-14.33,28-32,28s-32-12.54-32-28,14.33-28,32-28S232,148.54,232,164ZM34.82,152h90.36L80,56Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,156c0,6.5-7.33,12-16,12s-16-5.5-16-12,7.33-12,16-12S200,149.5,200,156ZM232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM143.37,172.88l-44-104a8,8,0,0,0-14.74,0l-44,104a8,8,0,0,0,14.74,6.24L66.84,152h50.32l11.47,27.12a8,8,0,0,0,14.74-6.24ZM216,124c0-15.44-14.36-28-32-28a34.86,34.86,0,0,0-20.78,6.68,8,8,0,0,0,9.56,12.83A18.84,18.84,0,0,1,184,112c8.56,0,15.8,5.36,16,11.76v8A35.24,35.24,0,0,0,184,128c-17.64,0-32,12.56-32,28s14.36,28,32,28a35.13,35.13,0,0,0,16.93-4.26A8,8,0,0,0,216,176ZM73.61,136h36.78L92,92.53Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M85.43,53.45a6,6,0,0,0-10.86,0l-64,136a6,6,0,1,0,10.86,5.11L38.63,158h82.74l17.2,36.55a6,6,0,1,0,10.86-5.11ZM44.28,146,80,70.09,115.72,146ZM200,98c-12.21,0-21.71,3.28-28.23,9.74a6,6,0,0,0,8.46,8.52c4.18-4.15,10.84-6.26,19.77-6.26,14.34,0,26,9.87,26,22v7.24A40.36,40.36,0,0,0,200,130c-20.95,0-38,15.25-38,34s17.05,34,38,34a40.36,40.36,0,0,0,26-9.24V192a6,6,0,0,0,12,0V132C238,113.25,221,98,200,98Zm0,88c-14.34,0-26-9.87-26-22s11.66-22,26-22,26,9.87,26,22S214.34,186,200,186Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M83.62,54.3a4,4,0,0,0-7.24,0l-64,136a4,4,0,0,0,7.24,3.4L37.36,156h85.28l17.74,37.7a4,4,0,1,0,7.24-3.4ZM41.13,148,80,65.39,118.87,148ZM200,100c-11.67,0-20.69,3.08-26.82,9.16a4,4,0,1,0,5.64,5.68c4.57-4.54,11.7-6.84,21.18-6.84,15.44,0,28,10.77,28,24v11.92A37.78,37.78,0,0,0,200,132c-19.85,0-36,14.35-36,32s16.15,32,36,32a37.78,37.78,0,0,0,28-11.92V192a4,4,0,0,0,8,0V132C236,114.36,219.85,100,200,100Zm0,88c-15.44,0-28-10.77-28-24s12.56-24,28-24,28,10.77,28,24S215.44,188,200,188Z" }))
  ]
]), C3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M212,52a32,32,0,1,0,32,32A32,32,0,0,0,212,52Zm0,40a8,8,0,1,1,8-8A8,8,0,0,1,212,92ZM160,56A52,52,0,0,0,56,56v94.69a64,64,0,1,0,104,0ZM108,228a40,40,0,0,1-30.91-65.39A12,12,0,0,0,80,154.78V56a28,28,0,0,1,56,0v98.77a12,12,0,0,0,2.77,7.68A40,40,0,0,1,108,228Zm24-40a24,24,0,1,1-36-20.78V92a12,12,0,0,1,24,0v75.22A24,24,0,0,1,132,188Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M152,138V48a32,32,0,0,0-64,0v90a56,56,0,1,0,64,0Zm-32,70a24,24,0,1,1,24-24A24,24,0,0,1,120,208Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M212,56a28,28,0,1,0,28,28A28,28,0,0,0,212,56Zm0,40a12,12,0,1,1,12-12A12,12,0,0,1,212,96Zm-84,57V88a8,8,0,0,0-16,0v65a32,32,0,1,0,16,0Zm-8,47a16,16,0,1,1,16-16A16,16,0,0,1,120,200Zm40-66V48a40,40,0,0,0-80,0v86a64,64,0,1,0,80,0Zm-40,98a48,48,0,0,1-27.42-87.4A8,8,0,0,0,96,138V48a24,24,0,0,1,48,0v90a8,8,0,0,0,3.42,6.56A48,48,0,0,1,120,232Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M212,56a28,28,0,1,0,28,28A28,28,0,0,0,212,56Zm0,40a12,12,0,1,1,12-12A12,12,0,0,1,212,96Zm-60,50.08V40a32,32,0,0,0-64,0V146.08a56,56,0,1,0,64,0ZM136,104H104V40a16,16,0,0,1,32,0Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M212,58a26,26,0,1,0,26,26A26,26,0,0,0,212,58Zm0,40a14,14,0,1,1,14-14A14,14,0,0,1,212,98Zm-86,56.6V88a6,6,0,0,0-12,0v66.6a30,30,0,1,0,12,0ZM120,202a18,18,0,1,1,18-18A18,18,0,0,1,120,202Zm38-67V48a38,38,0,0,0-76,0v87a62,62,0,1,0,76,0Zm-38,99a50,50,0,0,1-28.57-91A6,6,0,0,0,94,138V48a26,26,0,0,1,52,0v90a6,6,0,0,0,2.57,4.92A50,50,0,0,1,120,234Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M212,56a28,28,0,1,0,28,28A28,28,0,0,0,212,56Zm0,40a12,12,0,1,1,12-12A12,12,0,0,1,212,96Zm-84,57V88a8,8,0,0,0-16,0v65a32,32,0,1,0,16,0Zm-8,47a16,16,0,1,1,16-16A16,16,0,0,1,120,200Zm40-66V48a40,40,0,0,0-80,0v86a64,64,0,1,0,80,0Zm-40,98a48,48,0,0,1-27.42-87.4A8,8,0,0,0,96,138V48a24,24,0,0,1,48,0v90a8,8,0,0,0,3.42,6.56A48,48,0,0,1,120,232Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M212,60a24,24,0,1,0,24,24A24,24,0,0,0,212,60Zm0,40a16,16,0,1,1,16-16A16,16,0,0,1,212,100Zm-88,56.29V88a4,4,0,0,0-8,0v68.29a28,28,0,1,0,8,0ZM120,204a20,20,0,1,1,20-20A20,20,0,0,1,120,204Zm36-68V48a36,36,0,0,0-72,0v88a60,60,0,1,0,72,0ZM120,236a52,52,0,0,1-29.71-94.68A4,4,0,0,0,92,138V48a28,28,0,0,1,56,0v90a4,4,0,0,0,1.71,3.28A52,52,0,0,1,120,236Z" }))
  ]
]), z3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176,52H80a76,76,0,0,0,0,152h96a76,76,0,0,0,0-152Zm0,128H80A52,52,0,0,1,80,76h96a52,52,0,0,1,0,104Zm0-92a40,40,0,1,0,40,40A40,40,0,0,0,176,88Zm0,56a16,16,0,1,1,16-16A16,16,0,0,1,176,144Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,128a32,32,0,1,1-32-32A32,32,0,0,1,208,128Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M176,56H80a72,72,0,0,0,0,144h96a72,72,0,0,0,0-144Zm0,128H80A56,56,0,0,1,80,72h96a56,56,0,0,1,0,112Zm0-96a40,40,0,1,0,40,40A40,40,0,0,0,176,88Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,176,152Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176,56H80a72,72,0,0,0,0,144h96a72,72,0,0,0,0-144Zm0,112a40,40,0,1,1,40-40A40,40,0,0,1,176,168Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176,58H80a70,70,0,0,0,0,140h96a70,70,0,0,0,0-140Zm0,128H80A58,58,0,0,1,80,70h96a58,58,0,0,1,0,116Zm0-96a38,38,0,1,0,38,38A38,38,0,0,0,176,90Zm0,64a26,26,0,1,1,26-26A26,26,0,0,1,176,154Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176,56H80a72,72,0,0,0,0,144h96a72,72,0,0,0,0-144Zm0,128H80A56,56,0,0,1,80,72h96a56,56,0,0,1,0,112Zm0-96a40,40,0,1,0,40,40A40,40,0,0,0,176,88Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,176,152Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M176,60H80a68,68,0,0,0,0,136h96a68,68,0,0,0,0-136Zm0,128H80A60,60,0,0,1,80,68h96a60,60,0,0,1,0,120Zm0-96a36,36,0,1,0,36,36A36,36,0,0,0,176,92Zm0,64a28,28,0,1,1,28-28A28,28,0,0,1,176,156Z" }))
  ]
]), $3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,68a12,12,0,0,1-12,12H100a12,12,0,0,1,0-24h16A12,12,0,0,1,128,68Zm48.15,127.62,3.65,25.55A20,20,0,0,1,160,244H96a20,20,0,0,1-19.8-22.83l3.65-25.55A100.08,100.08,0,0,1,28,108,12,12,0,0,1,40,96H52V40A20,20,0,0,1,72,20H184a20,20,0,0,1,20,20V96h12a12,12,0,0,1,12,12A100.08,100.08,0,0,1,176.15,195.62ZM76,96H180V44H76Zm77.21,108.78a100.3,100.3,0,0,1-50.42,0L100.61,220h54.78ZM203.05,120H53a76,76,0,0,0,150.1,0Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M167.92,222.87A8,8,0,0,1,160,232H96a8,8,0,0,1-7.92-9.13l4.34-30.36h0a88.21,88.21,0,0,0,71.14,0h0ZM184,32H72a8,8,0,0,0-8,8v72H192V40A8,8,0,0,0,184,32Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M120,64a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h16A8,8,0,0,1,120,64Zm52.32,133.14,3.52,24.6A16,16,0,0,1,160,240H96a16,16,0,0,1-15.84-18.26l3.52-24.6A96.09,96.09,0,0,1,32,112a8,8,0,0,1,8-8H56V40A16,16,0,0,1,72,24H184a16,16,0,0,1,16,16v64h16a8,8,0,0,1,8,8A96.09,96.09,0,0,1,172.32,197.14ZM72,104H184V40H72Zm85.07,99.5a96.15,96.15,0,0,1-58.14,0L96,224h64ZM207.6,120H48.4a80,80,0,0,0,159.2,0Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M60,88H196a4,4,0,0,0,4-4V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V84A4,4,0,0,0,60,88ZM88,48h15.73A8.18,8.18,0,0,1,112,55.47,8,8,0,0,1,104,64H88.27A8.18,8.18,0,0,1,80,56.53,8,8,0,0,1,88,48Zm136,64.06a8,8,0,0,0-8-8.06H40a8,8,0,0,0-8,8.06,96.1,96.1,0,0,0,51.68,85.08l-3.47,24.27a16.43,16.43,0,0,0,1.63,10A16,16,0,0,0,96,240h63.66a16.52,16.52,0,0,0,9.72-3,16,16,0,0,0,6.46-15.23l-3.52-24.6A96.1,96.1,0,0,0,224,112.06ZM96,224l2.93-20.5a96.15,96.15,0,0,0,58.14,0L160,224Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M118,64a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h16A6,6,0,0,1,118,64Zm52.14,132,3.72,26A14,14,0,0,1,160,238H96a14,14,0,0,1-13.86-16l3.72-26A94.1,94.1,0,0,1,34,112a6,6,0,0,1,6-6H58V40A14,14,0,0,1,72,26H184a14,14,0,0,1,14,14v66h18a6,6,0,0,1,6,6A94.1,94.1,0,0,1,170.14,196ZM70,106H186V40a2,2,0,0,0-2-2H72a2,2,0,0,0-2,2Zm88.71,94.84a94,94,0,0,1-61.42,0L94,223.72a2,2,0,0,0,.47,1.59A2,2,0,0,0,96,226h64a2,2,0,0,0,1.51-.69,2,2,0,0,0,.47-1.59ZM209.78,118H46.22a82,82,0,0,0,163.56,0Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M120,64a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h16A8,8,0,0,1,120,64Zm52.32,133.14,3.52,24.6A16,16,0,0,1,160,240H96a16,16,0,0,1-15.84-18.26l3.52-24.6A96.09,96.09,0,0,1,32,112a8,8,0,0,1,8-8H56V40A16,16,0,0,1,72,24H184a16,16,0,0,1,16,16v64h16a8,8,0,0,1,8,8A96.09,96.09,0,0,1,172.32,197.14ZM72,104H184V40H72Zm85.07,99.5a96.15,96.15,0,0,1-58.14,0L96,224h64ZM207.6,120H48.4a80,80,0,0,0,159.2,0Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M116,64a4,4,0,0,1-4,4H96a4,4,0,0,1,0-8h16A4,4,0,0,1,116,64Zm52,130.86,3.92,27.44A12,12,0,0,1,160,236H96a12,12,0,0,1-11.88-13.7L88,194.86A92.11,92.11,0,0,1,36,112a4,4,0,0,1,4-4H60V40A12,12,0,0,1,72,28H184a12,12,0,0,1,12,12v68h20a4,4,0,0,1,4,4A92.11,92.11,0,0,1,168,194.86ZM68,108H188V40a4,4,0,0,0-4-4H72a4,4,0,0,0-4,4Zm92.34,90.13a92,92,0,0,1-64.68,0L92,223.43a4,4,0,0,0,.94,3.19A3.93,3.93,0,0,0,96,228h64a3.93,3.93,0,0,0,3-1.38,4,4,0,0,0,.94-3.19ZM211.91,116H44.09a84,84,0,0,0,167.82,0Z" }))
  ]
]), R3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,48H180V36A28,28,0,0,0,152,8H104A28,28,0,0,0,76,36V48H40a12,12,0,0,0,0,24h4V208a20,20,0,0,0,20,20H192a20,20,0,0,0,20-20V72h4a12,12,0,0,0,0-24ZM100,36a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4V48H100Zm88,168H68V72H188ZM116,104v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M200,56V208a8,8,0,0,1-8,8H64a8,8,0,0,1-8-8V56Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM112,168a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm0-120H96V40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,50H174V40a22,22,0,0,0-22-22H104A22,22,0,0,0,82,40V50H40a6,6,0,0,0,0,12H50V208a14,14,0,0,0,14,14H192a14,14,0,0,0,14-14V62h10a6,6,0,0,0,0-12ZM94,40a10,10,0,0,1,10-10h48a10,10,0,0,1,10,10V50H94ZM194,208a2,2,0,0,1-2,2H64a2,2,0,0,1-2-2V62H194ZM110,104v64a6,6,0,0,1-12,0V104a6,6,0,0,1,12,0Zm48,0v64a6,6,0,0,1-12,0V104a6,6,0,0,1,12,0Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M216,52H172V40a20,20,0,0,0-20-20H104A20,20,0,0,0,84,40V52H40a4,4,0,0,0,0,8H52V208a12,12,0,0,0,12,12H192a12,12,0,0,0,12-12V60h12a4,4,0,0,0,0-8ZM92,40a12,12,0,0,1,12-12h48a12,12,0,0,1,12,12V52H92ZM196,208a4,4,0,0,1-4,4H64a4,4,0,0,1-4-4V60H196ZM108,104v64a4,4,0,0,1-8,0V104a4,4,0,0,1,8,0Zm48,0v64a4,4,0,0,1-8,0V104a4,4,0,0,1,8,0Z" }))
  ]
]), T3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M233.47,184.63,192.54,132H208a12,12,0,0,0,9.51-19.32l-80-104a12,12,0,0,0-19,0l-80,104A12,12,0,0,0,48,132H63.46L22.53,184.63A12,12,0,0,0,32,204h84v36a12,12,0,0,0,24,0V204h84a12,12,0,0,0,9.47-19.37ZM56.54,180l40.93-52.63A12,12,0,0,0,88,108H72.37L128,35.68,183.63,108H168a12,12,0,0,0-9.47,19.37L199.46,180Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M32,192l56-72H48L128,16l80,104H168l56,72Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M230.31,187.09,184.36,128H208a8,8,0,0,0,6.34-12.88l-80-104a8,8,0,0,0-12.68,0l-80,104A8,8,0,0,0,48,128H71.64L25.69,187.09A8,8,0,0,0,32,200h88v40a8,8,0,0,0,16,0V200h88a8,8,0,0,0,6.31-12.91ZM48.36,184l46-59.09A8,8,0,0,0,88,112H64.25L128,29.12,191.75,112H168a8,8,0,0,0-6.31,12.91L207.64,184Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M231.19,195.51A8,8,0,0,1,224,200H136v40a8,8,0,0,1-16,0V200H32a8,8,0,0,1-6.31-12.91l46-59.09H48a8,8,0,0,1-6.34-12.88l80-104a8,8,0,0,1,12.68,0l80,104A8,8,0,0,1,208,128H184.36l45.95,59.09A8,8,0,0,1,231.19,195.51Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M228.74,188.32,180.27,126H208a6,6,0,0,0,4.76-9.66l-80-104a6,6,0,0,0-9.52,0l-80,104A6,6,0,0,0,48,126H75.73L27.26,188.32A6,6,0,0,0,32,198h90v42a6,6,0,0,0,12,0V198h90a6,6,0,0,0,4.74-9.68ZM44.27,186l48.47-62.32A6,6,0,0,0,88,114H60.19L128,25.84,195.81,114H168a6,6,0,0,0-4.74,9.68L211.73,186Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M230.32,187.09l-46-59.09H208a8,8,0,0,0,6.34-12.88l-80-104a8,8,0,0,0-12.68,0l-80,104A8,8,0,0,0,48,128H71.64l-46,59.09A8,8,0,0,0,32,200h88v40a8,8,0,0,0,16,0V200h88a8,8,0,0,0,6.32-12.91ZM48.36,184l46-59.09A8,8,0,0,0,88,112H64.25L128,29.12,191.75,112H168a8,8,0,0,0-6.31,12.91L207.64,184Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M227.16,189.54l-51-65.54H208a4,4,0,0,0,3.17-6.44l-80-104a4,4,0,0,0-6.34,0l-80,104A4,4,0,0,0,48,124H79.82l-51,65.54A4,4,0,0,0,32,196h92v44a4,4,0,0,0,8,0V196h92a4,4,0,0,0,3.16-6.46ZM40.18,188l51-65.54A4,4,0,0,0,88,116H56.12L128,22.56,199.88,116H168a4,4,0,0,0-3.16,6.46l51,65.54Z" }))
  ]
]), P3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20ZM79.57,196.57a60,60,0,0,1,96.86,0,83.72,83.72,0,0,1-96.86,0ZM100,120a28,28,0,1,1,28,28A28,28,0,0,1,100,120ZM194,179.94a83.48,83.48,0,0,0-29-23.42,52,52,0,1,0-74,0,83.48,83.48,0,0,0-29,23.42,84,84,0,1,1,131.9,0Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M224,128a95.76,95.76,0,0,1-31.8,71.37A72,72,0,0,0,128,160a40,40,0,1,0-40-40,40,40,0,0,0,40,40,72,72,0,0,0-64.2,39.37h0A96,96,0,1,1,224,128Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26ZM71.44,198a66,66,0,0,1,113.12,0,89.8,89.8,0,0,1-113.12,0ZM94,120a34,34,0,1,1,34,34A34,34,0,0,1,94,120Zm99.51,69.64a77.53,77.53,0,0,0-40-31.38,46,46,0,1,0-51,0,77.53,77.53,0,0,0-40,31.38,90,90,0,1,1,131,0Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,28A100,100,0,1,0,228,128,100.11,100.11,0,0,0,128,28ZM68.87,198.42a68,68,0,0,1,118.26,0,91.8,91.8,0,0,1-118.26,0Zm124.3-5.55a75.61,75.61,0,0,0-44.51-34,44,44,0,1,0-41.32,0,75.61,75.61,0,0,0-44.51,34,92,92,0,1,1,130.34,0ZM128,156a36,36,0,1,1,36-36A36,36,0,0,1,128,156Z" }))
  ]
]), I3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M125.18,156.94a64,64,0,1,0-82.36,0,100.23,100.23,0,0,0-39.49,32,12,12,0,0,0,19.35,14.2,76,76,0,0,1,122.64,0,12,12,0,0,0,19.36-14.2A100.33,100.33,0,0,0,125.18,156.94ZM44,108a40,40,0,1,1,40,40A40,40,0,0,1,44,108Zm206.1,97.67a12,12,0,0,1-16.78-2.57A76.31,76.31,0,0,0,172,172a12,12,0,0,1,0-24,40,40,0,1,0-10.3-78.67,12,12,0,1,1-6.16-23.19,64,64,0,0,1,57.64,110.8,100.23,100.23,0,0,1,39.49,32A12,12,0,0,1,250.1,205.67Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M136,108A52,52,0,1,1,84,56,52,52,0,0,1,136,108Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M164.47,195.63a8,8,0,0,1-6.7,12.37H10.23a8,8,0,0,1-6.7-12.37,95.83,95.83,0,0,1,47.22-37.71,60,60,0,1,1,66.5,0A95.83,95.83,0,0,1,164.47,195.63Zm87.91-.15a95.87,95.87,0,0,0-47.13-37.56A60,60,0,0,0,144.7,54.59a4,4,0,0,0-1.33,6A75.83,75.83,0,0,1,147,150.53a4,4,0,0,0,1.07,5.53,112.32,112.32,0,0,1,29.85,30.83,23.92,23.92,0,0,1,3.65,16.47,4,4,0,0,0,3.95,4.64h60.3a8,8,0,0,0,7.73-5.93A8.22,8.22,0,0,0,252.38,195.48Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M112.6,158.43a58,58,0,1,0-57.2,0A93.83,93.83,0,0,0,5.21,196.72a6,6,0,0,0,10.05,6.56,82,82,0,0,1,137.48,0,6,6,0,0,0,10-6.56A93.83,93.83,0,0,0,112.6,158.43ZM38,108a46,46,0,1,1,46,46A46.06,46.06,0,0,1,38,108Zm211,97a6,6,0,0,1-8.3-1.74A81.8,81.8,0,0,0,172,166a6,6,0,0,1,0-12,46,46,0,1,0-17.08-88.73,6,6,0,1,1-4.46-11.14,58,58,0,0,1,50.14,104.3,93.83,93.83,0,0,1,50.19,38.29A6,6,0,0,1,249,205Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M107.19,159a56,56,0,1,0-46.38,0A91.83,91.83,0,0,0,6.88,197.81a4,4,0,1,0,6.7,4.37,84,84,0,0,1,140.84,0,4,4,0,1,0,6.7-4.37A91.83,91.83,0,0,0,107.19,159ZM36,108a48,48,0,1,1,48,48A48.05,48.05,0,0,1,36,108Zm212,95.35a4,4,0,0,1-5.53-1.17A83.81,83.81,0,0,0,172,164a4,4,0,0,1,0-8,48,48,0,1,0-17.82-92.58,4,4,0,1,1-3-7.43,56,56,0,0,1,44,103,91.83,91.83,0,0,1,53.93,38.86A4,4,0,0,1,248,203.35Z" }))
  ]
]), O3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M240.26,186.1,152.81,34.23h0a28.74,28.74,0,0,0-49.62,0L15.74,186.1a27.45,27.45,0,0,0,0,27.71A28.31,28.31,0,0,0,40.55,228h174.9a28.31,28.31,0,0,0,24.79-14.19A27.45,27.45,0,0,0,240.26,186.1Zm-20.8,15.7a4.46,4.46,0,0,1-4,2.2H40.55a4.46,4.46,0,0,1-4-2.2,3.56,3.56,0,0,1,0-3.73L124,46.2a4.77,4.77,0,0,1,8,0l87.44,151.87A3.56,3.56,0,0,1,219.46,201.8ZM116,136V104a12,12,0,0,1,24,0v32a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,176Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M215.46,216H40.54C27.92,216,20,202.79,26.13,192.09L113.59,40.22c6.3-11,22.52-11,28.82,0l87.46,151.87C236,202.79,228.08,216,215.46,216Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM222.93,203.8a8.5,8.5,0,0,1-7.48,4.2H40.55a8.5,8.5,0,0,1-7.48-4.2,7.59,7.59,0,0,1,0-7.72L120.52,44.21a8.75,8.75,0,0,1,15,0l87.45,151.87A7.59,7.59,0,0,1,222.93,203.8ZM120,144V104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,180Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM120,104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm8,88a12,12,0,1,1,12-12A12,12,0,0,1,128,192Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M235.07,189.09,147.61,37.22h0a22.75,22.75,0,0,0-39.22,0L20.93,189.09a21.53,21.53,0,0,0,0,21.72A22.35,22.35,0,0,0,40.55,222h174.9a22.35,22.35,0,0,0,19.6-11.19A21.53,21.53,0,0,0,235.07,189.09ZM224.66,204.8a10.46,10.46,0,0,1-9.21,5.2H40.55a10.46,10.46,0,0,1-9.21-5.2,9.51,9.51,0,0,1,0-9.72L118.79,43.21a10.75,10.75,0,0,1,18.42,0l87.46,151.87A9.51,9.51,0,0,1,224.66,204.8ZM122,144V104a6,6,0,0,1,12,0v40a6,6,0,0,1-12,0Zm16,36a10,10,0,1,1-10-10A10,10,0,0,1,138,180Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM222.93,203.8a8.5,8.5,0,0,1-7.48,4.2H40.55a8.5,8.5,0,0,1-7.48-4.2,7.59,7.59,0,0,1,0-7.72L120.52,44.21a8.75,8.75,0,0,1,15,0l87.45,151.87A7.59,7.59,0,0,1,222.93,203.8ZM120,144V104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,180Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M233.34,190.09,145.88,38.22h0a20.75,20.75,0,0,0-35.76,0L22.66,190.09a19.52,19.52,0,0,0,0,19.71A20.36,20.36,0,0,0,40.54,220H215.46a20.36,20.36,0,0,0,17.86-10.2A19.52,19.52,0,0,0,233.34,190.09ZM226.4,205.8a12.47,12.47,0,0,1-10.94,6.2H40.54a12.47,12.47,0,0,1-10.94-6.2,11.45,11.45,0,0,1,0-11.72L117.05,42.21a12.76,12.76,0,0,1,21.9,0L226.4,194.08A11.45,11.45,0,0,1,226.4,205.8ZM124,144V104a4,4,0,0,1,8,0v40a4,4,0,0,1-8,0Zm12,36a8,8,0,1,1-8-8A8,8,0,0,1,136,180Z" }))
  ]
]), D3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M160,80a16,16,0,1,1,16,16A16,16,0,0,1,160,80Zm72-36V212a20,20,0,0,1-20,20H44a20,20,0,0,1-20-20V44A20,20,0,0,1,44,24H212A20,20,0,0,1,232,44Zm-24,4H48V208H208Zm-68.49,75.51-16,16a12,12,0,0,0,17,17l16-16a12,12,0,1,0-17-17Zm-15-16a12,12,0,0,0-17,0l-8,8a12,12,0,0,0,17,17l8-8A12,12,0,0,0,124.49,107.51ZM128,196a68.05,68.05,0,0,0,67.19-78.52,12,12,0,0,0-23.72,3.69,44,44,0,1,1-36.64-36.64,12,12,0,0,0,3.69-23.72A68,68,0,1,0,128,196Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M184,128a56,56,0,1,1-56-56A56,56,0,0,1,184,128Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,176H48V48H208V208ZM128,64a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64Zm0,112a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176ZM200,68a12,12,0,1,1-12-12A12,12,0,0,1,200,68Zm-74.34,49.66-16,16a8,8,0,0,1-11.32-11.32l16-16a8,8,0,0,1,11.32,11.32Zm32-3.32a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32-11.32l32-32A8,8,0,0,1,157.66,114.34Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM128,184a56,56,0,1,1,56-56A56,56,0,0,1,128,184ZM188,80a12,12,0,1,1,12-12A12,12,0,0,1,188,80Zm-54.34,29.66-32,32a8,8,0,0,1-11.32-11.32l32-32a8,8,0,0,1,11.32,11.32Zm32-3.32a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32-11.32l48-48A8,8,0,0,1,165.66,106.34Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34Zm2,174a2,2,0,0,1-2,2H48a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2ZM128,66a62,62,0,1,0,62,62A62.07,62.07,0,0,0,128,66Zm0,112a50,50,0,1,1,50-50A50.06,50.06,0,0,1,128,178ZM198,68a10,10,0,1,1-10-10A10,10,0,0,1,198,68Zm-73.76,48.24-16,16a6,6,0,0,1-8.48-8.48l16-16a6,6,0,0,1,8.48,8.48Zm32-.48a6,6,0,0,1,0,8.48l-32,32a6,6,0,0,1-8.48-8.48l32-32A6,6,0,0,1,156.24,115.76Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,176H48V48H208V208ZM128,64a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64Zm0,112a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176ZM200,68a12,12,0,1,1-12-12A12,12,0,0,1,200,68Zm-74.34,49.66-16,16a8,8,0,0,1-11.32-11.32l16-16a8,8,0,0,1,11.32,11.32Zm32-3.32a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32-11.32l32-32A8,8,0,0,1,157.66,114.34Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,36H48A12,12,0,0,0,36,48V208a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V48A12,12,0,0,0,208,36Zm4,172a4,4,0,0,1-4,4H48a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4H208a4,4,0,0,1,4,4ZM128,68a60,60,0,1,0,60,60A60.07,60.07,0,0,0,128,68Zm0,112a52,52,0,1,1,52-52A52.06,52.06,0,0,1,128,180ZM196,68a8,8,0,1,1-8-8A8,8,0,0,1,196,68Zm-73.17,46.83-16,16a4,4,0,0,1-5.66-5.66l16-16a4,4,0,0,1,5.66,5.66Zm32,2.34a4,4,0,0,1,0,5.66l-32,32a4,4,0,0,1-5.66-5.66l32-32A4,4,0,0,1,154.83,117.17Z" }))
  ]
]), B3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M24,104a12,12,0,0,1,0-24h96a12,12,0,0,0,0-24,15.07,15.07,0,0,0-10.26,4.45,12,12,0,0,1-17-16.9A39.34,39.34,0,0,1,120,32a36,36,0,0,1,0,72ZM208,68a39.34,39.34,0,0,0-27.3,11.55,12,12,0,0,0,17,16.9A15.07,15.07,0,0,1,208,92a12,12,0,0,1,0,24H32a12,12,0,0,0,0,24H208a36,36,0,0,0,0-72Zm-56,84H40a12,12,0,0,0,0,24H152a12,12,0,0,1,0,24,15.11,15.11,0,0,1-10.27-4.45,12,12,0,1,0-17,16.9A39.34,39.34,0,0,0,152,224a36,36,0,0,0,0-72Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M120,96a24,24,0,1,1,24-24A24,24,0,0,1,120,96Zm88-16a24,24,0,1,0,24,24A24,24,0,0,0,208,80Zm-56,80a24,24,0,1,0,24,24A24,24,0,0,0,152,160Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M184,184a32,32,0,0,1-32,32c-13.7,0-26.95-8.93-31.5-21.22a8,8,0,0,1,15-5.56C137.74,195.27,145,200,152,200a16,16,0,0,0,0-32H40a8,8,0,0,1,0-16H152A32,32,0,0,1,184,184Zm-64-80a32,32,0,0,0,0-64c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C105.74,60.73,113,56,120,56a16,16,0,0,1,0,32H24a8,8,0,0,0,0,16Zm88-32c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C193.74,92.73,201,88,208,88a16,16,0,0,1,0,32H32a8,8,0,0,0,0,16H208a32,32,0,0,0,0-64Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M120,104H24a8,8,0,0,1-8-8.53A8.17,8.17,0,0,1,24.27,88H112a8,8,0,0,0,8-8.53A8.17,8.17,0,0,0,111.73,72H92.29a4,4,0,0,1-4-4.58A32,32,0,1,1,120,104Zm119.92-2.29a32,32,0,0,0-63.59-2.29,4,4,0,0,0,4,4.58h19.44a8.17,8.17,0,0,1,8.25,7.47,8,8,0,0,1-8,8.53H32.27A8.17,8.17,0,0,0,24,127.47,8,8,0,0,0,32,136H208A32,32,0,0,0,239.92,101.71ZM152,152H40.27A8.17,8.17,0,0,0,32,159.47,8,8,0,0,0,40,168H143.73a8.17,8.17,0,0,1,8.25,7.47,8,8,0,0,1-8,8.53H124.29a4,4,0,0,0-4,4.58A32,32,0,1,0,152,152Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M182,184a30,30,0,0,1-30,30c-12.9,0-25.36-8.38-29.63-19.92a6,6,0,0,1,11.26-4.16C136.13,196.69,144.2,202,152,202a18,18,0,0,0,0-36H40a6,6,0,0,1,0-12H152A30,30,0,0,1,182,184ZM150,72a30,30,0,0,0-30-30c-12.9,0-25.36,8.38-29.63,19.92a6,6,0,1,0,11.26,4.16C104.13,59.31,112.2,54,120,54a18,18,0,0,1,0,36H24a6,6,0,0,0,0,12h96A30,30,0,0,0,150,72Zm58,2c-12.9,0-25.36,8.38-29.63,19.92a6,6,0,1,0,11.26,4.16C192.13,91.31,200.2,86,208,86a18,18,0,0,1,0,36H32a6,6,0,0,0,0,12H208a30,30,0,0,0,0-60Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M184,184a32,32,0,0,1-32,32c-13.7,0-26.95-8.93-31.5-21.22a8,8,0,0,1,15-5.56C137.74,195.27,145,200,152,200a16,16,0,0,0,0-32H40a8,8,0,0,1,0-16H152A32,32,0,0,1,184,184Zm-64-80a32,32,0,0,0,0-64c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C105.74,60.73,113,56,120,56a16,16,0,0,1,0,32H24a8,8,0,0,0,0,16Zm88-32c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C193.74,92.73,201,88,208,88a16,16,0,0,1,0,32H32a8,8,0,0,0,0,16H208a32,32,0,0,0,0-64Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M180,184a28,28,0,0,1-28,28c-12.09,0-23.76-7.83-27.75-18.61a4,4,0,1,1,7.5-2.78C134.58,198.24,143.28,204,152,204a20,20,0,0,0,0-40H40a4,4,0,0,1,0-8H152A28,28,0,0,1,180,184ZM148,72a28,28,0,0,0-28-28c-12.09,0-23.76,7.83-27.75,18.61a4,4,0,0,0,7.5,2.78C102.58,57.76,111.28,52,120,52a20,20,0,0,1,0,40H24a4,4,0,0,0,0,8h96A28,28,0,0,0,148,72Zm60,4c-12.09,0-23.76,7.83-27.75,18.61a4,4,0,1,0,7.5,2.78C190.58,89.76,199.28,84,208,84a20,20,0,0,1,0,40H32a4,4,0,0,0,0,8H208a28,28,0,0,0,0-56Z" }))
  ]
]), U3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement(
      "path",
      {
        d: "M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z",
        opacity: "0.2"
      }
    ), /* @__PURE__ */ n.createElement("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M204.24,195.76a6,6,0,1,1-8.48,8.48L128,136.49,60.24,204.24a6,6,0,0,1-8.48-8.48L119.51,128,51.76,60.24a6,6,0,0,1,8.48-8.48L128,119.51l67.76-67.75a6,6,0,0,1,8.48,8.48L136.49,128Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M202.83,197.17a4,4,0,0,1-5.66,5.66L128,133.66,58.83,202.83a4,4,0,0,1-5.66-5.66L122.34,128,53.17,58.83a4,4,0,0,1,5.66-5.66L128,122.34l69.17-69.17a4,4,0,1,1,5.66,5.66L133.66,128Z" }))
  ]
]), W3 = /* @__PURE__ */ new Map([
  [
    "bold",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M168.49,104.49,145,128l23.52,23.51a12,12,0,0,1-17,17L128,145l-23.51,23.52a12,12,0,0,1-17-17L111,128,87.51,104.49a12,12,0,0,1,17-17L128,111l23.51-23.52a12,12,0,0,1,17,17ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z" }))
  ],
  [
    "duotone",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z", opacity: "0.2" }), /* @__PURE__ */ n.createElement("path", { d: "M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" }))
  ],
  [
    "fill",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z" }))
  ],
  [
    "light",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M164.24,100.24,136.48,128l27.76,27.76a6,6,0,1,1-8.48,8.48L128,136.48l-27.76,27.76a6,6,0,0,1-8.48-8.48L119.52,128,91.76,100.24a6,6,0,0,1,8.48-8.48L128,119.52l27.76-27.76a6,6,0,0,1,8.48,8.48ZM230,128A102,102,0,1,1,128,26,102.12,102.12,0,0,1,230,128Zm-12,0a90,90,0,1,0-90,90A90.1,90.1,0,0,0,218,128Z" }))
  ],
  [
    "regular",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z" }))
  ],
  [
    "thin",
    /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("path", { d: "M162.83,98.83,133.66,128l29.17,29.17a4,4,0,0,1-5.66,5.66L128,133.66,98.83,162.83a4,4,0,0,1-5.66-5.66L122.34,128,93.17,98.83a4,4,0,0,1,5.66-5.66L128,122.34l29.17-29.17a4,4,0,1,1,5.66,5.66ZM228,128A100,100,0,1,1,128,28,100.11,100.11,0,0,1,228,128Zm-8,0a92,92,0,1,0-92,92A92.1,92.1,0,0,0,220,128Z" }))
  ]
]), G4 = n.createContext({
  color: "currentColor",
  size: "1em",
  weight: "regular",
  mirrored: !1
}), O = n.forwardRef(
  (l, o) => {
    const {
      alt: c,
      color: m,
      size: p,
      weight: f,
      mirrored: M,
      children: A,
      weights: y,
      ...V
    } = l, {
      color: T = "currentColor",
      size: N,
      weight: P = "regular",
      mirrored: C = !1,
      ...z
    } = n.useContext(G4);
    return /* @__PURE__ */ n.createElement(
      "svg",
      {
        ref: o,
        xmlns: "http://www.w3.org/2000/svg",
        width: p ?? N,
        height: p ?? N,
        fill: m ?? T,
        viewBox: "0 0 256 256",
        transform: M || C ? "scale(-1, 1)" : void 0,
        ...z,
        ...V
      },
      !!c && /* @__PURE__ */ n.createElement("title", null, c),
      A,
      y.get(f ?? P)
    );
  }
);
O.displayName = "IconBase";
const q4 = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: wu }));
q4.displayName = "ArmchairIcon";
const K3 = q4, Y4 = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Eu }));
Y4.displayName = "ArrowCounterClockwiseIcon";
const Q3 = Y4, X4 = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Hu }));
X4.displayName = "ArrowsLeftRightIcon";
const G3 = X4, J4 = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Mu }));
J4.displayName = "BabyIcon";
const q3 = J4, ei = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Vu }));
ei.displayName = "BarbellIcon";
const Y3 = ei, ti = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: ku }));
ti.displayName = "BathtubIcon";
const ml = ti, ni = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: bu }));
ni.displayName = "BedIcon";
const ai = ni, ri = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: _u }));
ri.displayName = "BookOpenIcon";
const X3 = ri, li = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Lu }));
li.displayName = "CarIcon";
const J3 = li, ii = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: ju }));
ii.displayName = "CaretDownIcon";
const ed = ii, oi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Su }));
oi.displayName = "CaretLeftIcon";
const z1 = oi, si = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Nu }));
si.displayName = "CaretRightIcon";
const ft = si, ci = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Fu }));
ci.displayName = "CaretUpDownIcon";
const td = ci, ui = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Cu }));
ui.displayName = "ChartBarIcon";
const nd = ui, di = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: zu }));
di.displayName = "CheckIcon";
const ad = di, mi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: $u }));
mi.displayName = "CheckCircleIcon";
const rd = mi, pi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Ru }));
pi.displayName = "CircleIcon";
const ld = pi, fi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Tu }));
fi.displayName = "ClockIcon";
const id = fi, hi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Pu }));
hi.displayName = "CloudIcon";
const od = hi, gi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Iu }));
gi.displayName = "CloudFogIcon";
const sd = gi, vi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Ou }));
vi.displayName = "CloudLightningIcon";
const S4 = vi, Ai = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Du }));
Ai.displayName = "CloudMoonIcon";
const cd = Ai, xi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Bu }));
xi.displayName = "CloudRainIcon";
const N4 = xi, Zi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Uu }));
Zi.displayName = "CloudSnowIcon";
const Qr = Zi, yi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Wu }));
yi.displayName = "CloudSunIcon";
const on = yi, wi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Ku }));
wi.displayName = "CookingPotIcon";
const Ei = wi, Hi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Qu }));
Hi.displayName = "CouchIcon";
const Mi = Hi, Vi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Gu }));
Vi.displayName = "DeskIcon";
const pl = Vi, ki = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: qu }));
ki.displayName = "DoorIcon";
const bi = ki, _i = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Yu }));
_i.displayName = "DotsSixVerticalIcon";
const ud = _i, Li = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Xu }));
Li.displayName = "DropIcon";
const F1 = Li, ji = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Ju }));
ji.displayName = "EyeIcon";
const dd = ji, Si = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: e3 }));
Si.displayName = "FanIcon";
const md = Si, Ni = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: t3 }));
Ni.displayName = "FilmSlateIcon";
const pd = Ni, Fi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: n3 }));
Fi.displayName = "FlameIcon";
const fl = Fi, Ci = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: a3 }));
Ci.displayName = "ForkKnifeIcon";
const zi = Ci, $i = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: r3 }));
$i.displayName = "GameControllerIcon";
const fd = $i, Ri = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: l3 }));
Ri.displayName = "GarageIcon";
const Ti = Ri, Pi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: i3 }));
Pi.displayName = "GaugeIcon";
const F4 = Pi, Ii = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: o3 }));
Ii.displayName = "GearIcon";
const hd = Ii, Oi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: s3 }));
Oi.displayName = "GearSixIcon";
const gd = Oi, Di = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: c3 }));
Di.displayName = "HouseIcon";
const Bi = Di, Ui = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: u3 }));
Ui.displayName = "InfoIcon";
const vd = Ui, Wi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: d3 }));
Wi.displayName = "LightbulbIcon";
const C1 = Wi, Ki = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: m3 }));
Ki.displayName = "LightningIcon";
const Qi = Ki, Gi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: p3 }));
Gi.displayName = "MagnifyingGlassIcon";
const Ad = Gi, qi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: f3 }));
qi.displayName = "MinusIcon";
const Yi = qi, Xi = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: h3 }));
Xi.displayName = "MinusCircleIcon";
const xd = Xi, Ji = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: g3 }));
Ji.displayName = "MoonStarsIcon";
const eo = Ji, to = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: v3 }));
to.displayName = "MusicNotesIcon";
const ja = to, no = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: A3 }));
no.displayName = "PauseIcon";
const ao = no, ro = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: x3 }));
ro.displayName = "PlantIcon";
const lo = ro, io = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: Z3 }));
io.displayName = "PlayIcon";
const oo = io, so = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: y3 }));
so.displayName = "PlugIcon";
const Zd = so, co = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: w3 }));
co.displayName = "PlusIcon";
const dt = co, uo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: E3 }));
uo.displayName = "PowerIcon";
const hl = uo, mo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: H3 }));
mo.displayName = "RowsIcon";
const gl = mo, po = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: M3 }));
po.displayName = "SidebarSimpleIcon";
const yd = po, fo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: V3 }));
fo.displayName = "SkipBackIcon";
const wd = fo, ho = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: k3 }));
ho.displayName = "SkipForwardIcon";
const go = ho, vo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: b3 }));
vo.displayName = "SparkleIcon";
const Ao = vo, xo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: _3 }));
xo.displayName = "SquaresFourIcon";
const vl = xo, Zo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: L3 }));
Zo.displayName = "StairsIcon";
const Ed = Zo, yo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: j3 }));
yo.displayName = "SunIcon";
const Yr = yo, wo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: S3 }));
wo.displayName = "SunHorizonIcon";
const Hd = wo, Eo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: N3 }));
Eo.displayName = "TelevisionIcon";
const Ho = Eo, Mo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: F3 }));
Mo.displayName = "TextAaIcon";
const Al = Mo, Vo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: C3 }));
Vo.displayName = "ThermometerIcon";
const Ze = Vo, ko = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: z3 }));
ko.displayName = "ToggleRightIcon";
const Md = ko, bo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: $3 }));
bo.displayName = "ToiletIcon";
const Vd = bo, _o = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: R3 }));
_o.displayName = "TrashIcon";
const xl = _o, Lo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: T3 }));
Lo.displayName = "TreeEvergreenIcon";
const kd = Lo, jo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: P3 }));
jo.displayName = "UserCircleIcon";
const bd = jo, So = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: I3 }));
So.displayName = "UsersIcon";
const No = So, Fo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: O3 }));
Fo.displayName = "WarningIcon";
const C4 = Fo, Co = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: D3 }));
Co.displayName = "WashingMachineIcon";
const _d = Co, zo = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: B3 }));
zo.displayName = "WindIcon";
const Xr = zo, $o = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: U3 }));
$o.displayName = "XIcon";
const Ld = $o, Ro = n.forwardRef((l, o) => /* @__PURE__ */ n.createElement(O, { ref: o, ...l, weights: W3 }));
Ro.displayName = "XCircleIcon";
const jd = Ro, Sd = (l) => l.split(".")[0], Nd = { climate: 2e4, cover: 1e4 }, Fd = 6e3, Cd = 5e3, zd = 12e4, To = {
  aan: {
    bereikt: (l, o) => l.state === "on" === o,
    leg: (l, o) => ({ state: o ? "on" : "off" })
  },
  helderheid: {
    bereikt: (l, o) => o <= 0 ? l.state === "off" : l.state === "on" && Math.abs((l.attributes.brightness ?? 255) / 2.55 - o) <= 1.5,
    leg: (l, o) => o <= 0 ? { state: "off" } : { state: "on", attributes: { brightness: Math.round(o * 2.55) } }
  },
  kelvin: {
    // Lampen rekenen intern in mireds; dan komt 2750 K bijvoorbeeld terug als 2747 K.
    bereikt: (l, o) => Math.abs((l.attributes.color_temp_kelvin ?? 0) - o) <= Math.max(60, o * 0.02),
    leg: (l, o) => ({ attributes: { color_temp_kelvin: o } })
  },
  temperatuur: {
    bereikt: (l, o) => Math.abs((l.attributes.temperature ?? NaN) - o) < 0.05,
    leg: (l, o) => ({ attributes: { temperature: o } })
  },
  modus: {
    bereikt: (l, o) => l.state === o,
    leg: (l, o) => ({ state: o })
  },
  positie: {
    bereikt: (l, o) => Math.abs((l.attributes.current_position ?? NaN) - o) <= 1 && l.state !== "opening" && l.state !== "closing",
    // De echte positie blijft beschikbaar (_echtePositie), zodat de schuif kan tonen waar hij nu is.
    leg: (l, o) => ({
      state: o > 0 ? "open" : "closed",
      attributes: { current_position: o, _echtePositie: l.attributes.current_position ?? 0 }
    })
  },
  speelt: {
    bereikt: (l, o) => l.state === "playing" === o,
    leg: (l, o) => ({ state: o ? "playing" : "paused" })
  }
}, $d = { aan: ["helderheid"], helderheid: ["aan"] };
let W0 = {}, Po = 0;
const Jr = /* @__PURE__ */ new Set();
function $a() {
  Po++, Jr.forEach((l) => l()), Zl();
}
const Rd = (l) => (Jr.add(l), () => Jr.delete(l)), Td = () => Po;
let z4 = null;
function Zl() {
  clearTimeout(z4);
  const l = Math.min(1 / 0, ...Object.values(W0).flatMap((o) => Object.values(o).map((c) => c.tot)));
  l !== 1 / 0 && (z4 = setTimeout(Pd, Math.max(0, l - Date.now()) + 20));
}
function Pd() {
  const l = Date.now();
  let o = !1;
  for (const [c, m] of Object.entries(W0)) {
    for (const [p, f] of Object.entries(m))
      f.tot <= l && (delete m[p], o = !0);
    Object.keys(m).length || delete W0[c];
  }
  o ? (W0 = { ...W0 }, $a()) : Zl();
}
function f1(l, o, c) {
  const m = Date.now(), p = { ...W0[l] ?? {} };
  for (const f of $d[o] ?? []) delete p[f];
  p[o] = { waarde: c, begin: m, tot: m + (Nd[Sd(l)] ?? Fd) }, W0 = { ...W0, [l]: p }, $a();
}
function h1(l, o) {
  var M;
  if (!((M = W0[l]) != null && M[o])) return;
  const { [o]: c, ...m } = W0[l], { [l]: p, ...f } = W0;
  W0 = Object.keys(m).length ? { ...f, [l]: m } : f, $a();
}
function Id(l) {
  const o = Date.now();
  let c = !1;
  const m = {};
  for (const [p, f] of Object.entries(W0)) {
    const M = l == null ? void 0 : l[p], A = {};
    for (const [y, V] of Object.entries(f)) {
      if (!M || M.state === "unavailable" || To[y].bereikt(M, V.waarde)) {
        c = !0;
        continue;
      }
      if (y === "positie" && (M.state === "opening" || M.state === "closing")) {
        const T = Math.min(V.begin + zd, Math.max(V.tot, o + Cd));
        if (T !== V.tot) {
          A[y] = { ...V, tot: T };
          continue;
        }
      }
      A[y] = V;
    }
    Object.keys(A).length && (m[p] = A);
  }
  c ? (W0 = m, $a()) : (W0 = m, Zl());
}
function Od(l) {
  if (!(l != null && l.states) || !Object.keys(W0).length) return l;
  const o = { ...l.states };
  for (const [c, m] of Object.entries(W0)) {
    const p = l.states[c];
    if (!p) continue;
    let f = p;
    for (const [M, A] of Object.entries(m)) {
      const { state: y, attributes: V } = To[M].leg(p, A.waarde);
      f = { ...f, state: y ?? f.state, attributes: V ? { ...f.attributes, ...V } : f.attributes };
    }
    o[c] = f;
  }
  return { ...l, states: o };
}
const Io = n.createContext(null);
function Dd({ value: l, children: o }) {
  const c = l.hass, m = n.useSyncExternalStore(Rd, Td);
  n.useEffect(() => Id(c == null ? void 0 : c.states), [c == null ? void 0 : c.states]);
  const p = n.useMemo(() => Od(c), [c, m]);
  return /* @__PURE__ */ u.jsx(Io.Provider, { value: { ...l, hass: p }, children: o });
}
function g0() {
  return n.useContext(Io);
}
function Bd() {
  const { element: l } = g0();
  return () => l.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }));
}
function Oo() {
  const { route: l } = g0(), o = (l == null ? void 0 : l.path) ?? "";
  return {
    prefix: (l == null ? void 0 : l.prefix) ?? "",
    path: o,
    segments: o.split("/").filter(Boolean).map(decodeURIComponent)
  };
}
function gt() {
  const { prefix: l } = Oo();
  return (o, c) => el(l + o, c);
}
function el(l, { replace: o = !1 } = {}) {
  const c = l || "/";
  o ? history.replaceState(history.state, "", c) : history.pushState({ mijnDashboard: !0 }, "", c), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: o } }));
}
function g1(l = "") {
  const o = gt();
  return (c = l) => {
    var m;
    (m = history.state) != null && m.mijnDashboard ? history.back() : o(typeof c == "string" ? c : l, { replace: !0 });
  };
}
function Ud({ title: l, compact: o, leading: c, trailing: m }) {
  return /* @__PURE__ */ u.jsxs("div", { className: `topbar ${o ? "is-compact" : ""}`, children: [
    /* @__PURE__ */ u.jsx("div", { className: "topbar-side", children: c }),
    /* @__PURE__ */ u.jsx("div", { className: "topbar-title", "aria-hidden": !o, children: l }),
    /* @__PURE__ */ u.jsx("div", { className: "topbar-side topbar-trailing", children: m })
  ] });
}
function K0({ title: l, subtitle: o, hero: c, leading: m, trailing: p, className: f = "", children: M }) {
  const [A, y] = n.useState(!1);
  return /* @__PURE__ */ u.jsxs("div", { className: `page ${f}`, children: [
    /* @__PURE__ */ u.jsx(Ud, { title: l, compact: A, leading: m, trailing: p }),
    /* @__PURE__ */ u.jsx("main", { className: "page-scroll", onScroll: (V) => y(V.currentTarget.scrollTop > 48), children: /* @__PURE__ */ u.jsxs("div", { className: "page-content", children: [
      c ?? /* @__PURE__ */ u.jsxs("header", { className: "page-hero", children: [
        /* @__PURE__ */ u.jsx("h1", { children: l }),
        o && /* @__PURE__ */ u.jsx("p", { children: o })
      ] }),
      M
    ] }) })
  ] });
}
function w0({ as: l = "div", strong: o = !1, className: c = "", children: m, ...p }) {
  return /* @__PURE__ */ u.jsx(l, { className: `glass ${o ? "glass-strong" : ""} ${c}`, ...p, children: m });
}
function o0({ title: l, action: o, note: c, children: m }) {
  return /* @__PURE__ */ u.jsxs("section", { className: "section", children: [
    (l || o) && /* @__PURE__ */ u.jsxs("div", { className: "section-head", children: [
      /* @__PURE__ */ u.jsx("h2", { children: l }),
      o
    ] }),
    m,
    c && /* @__PURE__ */ u.jsx("p", { className: "section-note", children: c })
  ] });
}
function Ra(l) {
  const [o, c] = n.useState(null), [m, p] = n.useState(null);
  return n.useEffect(() => p(null), [l]), n.useEffect(() => {
    if (m === null) return;
    const f = setTimeout(() => p(null), 4e3);
    return () => clearTimeout(f);
  }, [m]), {
    shown: o ?? m ?? l,
    dragging: o !== null,
    setLive: c,
    commit: (f) => {
      c(null), p(f);
    },
    cancel: () => c(null)
  };
}
const Wd = 250;
function sn({
  value: l,
  onChange: o,
  min: c = 0,
  max: m = 100,
  step: p = 1,
  orientation: f = "horizontal",
  mode: M = "fill",
  label: A,
  format: y = (b) => `${Math.round(b)}%`,
  className: V = "",
  style: T,
  disabled: N = !1,
  content: P,
  live: C = !1,
  marker: z,
  children: k
}) {
  const b = n.useRef(null), W = n.useRef(null), u0 = n.useRef({ tijd: 0, timer: null }), { shown: n0, dragging: d0, setLive: v0, commit: A0, cancel: a0 } = Ra(l), D = f === "vertical", K = (Math.min(m, Math.max(c, n0)) - c) / (m - c), Z = ($) => Math.min(m, Math.max(c, Math.round($ / p) * p)), _ = ($) => {
    const B = b.current.getBoundingClientRect(), I = D ? (B.bottom - $.clientY) / B.height : ($.clientX - B.left) / B.width;
    return Math.min(1, Math.max(0, I));
  }, Y = ($) => {
    N || (b.current.setPointerCapture($.pointerId), W.current = { x: $.clientX, y: $.clientY, value: n0, bewogen: !1 }, v0(n0));
  }, m0 = ($) => {
    const B = W.current;
    if (!B) return;
    const I = b.current.getBoundingClientRect(), x = D ? (B.y - $.clientY) / I.height : ($.clientX - B.x) / I.width;
    Math.abs(x) > 0.01 && (B.bewogen = !0);
    const L = Z(B.value + x * (m - c));
    v0(L), C && B.bewogen && T0(L);
  }, T0 = ($) => {
    const B = u0.current;
    clearTimeout(B.timer);
    const I = () => {
      B.tijd = Date.now(), o == null || o($);
    }, x = Wd - (Date.now() - B.tijd);
    x <= 0 ? I() : B.timer = setTimeout(I, x);
  }, D0 = ($) => {
    const B = W.current;
    if (!B) return;
    W.current = null, clearTimeout(u0.current.timer);
    const I = B.bewogen ? n0 : Z(c + _($) * (m - c));
    A0(I), I !== l && (o == null || o(I));
  }, C0 = () => {
    W.current = null, clearTimeout(u0.current.timer), a0();
  }, y0 = ($) => {
    const B = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[$.key];
    if (!B || N) return;
    $.preventDefault();
    const I = Z(n0 + B * p * 5);
    A0(I), o == null || o(I);
  };
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      ref: b,
      className: `level level-${f} level-mode-${M} ${d0 ? "is-dragging" : ""} ${V}`,
      style: { ...T, "--pct": K },
      role: "slider",
      tabIndex: N ? -1 : 0,
      "aria-label": A,
      "aria-orientation": f,
      "aria-valuemin": c,
      "aria-valuemax": m,
      "aria-valuenow": Math.round(n0),
      "aria-valuetext": y(n0),
      "aria-disabled": N,
      onPointerDown: Y,
      onPointerMove: m0,
      onPointerUp: D0,
      onPointerCancel: C0,
      onKeyDown: y0,
      children: [
        M === "fill" ? /* @__PURE__ */ u.jsx("div", { className: "level-fill" }) : /* @__PURE__ */ u.jsx("div", { className: "level-thumb" }),
        z != null && Math.abs(z - n0) >= (m - c) / 100 && /* @__PURE__ */ u.jsx("div", { className: "level-marker", "aria-hidden": !0, style: { "--marker": (Math.min(m, Math.max(c, z)) - c) / (m - c) } }),
        P && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsx("div", { className: "level-layer", children: P(n0) }),
          /* @__PURE__ */ u.jsx("div", { className: "level-layer level-layer-on", "aria-hidden": !0, children: P(n0) })
        ] }),
        typeof k == "function" ? k(n0) : k
      ]
    }
  );
}
const Sa = {
  // Eigen icoon per ruimte, bijv. { zolder: Archive } (import uit "@phosphor-icons/react").
  // Zonder opgave raadt het dashboard een icoon op basis van de naam.
  ruimteIconen: {},
  // Vaste beginindeling van de ruimtes in de carrousel (optioneel).
  //
  // Leeg (ruimtes: []) = het dashboard deelt alles zelf in op basis van de ruimtes in Home Assistant
  // (Instellingen > Gebieden). Meestal is dat genoeg: de rest stel je in onder het tandwiel.
  //
  // Per ruimte:
  //   id            korte naam zonder spaties (voor volgorde/verbergen in Instellingen)
  //   naam          zoals op de kaart
  //   thermostaat   climate-entiteit (optioneel)
  //   temperatuur   sensor voor de temperatuur op de kaart (optioneel; anders die van de thermostaat)
  //   vochtigheid   sensor voor de luchtvochtigheid op de kaart (optioneel)
  //   apparaten     lampen, schakelaars, ventilatoren, gordijnen. Een regel is een entity_id, of
  //                 { entity, naam, als: "lamp" } om een andere naam te tonen of een stekker als lamp
  //                 te laten zien (lampicoon, lampbalk).
  //
  // Voorbeeld:
  //   ruimtes: [
  //     {
  //       id: "woonkamer",
  //       naam: "Woonkamer",
  //       thermostaat: "climate.woonkamer",
  //       apparaten: ["light.woonkamer", { entity: "switch.stekker_tv", naam: "TV-lamp", als: "lamp" }],
  //     },
  //     { id: "keuken", naam: "Keuken", apparaten: ["light.keuken"] },
  //   ],
  ruimtes: []
}, tl = {
  thermostaat: "Thermostaat",
  scenes: "Scènes",
  apparaten: "Lampen en apparaten",
  gordijnen: "Gordijnen",
  onderdelen: "Extra onderdelen"
}, st = {
  // Vaste indeling: welke ruimtes er zijn, met hun apparaten en extra onderdelen. Wordt bewaard
  // zodra je in Instellingen een ruimte of apparaat wijzigt. null = de indeling uit config.js.
  // [{ id, naam, icoon, thermostaat, temperatuur, vochtigheid,
  //    apparaten: [{ entity, naam, als }], onderdelen: [{ id, type, entity, titel }] }]
  ruimtes: null,
  // Volgorde van ruimtes (area_id). Niet genoemde ruimtes komen daarna, op alfabet.
  ruimteVolgorde: [],
  // Ruimtes die nergens in het dashboard verschijnen.
  verborgenRuimtes: [],
  // Weer-entiteit; null = de eerste die er is.
  weer: null,
  // Sensor voor de buitentemperatuur; null = geen (dan telt hij niet mee als "binnen").
  buitenTemperatuur: null,
  carrousel: {
    // Temperatuur en luchtvochtigheid op de ruimtekaarten, met uitzonderingen per ruimte.
    temperatuur: !0,
    zonderTemperatuur: [],
    vochtigheid: !0,
    zonderVochtigheid: [],
    // Blokken onder de kaarten: volgorde en welke uit staan.
    blokken: ["thermostaat", "scenes", "apparaten", "gordijnen", "onderdelen"],
    verborgenBlokken: []
  }
}, Do = "mijn_dashboard", ct = (l, o) => Array.isArray(l) ? l : o, La = (l, o) => l === void 0 ? o : l;
function yl(l = {}) {
  const o = l.carrousel ?? {}, c = st.carrousel, m = ct(o.blokken, c.blokken).filter((p) => p in tl);
  for (const p of Object.keys(tl)) m.includes(p) || m.push(p);
  return {
    ruimtes: Array.isArray(l.ruimtes) ? l.ruimtes.filter((p) => p && typeof p.id == "string") : st.ruimtes,
    ruimteVolgorde: ct(l.ruimteVolgorde, st.ruimteVolgorde),
    verborgenRuimtes: ct(l.verborgenRuimtes, st.verborgenRuimtes),
    weer: La(l.weer, st.weer),
    buitenTemperatuur: La(l.buitenTemperatuur, st.buitenTemperatuur),
    carrousel: {
      temperatuur: La(o.temperatuur, c.temperatuur),
      zonderTemperatuur: ct(o.zonderTemperatuur, c.zonderTemperatuur),
      vochtigheid: La(o.vochtigheid, c.vochtigheid),
      zonderVochtigheid: ct(o.zonderVochtigheid, c.zonderVochtigheid),
      blokken: m,
      verborgenBlokken: ct(o.verborgenBlokken, c.verborgenBlokken)
    }
  };
}
const Bo = "mijn-dashboard-instellingen";
function Kd() {
  try {
    const l = localStorage.getItem(Bo);
    return l ? JSON.parse(l) : null;
  } catch {
    return null;
  }
}
function Qd(l) {
  try {
    localStorage.setItem(Bo, JSON.stringify(l));
  } catch {
  }
}
const $4 = Kd();
let ht = { waarden: yl($4 ?? {}), status: "laden", fout: null, bekend: $4 !== null };
const nl = /* @__PURE__ */ new Set();
function mt(l) {
  ht = { ...ht, ...l }, nl.forEach((o) => o());
}
const Gd = (l) => (nl.add(l), () => nl.delete(l)), fn = () => ht.waarden, v1 = () => n.useSyncExternalStore(Gd, () => ht), Uo = (l) => (l == null ? void 0 : l.code) === "unknown_command";
function qd(l) {
  const o = l == null ? void 0 : l.connection;
  n.useEffect(() => {
    if (!o) return;
    let c, m = !1;
    o.subscribeMessage((f) => {
      const M = yl((f == null ? void 0 : f.value) ?? {});
      Qd(M), mt({ waarden: M, status: "klaar", fout: null, bekend: !0 });
    }, {
      type: "frontend/subscribe_system_data",
      key: Do
    }).then((f) => m ? f() : c = f).catch((f) => {
      console.warn("Instellingen laden mislukt", f), mt({ status: Uo(f) ? "te-oud" : "fout", fout: (f == null ? void 0 : f.message) ?? String(f), bekend: !0 });
    });
    const p = setTimeout(() => {
      ht.status === "laden" && mt({ status: "fout", fout: "geen antwoord van Home Assistant", bekend: !0 });
    }, 3e3);
    return () => {
      m = !0, clearTimeout(p), c == null || c();
    };
  }, [o]);
}
async function Ta(l, o) {
  const c = ht.waarden, m = yl(o(structuredClone(c)));
  mt({ waarden: m });
  try {
    await l.callWS({ type: "frontend/set_system_data", key: Do, value: m }), mt({ status: "klaar", fout: null });
  } catch (p) {
    console.error("Instellingen opslaan mislukt", p), mt({ waarden: c, status: Uo(p) ? "te-oud" : "fout", fout: (p == null ? void 0 : p.message) ?? String(p) });
  }
}
const Yd = (l) => Ta(l, () => ({})), Wo = (l) => l.split(".")[0], Ko = (l) => l.state === "on", Qo = ["light", "switch", "fan", "input_boolean"];
function pe(l, o, c, m, p) {
  return Promise.resolve().then(() => l.callService(o, c, m)).catch((f) => {
    console.error(`${o}.${c} mislukt`, m, f), p == null || p();
  });
}
const Gr = /* @__PURE__ */ new Map();
function Xd(l, o, c) {
  clearTimeout(Gr.get(l)), Gr.set(l, setTimeout(() => (Gr.delete(l), c()), o));
}
function vt(l, o) {
  const c = o.entity_id, m = Wo(c);
  if (!Qo.includes(m)) return pe(l, m, "toggle", { entity_id: c });
  const p = !Ko(o);
  return f1(c, "aan", p), pe(l, m, p ? "turn_on" : "turn_off", { entity_id: c }, () => h1(c, "aan"));
}
function Jd(l, o) {
  var m;
  const c = {};
  for (const p of o.filter(Ko))
    (c[m = Wo(p.entity_id)] ?? (c[m] = [])).push(p.entity_id);
  return Promise.all(
    Object.entries(c).map(([p, f]) => (Qo.includes(p) && f.forEach((M) => f1(M, "aan", !1)), pe(l, p, "turn_off", { entity_id: f }, () => f.forEach((M) => h1(M, "aan")))))
  );
}
function Go(l, o, c) {
  const m = o.entity_id, p = Math.max(0, Math.round(c));
  f1(m, "helderheid", p);
  const f = () => h1(m, "helderheid");
  return p <= 0 ? pe(l, "light", "turn_off", { entity_id: m }, f) : pe(l, "light", "turn_on", { entity_id: m, brightness_pct: p }, f);
}
function e5(l, o, c) {
  const m = o.entity_id, p = Math.round(c);
  return f1(m, "kelvin", p), pe(l, "light", "turn_on", { entity_id: m, color_temp_kelvin: p }, () => h1(m, "kelvin"));
}
function Na(l, o, c) {
  const m = o.entity_id, p = Math.round(c * 100) / 100;
  f1(m, "temperatuur", p), Xd(
    `${m}|temperatuur`,
    400,
    () => pe(l, "climate", "set_temperature", { entity_id: m, temperature: p }, () => h1(m, "temperatuur"))
  );
}
function t5(l, o, c) {
  const m = o.entity_id;
  return f1(m, "modus", c), pe(l, "climate", "set_hvac_mode", { entity_id: m, hvac_mode: c }, () => h1(m, "modus"));
}
function qo(l, o, c) {
  const m = o.entity_id, p = Math.round(c);
  return f1(m, "positie", p), pe(l, "cover", "set_cover_position", { entity_id: m, position: p }, () => h1(m, "positie"));
}
function Yo(l, o) {
  const c = o.entity_id;
  return f1(c, "speelt", o.state !== "playing"), pe(l, "media_player", "media_play_pause", { entity_id: c }, () => h1(c, "speelt"));
}
const Xo = (l, o) => pe(l, "media_player", "media_next_track", { entity_id: o.entity_id }), n5 = (l, o) => pe(l, "media_player", "media_previous_track", { entity_id: o.entity_id }), a5 = (l, o) => pe(l, "scene", "turn_on", { entity_id: o.entity_id }), al = ["light", "switch", "fan"], r5 = new Intl.NumberFormat("nl-NL", { minimumFractionDigits: 1, maximumFractionDigits: 1 }), R0 = (l) => l.split(".")[0], s0 = (l) => l.attributes.friendly_name || l.entity_id, ye = (l) => l.state === "on", pt = (l) => l.state === "unavailable", cn = (l) => l ? `${r5.format(parseFloat(l.state))}°` : null, Pa = (l) => l ? `${Math.round(parseFloat(l.state))}%` : null;
function wl(l, o) {
  var m;
  const c = (m = l.entities) == null ? void 0 : m[o];
  return !c || !c.hidden && !c.entity_category;
}
function rl(l, o) {
  var m, p, f;
  const c = (m = l.entities) == null ? void 0 : m[o];
  return (c == null ? void 0 : c.area_id) ?? ((f = (p = l.devices) == null ? void 0 : p[c == null ? void 0 : c.device_id]) == null ? void 0 : f.area_id) ?? null;
}
function ut(l, o) {
  const c = s0(l), m = o ? `${o} `.toLowerCase() : null;
  if (!m || !c.toLowerCase().startsWith(m)) return c;
  const p = c.slice(m.length);
  return p.charAt(0).toUpperCase() + p.slice(1);
}
function Jo(l) {
  if (l.state === "unavailable") return "Niet bereikbaar";
  if (l.state === "unknown") return "Onbekend";
  if (!ye(l)) return "Uit";
  const o = l.attributes.brightness;
  return o != null ? `${Math.round(o / 2.55)}%` : "Aan";
}
const R4 = (l, o) => l.find(
  (c) => c.attributes.device_class === o && !isNaN(parseFloat(c.state))
), es = (l) => R0(l.entity_id) === "light" || l.als === "lamp", T4 = (l) => l == null || isNaN(parseFloat(l)) ? void 0 : { state: String(l) }, ts = (l) => typeof l == "string" ? { entity: l } : { ...l };
function ll(l, o) {
  return Qe(l).filter((c) => c.vast || c.apparaten.length || c.klimaat).findIndex((c) => c.id === o);
}
const Ia = () => {
  var l;
  return Array.isArray(fn().ruimtes) || !!((l = Sa.ruimtes) != null && l.length);
}, Oa = () => (fn().ruimtes ?? Sa.ruimtes ?? []).map((l) => ({
  ...l,
  apparaten: (l.apparaten ?? []).map(ts),
  onderdelen: l.onderdelen ?? []
}));
function l5(l, o) {
  const c = l.states[o.entity];
  return c ? {
    ...c,
    attributes: o.naam ? { ...c.attributes, friendly_name: o.naam } : c.attributes,
    als: o.als
  } : null;
}
function i5(l) {
  return Oa().map((o) => {
    var M;
    const c = o.apparaten.map((A) => l5(l, A)).filter(Boolean), m = c.filter((A) => al.includes(R0(A.entity_id))), p = o.thermostaat ? l.states[o.thermostaat] : void 0, f = (A) => A && l.states[A] && !isNaN(parseFloat(l.states[A].state)) ? l.states[A] : void 0;
    return {
      id: o.id,
      naam: o.naam,
      icoon: o.icoon,
      kleur: o.kleur,
      area: (M = l.areas) == null ? void 0 : M[o.id],
      vast: !0,
      apparaten: m,
      aan: m.filter(ye).length,
      temperatuur: f(o.temperatuur) ?? T4(p == null ? void 0 : p.attributes.current_temperature),
      vochtigheid: f(o.vochtigheid) ?? T4(p == null ? void 0 : p.attributes.current_humidity),
      lampen: m.filter(es),
      klimaat: p,
      gordijnen: c.filter((A) => R0(A.entity_id) === "cover"),
      media: c.find((A) => R0(A.entity_id) === "media_player"),
      onderdelen: o.onderdelen
    };
  });
}
function Qe(l, { ookVerborgen: o = !1 } = {}) {
  const { ruimteVolgorde: c, verborgenRuimtes: m } = fn(), p = (A) => {
    const y = c.indexOf(A.id);
    return y !== -1 ? y : A.id === "overig" ? 1 / 0 : 1e6;
  };
  if (Ia()) {
    const A = i5(l);
    return A.filter((y) => o || !m.includes(y.id)).sort((y, V) => p(y) - p(V) || A.indexOf(y) - A.indexOf(V));
  }
  const f = /* @__PURE__ */ new Map();
  for (const A of Object.values(l.states)) {
    const y = R0(A.entity_id);
    if (![...al, "sensor", "climate", "cover", "media_player"].includes(y) || !wl(l, A.entity_id)) continue;
    const V = rl(l, A.entity_id) ?? "overig";
    f.has(V) || f.set(V, []), f.get(V).push(A);
  }
  return [...f.entries()].map(([A, y]) => {
    var z;
    const V = (z = l.areas) == null ? void 0 : z[A], T = (V == null ? void 0 : V.name) ?? "Overig", N = y.filter((k) => al.includes(R0(k.entity_id))), P = y.filter((k) => R0(k.entity_id) === "sensor"), C = (k) => y.filter((b) => R0(b.entity_id) === k);
    return {
      id: A,
      naam: T,
      area: V,
      apparaten: N,
      aan: N.filter(ye).length,
      temperatuur: R4(P, "temperature"),
      vochtigheid: R4(P, "humidity"),
      lampen: C("light"),
      klimaat: C("climate")[0],
      gordijnen: C("cover"),
      media: C("media_player")[0]
    };
  }).filter((A) => A.apparaten.length || A.temperatuur || A.vochtigheid || A.klimaat).filter((A) => o || !m.includes(A.id)).sort((A, y) => p(A) - p(y) || A.naam.localeCompare(y.naam, "nl"));
}
function o5(l = "") {
  return l.split(/\s+/).filter(Boolean).slice(0, 2).map((o) => o[0].toUpperCase()).join("");
}
function _e(l, o) {
  return Object.values(l.states).filter(
    (c) => R0(c.entity_id) === o && wl(l, c.entity_id)
  );
}
const ee = (l, o = 1) => new Intl.NumberFormat("nl-NL", { minimumFractionDigits: o, maximumFractionDigits: o }).format(l), ns = (l) => ye(l) ? Math.round((l.attributes.brightness ?? 255) / 2.55) : 0, as = (l) => l.attributes.supported_color_modes ?? [], Fa = (l) => as(l).some((o) => o !== "onoff"), Ca = (l) => as(l).includes("color_temp"), s5 = (l) => [l.attributes.min_color_temp_kelvin ?? 2200, l.attributes.max_color_temp_kelvin ?? 6500], El = (l) => l.attributes.color_temp_kelvin ?? 2700;
function rs(l) {
  const o = [255, 166, 87], c = [214, 230, 255], m = Math.min(1, Math.max(0, (l - 2200) / 4300)), [p, f, M] = o.map((A, y) => Math.round(A + (c[y] - A) * m));
  return `rgb(${p}, ${f}, ${M})`;
}
function Da(l) {
  return l.states[fn().weer] ?? _e(l, "weather")[0];
}
const c5 = (l) => _e(l, "person"), u5 = (l) => _e(l, "scene"), P4 = {
  heat: "Verwarmen",
  cool: "Koelen",
  heat_cool: "Automatisch",
  auto: "Automatisch",
  dry: "Drogen",
  fan_only: "Ventileren",
  off: "Uit"
}, ls = { heating: "Verwarmt", cooling: "Koelt", idle: "Op temperatuur", off: "Uit" }, Ba = {
  "clear-night": "Helder",
  cloudy: "Bewolkt",
  exceptional: "Uitzonderlijk",
  fog: "Mist",
  hail: "Hagel",
  lightning: "Onweer",
  "lightning-rainy": "Onweersbuien",
  partlycloudy: "Half bewolkt",
  pouring: "Stortregen",
  rainy: "Regen",
  snowy: "Sneeuw",
  "snowy-rainy": "Natte sneeuw",
  sunny: "Zonnig",
  windy: "Winderig",
  "windy-variant": "Winderig"
}, d5 = (l) => o5(s0(l));
function m5(l, o) {
  return u5(l).filter((c) => {
    const m = rl(l, c.entity_id);
    return m ? m === o : (c.attributes.entity_id ?? []).some((p) => rl(l, p) === o);
  });
}
const p5 = (l) => {
  var o, c;
  return ((c = (o = l.user) == null ? void 0 : o.name) == null ? void 0 : c.split(" ")[0]) || "";
}, is = (l) => l.states[fn().buitenTemperatuur ?? ""];
function f5({ entity: l, name: o, sub: c, height: m = 64, className: p = "" }) {
  const { hass: f } = g0(), M = Ca(l) ? rs(El(l)) : "var(--yellow)", A = (y) => /* @__PURE__ */ u.jsxs("div", { className: "lightbar-content", children: [
    /* @__PURE__ */ u.jsx(C1, { size: 24, weight: y > 0 ? "fill" : "regular" }),
    /* @__PURE__ */ u.jsxs("span", { className: "lightbar-text", children: [
      /* @__PURE__ */ u.jsx("span", { className: "lightbar-name", children: o ?? s0(l) }),
      c && /* @__PURE__ */ u.jsx("span", { className: "lightbar-sub", children: c })
    ] }),
    /* @__PURE__ */ u.jsx("span", { className: "lightbar-value", children: pt(l) ? "Niet bereikbaar" : y > 0 ? Fa(l) ? `${Math.round(y)}%` : "Aan" : "Uit" })
  ] });
  if (!Fa(l)) {
    const y = ye(l);
    return /* @__PURE__ */ u.jsxs(
      "button",
      {
        type: "button",
        className: `level lightbar lightbar-toggle ${p}`,
        style: { height: m, "--pct": y ? 1 : 0, "--fill": M },
        "aria-pressed": y,
        disabled: pt(l),
        onClick: () => vt(f, l),
        children: [
          /* @__PURE__ */ u.jsx("div", { className: "level-fill" }),
          /* @__PURE__ */ u.jsx("div", { className: "level-layer", children: A(y ? 100 : 0) }),
          /* @__PURE__ */ u.jsx("div", { className: "level-layer level-layer-on", "aria-hidden": !0, children: A(y ? 100 : 0) })
        ]
      }
    );
  }
  return /* @__PURE__ */ u.jsx(
    sn,
    {
      className: `lightbar ${p}`,
      style: { height: m, "--fill": M },
      value: ns(l),
      onChange: (y) => Go(f, l, y),
      live: !0,
      label: `Helderheid ${s0(l)}`,
      disabled: pt(l),
      content: A
    }
  );
}
function os({ entity: l, className: o = "" }) {
  const { hass: c } = g0(), [m, p] = s5(l);
  return /* @__PURE__ */ u.jsx(
    sn,
    {
      className: `kelvin-slider ${o}`,
      mode: "thumb",
      min: m,
      max: p,
      step: 50,
      value: El(l),
      label: "Kleurtemperatuur",
      format: (f) => `${f} K`,
      onChange: (f) => e5(c, l, f),
      live: !0
    }
  );
}
function ss({ entity: l, name: o, sub: c }) {
  const m = ye(l), p = Ca(l) ? rs(El(l)) : "var(--yellow)";
  return /* @__PURE__ */ u.jsxs(w0, { className: `light-card ${m ? "is-on" : ""}`, style: { "--licht": p }, children: [
    /* @__PURE__ */ u.jsx(f5, { entity: l, name: o, sub: c, height: 72 }),
    m && Ca(l) && Fa(l) && /* @__PURE__ */ u.jsx(os, { entity: l, className: "light-card-kelvin" })
  ] });
}
const hn = {
  light: C1,
  switch: Zd,
  fan: md,
  cover: gl,
  media_player: ja,
  climate: Ze
}, h5 = {
  "clear-night": eo,
  cloudy: od,
  fog: sd,
  hail: Qr,
  lightning: S4,
  "lightning-rainy": S4,
  partlycloudy: on,
  pouring: N4,
  rainy: N4,
  snowy: Qr,
  "snowy-rainy": Qr,
  sunny: Yr,
  windy: Xr,
  "windy-variant": Xr
}, Ua = (l, o = !1) => l === "partlycloudy" && o ? cd : h5[l] ?? on, g5 = [
  [/ochtend|morgen|wakker/i, Hd],
  [/film|tv|kijk/i, pd],
  [/diner|eten/i, zi],
  [/slaap|slapen|nacht|bed/i, eo],
  [/muziek|feest/i, ja],
  [/tv/i, Ho],
  [/focus|werk|concentr/i, pl],
  [/ontspan|relax|bad/i, ml]
], v5 = (l) => {
  var o;
  return ((o = g5.find(([c]) => c.test(l))) == null ? void 0 : o[1]) ?? Ao;
}, A5 = [
  [/woon|living|zit/i, Mi],
  [/keuken|kitchen/i, Ei],
  [/slaap|bed/i, ai],
  [/bad|douche|bath|toilet/i, ml],
  [/tuin|garden|balkon|terras/i, lo],
  [/kantoor|werk|office|studeer/i, pl],
  [/hal|gang|entree|overloop/i, bi],
  [/garage|schuur/i, Ti]
], cs = [
  { id: "bank", label: "Bank", icon: Mi },
  { id: "stoel", label: "Stoel", icon: K3 },
  { id: "tv", label: "Tv", icon: Ho },
  { id: "keuken", label: "Keuken", icon: Ei },
  { id: "eten", label: "Eten", icon: zi },
  { id: "bed", label: "Bed", icon: ai },
  { id: "baby", label: "Baby", icon: q3 },
  { id: "bad", label: "Bad", icon: ml },
  { id: "toilet", label: "Toilet", icon: Vd },
  { id: "was", label: "Wasmachine", icon: _d },
  { id: "bureau", label: "Bureau", icon: pl },
  { id: "boek", label: "Boeken", icon: X3 },
  { id: "spel", label: "Spelletjes", icon: fd },
  { id: "sport", label: "Sport", icon: Y3 },
  { id: "deur", label: "Deur", icon: bi },
  { id: "trap", label: "Trap", icon: Ed },
  { id: "garage", label: "Garage", icon: Ti },
  { id: "auto", label: "Auto", icon: J3 },
  { id: "plant", label: "Plant", icon: lo },
  { id: "tuin", label: "Tuin", icon: kd },
  { id: "huis", label: "Huis", icon: Bi },
  { id: "vakjes", label: "Overig", icon: vl }
], il = [
  { id: "orange", label: "Oranje" },
  { id: "blue", label: "Blauw" },
  { id: "purple", label: "Paars" },
  { id: "teal", label: "Turquoise" },
  { id: "pink", label: "Roze" },
  { id: "green", label: "Groen" },
  { id: "indigo", label: "Indigo" },
  { id: "red", label: "Rood" },
  { id: "yellow", label: "Geel" }
], I4 = ["orange", "blue", "purple", "teal", "pink", "green", "indigo"], un = (l, o) => il.some((c) => c.id === (l == null ? void 0 : l.kleur)) ? l.kleur : I4[o % I4.length];
function Wa(l) {
  var c, m;
  const o = cs.find((p) => p.id === l.icoon);
  return o ? o.icon : (c = Sa.ruimteIconen) != null && c[l.id] ? Sa.ruimteIconen[l.id] : ((m = A5.find(([p]) => p.test(l.naam))) == null ? void 0 : m[1]) ?? vl;
}
function x5({ scene: l, size: o = "normal", tint: c = "indigo" }) {
  const { hass: m } = g0(), [p, f] = n.useState(!1), M = p ? ad : v5(s0(l));
  return n.useEffect(() => {
    if (!p) return;
    const A = setTimeout(() => f(!1), 1500);
    return () => clearTimeout(A);
  }, [p]), /* @__PURE__ */ u.jsxs(
    "button",
    {
      type: "button",
      className: `scene-btn scene-btn-${o} ${p ? "is-done" : ""}`,
      style: { "--tint": `var(--${c})` },
      onClick: () => {
        a5(m, l), f(!0);
      },
      children: [
        /* @__PURE__ */ u.jsx("span", { className: "scene-btn-icon", children: /* @__PURE__ */ u.jsx(M, { size: o === "compact" ? 18 : 24, weight: p ? "bold" : "fill" }) }),
        /* @__PURE__ */ u.jsx("span", { className: "scene-btn-name", children: s0(l) })
      ]
    }
  );
}
const We = 135, j1 = 270;
function S1(l, o, c, m) {
  const p = m * Math.PI / 180;
  return [l + c * Math.cos(p), o + c * Math.sin(p)];
}
function O4(l, o, c, m, p) {
  const [f, M] = S1(l, o, c, m), [A, y] = S1(l, o, c, p);
  return `M ${f} ${M} A ${c} ${c} 0 ${p - m > 180 ? 1 : 0} 1 ${A} ${y}`;
}
function Z5({
  value: l,
  current: o,
  min: c = 7,
  max: m = 30,
  step: p = 0.5,
  onChange: f,
  tone: M = "orange",
  size: A = 260,
  label: y,
  sublabel: V,
  disabled: T
}) {
  const N = n.useRef(null), { shown: P, dragging: C, setLive: z, commit: k } = Ra(l), b = 100, W = 84, u0 = (Math.min(m, Math.max(c, P)) - c) / (m - c), n0 = o != null ? (Math.min(m, Math.max(c, o)) - c) / (m - c) : null, [d0, v0] = S1(b, b, W, We + j1 * u0), A0 = (a0) => {
    const D = N.current.getBoundingClientRect();
    let K = Math.atan2(a0.clientY - (D.top + D.height / 2), a0.clientX - (D.left + D.width / 2)) * 180 / Math.PI;
    K < 90 && (K += 360);
    const Z = Math.min(1, Math.max(0, (K - We) / j1));
    return Math.round((c + Z * (m - c)) / p) * p;
  };
  return /* @__PURE__ */ u.jsxs("div", { className: `dial ${C ? "is-dragging" : ""}`, style: { width: A, height: A, "--tone": `var(--${M})` }, children: [
    /* @__PURE__ */ u.jsxs(
      "svg",
      {
        ref: N,
        viewBox: "0 0 200 200",
        role: "slider",
        "aria-label": y ?? "Gewenste temperatuur",
        "aria-valuemin": c,
        "aria-valuemax": m,
        "aria-valuenow": P,
        tabIndex: 0,
        onPointerDown: (a0) => {
          T || (a0.currentTarget.setPointerCapture(a0.pointerId), z(A0(a0)));
        },
        onPointerMove: (a0) => C && z(A0(a0)),
        onPointerUp: (a0) => {
          if (!C) return;
          const D = A0(a0);
          k(D), D !== l && (f == null || f(D));
        },
        onKeyDown: (a0) => {
          const D = { ArrowUp: p, ArrowRight: p, ArrowDown: -p, ArrowLeft: -p }[a0.key];
          if (!D) return;
          a0.preventDefault();
          const K = Math.min(m, Math.max(c, P + D));
          k(K), f == null || f(K);
        },
        children: [
          /* @__PURE__ */ u.jsx("path", { d: O4(b, b, W, We, We + j1), className: "dial-track" }),
          Array.from({ length: 55 }, (a0, D) => {
            const K = We + j1 * D / 54, [Z, _] = S1(b, b, 66, K), [Y, m0] = S1(b, b, D % 9 === 0 ? 58 : 62, K);
            return /* @__PURE__ */ u.jsx("line", { x1: Z, y1: _, x2: Y, y2: m0, className: "dial-tick" }, D);
          }),
          /* @__PURE__ */ u.jsx("path", { d: O4(b, b, W, We, We + Math.max(0.5, j1 * u0)), className: "dial-value" }),
          n0 != null && /* @__PURE__ */ u.jsx("circle", { cx: S1(b, b, W, We + j1 * n0)[0], cy: S1(b, b, W, We + j1 * n0)[1], r: "3", className: "dial-current" }),
          /* @__PURE__ */ u.jsx("circle", { cx: d0, cy: v0, r: "11", className: "dial-knob" })
        ]
      }
    ),
    /* @__PURE__ */ u.jsxs("div", { className: "dial-center", children: [
      V && /* @__PURE__ */ u.jsx("span", { className: "dial-sub", children: V }),
      /* @__PURE__ */ u.jsxs("span", { className: "dial-value-text", children: [
        ee(P),
        /* @__PURE__ */ u.jsx("span", { className: "dial-deg", children: "°" })
      ] }),
      o != null && /* @__PURE__ */ u.jsxs("span", { className: "dial-sub", children: [
        "Nu ",
        ee(o),
        "°"
      ] })
    ] })
  ] });
}
function us({ value: l, onChange: o, min: c = 7, max: m = 30, step: p = 0.5, format: f = (A) => A, compact: M = !1 }) {
  const { shown: A, commit: y } = Ra(l), V = (T) => {
    const N = Math.min(m, Math.max(c, Math.round((A + T) / p) * p));
    y(N), o == null || o(N);
  };
  return /* @__PURE__ */ u.jsxs("div", { className: `stepper ${M ? "is-compact" : ""}`, children: [
    /* @__PURE__ */ u.jsx("button", { type: "button", "aria-label": "Lager", onClick: () => V(-p), disabled: A <= c, children: /* @__PURE__ */ u.jsx(Yi, { size: M ? 16 : 20, weight: "bold" }) }),
    /* @__PURE__ */ u.jsx("span", { className: "stepper-value", children: f(A) }),
    /* @__PURE__ */ u.jsx("button", { type: "button", "aria-label": "Hoger", onClick: () => V(p), disabled: A >= m, children: /* @__PURE__ */ u.jsx(dt, { size: M ? 16 : 20, weight: "bold" }) })
  ] });
}
function y5({ options: l, value: o, onChange: c, label: m }) {
  const p = Math.max(0, l.findIndex((f) => f.value === o));
  return /* @__PURE__ */ u.jsxs("div", { className: "segmented", role: "radiogroup", "aria-label": m, style: { "--count": l.length, "--index": p }, children: [
    /* @__PURE__ */ u.jsx("span", { className: "segmented-indicator", "aria-hidden": !0 }),
    l.map(({ value: f, label: M, icon: A }) => /* @__PURE__ */ u.jsxs(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": f === o,
        className: f === o ? "is-active" : "",
        onClick: () => c == null ? void 0 : c(f),
        children: [
          A && /* @__PURE__ */ u.jsx(A, { size: 16, weight: f === o ? "fill" : "regular" }),
          M
        ]
      },
      f
    ))
  ] });
}
const w5 = { off: hl, heat: fl, auto: Yr, heat_cool: Yr, cool: Ze };
function ds({ entity: l, name: o }) {
  const { hass: c } = g0(), [m, p] = n.useState(!1), f = l.attributes, M = l.state === "off", A = M ? "gray" : l.state === "cool" ? "blue" : "orange", y = M ? "Uit" : ls[f.hvac_action] ?? P4[l.state], V = f.target_temp_step ?? 0.5;
  return /* @__PURE__ */ u.jsxs(w0, { className: `thermo-card ${m ? "is-open" : ""} ${f.hvac_action === "heating" ? "is-heating" : ""}`, style: { "--tone": `var(--${A})` }, children: [
    /* @__PURE__ */ u.jsxs(
      "div",
      {
        className: "thermo-card-head",
        role: "button",
        tabIndex: 0,
        "aria-expanded": m,
        onClick: () => p(!m),
        onKeyDown: (T) => (T.key === "Enter" || T.key === " ") && (T.preventDefault(), p(!m)),
        children: [
          /* @__PURE__ */ u.jsx("span", { className: "thermo-card-icon", children: /* @__PURE__ */ u.jsx(fl, { size: 22, weight: "fill" }) }),
          /* @__PURE__ */ u.jsxs("span", { className: "thermo-card-text", children: [
            /* @__PURE__ */ u.jsx("span", { className: "thermo-card-name", children: o ?? f.friendly_name }),
            /* @__PURE__ */ u.jsxs("span", { className: "thermo-card-status", children: [
              y,
              " · nu ",
              ee(f.current_temperature),
              "°"
            ] })
          ] }),
          !m && !M && /* @__PURE__ */ u.jsx("span", { onClick: (T) => T.stopPropagation(), children: /* @__PURE__ */ u.jsx(
            us,
            {
              compact: !0,
              value: f.temperature,
              min: f.min_temp,
              max: f.max_temp,
              step: V,
              format: (T) => `${ee(T)}°`,
              onChange: (T) => Na(c, l, T)
            }
          ) }),
          /* @__PURE__ */ u.jsx(ed, { size: 16, weight: "bold", className: "thermo-card-caret" })
        ]
      }
    ),
    m && /* @__PURE__ */ u.jsxs("div", { className: "thermo-card-body", children: [
      /* @__PURE__ */ u.jsx(
        Z5,
        {
          value: f.temperature,
          current: f.current_temperature,
          min: f.min_temp,
          max: f.max_temp,
          step: V,
          tone: A,
          size: 230,
          sublabel: y,
          disabled: M,
          onChange: (T) => Na(c, l, T)
        }
      ),
      /* @__PURE__ */ u.jsx(
        y5,
        {
          label: "Modus",
          value: l.state,
          onChange: (T) => t5(c, l, T),
          options: (f.hvac_modes ?? []).map((T) => ({ value: T, label: P4[T] ?? T, icon: w5[T] }))
        }
      )
    ] })
  ] });
}
function E5({ entity: l, name: o, size: c = 64, showLabel: m = !0, className: p = "" }) {
  const { hass: f } = g0(), M = l.als === "lamp" ? "light" : R0(l.entity_id), A = hn[M], y = ye(l);
  return /* @__PURE__ */ u.jsxs("div", { className: `round-toggle ${p}`, "data-domain": M, children: [
    /* @__PURE__ */ u.jsx(
      "button",
      {
        type: "button",
        className: `round-toggle-btn ${y ? "is-on" : ""}`,
        style: { width: c, height: c },
        "aria-pressed": y,
        "aria-label": o ?? s0(l),
        disabled: pt(l),
        onClick: () => vt(f, l),
        children: /* @__PURE__ */ u.jsx(A, { size: c * 0.42, weight: y ? "fill" : "regular" })
      }
    ),
    m && /* @__PURE__ */ u.jsx("span", { className: "round-toggle-label", children: o ?? s0(l) })
  ] });
}
function ms({ entity: l, name: o, icon: c, height: m = 64, className: p = "" }) {
  const { hass: f } = g0();
  return /* @__PURE__ */ u.jsx(
    sn,
    {
      className: `cover-bar ${p}`,
      style: { height: m },
      value: l.attributes.current_position ?? 0,
      label: s0(l),
      marker: l.attributes._echtePositie,
      onChange: (M) => qo(f, l, M),
      content: (M) => /* @__PURE__ */ u.jsxs("div", { className: "cover-bar-content", children: [
        c && /* @__PURE__ */ u.jsx(c, { size: 22, weight: "bold" }),
        /* @__PURE__ */ u.jsx("span", { className: "cover-bar-name", children: o ?? s0(l) }),
        /* @__PURE__ */ u.jsxs("span", { className: "cover-bar-value", children: [
          Math.round(M),
          "% open"
        ] })
      ] })
    }
  );
}
function Ce({ checked: l, onChange: o, label: c, disabled: m, tone: p = "green" }) {
  return /* @__PURE__ */ u.jsx(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": l,
      "aria-label": c,
      disabled: m,
      className: "switch",
      style: { "--tone": `var(--${p})` },
      onClick: (f) => {
        f.stopPropagation(), o == null || o(!l);
      },
      children: /* @__PURE__ */ u.jsx("span", { className: "switch-knob" })
    }
  );
}
function $e({ icon: l, label: o, onClick: c, children: m }) {
  return /* @__PURE__ */ u.jsx(w0, { as: "button", className: "glass-button", onClick: c, "aria-label": o, title: o, children: l ? /* @__PURE__ */ u.jsx(l, { size: 22, weight: "bold" }) : m });
}
function Hl() {
  const { narrow: l } = g0(), o = Bd();
  return l ? /* @__PURE__ */ u.jsx($e, { icon: yd, label: "Menu van Home Assistant", onClick: o }) : null;
}
function gn({ size: l = "s", className: o = "", style: c, children: m }) {
  return /* @__PURE__ */ u.jsx(w0, { className: `widget widget-${l} ${o}`, style: c, children: m });
}
function H5({ children: l }) {
  return /* @__PURE__ */ u.jsx("div", { className: "widget-grid-wrap", children: /* @__PURE__ */ u.jsx("div", { className: "widget-grid", children: l }) });
}
function M5({ entity: l, title: o = "Thuis" }) {
  const { hass: c } = g0(), m = l ?? Da(c);
  if (!m) return null;
  const p = Ua(m.state);
  return /* @__PURE__ */ u.jsxs(gn, { size: "s", className: "weather-widget", children: [
    /* @__PURE__ */ u.jsx("span", { className: "widget-title", children: o }),
    /* @__PURE__ */ u.jsxs("span", { className: "widget-big", children: [
      ee(m.attributes.temperature, 0),
      "°"
    ] }),
    /* @__PURE__ */ u.jsx(p, { size: 26, weight: "fill", className: "weather-widget-icon" }),
    /* @__PURE__ */ u.jsx("span", { className: "widget-small", children: Ba[m.state] }),
    /* @__PURE__ */ u.jsxs("span", { className: "widget-small", children: [
      "Vocht ",
      m.attributes.humidity,
      "%"
    ] })
  ] });
}
function V5({ entity: l, size: o = "s" }) {
  const { hass: c } = g0(), m = l ?? Da(c);
  if (!m) return null;
  const p = Ua(m.state);
  return /* @__PURE__ */ u.jsxs(gn, { size: o, className: "weather-tile", children: [
    /* @__PURE__ */ u.jsx(p, { size: 44, weight: "fill", className: "weather-tile-icon" }),
    /* @__PURE__ */ u.jsxs("span", { className: "widget-big", children: [
      ee(m.attributes.temperature, 0),
      "°"
    ] }),
    /* @__PURE__ */ u.jsx("span", { className: "widget-label", children: Ba[m.state] }),
    /* @__PURE__ */ u.jsxs("span", { className: "weather-tile-meta", children: [
      /* @__PURE__ */ u.jsx(F1, { size: 14, weight: "fill" }),
      " ",
      m.attributes.humidity,
      "%",
      /* @__PURE__ */ u.jsx(Xr, { size: 14, weight: "bold" }),
      " ",
      m.attributes.wind_speed,
      " km/u"
    ] })
  ] });
}
function ps({ value: l, size: o = 64, stroke: c = 7, tone: m = "blue", children: p }) {
  const f = (o - c) / 2, M = 2 * Math.PI * f, A = Math.min(1, Math.max(0, l));
  return /* @__PURE__ */ u.jsxs("div", { className: "ring", style: { width: o, height: o, "--tone": `var(--${m})` }, children: [
    /* @__PURE__ */ u.jsxs("svg", { viewBox: `0 0 ${o} ${o}`, children: [
      /* @__PURE__ */ u.jsx("circle", { cx: o / 2, cy: o / 2, r: f, strokeWidth: c, className: "ring-track" }),
      /* @__PURE__ */ u.jsx(
        "circle",
        {
          cx: o / 2,
          cy: o / 2,
          r: f,
          strokeWidth: c,
          className: "ring-value",
          strokeDasharray: M,
          strokeDashoffset: M * (1 - A)
        }
      )
    ] }),
    /* @__PURE__ */ u.jsx("div", { className: "ring-center", children: p })
  ] });
}
function k5({ entity: l, vandaag: o, max: c = 3e3, title: m }) {
  const p = parseFloat(l.state);
  return /* @__PURE__ */ u.jsxs(gn, { size: "s", className: "energy-widget", children: [
    m && /* @__PURE__ */ u.jsx("span", { className: "widget-title", children: m }),
    /* @__PURE__ */ u.jsx(ps, { value: p / c, size: 84, stroke: 9, tone: "green", children: /* @__PURE__ */ u.jsx(Qi, { size: 26, weight: "fill", color: "var(--green)" }) }),
    /* @__PURE__ */ u.jsxs("span", { className: "energy-widget-watt", children: [
      Math.round(p),
      " W"
    ] }),
    /* @__PURE__ */ u.jsx("span", { className: "widget-label", children: o ? `${ee(parseFloat(o.state))} kWh vandaag` : "nu" })
  ] });
}
function b5({ entity: l, name: o, className: c = "" }) {
  const { hass: m } = g0(), p = l.attributes, { shown: f, commit: M } = Ra(p.temperature), A = (y) => {
    const V = Math.min(p.max_temp, Math.max(p.min_temp, f + y));
    M(V), Na(m, l, V);
  };
  return /* @__PURE__ */ u.jsxs(gn, { size: "s", className: `thermo-ring-widget ${c}`, children: [
    /* @__PURE__ */ u.jsx("span", { className: "widget-title", children: o ?? s0(l) }),
    /* @__PURE__ */ u.jsx(ps, { value: (f - p.min_temp) / (p.max_temp - p.min_temp), size: 86, stroke: 8, tone: "orange", children: /* @__PURE__ */ u.jsxs("span", { className: "thermo-ring-widget-value", children: [
      ee(f),
      "°"
    ] }) }),
    /* @__PURE__ */ u.jsxs("div", { className: "thermo-ring-widget-steps", children: [
      /* @__PURE__ */ u.jsx("button", { "aria-label": "Lager", onClick: () => A(-(p.target_temp_step ?? 0.5)), children: /* @__PURE__ */ u.jsx(Yi, { size: 14, weight: "bold" }) }),
      /* @__PURE__ */ u.jsx("span", { children: ls[p.hvac_action] ?? "" }),
      /* @__PURE__ */ u.jsx("button", { "aria-label": "Hoger", onClick: () => A(p.target_temp_step ?? 0.5), children: /* @__PURE__ */ u.jsx(dt, { size: 14, weight: "bold" }) })
    ] })
  ] });
}
function _5({ entity: l, metVolgende: o = !0, className: c = "" }) {
  const { hass: m } = g0(), p = l.attributes;
  return /* @__PURE__ */ u.jsxs(w0, { className: `mini-player ${c}`, children: [
    /* @__PURE__ */ u.jsx("span", { className: "mini-player-art", "aria-hidden": !0 }),
    /* @__PURE__ */ u.jsxs("span", { className: "mini-player-text", children: [
      /* @__PURE__ */ u.jsx("span", { className: "mini-player-title", children: p.media_title ?? "Niets" }),
      /* @__PURE__ */ u.jsx("span", { className: "mini-player-sub", children: p.media_artist ?? s0(l) })
    ] }),
    /* @__PURE__ */ u.jsx("button", { className: "mini-player-btn", "aria-label": "Afspelen/pauzeren", onClick: () => Yo(m, l), children: l.state === "playing" ? /* @__PURE__ */ u.jsx(ao, { size: 22, weight: "fill" }) : /* @__PURE__ */ u.jsx(oo, { size: 22, weight: "fill" }) }),
    o && /* @__PURE__ */ u.jsx("button", { className: "mini-player-btn", "aria-label": "Volgende", onClick: () => Xo(m, l), children: /* @__PURE__ */ u.jsx(go, { size: 20, weight: "fill" }) })
  ] });
}
function L5({ entity: l, className: o = "" }) {
  const { hass: c } = g0(), m = l.attributes;
  return /* @__PURE__ */ u.jsxs(w0, { className: `media-widget ${o}`, children: [
    /* @__PURE__ */ u.jsx("span", { className: "media-widget-art", "aria-hidden": !0 }),
    /* @__PURE__ */ u.jsxs("div", { className: "media-widget-body", children: [
      /* @__PURE__ */ u.jsx("span", { className: "media-widget-source", children: s0(l) }),
      /* @__PURE__ */ u.jsx("span", { className: "media-widget-title", children: m.media_title ?? "Niets" }),
      /* @__PURE__ */ u.jsx("span", { className: "media-widget-artist", children: m.media_artist }),
      /* @__PURE__ */ u.jsxs("div", { className: "media-widget-ctrl", children: [
        /* @__PURE__ */ u.jsx("button", { "aria-label": "Vorige", onClick: () => n5(c, l), children: /* @__PURE__ */ u.jsx(wd, { size: 20, weight: "fill" }) }),
        /* @__PURE__ */ u.jsx("button", { "aria-label": "Afspelen/pauzeren", onClick: () => Yo(c, l), children: l.state === "playing" ? /* @__PURE__ */ u.jsx(ao, { size: 26, weight: "fill" }) : /* @__PURE__ */ u.jsx(oo, { size: 26, weight: "fill" }) }),
        /* @__PURE__ */ u.jsx("button", { "aria-label": "Volgende", onClick: () => Xo(c, l), children: /* @__PURE__ */ u.jsx(go, { size: 20, weight: "fill" }) })
      ] })
    ] })
  ] });
}
const j5 = { light: "orange", switch: "green", fan: "teal", cover: "indigo", climate: "red", media_player: "pink" };
function S5({ entity: l, name: o, open: c, onToggleOpen: m }) {
  const { hass: p } = g0(), [f, M] = n.useState(!1), A = c ?? f, y = m ?? (() => M(!f)), V = R0(l.entity_id), T = hn[V], N = l.attributes, P = o ?? s0(l), C = V === "light" && Fa(l) || V === "cover", z = V === "climate" ? `${ee(N.current_temperature)}° → ${ee(N.temperature)}°` : V === "cover" ? `${N.current_position ?? 0}% open` : V === "media_player" ? N.media_title ?? l.state : Jo(l);
  return /* @__PURE__ */ u.jsxs("div", { className: `entity-row ${A ? "is-open" : ""}`, children: [
    /* @__PURE__ */ u.jsxs("div", { className: "entity-row-main", onClick: C ? y : void 0, role: C ? "button" : void 0, children: [
      /* @__PURE__ */ u.jsx("span", { className: "entity-row-icon", style: { background: `var(--${j5[V] ?? "gray"})` }, children: T && /* @__PURE__ */ u.jsx(T, { size: 18, weight: "fill" }) }),
      /* @__PURE__ */ u.jsxs("span", { className: "entity-row-text", children: [
        /* @__PURE__ */ u.jsx("span", { className: "entity-row-name", children: P }),
        /* @__PURE__ */ u.jsx("span", { className: "entity-row-status", children: z })
      ] }),
      ["light", "switch", "fan"].includes(V) && /* @__PURE__ */ u.jsx(Ce, { checked: ye(l), label: P, disabled: pt(l), onChange: () => vt(p, l) }),
      V === "climate" && /* @__PURE__ */ u.jsx(
        us,
        {
          compact: !0,
          value: N.temperature,
          min: N.min_temp,
          max: N.max_temp,
          step: N.target_temp_step ?? 0.5,
          format: (k) => `${ee(k)}°`,
          onChange: (k) => Na(p, l, k)
        }
      )
    ] }),
    A && V === "light" && /* @__PURE__ */ u.jsxs("div", { className: "entity-row-extra", children: [
      /* @__PURE__ */ u.jsx(sn, { className: "entity-row-slider", value: ns(l), label: "Helderheid", live: !0, onChange: (k) => Go(p, l, k) }),
      Ca(l) && /* @__PURE__ */ u.jsx(os, { entity: l })
    ] }),
    A && V === "cover" && /* @__PURE__ */ u.jsx("div", { className: "entity-row-extra", children: /* @__PURE__ */ u.jsx(sn, { className: "entity-row-slider", value: N.current_position ?? 0, label: "Positie", marker: N._echtePositie, onChange: (k) => qo(p, l, k) }) })
  ] });
}
function dn({ icon: l, value: o, label: c, tone: m = "orange" }) {
  return /* @__PURE__ */ u.jsxs(w0, { className: "stat-card", style: { "--tone": `var(--${m})` }, children: [
    l && /* @__PURE__ */ u.jsx(l, { size: 22, weight: "fill", className: "stat-card-icon" }),
    /* @__PURE__ */ u.jsx("span", { className: "stat-card-value", children: o }),
    /* @__PURE__ */ u.jsx("span", { className: "stat-card-label", children: c })
  ] });
}
function fs(l = 3e4) {
  const [o, c] = n.useState(/* @__PURE__ */ new Date());
  return n.useEffect(() => {
    const m = setInterval(() => c(/* @__PURE__ */ new Date()), l);
    return () => clearInterval(m);
  }, [l]), o;
}
function N5(l) {
  const o = l.getHours();
  return o < 6 ? "Goedenacht" : o < 12 ? "Goedemorgen" : o < 18 ? "Goedemiddag" : "Goedenavond";
}
const F5 = (l, o = { weekday: "long", day: "numeric", month: "long" }) => l.toLocaleDateString("nl-NL", o), C5 = (l) => l.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
function z5() {
  var p;
  const { hass: l } = g0(), o = fs(1e4), c = Da(l), m = c && Ua(c.state);
  return /* @__PURE__ */ u.jsxs("header", { className: "big-clock", children: [
    /* @__PURE__ */ u.jsx("span", { className: "big-clock-date", children: F5(o) }),
    /* @__PURE__ */ u.jsx("span", { className: "big-clock-time", children: C5(o) }),
    c && /* @__PURE__ */ u.jsxs("span", { className: "big-clock-weather", children: [
      /* @__PURE__ */ u.jsx(m, { size: 18, weight: "fill" }),
      " ",
      ee(c.attributes.temperature, 0),
      "° ",
      (p = Ba[c.state]) == null ? void 0 : p.toLowerCase()
    ] })
  ] });
}
function $5({ metTekst: l = !0 }) {
  const { hass: o } = g0(), c = c5(o), m = c.filter((p) => p.state === "home");
  return /* @__PURE__ */ u.jsxs("div", { className: "presence", children: [
    /* @__PURE__ */ u.jsx("div", { className: "presence-avatars", children: c.map((p) => /* @__PURE__ */ u.jsx("span", { className: `presence-avatar ${p.state === "home" ? "is-home" : ""}`, title: s0(p), children: d5(p) }, p.entity_id)) }),
    l && /* @__PURE__ */ u.jsx("p", { className: "presence-text", children: m.length ? `${m.map((p) => s0(p).split(" ")[0]).join(" en ")} ${m.length === 1 ? "is" : "zijn"} thuis` : "Niemand thuis" })
  ] });
}
function R5({ title: l = "Kamers" }) {
  var p;
  const { hass: o } = g0(), c = (p = is(o)) == null ? void 0 : p.entity_id, m = Qe(o).filter((f) => f.temperatuur && f.temperatuur.entity_id !== c);
  return /* @__PURE__ */ u.jsxs(gn, { size: "l", className: "room-temps", children: [
    /* @__PURE__ */ u.jsx("span", { className: "widget-title", children: l }),
    m.map((f) => {
      const M = parseFloat(f.temperatuur.state);
      return /* @__PURE__ */ u.jsxs("div", { className: "room-temps-row", children: [
        /* @__PURE__ */ u.jsx("span", { className: "room-temps-name", children: f.naam }),
        /* @__PURE__ */ u.jsx("span", { className: "room-temps-bar", children: /* @__PURE__ */ u.jsx("span", { style: { width: `${Math.min(100, Math.max(5, (M - 15) / 10 * 100))}%` } }) }),
        /* @__PURE__ */ u.jsxs("span", { className: "room-temps-temp", children: [
          ee(M),
          "°"
        ] }),
        /* @__PURE__ */ u.jsx("span", { className: "room-temps-hum", children: f.vochtigheid ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsx(F1, { size: 11, weight: "fill" }),
          Pa(f.vochtigheid)
        ] }) : "" })
      ] }, f.id);
    }),
    /* @__PURE__ */ u.jsxs("span", { className: "widget-small room-temps-foot", children: [
      _e(o, "light").filter(ye).length,
      " lampen aan"
    ] })
  ] });
}
function T5() {
  const { hass: l } = g0(), o = [..._e(l, "light"), ..._e(l, "switch"), ..._e(l, "fan")].filter(ye);
  return o.length ? /* @__PURE__ */ u.jsx("div", { className: "active-devices", children: o.map((c) => {
    const m = hn[R0(c.entity_id)];
    return /* @__PURE__ */ u.jsxs("button", { className: "active-devices-pill", onClick: () => vt(l, c), "aria-label": `${s0(c)} uitzetten`, children: [
      /* @__PURE__ */ u.jsx(m, { size: 16, weight: "fill" }),
      " ",
      s0(c),
      " ",
      /* @__PURE__ */ u.jsx(Ld, { size: 14, weight: "bold", className: "active-devices-x" })
    ] }, c.entity_id);
  }) }) : null;
}
const Ke = (...l) => (o) => l.includes(R0(o.entity_id)), P5 = (l) => !isNaN(parseFloat(l.state)), I5 = (l) => (o) => R0(o.entity_id) === "sensor" && o.attributes.device_class === l, Ka = {
  weer: {
    naam: "Weer",
    uitleg: "Temperatuur en weertype",
    icon: on,
    tint: "blue",
    past: Ke("weather"),
    titel: !0,
    widget: !0,
    toon: ({ entity: l, titel: o }) => /* @__PURE__ */ u.jsx(M5, { entity: l, title: o || s0(l) })
  },
  weerBreed: {
    naam: "Weer (breed)",
    uitleg: "Met luchtvochtigheid en wind",
    icon: on,
    tint: "indigo",
    past: Ke("weather"),
    widget: !0,
    toon: ({ entity: l }) => /* @__PURE__ */ u.jsx(V5, { entity: l, size: "m" })
  },
  meetwaarde: {
    naam: "Meetwaarde",
    uitleg: "Eén getal van een sensor, bijv. CO₂",
    icon: F4,
    tint: "teal",
    past: (l) => R0(l.entity_id) === "sensor" && P5(l),
    titel: !0,
    widget: !0,
    toon: ({ entity: l, titel: o }) => /* @__PURE__ */ u.jsx(
      dn,
      {
        icon: F4,
        tone: "teal",
        value: `${ee(parseFloat(l.state))}${l.attributes.unit_of_measurement ? ` ${l.attributes.unit_of_measurement}` : ""}`,
        label: o || s0(l)
      }
    )
  },
  stroom: {
    naam: "Stroomverbruik",
    uitleg: "Vermogen nu, als ring",
    icon: Qi,
    tint: "green",
    past: I5("power"),
    titel: !0,
    widget: !0,
    toon: ({ entity: l, titel: o }) => /* @__PURE__ */ u.jsx(k5, { entity: l, title: o || void 0 })
  },
  thermostaatRing: {
    naam: "Thermostaat (klein)",
    uitleg: "Ring met − en +",
    icon: Ze,
    tint: "orange",
    past: Ke("climate"),
    titel: !0,
    widget: !0,
    toon: ({ entity: l, titel: o }) => /* @__PURE__ */ u.jsx(b5, { entity: l, name: o || s0(l) })
  },
  thermostaat: {
    naam: "Thermostaat",
    uitleg: "Grote kaart met modus",
    icon: Ze,
    tint: "red",
    past: Ke("climate"),
    titel: !0,
    toon: ({ entity: l, titel: o }) => /* @__PURE__ */ u.jsx(ds, { entity: l, name: o || s0(l) })
  },
  muziek: {
    naam: "Mediaspeler",
    uitleg: "Wat er speelt, met afspelen",
    icon: ja,
    tint: "pink",
    past: Ke("media_player"),
    toon: ({ entity: l }) => /* @__PURE__ */ u.jsx(_5, { entity: l })
  },
  muziekGroot: {
    naam: "Mediaspeler (groot)",
    uitleg: "Met hoes, vorige en volgende",
    icon: ja,
    tint: "purple",
    past: Ke("media_player"),
    toon: ({ entity: l }) => /* @__PURE__ */ u.jsx(L5, { entity: l })
  },
  lamp: {
    naam: "Lamp",
    uitleg: "Dimbalk en warm/koel wit",
    icon: C1,
    tint: "yellow",
    past: Ke("light"),
    titel: !0,
    toon: ({ entity: l, titel: o }) => /* @__PURE__ */ u.jsx(ss, { entity: l, name: o || s0(l) })
  },
  gordijn: {
    naam: "Gordijn of rolluik",
    uitleg: "Schuif om te openen of te sluiten",
    icon: gl,
    tint: "teal",
    past: Ke("cover"),
    titel: !0,
    toon: ({ entity: l, titel: o }) => /* @__PURE__ */ u.jsx(ms, { entity: l, name: o || s0(l) })
  },
  regel: {
    naam: "Regel met schakelaar",
    uitleg: "Voor elk apparaat, zoals in Instellingen",
    icon: Md,
    tint: "green",
    past: Ke("light", "switch", "fan", "cover", "climate", "media_player", "input_boolean"),
    titel: !0,
    toon: ({ entity: l, titel: o }) => /* @__PURE__ */ u.jsx(w0, { className: "entity-rows", children: /* @__PURE__ */ u.jsx(S5, { entity: l, name: o || s0(l) }) })
  },
  klok: {
    naam: "Klok",
    uitleg: "Grote klok met datum en weer",
    icon: id,
    tint: "gray",
    toon: () => /* @__PURE__ */ u.jsx(w0, { className: "onderdeel-los", children: /* @__PURE__ */ u.jsx(z5, {}) })
  },
  thuis: {
    naam: "Wie is er thuis",
    uitleg: "De personen uit Home Assistant",
    icon: No,
    tint: "orange",
    toon: () => /* @__PURE__ */ u.jsx(w0, { className: "onderdeel-los", children: /* @__PURE__ */ u.jsx($5, {}) })
  },
  kamers: {
    naam: "Temperatuur per kamer",
    uitleg: "Alle ruimtes onder elkaar",
    icon: nd,
    tint: "indigo",
    titel: !0,
    widget: !0,
    toon: ({ titel: l }) => /* @__PURE__ */ u.jsx(R5, { title: l || "Kamers" })
  },
  aan: {
    naam: "Wat staat er aan",
    uitleg: "Tik om uit te zetten; leeg als alles uit is",
    icon: hl,
    tint: "yellow",
    toon: () => /* @__PURE__ */ u.jsx(T5, {})
  }
};
function D4(l, o) {
  var c;
  return o.past ? ((c = Object.values(l.states).find(o.past)) == null ? void 0 : c.entity_id) ?? null : null;
}
function O5(l, o) {
  const c = [];
  for (const m of o) {
    const p = Ka[m.type];
    if (!p) continue;
    const f = m.entity ? l.states[m.entity] : void 0;
    if (p.past && !f) continue;
    const M = p.toon({ entity: f, titel: m.titel, hass: l });
    if (!M) continue;
    const A = c[c.length - 1];
    p.widget && (A != null && A.widgets) ? A.items.push({ id: m.id, inhoud: M }) : c.push({ widgets: !!p.widget, items: [{ id: m.id, inhoud: M }] });
  }
  return c;
}
const Ml = "(prefers-color-scheme: dark)", D5 = { donker: [5, 5, 7], licht: [242, 242, 247] }, B5 = { donker: [5, 5, 7], licht: [238, 240, 246] }, U5 = { donker: 0.12, licht: 0.16 };
let ol = null, hs = !0, mn = !1, ln = null;
const W5 = (l) => {
  const o = /^#?([0-9a-f]{6})$/i.exec(l.trim());
  if (!o) return null;
  const c = parseInt(o[1], 16);
  return [c >> 16 & 255, c >> 8 & 255, c & 255];
}, K5 = (l, o, c) => l.map((m, p) => Math.round(m * c + o[p] * (1 - c))), B4 = ([l, o, c]) => `rgb(${l}, ${o}, ${c})`;
function pn() {
  var m;
  if (!mn) return;
  const l = matchMedia(Ml).matches ? "donker" : "licht", o = hs && ol ? K5(ol, D5[l], U5[l]) : B5[l], c = document.documentElement;
  c.style.transition = "background-color 0.7s ease", c.style.backgroundColor = B4(o), (m = document.querySelector('meta[name="theme-color"]')) == null || m.setAttribute("content", B4(o));
}
function Q5() {
  var c, m;
  if (mn) return;
  const l = document.documentElement, o = document.querySelector('meta[name="theme-color"]');
  ln = {
    achtergrond: l.style.backgroundColor,
    overgang: l.style.transition,
    thema: o == null ? void 0 : o.getAttribute("content")
  }, mn = !0, (m = (c = matchMedia(Ml)).addEventListener) == null || m.call(c, "change", pn), pn();
}
function gs() {
  var c, m;
  if (!mn) return;
  mn = !1, (m = (c = matchMedia(Ml)).removeEventListener) == null || m.call(c, "change", pn);
  const l = document.documentElement;
  l.style.backgroundColor = ln.achtergrond, l.style.transition = ln.overgang;
  const o = document.querySelector('meta[name="theme-color"]');
  o && ln.thema != null && o.setAttribute("content", ln.thema);
}
function G5(l) {
  ol = l ? W5(l) : null, pn();
}
function q5(l) {
  hs = l, pn();
}
const U4 = ["orange", "blue", "purple", "teal", "pink", "green", "indigo"], qr = 4, Y5 = /^(kantoor|toilet|washok|balkon|terras|atelier|portaal|souterrain|zolderkamertje)$/i, X5 = (l) => l.id === "overig" ? "Overige apparaten" : `In ${Y5.test(l.naam) ? "het" : "de"} ${l.naam.toLowerCase()}`;
function W4() {
  var K;
  const { hass: l } = g0(), o = gt(), c = ((K = l.user) == null ? void 0 : K.is_admin) === !0, m = fs(), p = Qe(l).filter((Z) => Z.vast || Z.apparaten.length || Z.klimaat), [f, M] = n.useState(0), A = n.useRef(null), y = p[Math.min(f, p.length - 1)], V = Da(l), T = V && Ua(V.state), N = v1().waarden.carrousel, P = n.useRef(), C = (Z) => {
    const _ = Z.children[0];
    return _ && Z.clientWidth < _.offsetWidth * 1.6;
  }, z = (Z, _) => {
    const Y = parseFloat(getComputedStyle(Z).paddingLeft) || 0, m0 = Z.scrollWidth - Z.clientWidth;
    return Math.max(0, Math.min(Z.children[_].offsetLeft - Y, m0));
  }, k = (Z) => {
    let _ = 0, Y = 1 / 0;
    return [...Z.children].forEach((m0, T0) => {
      const D0 = Math.abs(z(Z, T0) - Z.scrollLeft);
      D0 < Y && (Y = D0, _ = T0);
    }), _;
  }, b = (Z) => {
    M(Z);
    const _ = A.current;
    _ != null && _.children[Z] && _.scrollTo({ left: z(_, Z), behavior: "smooth" });
  }, W = (Z) => {
    const _ = Z.currentTarget;
    C(_) && (M(k(_)), clearTimeout(P.current), P.current = setTimeout(() => {
      const Y = k(_);
      M(Y), Math.abs(z(_, Y) - _.scrollLeft) > 2 && _.scrollTo({ left: z(_, Y), behavior: "smooth" });
    }, 140));
  };
  n.useEffect(() => () => clearTimeout(P.current), []);
  const u0 = /* @__PURE__ */ u.jsxs("header", { className: "home-hero", children: [
    /* @__PURE__ */ u.jsxs("h1", { children: [
      N5(m),
      ",",
      /* @__PURE__ */ u.jsx("br", {}),
      /* @__PURE__ */ u.jsx("span", { children: p5(l) })
    ] }),
    V && /* @__PURE__ */ u.jsxs("p", { children: [
      /* @__PURE__ */ u.jsx(T, { size: 20, weight: "fill" }),
      " ",
      ee(V.attributes.temperature, 0),
      "° · ",
      Ba[V.state]
    ] })
  ] }), n0 = y ? m5(l, y.id) : [], d0 = y && {
    thermostaat: () => y.klimaat && /* @__PURE__ */ u.jsx(ds, { entity: y.klimaat, name: "Thermostaat" }),
    apparaten: () => y.apparaten.map(
      (Z) => es(Z) ? (
        // Lamp: dimbalk, en als hij aan is ook warm ↔ koel wit (zoals de tegels in het HA-dashboard).
        /* @__PURE__ */ u.jsx(ss, { entity: Z, name: ut(Z, y.naam) }, Z.entity_id)
      ) : /* @__PURE__ */ u.jsxs(w0, { className: "home-row", children: [
        /* @__PURE__ */ u.jsx("span", { children: ut(Z, y.naam) }),
        /* @__PURE__ */ u.jsx(Ce, { checked: ye(Z), label: ut(Z, y.naam), onChange: () => vt(l, Z) })
      ] }, Z.entity_id)
    ),
    gordijnen: () => y.gordijnen.map((Z) => /* @__PURE__ */ u.jsx(ms, { entity: Z, name: ut(Z, y.naam) }, Z.entity_id)),
    scenes: () => n0.length > 0 && /* @__PURE__ */ u.jsxs("div", { className: "home-block", children: [
      /* @__PURE__ */ u.jsx("h3", { className: "home-subtitle", children: "Scènes" }),
      /* @__PURE__ */ u.jsx("div", { className: "home-scenes", children: n0.map((Z, _) => /* @__PURE__ */ u.jsx(x5, { scene: Z, size: "compact", tint: U4[(_ + 2) % U4.length] }, Z.entity_id)) })
    ] }),
    // Extra onderdelen (Instellingen › ruimte › Onderdeel toevoegen). Widgets na elkaar gaan in één raster.
    onderdelen: () => O5(l, y.onderdelen ?? []).map(
      (Z) => Z.widgets ? /* @__PURE__ */ u.jsx(H5, { children: Z.items.map(({ id: _, inhoud: Y }) => /* @__PURE__ */ u.jsx(n.Fragment, { children: Y }, _)) }, Z.items[0].id) : /* @__PURE__ */ u.jsx(n.Fragment, { children: Z.items[0].inhoud }, Z.items[0].id)
    )
  }, v0 = Math.min(f, p.length - 1), A0 = v0 >= 0 ? `var(--${un(p[v0], v0)})` : "var(--blue)", a0 = y ? N.blokken.filter((Z) => !N.verborgenBlokken.includes(Z)).map((Z) => {
    var _;
    return { blok: Z, inhoud: (_ = d0[Z]) == null ? void 0 : _.call(d0) };
  }).filter(({ inhoud: Z }) => Array.isArray(Z) ? Z.length > 0 : !!Z) : [], D = n.useRef(null);
  return n.useEffect(() => {
    D.current && G5(getComputedStyle(D.current).getPropertyValue("--sfeer").trim());
  }, [A0]), // --sfeer: kleur van de gekozen kamer, voor de achtergrond én de glazen onderdelen.
  /* @__PURE__ */ u.jsxs("div", { className: "home-wrap", ref: D, style: { "--sfeer": A0 }, children: [
    /* @__PURE__ */ u.jsx("div", { className: "home-sfeer", "aria-hidden": !0 }),
    /* @__PURE__ */ u.jsxs(
      K0,
      {
        title: "Woning",
        hero: u0,
        leading: c && /* @__PURE__ */ u.jsx(Hl, {}),
        trailing: c && /* @__PURE__ */ u.jsx($e, { icon: gd, label: "Instellingen", onClick: () => o("/instellingen") }),
        className: "home",
        children: [
          /* @__PURE__ */ u.jsx(
            "div",
            {
              className: "home-rail",
              ref: A,
              onScroll: W,
              children: p.map((Z, _) => {
                var C0;
                const Y = Wa(Z), m0 = N.temperatuur && !N.zonderTemperatuur.includes(Z.id) && Z.temperatuur, T0 = N.vochtigheid && !N.zonderVochtigheid.includes(Z.id) && Z.vochtigheid, D0 = ((C0 = Z.klimaat) == null ? void 0 : C0.attributes.hvac_action) === "heating";
                return /* @__PURE__ */ u.jsxs(
                  w0,
                  {
                    className: `home-card ${Z.aan ? "has-on" : ""} ${_ === f ? "is-active" : ""}`,
                    "aria-current": _ === f ? "true" : void 0,
                    style: { "--tint": `var(--${un(Z, _)})` },
                    onClick: () => b(_),
                    children: [
                      /* @__PURE__ */ u.jsxs("div", { className: "home-card-top", children: [
                        /* @__PURE__ */ u.jsx("span", { className: "home-card-icon", children: /* @__PURE__ */ u.jsx(Y, { size: 26, weight: "fill" }) }),
                        m0 && /* @__PURE__ */ u.jsxs("span", { className: "home-card-temp", children: [
                          D0 && /* @__PURE__ */ u.jsx(fl, { size: 18, weight: "fill", className: "home-flame", "aria-label": "Verwarmt" }),
                          cn(Z.temperatuur)
                        ] })
                      ] }),
                      /* @__PURE__ */ u.jsx("h2", { children: Z.naam }),
                      /* @__PURE__ */ u.jsxs("p", { children: [
                        Z.apparaten.length ? Z.aan ? `${Z.aan} van ${Z.apparaten.length} aan` : "Alles uit" : "Geen apparaten",
                        T0 && ` · ${Pa(Z.vochtigheid)} vocht`
                      ] }),
                      /* @__PURE__ */ u.jsx("div", { className: "home-card-toggles", children: Z.apparaten.slice(0, qr).map((y0) => /* @__PURE__ */ u.jsx(E5, { entity: y0, name: ut(y0, Z.naam), size: 50 }, y0.entity_id)) }),
                      Z.apparaten.length > qr && /* @__PURE__ */ u.jsxs("span", { className: "home-more", children: [
                        "+",
                        Z.apparaten.length - qr,
                        " meer hieronder"
                      ] })
                    ]
                  },
                  Z.id
                );
              })
            }
          ),
          /* @__PURE__ */ u.jsx("div", { className: "home-dots", role: "tablist", "aria-label": "Ruimtes", children: p.map((Z, _) => /* @__PURE__ */ u.jsx("button", { role: "tab", "aria-selected": _ === f, "aria-label": Z.naam, onClick: () => b(_) }, Z.id)) }),
          y && /* @__PURE__ */ u.jsx(o0, { title: X5(y), children: /* @__PURE__ */ u.jsx("div", { className: "home-list", children: a0.length ? a0.map(({ blok: Z, inhoud: _ }) => /* @__PURE__ */ u.jsx(n.Fragment, { children: _ }, Z)) : /* @__PURE__ */ u.jsx("p", { className: "home-leeg", children: "Er staat nog niets in deze ruimte." }) }) })
        ]
      }
    )
  ] });
}
function J5({ ruimte: l, onClick: o }) {
  const c = Wa(l), m = [
    l.apparaten.length ? l.aan ? `${l.aan} aan` : "Alles uit" : null,
    cn(l.temperatuur)
  ].filter(Boolean);
  return /* @__PURE__ */ u.jsxs(w0, { as: "button", className: `room-card ${l.aan ? "has-on" : ""}`, onClick: o, children: [
    /* @__PURE__ */ u.jsxs("span", { className: "room-card-top", children: [
      /* @__PURE__ */ u.jsx("span", { className: "room-card-icon", children: /* @__PURE__ */ u.jsx(c, { size: 24, weight: "fill" }) }),
      /* @__PURE__ */ u.jsx(ft, { size: 16, weight: "bold", className: "room-card-chevron" })
    ] }),
    /* @__PURE__ */ u.jsx("span", { className: "room-card-name", children: l.naam }),
    /* @__PURE__ */ u.jsx("span", { className: "room-card-details", children: m.join(" · ") })
  ] });
}
function em() {
  const { hass: l } = g0(), o = gt(), c = Qe(l), m = c.reduce((p, f) => p + f.aan, 0);
  return /* @__PURE__ */ u.jsx(
    K0,
    {
      title: "Ruimtes",
      subtitle: `${c.length} ruimtes · ${m ? `${m} apparaten aan` : "alles uit"}`,
      leading: /* @__PURE__ */ u.jsx(Hl, {}),
      children: /* @__PURE__ */ u.jsx("div", { className: "grid-2", children: c.map((p) => /* @__PURE__ */ u.jsx(J5, { ruimte: p, onClick: () => o(`/ruimtes/${p.id}`) }, p.id)) })
    }
  );
}
function tm({ entity: l, name: o }) {
  const { hass: c } = g0(), m = R0(l.entity_id), p = hn[m], f = ye(l);
  return /* @__PURE__ */ u.jsxs(
    w0,
    {
      as: "button",
      className: `tile ${f ? "is-on" : ""}`,
      "data-domain": m,
      disabled: pt(l),
      "aria-pressed": f,
      onClick: () => vt(c, l),
      children: [
        /* @__PURE__ */ u.jsx("span", { className: "tile-icon", children: /* @__PURE__ */ u.jsx(p, { size: 22, weight: f ? "fill" : "regular" }) }),
        /* @__PURE__ */ u.jsxs("span", { className: "tile-text", children: [
          /* @__PURE__ */ u.jsx("span", { className: "tile-name", children: o ?? s0(l) }),
          /* @__PURE__ */ u.jsx("span", { className: "tile-state", children: Jo(l) })
        ] })
      ]
    }
  );
}
function nm({ areaId: l }) {
  const { hass: o } = g0(), c = Qe(o).find((f) => f.id === l), m = g1("/ruimtes"), p = /* @__PURE__ */ u.jsx($e, { icon: z1, label: "Terug", onClick: m });
  return c ? /* @__PURE__ */ u.jsxs(
    K0,
    {
      title: c.naam,
      subtitle: c.aan ? `${c.aan} aan` : "Alles uit",
      leading: p,
      trailing: c.aan > 0 && /* @__PURE__ */ u.jsx($e, { icon: hl, label: "Alles uit", onClick: () => Jd(o, c.apparaten) }),
      children: [
        (c.temperatuur || c.vochtigheid) && /* @__PURE__ */ u.jsxs("div", { className: "grid-2", children: [
          c.temperatuur && /* @__PURE__ */ u.jsx(dn, { icon: Ze, value: cn(c.temperatuur), label: "Temperatuur" }),
          c.vochtigheid && /* @__PURE__ */ u.jsx(dn, { icon: F1, tone: "blue", value: Pa(c.vochtigheid), label: "Luchtvochtigheid" })
        ] }),
        c.apparaten.length > 0 && /* @__PURE__ */ u.jsx(o0, { title: "Apparaten", children: /* @__PURE__ */ u.jsx("div", { className: "grid-2", children: c.apparaten.map((f) => /* @__PURE__ */ u.jsx(tm, { entity: f, name: ut(f, c.naam) }, f.entity_id)) }) })
      ]
    }
  ) : /* @__PURE__ */ u.jsx(K0, { title: "Niet gevonden", leading: p, children: /* @__PURE__ */ u.jsx("p", { children: "Deze ruimte bestaat niet (meer)." }) });
}
function am() {
  const { hass: l } = g0(), o = is(l), c = Qe(l).filter((f) => {
    var M;
    return ((M = f.temperatuur) == null ? void 0 : M.entity_id) !== (o == null ? void 0 : o.entity_id);
  }), m = c.filter((f) => f.temperatuur), p = c.filter((f) => f.vochtigheid);
  return /* @__PURE__ */ u.jsxs(
    K0,
    {
      title: "Klimaat",
      subtitle: o ? `Buiten ${cn(o)}` : void 0,
      leading: /* @__PURE__ */ u.jsx(Hl, {}),
      children: [
        m.length > 0 && /* @__PURE__ */ u.jsx(o0, { title: "Temperatuur", children: /* @__PURE__ */ u.jsx("div", { className: "grid-2", children: m.map((f) => /* @__PURE__ */ u.jsx(dn, { icon: Ze, value: cn(f.temperatuur), label: f.naam }, f.id)) }) }),
        p.length > 0 && /* @__PURE__ */ u.jsx(o0, { title: "Luchtvochtigheid", children: /* @__PURE__ */ u.jsx("div", { className: "grid-2", children: p.map((f) => /* @__PURE__ */ u.jsx(dn, { icon: F1, tone: "blue", value: Pa(f.vochtigheid), label: f.naam }, f.id)) }) })
      ]
    }
  );
}
function me({ rows: l }) {
  return /* @__PURE__ */ u.jsx(w0, { className: "list-group", children: l.map(({ icon: o, tone: c = "blue", label: m, value: p, onClick: f }) => {
    const M = f ? "button" : "div";
    return /* @__PURE__ */ u.jsxs(M, { className: "list-row", onClick: f, children: [
      o && /* @__PURE__ */ u.jsx("span", { className: "list-row-icon", style: { background: `var(--${c})` }, children: /* @__PURE__ */ u.jsx(o, { size: 18, weight: "fill" }) }),
      /* @__PURE__ */ u.jsx("span", { className: "list-row-label", children: m }),
      p && /* @__PURE__ */ u.jsx("span", { className: "list-row-value", children: p }),
      f && /* @__PURE__ */ u.jsx(ft, { size: 14, weight: "bold", className: "list-row-chevron" })
    ] }, m);
  }) });
}
function za({ items: l, renderRow: o, onReorder: c, onSelect: m }) {
  const p = n.useRef(null), [f, M] = n.useState(null), A = f ? Math.max(0, Math.min(l.length - 1, f.index + Math.round(f.dy / f.hoogte))) : -1, y = (C, z) => {
    if (C === z) return;
    const k = l.map((W) => W.id), [b] = k.splice(C, 1);
    k.splice(z, 0, b), c(k);
  }, V = (C, z) => {
    C.preventDefault(), C.currentTarget.setPointerCapture(C.pointerId);
    const k = p.current.children[z];
    M({ index: z, dy: 0, startY: C.clientY, hoogte: k.offsetHeight });
  }, T = (C) => f && M({ ...f, dy: C.clientY - f.startY }), N = () => {
    f && (y(f.index, A), M(null));
  }, P = (C) => f ? C === f.index ? f.dy : f.index < C && C <= A ? -f.hoogte : A <= C && C < f.index ? f.hoogte : 0 : 0;
  return /* @__PURE__ */ u.jsx(w0, { className: `list-group sortable ${f ? "is-sorting" : ""}`, children: /* @__PURE__ */ u.jsx("div", { ref: p, role: "list", children: l.map((C, z) => /* @__PURE__ */ u.jsxs(
    "div",
    {
      role: "listitem",
      className: `list-row sortable-row ${(f == null ? void 0 : f.index) === z ? "is-dragging" : ""}`,
      style: { transform: `translateY(${P(z)}px)` },
      children: [
        m ? /* @__PURE__ */ u.jsx("button", { type: "button", className: "sortable-main", onClick: () => m(C), children: o(C) }) : /* @__PURE__ */ u.jsx("div", { className: "sortable-main", children: o(C) }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            className: "sortable-handle",
            "aria-label": `${C.label} verplaatsen`,
            onPointerDown: (k) => V(k, z),
            onPointerMove: T,
            onPointerUp: N,
            onPointerCancel: () => M(null),
            onKeyDown: (k) => {
              if (k.key === "ArrowUp" && z > 0) y(z, z - 1);
              else if (k.key === "ArrowDown" && z < l.length - 1) y(z, z + 1);
              else return;
              k.preventDefault();
            },
            children: /* @__PURE__ */ u.jsx(ud, { size: 22, weight: "bold" })
          }
        )
      ]
    },
    C.id
  )) }) });
}
function N1({ value: l, options: o, onChange: c, label: m }) {
  return /* @__PURE__ */ u.jsxs("span", { className: "select", children: [
    /* @__PURE__ */ u.jsx(
      "select",
      {
        "aria-label": m,
        value: l ?? "",
        onChange: (p) => c(p.target.value === "" ? null : p.target.value),
        children: o.map((p) => /* @__PURE__ */ u.jsx("option", { value: p.value ?? "", children: p.label }, p.value ?? ""))
      }
    ),
    /* @__PURE__ */ u.jsx(td, { size: 14, weight: "bold", "aria-hidden": !0 })
  ] });
}
function Vl(l) {
  return Qe(l, { ookVerborgen: !0 }).map((o) => {
    var c, m, p;
    return {
      id: o.id,
      naam: o.naam,
      thermostaat: ((c = o.klimaat) == null ? void 0 : c.entity_id) ?? null,
      temperatuur: ((m = o.temperatuur) == null ? void 0 : m.entity_id) ?? null,
      vochtigheid: ((p = o.vochtigheid) == null ? void 0 : p.entity_id) ?? null,
      apparaten: [...o.apparaten, ...o.gordijnen].map((f) => ({ entity: f.entity_id })),
      onderdelen: []
    };
  });
}
function vn(l, o) {
  const c = Ia() ? Oa() : Vl(l);
  return Ta(l, (m) => {
    const f = (Array.isArray(m.ruimtes) ? m.ruimtes : c).map((M) => ({
      ...M,
      apparaten: (M.apparaten ?? []).map(ts),
      onderdelen: M.onderdelen ?? []
    }));
    return { ...m, ruimtes: o(f) };
  });
}
const Qa = (l, o, c) => vn(l, (m) => m.map((p) => p.id === o ? c(p) : p));
function rm(l, o) {
  const c = l.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "ruimte";
  let m = c;
  for (let p = 2; o.includes(m); p++) m = `${c}-${p}`;
  return m;
}
function lm(l) {
  const o = [
    ...(Ia() ? Oa() : Vl(l)).map((m) => m.id),
    ...Object.keys(l.areas ?? {})
  ], c = rm("nieuwe ruimte", o);
  return vn(l, (m) => [...m, { id: c, naam: "Nieuwe ruimte", apparaten: [], onderdelen: [] }]), c;
}
const im = (l, o) => vn(l, (c) => c.filter((m) => m.id !== o));
function sl(l, o, c) {
  return vn(l, (m) => {
    const p = m.flatMap((f) => f.apparaten).find((f) => f.entity === o) ?? { entity: o };
    return m.map((f) => {
      const M = f.apparaten.filter((y) => y.entity !== o);
      if (f.id !== c) return { ...f, apparaten: M };
      const A = f.apparaten.some((y) => y.entity === o);
      return { ...f, apparaten: A ? f.apparaten : [...M, p] };
    });
  });
}
const om = (l, o, c) => vn(
  l,
  (m) => m.map((p) => ({ ...p, apparaten: p.apparaten.map((f) => f.entity === o ? c(f) : f) }))
);
function sm(l, o, c) {
  const m = `o${Date.now().toString(36)}`;
  return Qa(l, o, (p) => ({ ...p, onderdelen: [...p.onderdelen, { id: m, ...c }] })), m;
}
const cm = (l, o, c, m) => Qa(l, o, (p) => ({ ...p, onderdelen: p.onderdelen.map((f) => f.id === c ? m(f) : f) })), um = (l, o, c) => Qa(l, o, (m) => ({ ...m, onderdelen: m.onderdelen.filter((p) => p.id !== c) })), An = (l) => Ia() ? Oa() : Vl(l), dm = "core", K4 = (l, o, c) => {
  var m;
  return ((m = c ? l.systemData : l.userData) == null ? void 0 : m.default_panel) === o;
};
function mm(l, o, c, m) {
  const { default_panel: p, ...f } = (c ? l.systemData : l.userData) ?? {};
  return l.callWS({
    type: c ? "frontend/set_system_data" : "frontend/set_user_data",
    key: dm,
    value: m ? { ...f, default_panel: o } : f
  });
}
const pm = { thermostaat: Ze, scenes: Ao, apparaten: C1, gordijnen: gl, onderdelen: vl }, fm = { thermostaat: "orange", scenes: "purple", apparaten: "yellow", gordijnen: "teal", onderdelen: "indigo" }, cl = (l, o, c) => c ? [.../* @__PURE__ */ new Set([...l, o])] : l.filter((m) => m !== o);
function Ga({ icon: l = xl, label: o, nogmaals: c, onClick: m }) {
  const [p, f] = n.useState(!1);
  return n.useEffect(() => {
    if (!p) return;
    const M = setTimeout(() => f(!1), 3e3);
    return () => clearTimeout(M);
  }, [p]), /* @__PURE__ */ u.jsx(w0, { className: "list-group", children: /* @__PURE__ */ u.jsxs(
    "button",
    {
      type: "button",
      className: "list-row settings-danger",
      onClick: () => {
        if (c && !p) return f(!0);
        f(!1), m();
      },
      children: [
        /* @__PURE__ */ u.jsx(ze, { icon: l, tone: "red" }),
        /* @__PURE__ */ u.jsx("span", { className: "list-row-label", children: p ? c : o })
      ]
    }
  ) });
}
const ze = ({ icon: l, tone: o }) => /* @__PURE__ */ u.jsx("span", { className: "list-row-icon", style: { background: `var(--${o})` }, children: /* @__PURE__ */ u.jsx(l, { size: 18, weight: "fill" }) });
function Q4() {
  var y;
  const { hass: l, panel: o } = g0(), c = (o == null ? void 0 : o.url_path) ?? "thuis", [m, p] = n.useState({}), f = { mij: K4(l, c, !1), iedereen: K4(l, c, !0) };
  n.useEffect(() => {
    p((V) => {
      const T = Object.fromEntries(Object.entries(V).filter(([N, P]) => P !== f[N]));
      return Object.keys(T).length === Object.keys(V).length ? V : T;
    });
  }, [f.mij, f.iedereen]);
  const M = (V, T, N, P) => {
    const C = V ? "iedereen" : "mij", z = m[C] ?? f[C];
    return {
      icon: T,
      tone: N,
      label: P,
      value: /* @__PURE__ */ u.jsx(
        Ce,
        {
          checked: z,
          label: `Startpagina ${P.toLowerCase()}`,
          onChange: (k) => {
            p((b) => ({ ...b, [C]: k })), mm(l, c, V, k).catch((b) => {
              console.error("Startpagina instellen mislukt", b), p(({ [C]: W, ...u0 }) => u0);
            });
          }
        }
      )
    };
  }, A = ((y = l.user) == null ? void 0 : y.is_admin) === !0;
  return /* @__PURE__ */ u.jsx(
    o0,
    {
      title: "Startpagina",
      note: A ? "Home Assistant opent dan met dit dashboard in plaats van Home, ook in de app op je telefoon. Wie in Profiel zelf een startpagina koos, houdt die." : "Home Assistant opent dan met dit dashboard in plaats van Home, ook in de app op je telefoon.",
      children: /* @__PURE__ */ u.jsx(
        me,
        {
          rows: [
            M(!1, Bi, "blue", "Voor mij"),
            ...A ? [M(!0, No, "orange", "Voor iedereen")] : []
          ]
        }
      )
    }
  );
}
function hm() {
  var z;
  const { hass: l } = g0(), o = gt(), { waarden: c, status: m, fout: p } = v1(), f = g1("/"), M = /* @__PURE__ */ u.jsx($e, { icon: z1, label: "Terug", onClick: f });
  if (((z = l.user) == null ? void 0 : z.is_admin) !== !0)
    return /* @__PURE__ */ u.jsxs(K0, { title: "Instellingen", leading: M, children: [
      /* @__PURE__ */ u.jsx(Q4, {}),
      /* @__PURE__ */ u.jsx(o0, { note: "Alleen beheerders van Home Assistant kunnen de overige instellingen van Woning wijzigen." })
    ] });
  const A = c.carrousel, y = (k) => Ta(l, k), V = m === "laden" || m === "te-oud", T = Qe(l, { ookVerborgen: !0 }), N = [
    { value: null, label: "Automatisch" },
    ..._e(l, "weather").map((k) => ({ value: k.entity_id, label: s0(k) }))
  ], P = _e(l, "sensor").filter((k) => k.attributes.device_class === "temperature"), C = [
    { value: null, label: "Geen" },
    ...P.map((k) => ({ value: k.entity_id, label: s0(k) }))
  ];
  return /* @__PURE__ */ u.jsxs(K0, { title: "Instellingen", subtitle: "Geldt voor iedereen in huis", leading: M, className: "settings", children: [
    m === "te-oud" && /* @__PURE__ */ u.jsxs(w0, { className: "settings-banner", children: [
      /* @__PURE__ */ u.jsx(C4, { size: 22, weight: "fill", color: "var(--orange)" }),
      /* @__PURE__ */ u.jsx("p", { children: "Je Home Assistant is ouder dan versie 2025.12 en kan deze instellingen nog niet bewaren. Werk Home Assistant bij; tot die tijd gelden de startwaarden." })
    ] }),
    m === "fout" && /* @__PURE__ */ u.jsxs(w0, { className: "settings-banner", children: [
      /* @__PURE__ */ u.jsx(C4, { size: 22, weight: "fill", color: "var(--red)" }),
      /* @__PURE__ */ u.jsxs("p", { children: [
        "Opslaan of laden is mislukt (",
        p,
        "). Probeer het nog eens."
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("fieldset", { className: "settings-body", disabled: V, children: [
      /* @__PURE__ */ u.jsxs(
        o0,
        {
          title: "Ruimtes",
          note: "Sleep aan het greepje om de volgorde te wijzigen. Tik op een ruimte voor de naam, de apparaten en extra onderdelen.",
          children: [
            /* @__PURE__ */ u.jsx(
              za,
              {
                items: T.map((k) => ({ id: k.id, label: k.naam, ruimte: k })),
                onReorder: (k) => y((b) => ({ ...b, ruimteVolgorde: k })),
                onSelect: (k) => o(`/instellingen/ruimte/${k.id}`),
                renderRow: ({ ruimte: k }) => {
                  const b = c.verborgenRuimtes.includes(k.id);
                  return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
                    /* @__PURE__ */ u.jsx(ze, { icon: Wa(k), tone: b ? "gray" : un(k, ll(l, k.id)) }),
                    /* @__PURE__ */ u.jsx("span", { className: `list-row-label ${b ? "is-dim" : ""}`, children: k.naam }),
                    b && /* @__PURE__ */ u.jsx("span", { className: "list-row-value", children: "Verborgen" }),
                    /* @__PURE__ */ u.jsx(ft, { size: 14, weight: "bold", className: "list-row-chevron" })
                  ] });
                }
              }
            ),
            /* @__PURE__ */ u.jsx(
              me,
              {
                rows: [
                  {
                    icon: dt,
                    tone: "green",
                    label: "Ruimte toevoegen",
                    onClick: () => o(`/instellingen/ruimte/${lm(l)}`)
                  }
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ u.jsx(o0, { title: "Op de ruimtekaarten", note: "Per ruimte uit te zetten via de ruimte hierboven.", children: /* @__PURE__ */ u.jsx(
        me,
        {
          rows: [
            {
              icon: Ze,
              tone: "orange",
              label: "Temperatuur",
              value: /* @__PURE__ */ u.jsx(
                Ce,
                {
                  checked: A.temperatuur,
                  label: "Temperatuur op de kaarten",
                  onChange: (k) => y((b) => ({ ...b, carrousel: { ...b.carrousel, temperatuur: k } }))
                }
              )
            },
            {
              icon: F1,
              tone: "teal",
              label: "Luchtvochtigheid",
              value: /* @__PURE__ */ u.jsx(
                Ce,
                {
                  checked: A.vochtigheid,
                  label: "Luchtvochtigheid op de kaarten",
                  onChange: (k) => y((b) => ({ ...b, carrousel: { ...b.carrousel, vochtigheid: k } }))
                }
              )
            }
          ]
        }
      ) }),
      /* @__PURE__ */ u.jsx(o0, { title: "Onder de ruimtekaarten", note: "Sleep om de volgorde te wijzigen; zet een blok uit om het te verbergen.", children: /* @__PURE__ */ u.jsx(
        za,
        {
          items: A.blokken.map((k) => ({ id: k, label: tl[k] })),
          onReorder: (k) => y((b) => ({ ...b, carrousel: { ...b.carrousel, blokken: k } })),
          renderRow: ({ id: k, label: b }) => {
            const W = !A.verborgenBlokken.includes(k);
            return /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
              /* @__PURE__ */ u.jsx(ze, { icon: pm[k], tone: W ? fm[k] : "gray" }),
              /* @__PURE__ */ u.jsx("span", { className: `list-row-label ${W ? "" : "is-dim"}`, children: b }),
              /* @__PURE__ */ u.jsx(
                Ce,
                {
                  checked: W,
                  label: `${b} tonen`,
                  onChange: (u0) => y((n0) => ({
                    ...n0,
                    carrousel: { ...n0.carrousel, verborgenBlokken: cl(n0.carrousel.verborgenBlokken, k, !u0) }
                  }))
                }
              )
            ] });
          }
        }
      ) }),
      /* @__PURE__ */ u.jsx(
        o0,
        {
          title: "Gegevens",
          note: "De buitensensor telt niet mee bij de binnentemperaturen op het Klimaat-tabblad.",
          children: /* @__PURE__ */ u.jsx(
            me,
            {
              rows: [
                {
                  icon: on,
                  tone: "blue",
                  label: "Weer",
                  value: /* @__PURE__ */ u.jsx(
                    N1,
                    {
                      label: "Weer",
                      value: c.weer,
                      options: N,
                      onChange: (k) => y((b) => ({ ...b, weer: k }))
                    }
                  )
                },
                {
                  icon: Ze,
                  tone: "indigo",
                  label: "Buitentemperatuur",
                  value: /* @__PURE__ */ u.jsx(
                    N1,
                    {
                      label: "Buitentemperatuur",
                      value: c.buitenTemperatuur,
                      options: C,
                      onChange: (k) => y((b) => ({ ...b, buitenTemperatuur: k }))
                    }
                  )
                }
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ u.jsx(o0, { note: "Wijzigingen worden meteen in Home Assistant bewaard en verschijnen direct op alle telefoons en tablets.", children: /* @__PURE__ */ u.jsx(
        Ga,
        {
          icon: Q3,
          label: "Startwaarden herstellen",
          nogmaals: "Tik nogmaals om alles te herstellen",
          onClick: () => Yd(l)
        }
      ) })
    ] }),
    /* @__PURE__ */ u.jsx(Q4, {}),
    /* @__PURE__ */ u.jsx(o0, { title: "Home Assistant", children: /* @__PURE__ */ u.jsx(
      me,
      {
        rows: [
          { icon: hd, tone: "gray", label: "Instellingen van Home Assistant", onClick: () => el("/config") },
          { icon: bd, tone: "orange", label: "Profiel", onClick: () => el("/profile") },
          { icon: vd, tone: "green", label: "Versie van dit dashboard", value: "0.3" }
        ]
      }
    ) })
  ] });
}
function kl({ value: l, onChange: o, placeholder: c, label: m, className: p = "" }) {
  const [f, M] = n.useState(l ?? ""), A = n.useRef({ tekst: f, value: l, onChange: o });
  A.current = { tekst: f, value: l, onChange: o }, n.useEffect(() => M(l ?? ""), [l]);
  const y = () => {
    const { tekst: V, value: T, onChange: N } = A.current;
    V.trim() !== (T ?? "") && N(V.trim());
  };
  return n.useEffect(() => y, []), /* @__PURE__ */ u.jsx(
    "input",
    {
      className: `text-field ${p}`,
      type: "text",
      "aria-label": m,
      value: f,
      placeholder: c,
      enterKeyHint: "done",
      autoComplete: "off",
      onChange: (V) => M(V.target.value),
      onBlur: y,
      onKeyDown: (V) => V.key === "Enter" && V.currentTarget.blur()
    }
  );
}
const gm = { light: "yellow", switch: "green", fan: "teal", cover: "indigo", media_player: "pink" };
function bl(l, o) {
  const c = l.states[o.entity], m = R0(o.entity), p = m === "light" || o.als === "lamp";
  return {
    entity: c,
    label: o.naam || (c ? s0(c) : o.entity),
    icon: p ? C1 : hn[m] ?? C1,
    tint: p ? "yellow" : gm[m] ?? "gray"
  };
}
function vm({ areaId: l }) {
  var K;
  const { hass: o } = g0(), c = gt(), { waarden: m, status: p } = v1(), f = g1("/instellingen"), M = /* @__PURE__ */ u.jsx($e, { icon: z1, label: "Terug", onClick: f }), A = Qe(o, { ookVerborgen: !0 }).find((Z) => Z.id === l), y = An(o).find((Z) => Z.id === l);
  if (((K = o.user) == null ? void 0 : K.is_admin) !== !0 || !A || !y)
    return /* @__PURE__ */ u.jsx(K0, { title: "Instellingen", leading: M, children: /* @__PURE__ */ u.jsx(o0, { note: A ? "Alleen beheerders kunnen dit wijzigen." : "Deze ruimte bestaat niet (meer)." }) });
  const V = m.carrousel, T = !m.verborgenRuimtes.includes(A.id), N = (Z) => Ta(o, Z), P = (Z) => Qa(o, A.id, Z), C = (Z, _) => N((Y) => ({ ...Y, carrousel: { ...Y.carrousel, [Z]: cl(Y.carrousel[Z], A.id, !_) } })), z = p === "laden" || p === "te-oud", k = `/instellingen/ruimte/${encodeURIComponent(A.id)}`, b = Wa(A), W = un(null, Math.max(0, ll(o, A.id))), u0 = un(y, Math.max(0, ll(o, A.id))), n0 = il.some((Z) => Z.id === y.kleur), d0 = (Z, _) => [{ value: null, label: _ }, ...Z.map((Y) => ({ value: Y.entity_id, label: s0(Y) }))], v0 = (Z) => _e(o, "sensor").filter((_) => _.attributes.device_class === Z), A0 = y.thermostaat ? "Van de thermostaat" : "Geen", a0 = [
    A.temperatuur && {
      icon: Ze,
      tone: "orange",
      label: "Temperatuur",
      value: /* @__PURE__ */ u.jsx(
        Ce,
        {
          checked: V.temperatuur && !V.zonderTemperatuur.includes(A.id),
          disabled: !V.temperatuur,
          label: "Temperatuur op de kaart",
          onChange: (Z) => C("zonderTemperatuur", Z)
        }
      )
    },
    A.vochtigheid && {
      icon: F1,
      tone: "teal",
      label: "Luchtvochtigheid",
      value: /* @__PURE__ */ u.jsx(
        Ce,
        {
          checked: V.vochtigheid && !V.zonderVochtigheid.includes(A.id),
          disabled: !V.vochtigheid,
          label: "Luchtvochtigheid op de kaart",
          onChange: (Z) => C("zonderVochtigheid", Z)
        }
      )
    }
  ].filter(Boolean), D = !V.temperatuur || !V.vochtigheid ? "Wat grijs is, staat voor alle kaarten tegelijk uit (vorige scherm)." : null;
  return /* @__PURE__ */ u.jsx(K0, { title: A.naam, subtitle: "Instellingen", leading: M, className: "settings", children: /* @__PURE__ */ u.jsxs("fieldset", { className: "settings-body", disabled: z, children: [
    /* @__PURE__ */ u.jsxs(
      o0,
      {
        title: "Naam, icoon en kleur",
        note: "De kleur zie je op de kaart en als achtergrond zodra deze kamer gekozen is. Automatisch = de kleur van zijn plek in de carrousel; die verandert als je de volgorde wijzigt.",
        children: [
          /* @__PURE__ */ u.jsx(w0, { className: "list-group", children: /* @__PURE__ */ u.jsxs("label", { className: "list-row", children: [
            /* @__PURE__ */ u.jsx(ze, { icon: Al, tone: "blue" }),
            /* @__PURE__ */ u.jsx("span", { className: "settings-veldnaam", children: "Naam" }),
            /* @__PURE__ */ u.jsx(
              kl,
              {
                label: "Naam van de ruimte",
                value: y.naam,
                placeholder: "Naam",
                onChange: (Z) => Z && P((_) => ({ ..._, naam: Z }))
              }
            )
          ] }) }),
          /* @__PURE__ */ u.jsx(w0, { className: "settings-iconen", role: "radiogroup", "aria-label": "Icoon", style: { "--kamer": `var(--${u0})` }, children: cs.map(({ id: Z, label: _, icon: Y }) => /* @__PURE__ */ u.jsx(
            "button",
            {
              type: "button",
              role: "radio",
              "aria-checked": Y === b,
              "aria-label": _,
              title: _,
              onClick: () => P((m0) => ({ ...m0, icoon: Z })),
              children: /* @__PURE__ */ u.jsx(Y, { size: 22, weight: "fill" })
            },
            Z
          )) }),
          /* @__PURE__ */ u.jsxs(w0, { className: "settings-kleuren", role: "radiogroup", "aria-label": "Kleur", children: [
            /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": !n0,
                "aria-label": "Automatisch",
                title: "Automatisch",
                className: "is-auto",
                style: { "--kleur": `var(--${W})` },
                onClick: () => P(({ kleur: Z, ..._ }) => _),
                children: "A"
              }
            ),
            il.map(({ id: Z, label: _ }) => /* @__PURE__ */ u.jsx(
              "button",
              {
                type: "button",
                role: "radio",
                "aria-checked": y.kleur === Z,
                "aria-label": _,
                title: _,
                style: { "--kleur": `var(--${Z})` },
                onClick: () => P((Y) => ({ ...Y, kleur: Z }))
              },
              Z
            ))
          ] })
        ]
      }
    ),
    /* @__PURE__ */ u.jsxs(
      o0,
      {
        title: "Lampen en apparaten",
        note: "Tik op een apparaat om het een andere naam te geven, als lamp te tonen of naar een andere ruimte te verplaatsen. Sleep aan het greepje voor de volgorde.",
        children: [
          y.apparaten.length > 0 && /* @__PURE__ */ u.jsx(
            za,
            {
              items: y.apparaten.map((Z) => ({ id: Z.entity, ...bl(o, Z) })),
              onReorder: (Z) => P((_) => ({ ..._, apparaten: Z.map((Y) => _.apparaten.find((m0) => m0.entity === Y)).filter(Boolean) })),
              onSelect: (Z) => c(`${k}/apparaat/${encodeURIComponent(Z.id)}`),
              renderRow: ({ label: Z, icon: _, tint: Y, entity: m0 }) => /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
                /* @__PURE__ */ u.jsx(ze, { icon: _, tone: m0 ? Y : "gray" }),
                /* @__PURE__ */ u.jsx("span", { className: `list-row-label ${m0 ? "" : "is-dim"}`, children: Z }),
                !m0 && /* @__PURE__ */ u.jsx("span", { className: "list-row-value", children: "Niet gevonden" }),
                /* @__PURE__ */ u.jsx(ft, { size: 14, weight: "bold", className: "list-row-chevron" })
              ] })
            }
          ),
          /* @__PURE__ */ u.jsx(
            me,
            {
              rows: [{ icon: dt, tone: "green", label: "Apparaten kiezen", onClick: () => c(`${k}/apparaten`) }]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ u.jsx(o0, { title: "Klimaat", note: "Zonder eigen sensor komen temperatuur en luchtvochtigheid van de thermostaat.", children: /* @__PURE__ */ u.jsx(
      me,
      {
        rows: [
          {
            icon: Ze,
            tone: "red",
            label: "Thermostaat",
            value: /* @__PURE__ */ u.jsx(
              N1,
              {
                label: "Thermostaat",
                value: y.thermostaat ?? null,
                options: d0(_e(o, "climate"), "Geen"),
                onChange: (Z) => P((_) => ({ ..._, thermostaat: Z }))
              }
            )
          },
          {
            icon: Ze,
            tone: "orange",
            label: "Temperatuur",
            value: /* @__PURE__ */ u.jsx(
              N1,
              {
                label: "Temperatuursensor",
                value: y.temperatuur ?? null,
                options: d0(v0("temperature"), A0),
                onChange: (Z) => P((_) => ({ ..._, temperatuur: Z }))
              }
            )
          },
          {
            icon: F1,
            tone: "teal",
            label: "Luchtvochtigheid",
            value: /* @__PURE__ */ u.jsx(
              N1,
              {
                label: "Vochtigheidssensor",
                value: y.vochtigheid ?? null,
                options: d0(v0("humidity"), A0),
                onChange: (Z) => P((_) => ({ ..._, vochtigheid: Z }))
              }
            )
          }
        ]
      }
    ) }),
    /* @__PURE__ */ u.jsxs(
      o0,
      {
        title: "Extra onderdelen",
        note: V.verborgenBlokken.includes("onderdelen") ? "Het blok Extra onderdelen staat uit (vorige scherm, Onder de ruimtekaarten)." : "Staan onder de ruimtekaart als deze ruimte gekozen is, bijvoorbeeld het weer of een mediaspeler.",
        children: [
          y.onderdelen.length > 0 && /* @__PURE__ */ u.jsx(
            za,
            {
              items: y.onderdelen.map((Z) => {
                const _ = Ka[Z.type], Y = Z.entity && o.states[Z.entity];
                return { id: Z.id, label: (_ == null ? void 0 : _.naam) ?? Z.type, soort: _, detail: Z.titel || (Y ? s0(Y) : Z.entity) };
              }),
              onReorder: (Z) => P((_) => ({ ..._, onderdelen: Z.map((Y) => _.onderdelen.find((m0) => m0.id === Y)).filter(Boolean) })),
              onSelect: (Z) => c(`${k}/onderdeel/${Z.id}`),
              renderRow: ({ label: Z, soort: _, detail: Y }) => /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
                /* @__PURE__ */ u.jsx(ze, { icon: (_ == null ? void 0 : _.icon) ?? dt, tone: (_ == null ? void 0 : _.tint) ?? "gray" }),
                /* @__PURE__ */ u.jsxs("span", { className: "list-row-label", children: [
                  Z,
                  Y && /* @__PURE__ */ u.jsx("small", { className: "settings-sub", children: Y })
                ] }),
                /* @__PURE__ */ u.jsx(ft, { size: 14, weight: "bold", className: "list-row-chevron" })
              ] })
            }
          ),
          /* @__PURE__ */ u.jsx(
            me,
            {
              rows: [{ icon: dt, tone: "green", label: "Onderdeel toevoegen", onClick: () => c(`${k}/onderdelen`) }]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ u.jsx(o0, { note: "Een verborgen ruimte verschijnt nergens in het dashboard. In Home Assistant zelf blijft alles gewoon werken.", children: /* @__PURE__ */ u.jsx(
      me,
      {
        rows: [
          {
            icon: dd,
            tone: T ? "blue" : "gray",
            label: "Tonen in dashboard",
            value: /* @__PURE__ */ u.jsx(
              Ce,
              {
                checked: T,
                label: "Tonen in dashboard",
                onChange: (Z) => N((_) => ({ ..._, verborgenRuimtes: cl(_.verborgenRuimtes, A.id, !Z) }))
              }
            )
          }
        ]
      }
    ) }),
    a0.length > 0 && /* @__PURE__ */ u.jsx(o0, { title: "Op de kaart", note: D, children: /* @__PURE__ */ u.jsx(me, { rows: a0 }) }),
    /* @__PURE__ */ u.jsx(o0, { note: "De apparaten zelf blijven gewoon in Home Assistant bestaan.", children: /* @__PURE__ */ u.jsx(
      Ga,
      {
        icon: xl,
        label: "Ruimte verwijderen",
        nogmaals: `Tik nogmaals om ${A.naam} te verwijderen`,
        onClick: () => {
          f(), im(o, A.id);
        }
      }
    ) })
  ] }) });
}
function Am({ value: l, onChange: o, placeholder: c = "Zoeken" }) {
  return /* @__PURE__ */ u.jsxs("label", { className: "search-field", children: [
    /* @__PURE__ */ u.jsx(Ad, { size: 18, weight: "bold" }),
    /* @__PURE__ */ u.jsx("input", { type: "search", placeholder: c, value: l, onChange: (m) => o(m.target.value) }),
    l && /* @__PURE__ */ u.jsx("button", { type: "button", "aria-label": "Wissen", onClick: () => o(""), children: /* @__PURE__ */ u.jsx(jd, { size: 18, weight: "fill" }) })
  ] });
}
const xm = ["light", "switch", "fan", "cover"];
function Zm({ areaId: l }) {
  var k;
  const { hass: o } = g0(), { status: c } = v1(), [m, p] = n.useState(""), f = g1(`/instellingen/ruimte/${encodeURIComponent(l)}`), M = /* @__PURE__ */ u.jsx($e, { icon: z1, label: "Terug", onClick: f }), A = An(o), y = A.find((b) => b.id === l);
  if (((k = o.user) == null ? void 0 : k.is_admin) !== !0 || !y)
    return /* @__PURE__ */ u.jsx(K0, { title: "Apparaten", leading: M, children: /* @__PURE__ */ u.jsx(o0, { note: "Deze ruimte bestaat niet (meer)." }) });
  const V = /* @__PURE__ */ new Map();
  for (const b of A) for (const W of b.apparaten) V.set(W.entity, { ruimte: b, opgave: W });
  const T = m.trim().toLowerCase(), N = Object.values(o.states).filter((b) => xm.includes(R0(b.entity_id)) && wl(o, b.entity_id)).map((b) => {
    const W = V.get(b.entity_id), u0 = bl(o, (W == null ? void 0 : W.opgave) ?? { entity: b.entity_id });
    return { e: b, plek: W, ...u0 };
  }).filter(({ e: b, label: W }) => !T || W.toLowerCase().includes(T) || b.entity_id.includes(T)).sort((b, W) => b.label.localeCompare(W.label, "nl")), P = N.filter((b) => {
    var W;
    return ((W = b.plek) == null ? void 0 : W.ruimte.id) === l;
  }), C = N.filter((b) => {
    var W;
    return ((W = b.plek) == null ? void 0 : W.ruimte.id) !== l;
  }), z = ({ e: b, plek: W, label: u0, icon: n0, tint: d0 }) => {
    const v0 = (W == null ? void 0 : W.ruimte.id) === l;
    return /* @__PURE__ */ u.jsxs(
      "button",
      {
        type: "button",
        className: "list-row",
        role: "checkbox",
        "aria-checked": v0,
        disabled: c === "laden",
        onClick: () => sl(o, b.entity_id, v0 ? null : l),
        children: [
          /* @__PURE__ */ u.jsx(ze, { icon: n0, tone: d0 }),
          /* @__PURE__ */ u.jsxs("span", { className: "list-row-label", children: [
            u0,
            /* @__PURE__ */ u.jsx("small", { className: "settings-sub", children: W && !v0 ? `Nu in ${W.ruimte.naam}` : b.entity_id })
          ] }),
          v0 ? /* @__PURE__ */ u.jsx(rd, { size: 24, weight: "fill", color: "var(--blue)" }) : /* @__PURE__ */ u.jsx(ld, { size: 24, color: "var(--label-3)" })
        ]
      },
      b.entity_id
    );
  };
  return /* @__PURE__ */ u.jsxs(K0, { title: "Apparaten", subtitle: y.naam, leading: M, className: "settings", children: [
    /* @__PURE__ */ u.jsx(Am, { value: m, onChange: p, placeholder: "Zoek een lamp of apparaat" }),
    P.length > 0 && /* @__PURE__ */ u.jsx(o0, { title: `In ${y.naam}`, children: /* @__PURE__ */ u.jsx(w0, { className: "list-group", children: P.map(z) }) }),
    /* @__PURE__ */ u.jsx(
      o0,
      {
        title: P.length ? "Toevoegen" : void 0,
        note: "Lampen, stekkers, ventilatoren en gordijnen. Een apparaat staat in één ruimte: aanvinken verplaatst het hierheen.",
        children: C.length ? /* @__PURE__ */ u.jsx(w0, { className: "list-group", children: C.map(z) }) : /* @__PURE__ */ u.jsx("p", { className: "home-leeg", children: "Niets gevonden." })
      }
    )
  ] });
}
function ym({ areaId: l, entityId: o }) {
  var C;
  const { hass: c } = g0(), { status: m } = v1(), p = g1(`/instellingen/ruimte/${encodeURIComponent(l)}`), f = /* @__PURE__ */ u.jsx($e, { icon: z1, label: "Terug", onClick: p }), M = An(c), A = M.find((z) => z.apparaten.some((k) => k.entity === o)), y = A == null ? void 0 : A.apparaten.find((z) => z.entity === o);
  if (((C = c.user) == null ? void 0 : C.is_admin) !== !0 || !y)
    return /* @__PURE__ */ u.jsx(K0, { title: "Apparaat", leading: f, children: /* @__PURE__ */ u.jsx(o0, { note: "Dit apparaat staat niet (meer) in een ruimte." }) });
  const V = c.states[o], { label: T } = bl(c, y), N = R0(o), P = (z) => om(c, o, z);
  return /* @__PURE__ */ u.jsx(K0, { title: T, subtitle: A.naam, leading: f, className: "settings", children: /* @__PURE__ */ u.jsxs("fieldset", { className: "settings-body", disabled: m === "laden" || m === "te-oud", children: [
    /* @__PURE__ */ u.jsx(o0, { note: `Laat leeg voor de naam uit Home Assistant${V ? ` (${s0(V)})` : ""}. Alleen dit dashboard gebruikt deze naam.`, children: /* @__PURE__ */ u.jsx(w0, { className: "list-group", children: /* @__PURE__ */ u.jsxs("label", { className: "list-row", children: [
      /* @__PURE__ */ u.jsx(ze, { icon: Al, tone: "blue" }),
      /* @__PURE__ */ u.jsx("span", { className: "settings-veldnaam", children: "Naam" }),
      /* @__PURE__ */ u.jsx(
        kl,
        {
          label: "Naam van het apparaat",
          value: y.naam ?? "",
          placeholder: V ? s0(V) : o,
          onChange: (z) => P((k) => ({ ...k, naam: z || void 0 }))
        }
      )
    ] }) }) }),
    (N === "switch" || N === "fan") && /* @__PURE__ */ u.jsx(o0, { note: "Bijvoorbeeld een stekker met een lamp erin: dan krijgt hij een lampknop en staat hij bij de lampen.", children: /* @__PURE__ */ u.jsx(
      me,
      {
        rows: [
          {
            icon: C1,
            tone: "yellow",
            label: "Tonen als lamp",
            value: /* @__PURE__ */ u.jsx(
              Ce,
              {
                checked: y.als === "lamp",
                label: "Tonen als lamp",
                onChange: (z) => P((k) => ({ ...k, als: z ? "lamp" : void 0 }))
              }
            )
          }
        ]
      }
    ) }),
    /* @__PURE__ */ u.jsx(o0, { children: /* @__PURE__ */ u.jsx(
      me,
      {
        rows: [
          {
            icon: G3,
            tone: "indigo",
            label: "Ruimte",
            value: /* @__PURE__ */ u.jsx(
              N1,
              {
                label: "Ruimte",
                value: A.id,
                options: M.map((z) => ({ value: z.id, label: z.naam })),
                onChange: (z) => {
                  !z || z === A.id || (p(), sl(c, o, z));
                }
              }
            )
          }
        ]
      }
    ) }),
    /* @__PURE__ */ u.jsx(o0, { note: V ? `In Home Assistant: ${o}` : `${o} bestaat niet meer in Home Assistant.`, children: /* @__PURE__ */ u.jsx(
      Ga,
      {
        icon: xd,
        label: `Uit ${A.naam} halen`,
        onClick: () => {
          p(), sl(c, o, null);
        }
      }
    ) })
  ] }) });
}
function wm({ areaId: l }) {
  var V;
  const { hass: o } = g0(), c = gt(), { status: m } = v1(), p = `/instellingen/ruimte/${encodeURIComponent(l)}`, f = g1(p), M = /* @__PURE__ */ u.jsx($e, { icon: z1, label: "Terug", onClick: f }), A = An(o).find((T) => T.id === l);
  if (((V = o.user) == null ? void 0 : V.is_admin) !== !0 || !A)
    return /* @__PURE__ */ u.jsx(K0, { title: "Onderdeel toevoegen", leading: M, children: /* @__PURE__ */ u.jsx(o0, { note: "Deze ruimte bestaat niet (meer)." }) });
  const y = (T, N) => {
    const P = D4(o, N), C = sm(o, l, { type: T, ...P ? { entity: P } : {} });
    N.past || N.titel ? c(`${p}/onderdeel/${C}`, { replace: !0 }) : f();
  };
  return /* @__PURE__ */ u.jsx(K0, { title: "Onderdeel toevoegen", subtitle: A.naam, leading: M, className: "settings", children: /* @__PURE__ */ u.jsx(o0, { note: "Zelf een nieuw soort onderdeel maken kan in src/onderdelen/catalogus.jsx (daarna bouwen en naar Home Assistant kopiëren).", children: /* @__PURE__ */ u.jsx(w0, { className: "list-group", children: Object.entries(Ka).map(([T, N]) => {
    const P = !N.past || D4(o, N);
    return /* @__PURE__ */ u.jsxs(
      "button",
      {
        type: "button",
        className: "list-row",
        disabled: !P || m === "laden",
        onClick: () => y(T, N),
        children: [
          /* @__PURE__ */ u.jsx(ze, { icon: N.icon, tone: P ? N.tint : "gray" }),
          /* @__PURE__ */ u.jsxs("span", { className: `list-row-label ${P ? "" : "is-dim"}`, children: [
            N.naam,
            /* @__PURE__ */ u.jsx("small", { className: "settings-sub", children: P ? N.uitleg : "Niets in Home Assistant dat hierbij past" })
          ] }),
          P && /* @__PURE__ */ u.jsx(ft, { size: 14, weight: "bold", className: "list-row-chevron" })
        ]
      },
      T
    );
  }) }) }) });
}
function Em({ areaId: l, partId: o }) {
  var P;
  const { hass: c } = g0(), { status: m } = v1(), p = g1(`/instellingen/ruimte/${encodeURIComponent(l)}`), f = /* @__PURE__ */ u.jsx($e, { icon: z1, label: "Terug", onClick: p }), M = An(c).find((C) => C.id === l), A = M == null ? void 0 : M.onderdelen.find((C) => C.id === o), y = A && Ka[A.type];
  if (((P = c.user) == null ? void 0 : P.is_admin) !== !0 || !A)
    return /* @__PURE__ */ u.jsx(K0, { title: "Onderdeel", leading: f, children: /* @__PURE__ */ u.jsx(o0, { note: "Dit onderdeel bestaat niet (meer)." }) });
  const V = (C) => cm(c, l, o, C), T = A.entity && c.states[A.entity], N = y != null && y.past ? Object.values(c.states).filter(y.past).map((C) => ({ value: C.entity_id, label: s0(C) })).sort((C, z) => C.label.localeCompare(z.label, "nl")) : [];
  return A.entity && !T && N.unshift({ value: A.entity, label: `${A.entity} (niet gevonden)` }), /* @__PURE__ */ u.jsx(K0, { title: (y == null ? void 0 : y.naam) ?? A.type, subtitle: M.naam, leading: f, className: "settings", children: /* @__PURE__ */ u.jsxs("fieldset", { className: "settings-body", disabled: m === "laden" || m === "te-oud", children: [
    !y && /* @__PURE__ */ u.jsx(o0, { note: "Dit soort onderdeel bestaat niet meer in deze versie van het dashboard." }),
    (y == null ? void 0 : y.past) && /* @__PURE__ */ u.jsx(o0, { note: y.uitleg, children: /* @__PURE__ */ u.jsx(
      me,
      {
        rows: [
          {
            icon: y.icon,
            tone: y.tint,
            label: "Toont",
            value: /* @__PURE__ */ u.jsx(
              N1,
              {
                label: "Toont",
                value: A.entity ?? null,
                options: N,
                onChange: (C) => C && V((z) => ({ ...z, entity: C }))
              }
            )
          }
        ]
      }
    ) }),
    (y == null ? void 0 : y.titel) && /* @__PURE__ */ u.jsx(o0, { note: "Laat leeg voor de naam uit Home Assistant.", children: /* @__PURE__ */ u.jsx(w0, { className: "list-group", children: /* @__PURE__ */ u.jsxs("label", { className: "list-row", children: [
      /* @__PURE__ */ u.jsx(ze, { icon: Al, tone: "blue" }),
      /* @__PURE__ */ u.jsx("span", { className: "settings-veldnaam", children: "Titel" }),
      /* @__PURE__ */ u.jsx(
        kl,
        {
          label: "Titel",
          value: A.titel ?? "",
          placeholder: T ? s0(T) : "Titel",
          onChange: (C) => V((z) => ({ ...z, titel: C || void 0 }))
        }
      )
    ] }) }) }),
    /* @__PURE__ */ u.jsx(o0, { children: /* @__PURE__ */ u.jsx(
      Ga,
      {
        icon: xl,
        label: "Onderdeel verwijderen",
        onClick: () => {
          p(), um(c, l, o);
        }
      }
    ) })
  ] }) });
}
const Hm = 500, ul = 350, Mm = 0.3, Vm = 0.25;
function km({ pageKey: l, depth: o, onBack: c, children: m }) {
  const [p, f] = n.useState([{ key: l, depth: o, el: m }]), [M, A] = n.useState(null), [y, V] = n.useState(null), [T, N] = n.useState(!1), P = n.useRef(), C = n.useRef(/* @__PURE__ */ new Map()), z = n.useRef(null), k = n.useRef(!1), b = p[p.length - 1], W = p.length - 1;
  n.useLayoutEffect(() => {
    var _;
    if (l === b.key) return;
    const D = { key: l, depth: o, el: m }, K = p.findIndex((Y) => Y.key === l), Z = k.current || ((_ = window.matchMedia) == null ? void 0 : _.call(window, "(prefers-reduced-motion: reduce)").matches);
    k.current = !1, K >= 0 ? (A(b), f(p.slice(0, K + 1)), V("pop")) : o > b.depth ? (A(null), f([...p, D]), V("push")) : o < b.depth ? (A(b), f([...p.filter((Y) => Y.depth < o), D]), V("pop")) : (A(null), f([...p.slice(0, -1), D]), V(null)), Z && (V(null), A(null)), z.current = null, N(!1);
    for (const Y of C.current.values()) rn(Y, null);
    clearTimeout(P.current), P.current = setTimeout(() => {
      A(null), V(null);
    }, Hm);
  }, [l]), n.useLayoutEffect(() => () => clearTimeout(P.current), []);
  const u0 = p.length > 1 && !y && !M, n0 = (D) => {
    if (!u0 || z.current || D.pointerType === "mouse" && D.button !== 0) return;
    const K = D.currentTarget.parentElement.offsetWidth;
    try {
      D.currentTarget.setPointerCapture(D.pointerId);
    } catch {
    }
    z.current = { id: D.pointerId, startX: D.clientX, x: D.clientX, t: D.timeStamp, v: 0, breedte: K, bezig: !1 };
  }, d0 = (D) => {
    const K = z.current;
    if (!K || K.id !== D.pointerId || K.klaar) return;
    const Z = Math.max(0, D.clientX - K.startX);
    if (!K.bezig) {
      if (Z < 6) return;
      K.bezig = !0, N(!0);
    }
    const _ = D.timeStamp - K.t;
    _ > 0 && (K.v = 0.7 * ((D.clientX - K.x) / _) + 0.3 * K.v), K.x = D.clientX, K.t = D.timeStamp, A0(Z / K.breedte, !1);
  }, v0 = (D) => {
    const K = z.current;
    if (!K || K.id !== D.pointerId || K.klaar) return;
    if (!K.bezig) {
      z.current = null;
      return;
    }
    K.klaar = !0;
    const Z = Math.max(0, K.x - K.startX) / K.breedte, _ = D.type !== "pointercancel" && (Z > 0.4 || K.v > 0.35 && Z > 0.05) && K.v > -0.2;
    A0(_ ? 1 : 0, !0), setTimeout(() => {
      if (z.current === K)
        if (_)
          k.current = !0, c == null || c(p[W - 1].key), setTimeout(() => {
            if (z.current === K) {
              k.current = !1, z.current = null, N(!1);
              for (const Y of C.current.values()) rn(Y, null);
            }
          }, 1500);
        else {
          z.current = null, N(!1);
          for (const Y of C.current.values()) rn(Y, null);
        }
    }, ul);
  };
  function A0(D, K) {
    const Z = C.current.get(p[W].key), _ = C.current.get(p[W - 1].key);
    rn(Z, { x: `${D * 100}%`, animeer: K }), rn(_, { x: `${-(1 - D) * Mm * 100}%`, dim: (1 - D) * Vm, animeer: K });
  }
  const a0 = (D) => T && D === W ? "is-top is-dragging" : T && D === W - 1 ? "is-peeking" : D === W ? y === "push" ? "is-entering" : y === "pop" ? "is-revealed" : "is-top" : D === W - 1 && y === "push" ? "is-covered" : "is-hidden";
  return /* @__PURE__ */ u.jsxs("div", { className: "page-stack", children: [
    p.map((D, K) => /* @__PURE__ */ u.jsxs(
      "div",
      {
        ref: (Z) => Z ? C.current.set(D.key, Z) : C.current.delete(D.key),
        className: `page-stack-item ${a0(K)}`,
        "aria-hidden": K !== W || void 0,
        inert: K !== W ? "" : void 0,
        children: [
          K === W && D.key === l ? m : D.el,
          K === W && u0 && /* @__PURE__ */ u.jsx(
            "div",
            {
              className: "page-stack-edge",
              "aria-hidden": !0,
              onPointerDown: n0,
              onPointerMove: d0,
              onPointerUp: v0,
              onPointerCancel: v0
            }
          )
        ]
      },
      D.key
    )),
    M && /* @__PURE__ */ u.jsx("div", { className: "page-stack-item is-leaving", "aria-hidden": !0, inert: "", children: M.el }, M.key)
  ] });
}
function rn(l, o) {
  if (l) {
    if (!o) {
      l.style.transform = "", l.style.transition = "", l.style.removeProperty("--dim"), l.style.removeProperty("--dim-duur");
      return;
    }
    l.style.setProperty("--dim-duur", o.animeer ? `${ul}ms` : "0ms"), l.style.transition = o.animeer ? `transform ${ul}ms cubic-bezier(0.32, 0.72, 0, 1)` : "none", l.style.transform = `translateX(${o.x})`, o.dim !== void 0 && l.style.setProperty("--dim", o.dim);
  }
}
const bm = '.glass{position:relative;isolation:isolate;background:var(--glass-bg);-webkit-backdrop-filter:blur(var(--glass-blur)) saturate(180%);backdrop-filter:blur(var(--glass-blur)) saturate(180%);box-shadow:inset 0 1px 0 0 var(--glass-highlight),inset 0 0 0 1px var(--glass-edge),var(--glass-shadow);border:0}.glass-strong{background:var(--glass-bg-strong)}.glass:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:-1;border-radius:inherit;pointer-events:none;background:linear-gradient(135deg,var(--glass-sheen) 0%,transparent 38%,transparent 70%,var(--glass-sheen) 100%)}button.glass{cursor:pointer}button.glass:focus-visible{outline:2px solid var(--blue);outline-offset:2px}', _m = ".widget{border-radius:24px;padding:14px;display:flex;flex-direction:column;min-width:0;overflow:hidden}.widget-s{aspect-ratio:1}.widget-m{aspect-ratio:2.1 / 1}.widget-l{aspect-ratio:1.05 / 1}.widget-title{font-size:13px;font-weight:700}.widget-label{font-size:13px;color:var(--label-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.widget-small{font-size:12px;color:var(--label-2)}.widget-big{font-family:var(--font-display);font-size:44px;font-weight:300;letter-spacing:-.04em;line-height:1.05}.widget-grid-wrap{container-type:inline-size}.widget-grid{--g: 16px;--cel: calc((100cqi - var(--g)) / 2);display:grid;grid-template-columns:repeat(2,1fr);grid-auto-rows:var(--cel);grid-auto-flow:dense;gap:var(--g)}@container (min-width: 620px){.widget-grid{--cel: calc((100cqi - 3 * var(--g)) / 4);grid-template-columns:repeat(4,1fr)}}.widget-grid>.widget{aspect-ratio:auto}.widget-grid>.widget-s{grid-column:span 1}.widget-grid>.widget-m{grid-column:span 2}.widget-grid>.widget-l{grid-column:span 2;grid-row:span 2}", Lm = ".level.kelvin-slider{height:30px;background:linear-gradient(90deg,#ffa657,#ffd9a8 40%,#fff4e6 60%,#d6e6ff)}", jm = ".level{--fill: rgba(255, 255, 255, .95);--track: var(--pressed);position:relative;overflow:hidden;isolation:isolate;background:var(--track);border-radius:999px;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:pan-y;transition:transform .3s cubic-bezier(.3,1.5,.5,1)}.level-vertical{touch-action:none}.level.is-dragging{transform:scale(1.02)}.level:focus-visible{outline:2px solid var(--blue);outline-offset:2px}.level[aria-disabled=true]{opacity:.45;cursor:default}.level-fill{position:absolute;top:0;right:0;bottom:0;left:0;z-index:-1;background:var(--fill);transform-origin:left center;transform:scaleX(var(--pct))}.level-vertical .level-fill{transform-origin:center bottom;transform:scaleY(var(--pct))}.level:not(.is-dragging) .level-fill,.level:not(.is-dragging) .level-thumb{transition:transform .35s cubic-bezier(.3,1.2,.5,1),left .35s ease,bottom .35s ease}.level-thumb{position:absolute;top:50%;left:calc(var(--pct) * (100% - 28px) + 14px);width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;background:#fff;box-shadow:0 2px 8px #00000040,inset 0 0 0 .5px #0000001a}.level-vertical .level-thumb{top:auto;left:50%;bottom:calc(var(--pct) * (100% - 28px));margin:0 0 0 -14px}.level-layer{position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;color:var(--label)}.level-layer-on{color:var(--on-fill, #1c1c1e);clip-path:inset(0 calc((1 - var(--pct)) * 100%) 0 0)}.level-vertical .level-layer-on{clip-path:inset(calc((1 - var(--pct)) * 100%) 0 0 0)}.level:not(.is-dragging) .level-layer-on{transition:clip-path .35s cubic-bezier(.3,1.2,.5,1)}.level-marker{position:absolute;z-index:1;top:22%;bottom:22%;left:calc(var(--marker) * 100%);width:3px;margin-left:-1.5px;border-radius:2px;background:#8e8e93e6;box-shadow:0 0 0 .5px #ffffff59;pointer-events:none;transition:left .6s linear,bottom .6s linear}.level-vertical .level-marker{top:auto;left:22%;right:22%;bottom:calc(var(--marker) * 100%);width:auto;height:3px;margin:0 0 -1.5px}", Sm = ".ring{position:relative;flex:none}.ring>svg{width:100%;height:100%;transform:rotate(-90deg)}.ring>svg circle{fill:none}.ring-track{stroke:var(--pressed)}.ring-value{stroke:var(--tone);stroke-linecap:round;transition:stroke-dashoffset .6s ease}.ring-center{position:absolute;top:0;right:0;bottom:0;left:0;display:grid;place-items:center;font-weight:600;font-size:13px}", Nm = ".round-toggle{--accent: var(--yellow);display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0}.round-toggle[data-domain=switch]{--accent: var(--green)}.round-toggle[data-domain=fan]{--accent: var(--teal)}.round-toggle-btn{display:grid;place-items:center;border:0;border-radius:50%;cursor:pointer;background:var(--glass-bg);-webkit-backdrop-filter:blur(var(--glass-blur)) saturate(180%);backdrop-filter:blur(var(--glass-blur)) saturate(180%);box-shadow:inset 0 1px 0 var(--glass-highlight),inset 0 0 0 1px var(--glass-edge),var(--glass-shadow);color:var(--label);transition:transform .25s cubic-bezier(.3,1.5,.5,1),background-color .25s ease}.round-toggle-btn:active{transform:scale(.9)}.round-toggle-btn:disabled{opacity:.4}.round-toggle-btn.is-on{background:var(--accent);color:#fff}.round-toggle[data-domain=light] .round-toggle-btn.is-on{color:#3a2a00}.round-toggle-label{max-width:100%;font-size:12px;font-weight:500;color:var(--label-2);text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}", Fm = ".segmented{position:relative;display:grid;grid-template-columns:repeat(var(--count),1fr);padding:3px;border-radius:12px;background:var(--pressed)}.segmented-indicator{position:absolute;top:3px;bottom:3px;left:3px;width:calc((100% - 6px) / var(--count));border-radius:9px;background:var(--glass-bg-strong);box-shadow:0 3px 8px #0000001f,0 0 0 .5px #0000000a;transform:translate(calc(100% * var(--index)));transition:transform .35s cubic-bezier(.3,1.3,.5,1)}.segmented button{position:relative;display:flex;align-items:center;justify-content:center;gap:5px;height:32px;border:0;background:none;font-size:13px;font-weight:600;cursor:pointer;color:var(--label-2)}.segmented button.is-active{color:var(--label)}", Cm = ".select{position:relative;display:inline-flex;align-items:center;gap:4px;max-width:60vw;color:var(--label-2)}.select select{-moz-appearance:none;appearance:none;-webkit-appearance:none;min-width:0;max-width:100%;padding:6px 0;border:0;background:none;color:inherit;font:inherit;text-align:right;text-overflow:ellipsis;cursor:pointer}.select select:focus-visible{outline:2px solid var(--blue);outline-offset:2px;border-radius:6px}", zm = ".sparkline{display:block;width:100%;color:var(--tone);overflow:visible}.sparkline-line{fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke}", $m = ".stepper{display:flex;align-items:center;justify-content:space-between;gap:8px}.stepper button{flex:none;width:44px;height:44px;border-radius:50%;border:0;display:grid;place-items:center;background:var(--pressed);cursor:pointer;transition:transform .25s cubic-bezier(.3,1.5,.5,1)}.stepper button:active{transform:scale(.88)}.stepper button:disabled{opacity:.35}.stepper-value{font-family:var(--font-display);font-size:28px;font-weight:600;font-variant-numeric:tabular-nums;letter-spacing:-.02em}.stepper.is-compact button{width:34px;height:34px}.stepper.is-compact .stepper-value{font-size:20px}", Rm = ".switch{flex:none;position:relative;width:51px;height:31px;padding:0;border:0;border-radius:999px;background:var(--label-3);cursor:pointer;transition:background-color .25s ease}.switch[aria-checked=true]{background:var(--tone)}.switch:disabled{opacity:.4;cursor:default}.switch:focus-visible{outline:2px solid var(--blue);outline-offset:2px}.switch-knob{position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 3px 8px #00000026,0 1px 1px #00000029;transition:transform .3s cubic-bezier(.3,1.4,.5,1),width .2s ease}.switch[aria-checked=true] .switch-knob{transform:translate(20px)}.switch:active .switch-knob{width:31px}.switch[aria-checked=true]:active .switch-knob{transform:translate(16px)}", Tm = ".text-field{flex:1;min-width:0;border:0;outline:none;background:none;padding:0;font:inherit;font-size:16px;text-align:right;color:var(--label-2)}.text-field:focus{color:var(--label)}.text-field::placeholder{color:var(--label-3)}", Pm = ".dial{position:relative;margin:0 auto;touch-action:none;user-select:none;-webkit-user-select:none}.dial svg{width:100%;height:100%;overflow:visible;cursor:grab}.dial.is-dragging svg{cursor:grabbing}.dial svg:focus-visible{outline:none}.dial svg:focus-visible .dial-knob{stroke:var(--blue);stroke-width:3}.dial-track{fill:none;stroke:var(--pressed);stroke-width:16;stroke-linecap:round}.dial-value{fill:none;stroke:var(--tone);stroke-width:16;stroke-linecap:round;filter:drop-shadow(0 0 8px color-mix(in srgb,var(--tone) 55%,transparent))}.dial-tick{stroke:var(--label-3);stroke-width:1.2;stroke-linecap:round}.dial-current{fill:var(--label)}.dial-knob{fill:#fff;filter:drop-shadow(0 2px 4px rgba(0,0,0,.3));transition:r .2s ease}.dial.is-dragging .dial-knob{r:13}.dial-center{position:absolute;top:0;right:0;bottom:0;left:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none}.dial-value-text{font-family:var(--font-display);font-size:64px;font-weight:300;letter-spacing:-.04em;line-height:1;font-variant-numeric:tabular-nums}.dial-deg{font-size:40px;vertical-align:top;margin-left:2px}.dial-sub{font-size:14px;color:var(--label-2);font-weight:500;margin:4px 0}", Im = ".active-devices{display:flex;flex-wrap:wrap;gap:8px}.active-devices-pill{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 10px 0 12px;border:0;border-radius:999px;background:var(--tile-on-bg);color:var(--tile-on-label);font-size:14px;font-weight:600;cursor:pointer}.active-devices-pill svg:first-child{color:var(--orange)}.active-devices-x{opacity:.4}", Om = '.big-clock{display:flex;flex-direction:column;align-items:center;text-align:center;padding:8px 0 6px}.big-clock-date{font-size:18px;font-weight:600;color:var(--label-2)}.big-clock-date:first-letter{text-transform:uppercase}.big-clock-time{font-family:"SF Pro Rounded",ui-rounded,var(--font-display);font-size:96px;font-weight:600;letter-spacing:-.03em;line-height:1;background:linear-gradient(180deg,var(--label),color-mix(in srgb,var(--label) 55%,transparent));-webkit-background-clip:text;background-clip:text;color:transparent;font-variant-numeric:tabular-nums}.big-clock-weather{display:inline-flex;align-items:center;gap:6px;margin-top:6px;font-size:15px;font-weight:500;color:var(--label-2)}', Dm = ".chip{display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 14px 0 11px;border-radius:999px;font-size:14px;font-weight:600;white-space:nowrap;transition:transform .25s cubic-bezier(.3,1.5,.5,1)}button.chip:active{transform:scale(.94)}.chip-icon{color:var(--tone, var(--label-2))}.chip-row{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:-4px -16px;padding:4px 16px}.chip-row::-webkit-scrollbar{display:none}", Bm = ".control-grid-wrap{container-type:inline-size}.control-grid{--g: 14px;display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:calc((100cqi - 3 * var(--g)) / 4);grid-auto-flow:dense;gap:var(--g)}@container (min-width: 620px){.control-grid{grid-template-columns:repeat(8,1fr);grid-auto-rows:calc((100cqi - 7 * var(--g)) / 8)}}.control-cell{min-width:0;display:grid}.control-cell>*{min-width:0;min-height:0}.control-1x1{place-items:center}.control-1x1>.round-toggle{width:100%}.control-1x2{grid-row:span 2}.control-2x1{grid-column:span 2}.control-2x2{grid-column:span 2;grid-row:span 2}.control-4x1{grid-column:span 4}.control-cell>.light-pill,.control-cell>.thermostat-tile,.control-cell>.mini-player,.control-cell>.cover-bar{min-height:0;height:100%!important}", Um = ".cover-bar{border-radius:var(--radius-m);--fill: rgba(255, 255, 255, .92);background:var(--glass-bg);-webkit-backdrop-filter:blur(var(--glass-blur)) saturate(180%);backdrop-filter:blur(var(--glass-blur)) saturate(180%);box-shadow:inset 0 1px 0 var(--glass-highlight),inset 0 0 0 1px var(--glass-edge),var(--glass-shadow)}.cover-bar-content{height:100%;display:flex;align-items:center;gap:12px;padding:0 18px}.cover-bar-name{flex:1;min-width:0;font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cover-bar-value{font-size:15px;font-weight:600;font-variant-numeric:tabular-nums}", Wm = ".widget.cover-widget{flex-direction:row;gap:10px}.cover-widget-item{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0}.cover-widget-item .widget-small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}.cover-widget-slider{flex:1;width:100%;border-radius:16px;--fill: var(--indigo);--on-fill: #fff}.cover-widget-value{position:absolute;left:0;right:0;bottom:8px;text-align:center;font-size:13px;font-weight:700}", Km = ".date-header h1{margin:0;font-family:var(--font-display);font-size:34px;font-weight:700;letter-spacing:-.02em}.date-header-kicker{font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.04em}", Qm = ".widget.energy-widget{align-items:center;justify-content:center;gap:2px;text-align:center}.energy-widget-watt{margin-top:8px;font-family:var(--font-display);font-size:22px;font-weight:600}", Gm = '.entity-rows{border-radius:var(--radius-m);overflow:hidden}.entity-row{position:relative}.entity-row+.entity-row:before{content:"";position:absolute;top:0;left:58px;right:0;height:.5px;background:var(--label-3)}.entity-row-main{display:flex;align-items:center;gap:12px;min-height:56px;padding:8px 16px}.entity-row-main[role=button]{cursor:pointer}.entity-row-main[role=button]:active{background:var(--pressed)}.entity-row-icon{flex:none;width:30px;height:30px;border-radius:8px;display:grid;place-items:center;color:#fff}.entity-row-text{flex:1;min-width:0;display:flex;flex-direction:column}.entity-row-name{font-size:16px}.entity-row-status{font-size:13px;color:var(--label-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.entity-row-extra{display:flex;flex-direction:column;gap:14px;padding:4px 16px 16px 58px;animation:entity-row-open .3s ease}@keyframes entity-row-open{0%{opacity:0;transform:translateY(-6px)}}.entity-row-slider{height:30px;--fill: var(--orange)}', qm = ".tile{--accent: var(--yellow);display:flex;align-items:center;gap:12px;min-height:68px;padding:12px 14px 12px 12px;border-radius:var(--radius-m);text-align:left;transition:transform .25s cubic-bezier(.3,1.5,.5,1),background-color .25s ease}.tile[data-domain=switch]{--accent: var(--green)}.tile[data-domain=fan]{--accent: var(--teal)}.tile:active{transform:scale(.95)}.tile:disabled{opacity:.45;cursor:default;transform:none}.tile-icon{flex:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--pressed);color:var(--label-2);transition:background-color .25s ease,color .25s ease}.tile-text{display:flex;flex-direction:column;min-width:0}.tile-name{font-size:15px;font-weight:600;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}.tile-state{font-size:13px;color:var(--label-2)}.tile.is-on{background:var(--tile-on-bg);color:var(--tile-on-label)}.tile.is-on .tile-icon{background:var(--accent);color:#fff}.tile.is-on[data-domain=light] .tile-icon{color:#3a2a00}.tile.is-on .tile-state{color:#0000008c}", Ym = ".filter-chips button{flex:none;height:34px;padding:0 14px;border:0;border-radius:999px;background:var(--pressed);font-size:14px;font-weight:600;cursor:pointer;color:var(--label)}.filter-chips button.is-active{background:var(--label);color:#fff}@media(prefers-color-scheme:dark){.filter-chips button.is-active{color:#000}}", Xm = ".glass-button{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;padding:0;font-size:15px;font-weight:600;letter-spacing:.02em;transition:transform .25s cubic-bezier(.3,1.5,.5,1)}.glass-button:active{transform:scale(.9)}", Jm = ".lightbar{border-radius:var(--radius-m);background:var(--glass-bg);-webkit-backdrop-filter:blur(var(--glass-blur)) saturate(180%);backdrop-filter:blur(var(--glass-blur)) saturate(180%);box-shadow:inset 0 1px 0 var(--glass-highlight),inset 0 0 0 1px var(--glass-edge),var(--glass-shadow)}.lightbar-toggle{width:100%;border:0;padding:0;text-align:left}.lightbar-toggle .level-fill{transition:transform .35s ease}.lightbar-toggle .level-layer-on{transition:clip-path .35s ease}.lightbar-toggle:active{transform:scale(.98)}.lightbar-toggle:disabled{opacity:.45}.lightbar-content{height:100%;display:flex;align-items:center;gap:12px;padding:0 18px}.lightbar-text{flex:1;min-width:0;display:flex;flex-direction:column}.lightbar-name{font-size:16px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lightbar-sub{font-size:13px;opacity:.6}.lightbar-value{font-size:15px;font-weight:600;font-variant-numeric:tabular-nums}.level-layer-on .lightbar-sub{opacity:.55}", e7 = ".light-card{display:flex;flex-direction:column;gap:10px;padding:6px;border-radius:24px;transition:box-shadow .4s ease}.light-card.is-on{box-shadow:inset 0 1px 0 var(--glass-highlight),inset 0 0 0 1px var(--glass-edge),0 12px 40px -12px var(--licht)}.light-card .lightbar{border-radius:19px;background:var(--pressed);box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}.light-card-kelvin{margin:0 6px 6px}", t7 = ".light-pill{--fill: rgba(255, 255, 255, .96);width:100%;height:100%;min-height:140px;border-radius:30px;background:var(--glass-bg);box-shadow:inset 0 0 0 1px var(--glass-edge);-webkit-backdrop-filter:blur(var(--glass-blur));backdrop-filter:blur(var(--glass-blur))}.light-pill-content{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;padding:14px 6px;text-align:center}.light-pill-name{font-size:11px;font-weight:600;margin-bottom:auto;line-height:1.2;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.light-pill-value{font-size:13px;font-weight:600;font-variant-numeric:tabular-nums}", n7 = ".widget.lights-on-tile{position:relative;justify-content:flex-end;padding:16px;background:radial-gradient(90% 70% at 20% 10%,color-mix(in srgb,var(--yellow) 40%,transparent),transparent),var(--glass-bg)}.lights-on-tile-off{position:absolute;top:12px;right:12px;width:38px;height:38px;border:0;border-radius:50%;display:grid;place-items:center;background:var(--label);color:#fff;cursor:pointer}@media(prefers-color-scheme:dark){.lights-on-tile-off{color:#000}}", a7 = '.lights-summary{position:relative;display:flex;align-items:flex-end;justify-content:space-between;gap:16px}.lights-summary:before{content:"";position:absolute;z-index:-1;left:-60px;top:-120px;width:340px;height:300px;border-radius:50%;background:radial-gradient(closest-side,var(--gloed),transparent);opacity:.55;filter:blur(10px);transition:background .6s ease;pointer-events:none}.lights-summary-big{display:flex;align-items:flex-end;gap:10px}.lights-summary-count{font-family:var(--font-display);font-size:96px;font-weight:200;line-height:.85;letter-spacing:-.05em}.lights-summary-label{display:flex;flex-direction:column;font-size:22px;font-weight:600;padding-bottom:4px}.lights-summary-label small{font-size:14px;font-weight:500;color:var(--label-2)}.lights-summary-off{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 16px;border:0;border-radius:999px;background:var(--label);color:#fff;font-weight:600;font-size:15px;cursor:pointer}@media(prefers-color-scheme:dark){.lights-summary-off{color:#000}}.lights-summary-off:active{transform:scale(.95)}', r7 = '.list-group{border-radius:var(--radius-l);overflow:hidden}.list-row{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:8px 16px;border:0;background:none;text-align:left;font-size:16px}button.list-row{cursor:pointer}button.list-row:active{background:var(--pressed)}.list-row{position:relative}.list-row+.list-row:before{content:"";position:absolute;top:0;left:58px;right:0;height:.5px;background:var(--label-3)}.list-row-icon{flex:none;width:30px;height:30px;border-radius:8px;display:grid;place-items:center;color:#fff}.list-row-label{flex:1}.list-row-value{color:var(--label-2)}.list-row-chevron{color:var(--label-3)}', l7 = ".media-widget{display:flex;gap:14px;align-items:stretch;min-height:150px;padding:14px;border-radius:24px}.media-widget-art{flex:none;aspect-ratio:1;height:auto;align-self:stretch;border-radius:16px;background:linear-gradient(135deg,var(--pink),var(--orange) 55%,var(--yellow));box-shadow:0 6px 16px #00000040}.media-widget-body{flex:1;min-width:0;display:flex;flex-direction:column}.media-widget-source{font-size:12px;font-weight:600;color:var(--label-2)}.media-widget-title{font-size:16px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.media-widget-artist{font-size:12px;color:var(--label-2)}.media-widget-ctrl{display:flex;align-items:center;justify-content:space-between;margin-top:auto}.media-widget-ctrl button{width:40px;height:40px;border:0;border-radius:50%;background:none;display:grid;place-items:center;cursor:pointer}.media-widget-ctrl button:active{background:var(--pressed)}", i7 = ".mini-player{display:flex;align-items:center;gap:12px;min-height:72px;padding:10px 12px;border-radius:26px}.mini-player-art{flex:none;width:50px;height:50px;border-radius:13px;background:linear-gradient(135deg,var(--pink),var(--orange) 60%,var(--yellow));box-shadow:0 4px 12px #0003}.mini-player-text{flex:1;min-width:0;display:flex;flex-direction:column}.mini-player-title{font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mini-player-sub{font-size:13px;color:var(--label-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mini-player-btn{flex:none;width:40px;height:40px;border:0;border-radius:50%;background:none;display:grid;place-items:center;cursor:pointer}.mini-player-btn:active{background:var(--pressed)}", o7 = ".page{position:absolute;top:0;right:0;bottom:0;left:0}.page-scroll{height:100%;overflow-y:auto;overscroll-behavior:contain;padding:calc(var(--veilig-boven) + 64px) 16px calc(var(--veilig-onder) + 40px);padding-left:max(16px,var(--veilig-links));padding-right:max(16px,var(--veilig-rechts))}.page-content{max-width:920px;margin:0 auto;display:flex;flex-direction:column;gap:28px}.page-hero h1{margin:0;font-family:var(--font-display);font-size:34px;font-weight:700;letter-spacing:-.02em;line-height:1.1}.page-hero p{margin:4px 0 0;font-size:15px;color:var(--label-2)}", s7 = '.page-stack{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden}.page-stack-item{position:absolute;top:0;right:0;bottom:0;left:0;background:var(--wallpaper);will-change:transform}.page-stack-item.is-hidden{visibility:hidden}.page-stack-item:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:50;background:#000;opacity:0;pointer-events:none}.page-stack-item.is-entering{z-index:2;animation:stack-in .5s cubic-bezier(.32,.72,0,1) both;box-shadow:-10px 0 40px #00000040}.page-stack-item.is-covered{z-index:1;animation:stack-cover .5s cubic-bezier(.32,.72,0,1) both}.page-stack-item.is-covered:after{animation:stack-dim .5s cubic-bezier(.32,.72,0,1) both}.page-stack-item.is-leaving{z-index:2;pointer-events:none;animation:stack-out .5s cubic-bezier(.32,.72,0,1) both;box-shadow:-10px 0 40px #00000040}.page-stack-item.is-revealed{z-index:1;animation:stack-reveal .5s cubic-bezier(.32,.72,0,1) both}.page-stack-item.is-revealed:after{animation:stack-undim .5s cubic-bezier(.32,.72,0,1) both}@keyframes stack-in{0%{transform:translate(100%)}to{transform:none}}@keyframes stack-out{0%{transform:none}to{transform:translate(100%)}}@keyframes stack-cover{0%{transform:none}to{transform:translate(-30%)}}@keyframes stack-reveal{0%{transform:translate(-30%)}to{transform:none}}@keyframes stack-dim{0%{opacity:0}to{opacity:.25}}@keyframes stack-undim{0%{opacity:.25}to{opacity:0}}.page-stack-item.is-dragging{z-index:2;box-shadow:-10px 0 40px #00000040}.page-stack-item.is-peeking{z-index:1}.page-stack-item.is-peeking:after{opacity:var(--dim, .25);transition:opacity var(--dim-duur, 0ms) cubic-bezier(.32,.72,0,1)}.page-stack-edge{position:absolute;z-index:40;left:0;top:calc(var(--veilig-boven) + 64px);bottom:0;width:max(20px,var(--veilig-links));touch-action:none;cursor:grab}@media(prefers-reduced-motion:reduce){.page-stack-item{animation:none!important}.page-stack-item:after{animation:none!important}}', c7 = ".presence-avatars{display:flex}.presence-avatar{width:40px;height:40px;margin-right:-8px;border-radius:50%;display:grid;place-items:center;font-size:14px;font-weight:700;background:var(--gray);color:#fff;box-shadow:0 0 0 3px var(--glass-bg-strong);filter:grayscale(1);opacity:.6}.presence-avatar.is-home{background:linear-gradient(135deg,var(--teal),var(--blue));filter:none;opacity:1}.presence-avatar.is-home:nth-child(2n){background:linear-gradient(135deg,var(--pink),var(--orange))}.presence-text{margin:8px 0 0;color:var(--label-2);font-size:15px}", u7 = ".widget.quick-toggles{flex-direction:row;align-items:center;justify-content:space-around;gap:4px}.widget.quick-toggles .round-toggle{flex:1}", d7 = ".room-accordions{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px}.room-accordion{border-radius:28px;background:radial-gradient(120% 90% at 0% 0%,color-mix(in srgb,var(--kleur) 18%,transparent),transparent 70%),var(--glass-bg);transition:background .4s ease}.room-accordion.has-on{background:radial-gradient(120% 90% at 0% 0%,color-mix(in srgb,var(--kleur) var(--sterkte),transparent),transparent 75%),var(--glass-bg)}.room-accordion.is-open{grid-column:1 / -1}.room-accordion-head{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px;width:100%;min-height:128px;padding:16px;border:0;background:none;text-align:left;cursor:pointer;color:var(--label)}.room-accordion-icon{width:46px;height:46px;border-radius:15px;display:grid;place-items:center;background:var(--pressed);color:var(--label-2);margin-bottom:auto;flex-basis:46px}.room-accordion.has-on .room-accordion-icon{background:var(--kleur);color:#fff;box-shadow:0 6px 18px color-mix(in srgb,var(--kleur) 50%,transparent)}.room-accordion-text{flex:1 1 100%;display:flex;flex-direction:column}.room-accordion-name{font-size:18px;font-weight:700}.room-accordion-sub{font-size:13px;color:var(--label-2)}.room-accordion-caret{position:absolute;top:18px;right:18px;color:var(--label-3);transition:transform .3s ease}.room-accordion.is-open .room-accordion-caret{transform:rotate(180deg)}.room-accordion.is-open .room-accordion-head{min-height:0;flex-wrap:nowrap;align-items:center}.room-accordion.is-open .room-accordion-icon{margin:0}.room-accordion.is-open .room-accordion-text{flex:1}.room-accordion-body{display:flex;flex-direction:column;gap:10px;padding:0 12px 14px;animation:room-accordion-in .35s ease}@keyframes room-accordion-in{0%{opacity:0;transform:translateY(-8px)}}.room-accordion-toggles{display:flex;gap:16px;padding:0 4px 4px}.room-accordion-toggles:empty{display:none}.room-accordion-body .lightbar,.room-accordion-body .cover-bar{background:var(--pressed);box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}", m7 = ".room-card{display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-height:118px;padding:14px;border-radius:var(--radius-l);text-align:left;transition:transform .25s cubic-bezier(.3,1.5,.5,1)}.room-card:active{transform:scale(.96)}.room-card-top{display:flex;width:100%;justify-content:space-between;margin-bottom:auto}.room-card-icon{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--pressed);color:var(--label-2)}.room-card.has-on .room-card-icon{background:var(--yellow);color:#3a2a00}.room-card-chevron{color:var(--label-3)}.room-card-name{margin-top:12px;font-size:16px;font-weight:600}.room-card-details{font-size:13px;color:var(--label-2)}", p7 = ".room-climate{display:flex;align-items:center;gap:14px;padding:12px 14px 12px 18px;border-radius:var(--radius-m)}.room-climate-text{display:flex;flex-direction:column;width:92px;flex:none}.room-climate-name{font-size:14px;color:var(--label-2);font-weight:500}.room-climate-temp{font-family:var(--font-display);font-size:24px;font-weight:600;letter-spacing:-.02em}.room-climate-chart{flex:1;min-width:0}.room-climate-ring{font-size:12px}.room-climate-leeg{width:44px;flex:none}", f7 = ".widget.room-temps{gap:10px}.room-temps-row{display:grid;grid-template-columns:88px 1fr 44px 40px;align-items:center;gap:8px;font-size:14px}.room-temps-name{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.room-temps-bar{height:8px;border-radius:8px;background:var(--pressed);overflow:hidden}.room-temps-bar span{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,var(--blue),var(--orange))}.room-temps-temp{font-weight:600;text-align:right;font-variant-numeric:tabular-nums}.room-temps-hum{display:flex;align-items:center;gap:2px;font-size:11px;color:var(--blue)}.room-temps-foot{margin-top:auto}", h7 = '.room-words{padding:20px 4px;border-top:.5px solid var(--label-3)}.room-words-head{display:flex;align-items:baseline;justify-content:space-between}.room-words h2{margin:0;font-family:var(--font-display);font-size:30px;font-weight:700;letter-spacing:-.02em;color:var(--label-2);transition:color .3s ease}.room-words.has-on h2{color:var(--label)}.room-words-temp{font-family:var(--font-display);font-size:26px;font-weight:300;color:var(--label-2);font-variant-numeric:tabular-nums}.room-words-list{margin:8px 0 0;font-size:21px;line-height:1.6}.room-words-word{border:0;background:none;padding:0;font:inherit;font-weight:500;cursor:pointer;color:var(--label-3);transition:color .25s ease,text-shadow .25s ease}.room-words-word.is-on{color:var(--label);text-shadow:0 0 18px color-mix(in srgb,var(--yellow) 85%,transparent)}.room-words-word.is-on:after{content:"";display:block;height:3px;margin-top:-4px;border-radius:3px;background:var(--yellow)}.room-words-word:disabled{text-decoration:line-through;cursor:default}.room-words-sep{color:var(--label-3)}', g7 = ".scene-btn{display:flex;align-items:center;gap:10px;min-width:0;height:64px;padding:0 14px 0 10px;border:0;border-radius:999px;cursor:pointer;font-size:15px;font-weight:600;text-align:left;background:var(--glass-bg);-webkit-backdrop-filter:blur(var(--glass-blur)) saturate(180%);backdrop-filter:blur(var(--glass-blur)) saturate(180%);box-shadow:inset 0 1px 0 var(--glass-highlight),inset 0 0 0 1px var(--glass-edge),var(--glass-shadow);transition:transform .25s cubic-bezier(.3,1.5,.5,1)}.scene-btn:active{transform:scale(.95)}.scene-btn:focus-visible{outline:2px solid var(--blue);outline-offset:2px}.scene-btn-icon{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--tint);color:#fff;transition:background-color .25s ease,transform .3s cubic-bezier(.3,1.5,.5,1)}.scene-btn.is-done .scene-btn-icon{background:var(--green);transform:scale(1.08)}.scene-btn-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.scene-btn-compact{height:46px;gap:8px;padding:0 12px 0 6px;font-size:14px}.scene-btn-compact .scene-btn-icon{width:34px;height:34px}", v7 = ".widget.scene-grid{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:6px;padding:8px}.scene-grid-btn{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;min-width:0;padding:10px;border:0;border-radius:18px;background:var(--pressed);cursor:pointer;font-size:13px;font-weight:600;text-align:left;color:var(--label);transition:transform .2s ease}.scene-grid-btn:active{transform:scale(.94)}.scene-grid-btn svg{color:var(--indigo)}.scene-grid-btn span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}", A7 = ".search-field{display:flex;align-items:center;gap:8px;height:40px;padding:0 12px;border-radius:12px;background:var(--pressed);color:var(--label-2)}.search-field input{flex:1;min-width:0;border:0;background:none;outline:none;font:inherit;font-size:17px;color:var(--label)}.search-field input::placeholder{color:var(--label-2)}.search-field input::-webkit-search-cancel-button{display:none}.search-field button{border:0;background:none;padding:0;color:var(--label-2);display:grid;cursor:pointer}", x7 = ".section{display:flex;flex-direction:column;gap:12px}.section-head{display:flex;align-items:baseline;justify-content:space-between;padding:0 4px}.section-head h2{margin:0;font-family:var(--font-display);font-size:20px;font-weight:700;letter-spacing:-.01em}.section-note{margin:-4px 0 0;padding:0 16px;font-size:13px;line-height:1.35;color:var(--label-2)}", Z7 = ".sortable .list-row{padding-right:4px}.sortable-row{background:transparent;transition:transform .22s cubic-bezier(.2,.8,.2,1)}.sortable-row.is-dragging{z-index:2;transition:none;background:var(--glass-bg-strong);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);box-shadow:0 10px 30px #00000040;border-radius:12px}.sortable.is-sorting .list-row:before{opacity:0}.sortable-main{flex:1;min-width:0;display:flex;align-items:center;gap:12px;align-self:stretch;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left}button.sortable-main{cursor:pointer}.sortable-handle{flex:none;display:grid;place-items:center;width:44px;height:36px;border:0;background:none;color:var(--label-3);cursor:grab;touch-action:none}.sortable-handle:active{cursor:grabbing;color:var(--label-2)}.sortable-handle:focus-visible{outline:2px solid var(--blue);outline-offset:-4px;border-radius:10px}", y7 = ".stat-card{display:flex;flex-direction:column;gap:2px;padding:14px 16px;border-radius:var(--radius-l);min-height:112px}.stat-card-icon{color:var(--tone);margin-bottom:auto}.stat-card-value{margin-top:10px;font-family:var(--font-display);font-size:30px;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.stat-card-label{font-size:13px;color:var(--label-2)}", w7 = ".suggestion-card{padding:18px 18px 16px;border-radius:30px;background:radial-gradient(90% 120% at 100% 0%,color-mix(in srgb,var(--purple) 35%,transparent),transparent 60%),radial-gradient(80% 100% at 0% 100%,color-mix(in srgb,var(--blue) 30%,transparent),transparent 60%),var(--glass-bg)}.suggestion-card-kicker{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--purple)}.suggestion-card h1{margin:6px 0 4px;font-family:var(--font-display);font-size:28px;font-weight:700;letter-spacing:-.02em}.suggestion-card p{margin:0;font-size:16px;line-height:1.4;color:var(--label-2)}.suggestion-card-cta{display:inline-flex;align-items:center;gap:8px;margin-top:14px;height:42px;padding:0 18px;border:0;border-radius:999px;background:var(--blue);color:#fff;font-weight:600;font-size:15px;cursor:pointer;box-shadow:0 6px 18px color-mix(in srgb,var(--blue) 40%,transparent)}.suggestion-card-cta:active{transform:scale(.96)}", E7 = ".tabbar-wrap{position:absolute;z-index:20;left:0;right:0;bottom:max(14px,var(--veilig-onder));display:flex;justify-content:center;padding:0 20px;pointer-events:none}.tabbar{pointer-events:auto;display:grid;grid-template-columns:repeat(var(--count),1fr);width:min(100%,400px);height:64px;padding:4px;border-radius:999px}.tabbar-indicator{position:absolute;top:4px;bottom:4px;left:4px;width:calc((100% - 8px) / var(--count));border-radius:999px;background:var(--pressed);box-shadow:inset 0 0 0 1px var(--glass-edge);transform:translate(calc(100% * var(--index)));transition:transform .5s cubic-bezier(.3,1.35,.5,1)}.tabbar-item{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:0;background:none;padding:0;cursor:pointer;border-radius:999px;color:var(--label);font-size:10px;font-weight:600;letter-spacing:.01em;transition:color .2s ease,transform .25s cubic-bezier(.3,1.5,.5,1)}.tabbar-item:active{transform:scale(.92)}.tabbar-item.is-active{color:var(--blue)}.tabbar-item:focus-visible{outline:2px solid var(--blue);outline-offset:-2px}", H7 = ".widget.thermo-ring-widget{align-items:center;justify-content:space-between;text-align:center}.thermo-ring-widget-value{font-size:20px;font-weight:600;font-variant-numeric:tabular-nums}.thermo-ring-widget-steps{display:flex;align-items:center;justify-content:space-between;width:100%;font-size:11px;color:var(--label-2)}.thermo-ring-widget-steps button{width:30px;height:30px;border:0;border-radius:50%;display:grid;place-items:center;background:var(--pressed);cursor:pointer}", M7 = ".thermo-card{border-radius:var(--radius-m)}.thermo-card.is-heating{background:radial-gradient(80% 140% at 0% 50%,color-mix(in srgb,var(--tone) 22%,transparent),transparent 70%),var(--glass-bg)}.thermo-card-head{display:flex;align-items:center;gap:12px;min-height:64px;padding:8px 14px 8px 12px;cursor:pointer}.thermo-card-head:focus-visible{outline:2px solid var(--blue);outline-offset:-2px;border-radius:inherit}.thermo-card-icon{flex:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--pressed);color:var(--label-2)}.thermo-card.is-heating .thermo-card-icon{background:var(--tone);color:#fff}.thermo-card-text{flex:1;min-width:0;display:flex;flex-direction:column}.thermo-card-name{font-size:16px;font-weight:600}.thermo-card-status{font-size:13px;color:var(--label-2)}.thermo-card-caret{flex:none;color:var(--label-3);transition:transform .3s ease}.thermo-card.is-open .thermo-card-caret{transform:rotate(180deg)}.thermo-card-body{display:flex;flex-direction:column;gap:14px;padding:0 14px 16px;animation:thermo-open .35s ease}@keyframes thermo-open{0%{opacity:0;transform:translateY(-8px)}}", V7 = ".thermostat-panel{display:flex;flex-direction:column;align-items:stretch;gap:16px;padding:16px;border-radius:36px}", k7 = ".thermostat-presets{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}", b7 = ".thermostat-sentence{display:flex;align-items:center;gap:8px;margin:10px 0 0;font-size:17px;color:var(--label-2)}.thermostat-sentence strong{font-size:21px;color:var(--orange);font-variant-numeric:tabular-nums;min-width:56px;text-align:center}.thermostat-sentence button{width:30px;height:30px;border:0;border-radius:50%;display:grid;place-items:center;background:var(--pressed);cursor:pointer}", _7 = ".thermostat-tile{display:flex;flex-direction:column;min-height:180px;padding:14px;border-radius:26px}.thermostat-tile-label{font-size:13px;font-weight:600;color:var(--label-2)}.thermostat-tile-now{margin-top:auto;font-family:var(--font-display);font-size:44px;font-weight:300;letter-spacing:-.04em;line-height:1.1}.thermostat-tile-sub{font-size:12px;color:var(--label-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.thermostat-tile .stepper{margin-top:8px}", L7 = '.topbar{position:absolute;z-index:10;top:0;left:0;right:0;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;padding:calc(var(--veilig-boven) + 8px) 16px 8px;pointer-events:none}.topbar>*{pointer-events:auto}.topbar:before{content:"";position:absolute;top:0;right:0;bottom:-24px;left:0;z-index:-1;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);-webkit-mask-image:linear-gradient(#000 55%,transparent);mask-image:linear-gradient(#000 55%,transparent);opacity:0;transition:opacity .25s ease}.topbar.is-compact:before{opacity:1}.topbar-side{display:flex;gap:8px;min-width:44px}.topbar-trailing{justify-content:flex-end}.topbar-title{font-family:var(--font-display);font-size:17px;font-weight:600;opacity:0;transform:translateY(6px);transition:opacity .2s ease,transform .25s ease;white-space:nowrap}.topbar.is-compact .topbar-title{opacity:1;transform:none}', j7 = ".weather-sentence{padding-bottom:12px}.weather-sentence-greet{margin:0 0 6px;font-size:17px;font-weight:600;color:var(--label-2)}.weather-sentence h1{margin:0;font-family:var(--font-display);font-size:34px;font-weight:600;line-height:1.15;letter-spacing:-.025em}.weather-sentence em{font-style:normal;color:var(--orange)}", S7 = ".widget.weather-tile{padding:16px;background:linear-gradient(160deg,color-mix(in srgb,var(--blue) 45%,transparent),transparent 80%),var(--glass-bg)}.weather-tile-icon{color:var(--yellow);margin-bottom:auto;filter:drop-shadow(0 4px 10px rgba(0,0,0,.2))}.weather-tile-meta{display:flex;align-items:center;gap:4px;margin-top:6px;font-size:12px;color:var(--label-2)}.weather-tile-meta svg:nth-of-type(2){margin-left:8px}", N7 = ".widget.weather-widget{background:linear-gradient(180deg,#3b82d6,#6ab0f0);color:#fff}.widget.weather-widget .widget-small{color:#ffffffd9}.weather-widget-icon{margin-top:auto;color:#ffe066}", F7 = '.home-hero h1{margin:0;font-family:var(--font-display);font-size:40px;font-weight:700;letter-spacing:-.03em;line-height:1.05}.home-hero h1 span{color:var(--label-2)}.home-hero p{display:flex;align-items:center;gap:6px;margin:10px 0 0;font-size:16px;font-weight:500;color:var(--label-2)}.home-hero p svg{color:var(--orange)}.home-rail{position:relative;display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:-14px -16px -48px;padding:14px 16px 48px;scroll-padding:0 16px}.home-rail::-webkit-scrollbar{display:none}.home-card{flex:0 0 min(82%,340px);scroll-snap-align:start;display:flex;flex-direction:column;min-height:300px;padding:20px;border-radius:34px;background:radial-gradient(120% 80% at 100% 0%,color-mix(in srgb,var(--tint) 45%,transparent),transparent 70%),var(--glass-bg);cursor:pointer;transition:transform .35s cubic-bezier(.3,1.3,.5,1),opacity .3s ease,box-shadow .3s ease}.home-card-top{display:flex;justify-content:space-between;align-items:flex-start}.home-card-icon{width:50px;height:50px;border-radius:16px;display:grid;place-items:center;background:var(--tint);color:#fff;box-shadow:0 6px 16px color-mix(in srgb,var(--tint) 45%,transparent)}.home-card-temp{display:flex;align-items:center;gap:4px;font-family:var(--font-display);font-size:28px;font-weight:300;letter-spacing:-.03em}.home-flame{color:var(--orange)}.home-card h2{margin:auto 0 0;font-family:var(--font-display);font-size:30px;font-weight:700;letter-spacing:-.02em}.home-card p{margin:2px 0 16px;font-size:14px;color:var(--label-2)}.home-card-toggles{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.home-more{margin-top:10px;font-size:12px;font-weight:600;color:var(--label-2);text-align:center}.home-dots{display:flex;justify-content:center;gap:8px;margin-top:-14px}.home-dots button{width:7px;height:7px;padding:0;border:0;border-radius:99px;background:var(--label-3);cursor:pointer;transition:width .3s ease,background-color .3s ease}.home-dots button[aria-selected=true]{width:22px;background:var(--label)}.home-list{display:flex;flex-direction:column;gap:10px}.home-row{display:flex;align-items:center;justify-content:space-between;min-height:64px;padding:0 16px 0 18px;border-radius:var(--radius-m);font-size:16px;font-weight:600}.home-scenes{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.home-block{margin:6px 0}.home-subtitle{margin:0 4px 8px;font-size:15px;font-weight:600;color:var(--label-2)}.home-card:not(.is-active){transform:scale(.95);opacity:.72}.home-card.is-active{box-shadow:inset 0 1px 0 var(--glass-highlight),inset 0 0 0 1.5px color-mix(in srgb,var(--tint) 55%,var(--glass-edge)),0 16px 40px -14px color-mix(in srgb,var(--tint) 55%,transparent)}.home-sfeer,.home-sfeer:before,.home-sfeer:after{position:absolute;top:0;right:0;bottom:0;left:0;transition:background-color .7s ease}.home-sfeer{background-color:color-mix(in srgb,var(--sfeer) 16%,#f2f2f7)}.home-sfeer:before,.home-sfeer:after{content:""}.home-sfeer:before{background-color:color-mix(in srgb,var(--sfeer) 42%,#fff);-webkit-mask-image:radial-gradient(75% 55% at 90% 0%,#000 0%,transparent 72%);mask-image:radial-gradient(75% 55% at 90% 0%,#000 0%,transparent 72%)}.home-sfeer:after{background-color:color-mix(in srgb,var(--sfeer) 30%,#fff);-webkit-mask-image:radial-gradient(70% 50% at 0% 95%,#000 0%,transparent 70%);mask-image:radial-gradient(70% 50% at 0% 95%,#000 0%,transparent 70%)}@media(prefers-color-scheme:dark){.home-sfeer{background-color:color-mix(in srgb,var(--sfeer) 12%,#050507)}.home-sfeer:before{background-color:color-mix(in srgb,var(--sfeer) 38%,#050507)}.home-sfeer:after{background-color:color-mix(in srgb,var(--sfeer) 22%,#050507)}}.home-wrap{position:absolute;top:0;right:0;bottom:0;left:0}.home-wrap .page-content :is(.glass,.lightbar,.scene-btn,.cover-bar,.round-toggle-btn){-webkit-backdrop-filter:none;backdrop-filter:none}.home-wrap .page-content :is(.glass:not(.home-card),.scene-btn,.cover-bar),.home-wrap .page-content .lightbar:not(.light-card .lightbar){background-color:color-mix(in srgb,var(--sfeer) 18%,var(--glass-bg));transition:background-color .7s ease,box-shadow .4s ease,transform .3s cubic-bezier(.3,1.5,.5,1)}.home-leeg{margin:4px 4px 0;font-size:15px;color:var(--label-2)}.onderdeel-los{padding:16px;border-radius:var(--radius-l)}', C7 = ".settings-body{display:contents;border:0;margin:0;padding:0;min-width:0}.settings-body:disabled .list-group{opacity:.5}.settings .list-row-label.is-dim{color:var(--label-2)}.settings-banner{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border-radius:var(--radius-l)}.settings-banner p{margin:0;font-size:15px;line-height:1.4}.settings-danger{color:var(--red);cursor:pointer}.settings-danger:active{background:var(--pressed)}.settings-veldnaam{flex:none}.settings-sub{display:block;margin-top:1px;font-size:13px;color:var(--label-2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.settings .list-row-label{min-width:0}.settings button.list-row:disabled{cursor:default}.settings button.list-row:disabled:active{background:none}.settings-iconen{display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:8px;padding:12px;border-radius:var(--radius-l)}.settings-iconen button{aspect-ratio:1;display:grid;place-items:center;border:0;border-radius:50%;background:var(--pressed);color:var(--label-2);cursor:pointer;transition:background-color .2s ease,color .2s ease,transform .2s ease}.settings-iconen button:active{transform:scale(.92)}.settings-iconen button[aria-checked=true]{background:var(--kamer, var(--blue));color:#fff}.settings-kleuren{display:grid;grid-template-columns:repeat(auto-fill,minmax(36px,1fr));gap:10px;padding:14px;border-radius:var(--radius-l)}.settings-kleuren button{aspect-ratio:1;border:0;border-radius:50%;padding:0;background:var(--kleur);color:#fff;font:inherit;font-size:14px;font-weight:700;cursor:pointer;transition:transform .2s ease,box-shadow .2s ease}.settings-kleuren button:active{transform:scale(.9)}.settings-kleuren button.is-auto{background:none;color:var(--kleur);box-shadow:inset 0 0 0 2px var(--kleur)}.settings-kleuren button[aria-checked=true]{box-shadow:0 0 0 3px var(--glass-bg-strong, rgba(0, 0, 0, .4)),0 0 0 5px var(--kleur)}.settings-kleuren button.is-auto[aria-checked=true]{box-shadow:inset 0 0 0 2px var(--kleur),0 0 0 3px var(--glass-bg-strong, rgba(0, 0, 0, .4)),0 0 0 5px var(--kleur)}", z7 = ':host{display:block;height:100%;color-scheme:light dark;--veilig-boven: var(--safe-area-inset-top, env(safe-area-inset-top, 0px));--veilig-onder: var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px));--veilig-links: var(--safe-area-content-inset-left, var(--safe-area-inset-left, env(safe-area-inset-left, 0px)));--veilig-rechts: var(--safe-area-content-inset-right, var(--safe-area-inset-right, env(safe-area-inset-right, 0px)));--font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", system-ui, sans-serif;--font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", system-ui, sans-serif;--radius-xl: 30px;--radius-l: 24px;--radius-m: 18px;--gap: 12px;--blue: #007aff;--yellow: #ffcc00;--orange: #ff9500;--green: #34c759;--teal: #30b0c7;--red: #ff3b30;--gray: #8e8e93;--purple: #af52de;--pink: #ff2d55;--indigo: #5856d6;--label: rgba(0, 0, 0, .88);--label-2: rgba(60, 60, 67, .62);--label-3: rgba(60, 60, 67, .32);--glass-bg: rgba(255, 255, 255, .42);--glass-bg-strong: rgba(255, 255, 255, .68);--glass-edge: rgba(255, 255, 255, .7);--glass-highlight: rgba(255, 255, 255, .95);--glass-sheen: rgba(255, 255, 255, .45);--glass-shadow: 0 10px 30px rgba(20, 30, 60, .1), 0 1px 3px rgba(20, 30, 60, .06);--glass-blur: 22px;--pressed: rgba(0, 0, 0, .06);--tile-on-bg: rgba(255, 255, 255, .94);--tile-on-label: #000;--wallpaper: radial-gradient(60% 45% at 10% 5%, #ffd7a8 0%, transparent 70%), radial-gradient(55% 45% at 95% 15%, #a9d1ff 0%, transparent 70%), radial-gradient(70% 50% at 70% 95%, #d6c4ff 0%, transparent 70%), radial-gradient(50% 40% at 0% 80%, #b8f0dc 0%, transparent 70%), #eef0f6}@media(prefers-color-scheme:dark){:host{--blue: #0a84ff;--yellow: #ffd60a;--orange: #ff9f0a;--green: #30d158;--teal: #40c8e0;--red: #ff453a;--purple: #bf5af2;--pink: #ff375f;--indigo: #5e5ce6;--label: rgba(255, 255, 255, .94);--label-2: rgba(235, 235, 245, .62);--label-3: rgba(235, 235, 245, .3);--glass-bg: rgba(255, 255, 255, .08);--glass-bg-strong: rgba(40, 40, 46, .72);--glass-edge: rgba(255, 255, 255, .14);--glass-highlight: rgba(255, 255, 255, .28);--glass-sheen: rgba(255, 255, 255, .1);--glass-shadow: 0 10px 30px rgba(0, 0, 0, .35), 0 1px 3px rgba(0, 0, 0, .3);--pressed: rgba(255, 255, 255, .1);--tile-on-bg: rgba(255, 255, 255, .9);--tile-on-label: #000;--wallpaper: radial-gradient(60% 45% at 10% 5%, #4a2a12 0%, transparent 70%), radial-gradient(55% 45% at 95% 15%, #0f3260 0%, transparent 70%), radial-gradient(70% 50% at 70% 95%, #33215e 0%, transparent 70%), radial-gradient(50% 40% at 0% 80%, #0e3b31 0%, transparent 70%), #050507}}', $7 = "*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}.app{position:relative;height:100%;min-height:100%;overflow:hidden;font-family:var(--font);color:var(--label);-webkit-font-smoothing:antialiased}.wallpaper{position:absolute;top:0;right:0;bottom:0;left:0;background:var(--wallpaper)}button{font:inherit;color:inherit}.grid-2{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:var(--gap)}@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}", R7 = /* @__PURE__ */ Object.assign({
  "../components/Glass/Glass.css": bm,
  "../components/Widget/Widget.css": _m,
  "../components/controls/KelvinSlider/KelvinSlider.css": Lm,
  "../components/controls/LevelSlider/LevelSlider.css": jm,
  "../components/controls/Ring/Ring.css": Sm,
  "../components/controls/RoundToggle/RoundToggle.css": Nm,
  "../components/controls/Segmented/Segmented.css": Fm,
  "../components/controls/Select/Select.css": Cm,
  "../components/controls/Sparkline/Sparkline.css": zm,
  "../components/controls/Stepper/Stepper.css": $m,
  "../components/controls/Switch/Switch.css": Rm,
  "../components/controls/TextField/TextField.css": Tm,
  "../components/controls/ThermostatDial/ThermostatDial.css": Pm
}), T7 = /* @__PURE__ */ Object.assign({
  "../components/ActiveDevices/ActiveDevices.css": Im,
  "../components/BigClock/BigClock.css": Om,
  "../components/Chip/Chip.css": Dm,
  "../components/ControlGrid/ControlGrid.css": Bm,
  "../components/CoverBar/CoverBar.css": Um,
  "../components/CoverWidget/CoverWidget.css": Wm,
  "../components/DateHeader/DateHeader.css": Km,
  "../components/EnergyWidget/EnergyWidget.css": Qm,
  "../components/EntityRow/EntityRow.css": Gm,
  "../components/EntityTile/EntityTile.css": qm,
  "../components/FilterChips/FilterChips.css": Ym,
  "../components/GlassButton/GlassButton.css": Xm,
  "../components/LightBar/LightBar.css": Jm,
  "../components/LightCard/LightCard.css": e7,
  "../components/LightPill/LightPill.css": t7,
  "../components/LightsOnTile/LightsOnTile.css": n7,
  "../components/LightsSummary/LightsSummary.css": a7,
  "../components/ListGroup/ListGroup.css": r7,
  "../components/MediaWidget/MediaWidget.css": l7,
  "../components/MiniPlayer/MiniPlayer.css": i7,
  "../components/Page/Page.css": o7,
  "../components/PageStack/PageStack.css": s7,
  "../components/Presence/Presence.css": c7,
  "../components/QuickToggles/QuickToggles.css": u7,
  "../components/RoomAccordion/RoomAccordion.css": d7,
  "../components/RoomCard/RoomCard.css": m7,
  "../components/RoomClimateRow/RoomClimateRow.css": p7,
  "../components/RoomTemperatures/RoomTemperatures.css": f7,
  "../components/RoomWords/RoomWords.css": h7,
  "../components/SceneButton/SceneButton.css": g7,
  "../components/SceneGrid/SceneGrid.css": v7,
  "../components/SearchField/SearchField.css": A7,
  "../components/Section/Section.css": x7,
  "../components/SortableList/SortableList.css": Z7,
  "../components/StatCard/StatCard.css": y7,
  "../components/SuggestionCard/SuggestionCard.css": w7,
  "../components/TabBar/TabBar.css": E7,
  "../components/ThermoRingWidget/ThermoRingWidget.css": H7,
  "../components/ThermostatCard/ThermostatCard.css": M7,
  "../components/ThermostatPanel/ThermostatPanel.css": V7,
  "../components/ThermostatPresets/ThermostatPresets.css": k7,
  "../components/ThermostatSentence/ThermostatSentence.css": b7,
  "../components/ThermostatTile/ThermostatTile.css": _7,
  "../components/TopBar/TopBar.css": L7,
  "../components/WeatherSentence/WeatherSentence.css": j7,
  "../components/WeatherTile/WeatherTile.css": S7,
  "../components/WeatherWidget/WeatherWidget.css": N7
}), P7 = /* @__PURE__ */ Object.assign({ "../pages/HomePage.css": F7, "../pages/SettingsPage.css": C7 }), I7 = {}, O7 = [
  z7,
  $7,
  ...Object.values(R7),
  ...Object.values(T7),
  ...Object.values(P7),
  ...Object.values(I7)
].join(`
`);
function D7([, l, o, c, m]) {
  if (l !== "ruimte" || !o) return /* @__PURE__ */ u.jsx(hm, {});
  switch (c) {
    case "apparaten":
      return /* @__PURE__ */ u.jsx(Zm, { areaId: o });
    case "apparaat":
      return /* @__PURE__ */ u.jsx(ym, { areaId: o, entityId: m });
    case "onderdelen":
      return /* @__PURE__ */ u.jsx(wm, { areaId: o });
    case "onderdeel":
      return /* @__PURE__ */ u.jsx(Em, { areaId: o, partId: m });
    default:
      return /* @__PURE__ */ u.jsx(vm, { areaId: o });
  }
}
function B7(l) {
  const [o, c] = l;
  switch (o) {
    case "instellingen":
      return D7(l);
    case "ruimtes":
      return c ? /* @__PURE__ */ u.jsx(nm, { areaId: c }) : /* @__PURE__ */ u.jsx(em, {});
    case "klimaat":
      return /* @__PURE__ */ u.jsx(am, {});
    case "componenten":
      return /* @__PURE__ */ u.jsx(W4, {});
    default:
      return /* @__PURE__ */ u.jsx(W4, {});
  }
}
function U7() {
  const { hass: l } = g0(), { segments: o } = Oo(), c = g1();
  qd(l);
  const { bekend: m } = v1();
  return n.useLayoutEffect(() => (Q5(), gs), []), n.useEffect(() => q5(o.length === 0), [o.length]), /* @__PURE__ */ u.jsxs(G4.Provider, { value: { size: 24, weight: "regular" }, children: [
    /* @__PURE__ */ u.jsx("style", { children: O7 }),
    /* @__PURE__ */ u.jsxs("div", { className: "app", lang: "nl", children: [
      /* @__PURE__ */ u.jsx("div", { className: "wallpaper", "aria-hidden": !0 }),
      m && /* @__PURE__ */ u.jsx(
        km,
        {
          pageKey: o.join("/"),
          depth: o.length,
          onBack: (p) => c("/" + p),
          children: B7(o)
        }
      )
    ] })
  ] });
}
class W7 extends HTMLElement {
  constructor() {
    super(), this._shadow = this.attachShadow({ mode: "open" });
    for (const o of ["hass", "narrow", "route", "panel"])
      if (Object.prototype.hasOwnProperty.call(this, o)) {
        const c = this[o];
        delete this[o], this[o] = c;
      }
  }
  set hass(o) {
    this._hass = o, this._render();
  }
  get hass() {
    return this._hass;
  }
  set narrow(o) {
    this._narrow = o, this._render();
  }
  get narrow() {
    return this._narrow;
  }
  set route(o) {
    this._route = o, this._render();
  }
  get route() {
    return this._route;
  }
  set panel(o) {
    this._panel = o, this._render();
  }
  get panel() {
    return this._panel;
  }
  connectedCallback() {
    this.style.display = "block", this.style.height = "100%";
    const o = this.parentElement;
    (o == null ? void 0 : o.localName) === "ha-panel-custom" && (o.style.display = "block", o.style.height = "100%"), this._root || (this._root = yu.createRoot(this._shadow)), this._render();
  }
  // Home Assistant haalt de pagina weg als je naar een ander scherm gaat:
  // dan ruimen we React op, anders blijft alles op de achtergrond doorlopen.
  disconnectedCallback() {
    var o;
    (o = this._root) == null || o.unmount(), gs(), this._root = null;
  }
  _render() {
    !this._root || !this._hass || this._root.render(
      /* @__PURE__ */ u.jsx(
        Dd,
        {
          value: { hass: this._hass, narrow: this._narrow, route: this._route, panel: this._panel, element: this },
          children: /* @__PURE__ */ u.jsx(U7, {})
        }
      )
    );
  }
}
customElements.get("mijn-dashboard") || customElements.define("mijn-dashboard", W7);
