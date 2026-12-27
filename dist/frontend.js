// node_modules/preact/dist/preact.mjs
var n;
var t;
var i;
var r;
var u;
var f;
var o;
var e;
var l;
var c;
var a;
var s;
var h = {};
var p = [];
var v = /^m(i|n|o|s|text|space)$/;
var y = Array.isArray;
var d = p.slice;
var w = Object.assign;
function _(n) {
  n && n.parentNode && n.remove();
}
function b(i, r, u, f, o) {
  var e = { type: i, props: r, key: u, ref: f, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: undefined, __v: o || ++t, __i: -1, __u: 0 };
  return !o && n.vnode && n.vnode(e), e;
}
function M(n) {
  return n.children;
}
function $(n, t) {
  this.props = n, this.context = t, this.__g = 0;
}
function x(n, t) {
  if (t == null)
    return n.__ ? x(n.__, n.__i + 1) : null;
  for (var i;t < n.__k.length; t++)
    if ((i = n.__k[t]) && i.__e)
      return i.__e;
  return typeof n.type != "function" || n.props.__P ? null : x(n);
}
function S(n) {
  if ((n = n.__) && n.__c && !n.props.__P)
    return n.__e = null, n.__k.some(function(t) {
      return t && (n.__e = t.__e);
    }), S(n);
}
function C(t) {
  (8 & t.__g || !(t.__g |= 8) || !r.push(t) || f++) && u == n.debounceRendering || ((u = n.debounceRendering) || queueMicrotask)(j);
}
function j() {
  var t, i, u, e, l, c, a, s, h;
  try {
    for (i = 1;r.length; )
      r.length > i && r.sort(o), t = r.shift(), i = r.length, 8 & t.__g && (e = undefined, l = undefined, c = (l = (u = t).__v).__e, a = [], s = [], (h = u.__P) && ((e = w({ constructor: undefined }, l)).__v = l.__v + 1, n.vnode && n.vnode(e), N(h, e, l, u.__n, h.namespaceURI, 32 & l.__u ? [c] : null, a, c || x(l), 32 & l.__u, s), e.__v = l.__v, e.__.__k[e.__i] = e, z(a, e, s), l.__ = l.__e = null, e.__e != c && S(e)));
  } finally {
    r.length = f = 0;
  }
}
function L(n, t, i, r, u, f, o, e, l, c, a) {
  var s, v, y, d, w, _, g = r.__k || p, k = t.length;
  for (l = H(i, t, g, l, k), s = 0;s < k; s++)
    (y = i.__k[s]) != null && (v = ~y.__i && g[y.__i] || h, y.__i = s, _ = N(n, y, v, u, f, o, e, l, c, a), d = y.__e, (v.ref != y.ref || 8 & v.__u) && (v.ref && D(v.ref, null, y, v), y.ref && a.push(y.ref, y.__c || d, y)), w = w || d, 4 & y.__u ? (l = I(y, l, n, !v.__v), v.__e && (v.__e = null)) : typeof y.type == "function" && _ !== undefined ? l = _ : d && (l = d.nextSibling), y.__u &= -7);
  return i.__e = w, l;
}
function H(n, t, i, r, u) {
  var f, o, e, l, c, a, s, h, p, v, d = i.length, w = d, _ = 0, g = false, k = n.__k = Array(u);
  for (f = 0;f < u; f++)
    (o = t[f]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o != "object" || o.constructor == String ? o = k[f] = b(null, o) : y(o) ? o = k[f] = b(M, { children: o }) : o.constructor === undefined && o.__b ? o = k[f] = b(o.type, o.props, o.key, o.ref, o.__v) : k[f] = o, l = f + _, o.__ = n, o.__b = n.__b + 1, e = null, ~(c = o.__i = O(o, i, l, w)) && (w--, (e = i[c]) && (e.__u |= 2)), e && e.__v ? (o.__u |= 2, c == l - 1 ? _-- : c == l + 1 ? _++ : c != l && (c > l ? _-- : _++, g = true)) : (~c || (u > d ? _-- : u < d && _++), typeof o.type != "function" && (o.__u |= 4))) : k[f] = null;
  if (g) {
    for (a = [], s = [], f = 0;f < u; f++)
      if ((o = k[f]) && 2 & o.__u) {
        for (h = 0, p = a.length;h < p; )
          a[v = h + p >> 1] < o.__i ? h = v + 1 : p = v;
        a[h] = o.__i, s[f] = h + 1;
      }
    for (_ = a.length;f--; )
      s[f] && (s[f] == _ ? _-- : k[f].__u |= 4);
  }
  if (w)
    for (f = 0;f < d; f++)
      !(e = i[f]) || 2 & e.__u || (e.__e == r && (r = x(e)), E(e, e));
  return r;
}
function I(n, t, i, r) {
  var u, f, o;
  if (typeof n.type == "function") {
    if (n.props.__P)
      return t;
    if (u = n.__k)
      for (f = 0;f < u.length; f++)
        u[f] && (u[f].__ = n, t = I(u[f], t, i, false));
    return t;
  }
  for (t && !t.parentNode && (t = x(n)) && !t.parentNode && (t = null), o = t;o && o.nodeType == 8; )
    o = o.nextSibling;
  for (n.__e != o && (!r && i.moveBefore && n.__e.parentNode ? i.moveBefore(n.__e, t) : i.insertBefore(n.__e, t || null)), t = n.__e;(t = t && t.nextSibling) && t.nodeType == 8; )
    ;
  return t;
}
function O(n, t, i, r) {
  var u, f, o, { key: e, type: l } = n, c = t[i], a = c && !(2 & c.__u);
  if (c === null && e == null || a && e == c.key && l == c.type)
    return i;
  if (r > (a ? 1 : 0)) {
    for (u = i - 1, f = i + 1;u >= 0 || f < t.length; )
      if ((c = t[o = u >= 0 ? u-- : f++]) && !(2 & c.__u) && e == c.key && l == c.type)
        return o;
  }
  return -1;
}
function P(n, t, i) {
  i == null && (i = ""), t[0] == "-" ? n.setProperty(t, i) : n[t] = i;
}
function T(n, t, i, r, u) {
  var f, o;
  n:
    if (t == "style")
      if (typeof i == "string")
        n.style.cssText = i;
      else {
        if (typeof r == "string" && (n.style.cssText = r = ""), r)
          for (t in r)
            i && t in i || P(n.style, t, "");
        if (i)
          for (t in i)
            r && i[t] == r[t] || P(n.style, t, i[t]);
      }
    else if (t[0] == "o" && t[1] == "n")
      (n.__e || (n.__e = {}))[t] = i, i && r || (o = a[t] || (a[t] = q(t)), (n.__a || (n.__a = {}))[t] = c, f = t != (t = t.replace(l, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), i ? n.addEventListener(t, o, f) : n.removeEventListener(t, o, f));
    else {
      if (u == "http://www.w3.org/2000/svg")
        t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in n)
        try {
          n[t] = i == null ? "" : i;
          break n;
        } catch (n) {}
      typeof i == "function" || (i == null || i === false && t[4] != "-" ? n.removeAttribute(t) : n.setAttribute(t, t == "popover" && i == 1 ? "" : i));
    }
}
function q(t) {
  return function(i) {
    if (this.__e) {
      var r = this.__e[t];
      if (i[e] == null)
        i[e] = c++;
      else if (i[e] < this.__a[t])
        return;
      return r(n.event ? n.event(i) : i);
    }
  };
}
function N(t, i, r, u, f, o, e, l, c, a) {
  var s, h, v, d, g, k, b, m, S, C, j, H, I, A, O, P, T, q, N, z, D = i.type;
  if (i.constructor !== undefined)
    return null;
  if (128 & r.__u && (c = 32 & r.__u, s = r.__c.__z)) {
    if (i.__u |= c, h = o = [], s.nodeType == 8)
      for (v = 1, d = s.nextSibling;d; d = d.nextSibling) {
        if (d.nodeType == 8) {
          if (d.data.startsWith("$s"))
            v++;
          else if (d.data.startsWith("/$s") && !--v)
            break;
        }
        o.push(d);
      }
    else
      o.push(s);
    l = o[0];
  }
  (s = n.__b) && s(i);
  n:
    if (typeof D == "function") {
      g = e.length;
      try {
        if (C = i.props, j = (s = D.prototype) && s.render, H = (s = D.contextType) && u[s.__c], I = s ? H ? H.props.value : s.__ : u, r.__c ? 2 & (k = i.__c = r.__c).__g && (k.__g |= 1) : (j ? i.__c = k = new D(C, I) : (i.__c = k = new $(C, I), k.constructor = D, k.render = F), H && H.sub(k), k.state || (k.state = {}), k.__n = u, k.__g |= 8, k.__h = [], k.__k = []), j && (k.__s || (k.__s = k.state), D.getDerivedStateFromProps && (k.__s == k.state && (k.__s = w({}, k.__s)), w(k.__s, D.getDerivedStateFromProps(C, k.__s)))), b = k.props, m = k.state, k.__v = i, r.__c) {
          if (j && !D.getDerivedStateFromProps && C !== b && k.componentWillReceiveProps && k.componentWillReceiveProps(C, I), i.__v == r.__v && !(8 & k.__g) || !(4 & k.__g) && k.shouldComponentUpdate && k.shouldComponentUpdate(C, k.__s, I) === false) {
            i.__v != r.__v && (k.props = C, k.state = k.__s, k.__g &= -9), i.__e = r.__e, i.__k = r.__k, i.__k.some(function(n) {
              n && (n.__ = i);
            }), p.push.apply(k.__h, k.__k), k.__k = [], k.__h.length && e.push(k), l = x(r);
            break n;
          }
          k.componentWillUpdate && k.componentWillUpdate(C, k.__s, I), j && k.componentDidUpdate && k.__h.push(function() {
            k.componentDidUpdate(b, m, S);
          });
        } else
          j && !D.getDerivedStateFromProps && k.componentWillMount && k.componentWillMount(), j && k.componentDidMount && k.__h.push(k.componentDidMount);
        if (k.context = I, k.props = C, k.__P = t, k.__g &= -5, A = n.__r, O = 0, j)
          k.state = k.__s, k.__g &= -9, A && A(i), s = k.render(k.props, k.state, k.context), p.push.apply(k.__h, k.__k), k.__k = [];
        else
          do {
            k.__g &= -9, A && A(i), s = k.render(k.props, k.state, k.context), k.state = k.__s;
          } while (8 & k.__g && ++O < 25);
        k.state = k.__s, k.getChildContext && (u = w({}, u, k.getChildContext())), j && r.__c && k.getSnapshotBeforeUpdate && (S = k.getSnapshotBeforeUpdate(b, m)), P = s && s.type === M && s.key == null ? s.props.children : s, C.__P && (s = l, f = (t = C.__P).namespaceURI, c = o = null, r.props && r.props.__P != t && (r.__k.some(function(n) {
          n && E(n, n);
        }), r.__k = null), l = r.__k ? x(r, 0) : null), l = L(t, y(P) ? P : [P], i, r, u, f, o, e, l, c, a), C.__P && (i.__e = null, l = s), i.__u &= -161, 128 & r.__u && (k.__z = null), h && h.some(_), k.__h.length && e.push(k), 1 & k.__g && (k.__g &= -4);
      } catch (t) {
        if (e.length = g, i.__v = null, c || o)
          if (t.then) {
            if (T = 0, i.__u |= c ? 160 : 128, o) {
              for (~(N = o.indexOf(l || undefined)) || (N = o.length);(z = o[N - 1]) && z.nodeType == 8; )
                N--;
              for (;N < o.length; N++)
                if (z = o[N]) {
                  if (o[N] = null, z.nodeType == 8) {
                    if (z.data.startsWith("$s"))
                      T++ || (q = z);
                    else if (T && z.data.startsWith("/$s") && !--T) {
                      l = z;
                      break;
                    }
                  } else if (!T)
                    break;
                }
            }
            if (!q) {
              for (;l && l.nodeType == 8 && l.nextSibling; )
                l = l.nextSibling;
              q = l;
            }
            i.__c.__z || (i.__c.__z = q), i.__e = l;
          } else
            o && o.some(_);
        else
          i.__e = r.__e;
        i.__k || (i.__k = r.__k || []), t.then || V(i), n.__e(t, i, r);
      }
    } else
      l = i.__e = B(r.__e, i, r, u, f, o, e, c, a, t);
  return (s = n.diffed) && s(i), 128 & i.__u ? undefined : l;
}
function V(n) {
  n && (n.__c && (n.__c.__g |= 4), n.__k && n.__k.some(V));
}
function z(t, i, r) {
  for (var u = 0;u < r.length; )
    D(r[u++], r[u++], r[u++]);
  n.__c && n.__c(i, t), t.some(function(i) {
    try {
      t = i.__h, i.__h = [], t.some(function(n) {
        n.call(i);
      });
    } catch (t) {
      n.__e(t, i.__v);
    }
  });
}
function B(t, i, r, u, f, o, e, l, c, a) {
  var s, p, w, g, k, b, m, M, $, S = r.props || h, { props: C, type: j } = i;
  if (j == "svg" ? f = "http://www.w3.org/2000/svg" : j == "math" ? f = "http://www.w3.org/1998/Math/MathML" : f || (f = "http://www.w3.org/1999/xhtml"), o) {
    for (s = 0;s < o.length; s++)
      if ((k = o[s]) && (j ? k.localName == j : k.nodeType == 3)) {
        t = k, o[s] = null;
        break;
      }
  }
  if (!t) {
    if (M = a.ownerDocument || document, !j)
      return M.createTextNode(C);
    t = M.createElementNS(f, j, C.is && C), l && (n.__m && n.__m(i, o), l = false), o = null;
  }
  if (j) {
    if (a = j == "template" ? t.content : t, o = j == "textarea" && C.defaultValue != null ? null : o && d.call(a.childNodes), !l && o)
      for (S = {}, s = 0;s < t.attributes.length; s++)
        S[(k = t.attributes[s]).name] = k.value;
    for (s in S)
      k = S[s], s == "dangerouslySetInnerHTML" ? w = k : s == "children" || (s in C) || s == "value" && ("defaultValue" in C) || s == "checked" && ("defaultChecked" in C) || T(t, s, null, k, f);
    for (s in $ = 1 & r.__u, C)
      k = C[s], s == "children" ? g = k : s == "dangerouslySetInnerHTML" ? p = k : s == "value" ? b = k : s == "checked" ? m = k : l && typeof k != "function" || !(S[s] !== k || $ && k != null) || T(t, s, k, S[s], f);
    p ? (l || w && (p.__html == w.__html || p.__html == t.innerHTML) || (t.innerHTML = p.__html), i.__k = []) : (w && (t.textContent = ""), (j == "foreignObject" || f == "http://www.w3.org/1998/Math/MathML" && v.test(j)) && (f = "http://www.w3.org/1999/xhtml"), L(a, y(g) ? g : [g], i, r, u, f, o, e, o ? o[0] : r.__k && x(r, 0), l, c), o && o.some(_)), l && j != "textarea" || (s = "value", j == "progress" && b == null ? t.removeAttribute(s) : b == null || b === t[s] && (j != "progress" || b) || T(t, s, b, S[s], f), s = "checked", m != null && m != t[s] && T(t, s, m, S[s], f));
  } else
    S === C || l && t.data == C || (t.data = C);
  return t;
}
function D(t, i, r, u) {
  try {
    typeof t == "function" ? i ? i.__x = t(i) || 1 : u && (u = u.__c || u.__e) && (i = u.__x) && (u.__x = null, typeof i == "function" ? i() : t(null)) : t.current = i;
  } catch (t) {
    n.__e(t, r);
  }
}
function E(t, i, r) {
  var u, f;
  if (n.unmount && n.unmount(t), !(u = t.ref) || u.current && u.current != t.__e || D(u, null, i, t), u = t.__c) {
    if (u.componentWillUnmount)
      try {
        u.componentWillUnmount();
      } catch (t) {
        n.__e(t, i);
      }
    u.__P = u.__n = null;
  }
  if (u = t.__k)
    for (f = 0;f < u.length; f++)
      u[f] && E(u[f], i, typeof t.type != "function" || r && !t.props.__P);
  (u = t.__e) && (r || _(u), u.__e && (u.__e = null)), t.__e = t.__c = t.__ = null;
}
function F(n, t, i) {
  return this.constructor(n, i);
}
function G(t, i) {
  var r, u, f, o;
  n.__ && n.__(t, i), i.nodeType == 9 && (i = i.documentElement), u = (r = t && 32 & t.__u) ? null : i.__k, i.__k = b(M, { children: [t] }), f = [], o = [], N(i, i.__k, u || h, h, i.namespaceURI, u ? null : i.firstChild ? d.call(i.childNodes) : null, f, u ? u.__e : i.firstChild, r, o), z(f, i.__k, o), i.__k.props.children = null;
}
function K(n) {
  function t(n) {
    var i, r;
    return this.getChildContext || (i = new Set, (r = {})[t.__c] = this, this.getChildContext = function() {
      return r;
    }, this.shouldComponentUpdate = function(n) {
      this.props.value != n.value && i.forEach(function(n) {
        n.__g |= 4, C(n);
      });
    }, this.sub = function(n) {
      i.add(n);
      var t = n.componentWillUnmount;
      n.componentWillUnmount = function() {
        i.delete(n), t && t.call(n);
      };
    }), n.children;
  }
  return t.__c = "__cC" + s++, t.__ = n, t.Provider = (t.Consumer = function(n, t) {
    return n.children(t);
  }).contextType = t, t;
}
n = { __e: function(n, t, i, r) {
  for (var u, o, e;t = t.__; )
    if ((u = t.__c) && !(1 & u.__g)) {
      u.__g |= 4;
      try {
        if ((o = u.constructor) && o.getDerivedStateFromError && (u.setState(o.getDerivedStateFromError(n)), e = 8 & u.__g), u.componentDidCatch && (u.componentDidCatch(n, r || {}), e = 8 & u.__g), e)
          return void (u.__g |= 2);
      } catch (t) {
        n = t, e = 0;
      }
    }
  throw f = 0, n;
} }, t = 0, i = function(n) {
  return n != null && n.constructor === undefined;
}, $.prototype.setState = function(n, t) {
  var i = this.__s;
  i && i != this.state || (i = this.__s = w({}, this.state)), typeof n == "function" && (n = n(w({}, i), this.props)), n && (w(i, n), this.__v && (t && this.__k.push(t), C(this)));
}, $.prototype.forceUpdate = function(n) {
  this.__v && (this.__g |= 4, n && this.__h.push(n), C(this));
}, $.prototype.render = M, r = [], f = 0, o = function(n, t) {
  return n.__v.__b - t.__v.__b;
}, e = Symbol(), l = /(PointerCapture)$|Capture$/i, c = 0, a = {}, s = 0;

// node_modules/preact/hooks/dist/hooks.mjs
var t2;
var r2;
var u2;
var i2;
var o2 = Object.is;
var f2 = 0;
var c2 = [];
var e2 = [];
var a2 = n;
var v2 = a2.__b;
var l2 = a2.__r;
var m = a2.diffed;
var s2 = a2.__c;
var h2 = a2.unmount;
var p2 = a2.__;
function y2(n, t) {
  a2.__h && a2.__h(r2, n, f2 || t), f2 = 0;
  var u = r2.__H || (r2.__H = { __: [], __h: [] });
  return n >= u.__.length && u.__.push({}), u.__[n];
}
function d2(n) {
  return f2 = 1, _2(G2, n);
}
function _2(n, u, i) {
  var f = y2(t2++, 2);
  if (f.t = n, !f.__c && (f.__ = [i ? i(u) : G2(undefined, u), function(n) {
    var t = f.__N ? f.__N[0] : f.__[0], r = f.t(t, n);
    o2(t, r) || (f.__N = [r, f.__[1]], f.__c.setState({}));
  }], f.__c = r2, !r2.__f)) {
    r2.__f = true;
    var c = r2.shouldComponentUpdate;
    r2.shouldComponentUpdate = function(n, t, r) {
      var u = this.__H;
      if (!u)
        return true;
      var i = false, f = this.props != n;
      if (u.__.some(function(n) {
        n.__N && (i = true, o2(n.__[0], n.__N[0]) || (f = true));
      }), c) {
        var e = c.call(this, n, t, r);
        return i ? e || f : e;
      }
      return !i || f;
    };
  }
  return f.__;
}
function A(n, u) {
  var i = y2(t2++, 3);
  !a2.__s && E2(i.__H, u) && (i.__P = true, i.__ = n, i.u = u, r2.__H.__h.push(i));
}
function F2(n, u) {
  var i = y2(t2++, 4);
  !a2.__s && E2(i.__H, u) && (i.__P = false, i.__ = n, i.u = u, r2.__h.push(i));
}
function T2(n) {
  return f2 = 5, b2(function() {
    return { current: n };
  }, []);
}
function b2(n, r) {
  var u = y2(t2++, 7);
  return E2(u.__H, r) && (u.__ = n(), u.__H = r), u.__;
}
function w2(n) {
  var u = r2.context[n.__c], i = y2(t2++, 9);
  return i.c = n, u ? (i.__ == null && (i.__ = true, u.sub(r2)), u.props.value) : n.__;
}
function P2() {
  var n = y2(t2++, 11);
  if (!n.__) {
    for (var u = r2.__v;!u.__m && u.__; )
      u = u.__;
    var i = u.__m || (u.__m = [0, 0]);
    n.__ = "P" + i[0] + "-" + i[1]++;
  }
  return n.__;
}
function g() {
  var n;
  do {
    for (;n = e2.shift(); )
      try {
        C2(n);
      } catch (t) {
        a2.__e(t, { __: (n = n.__P) && n.__v });
      }
    for (;n = c2.shift(); ) {
      var t = n.__H;
      if (n.__P && t)
        try {
          t.__h.some(C2), t.__h.some(D2), t.__h = [];
        } catch (r) {
          t.__h = [], a2.__e(r, n.__v);
        }
    }
  } while (e2.length);
}
a2.__b = function(n) {
  r2 = null, v2 && v2(n);
}, a2.__ = function(n, t) {
  n && t.__k && t.__k.__m && (n.__m = t.__k.__m), p2 && p2(n, t);
}, a2.__r = function(n) {
  l2 && l2(n), t2 = 0;
  var i = (r2 = n.__c).__H;
  i && (u2 == r2 ? r2.__h = [] : (i.__h.some(C2), i.__h.some(D2), t2 = 0), i.__h = [], i.__.some(function(n) {
    n.__N && (n.__ = n.__N), n.u = n.__N = undefined;
  })), u2 = r2;
}, a2.diffed = function(n) {
  m && m(n);
  var t = n.__c;
  t && t.__H && (t.__H.__h.length && B2(c2.push(t)), t.__H.__.some(function(n) {
    n.u && (n.__H = n.u);
  })), u2 = r2 = null;
}, a2.__c = function(n, t) {
  t.some(function(n) {
    try {
      n.__h.some(C2), n.__h = n.__h.filter(function(n) {
        return !n.__ || D2(n);
      });
    } catch (r) {
      t.some(function(n) {
        n.__h && (n.__h = []);
      }), t = [], a2.__e(r, n.__v);
    }
  }), s2 && s2(n, t);
}, a2.unmount = function(n) {
  h2 && h2(n);
  var t, r, u = n.__c;
  u && u.__H && (u.__H.__.some(function(u) {
    try {
      if (u.__P && u.__c) {
        if (r === undefined) {
          for (r = n.__;r && (!r.__c || !r.__c.__P); )
            r = r.__;
          r = r && r.__c;
        }
        u.__P = r, B2(e2.push(u));
      } else
        C2(u);
    } catch (n) {
      t = n;
    }
  }), u.__H = undefined, t && a2.__e(t, u.__v));
};
var k = typeof requestAnimationFrame == "function";
function z2(n) {
  var t, r = function() {
    clearTimeout(u), k && cancelAnimationFrame(t), setTimeout(n);
  }, u = setTimeout(r, 35);
  k && (t = requestAnimationFrame(r));
}
function B2(n) {
  n != 1 && i2 == a2.requestAnimationFrame || ((i2 = a2.requestAnimationFrame) || z2)(g);
}
function C2(n) {
  var t = r2, u = n.__c;
  typeof u == "function" && (n.__c = undefined, u()), r2 = t;
}
function D2(n) {
  var t = r2;
  n.__c = n.__(), r2 = t;
}
function E2(n, t) {
  return !n || n.length != t.length || t.some(function(t, r) {
    return !o2(t, n[r]);
  });
}
function G2(n, t) {
  return typeof t == "function" ? t(n) : t;
}

// src/studio/hud/proxy.ts
var localRpe = "http://127.0.0.1:7891";
var identifier = /^[a-zA-Z0-9_@.:-]{1,128}$/;
function playLink(link, turn) {
  const url = new URL(link, typeof location === "undefined" ? localRpe : location.href);
  if (!/^https?:$/.test(url.protocol) || url.username || url.password || !Number.isSafeInteger(turn) || turn < 0 || !/^#\/w\/[\w@.:-]+\/b\/[\w@.:-]+\/play(?:\?turn=\d+)?$/.test(url.hash))
    throw Error("Check your Studio link.");
  url.search = "";
  url.hash = url.hash.split("?")[0] + "?turn=" + turn;
  return url.href;
}
function parsePairing(address, seatId, registrationSecret) {
  const url = new URL(playLink(address, 0));
  const [, , worldId, , branchId] = url.hash.split("/");
  if (!identifier.test(worldId) || !identifier.test(branchId) || seatId && !identifier.test(seatId) || !registrationSecret.trim())
    throw Error("Check your pairing details.");
  url.hash = "";
  return { worldId, branchId, seatId: seatId || undefined, registrationSecret: registrationSecret.trim(), studioBase: url.href };
}
var tabTitle = "Story Companion";
var channel = "rpe.companion";

// src/studio/tokens/studio.css
var studio_default = `/* UX-SPEC §§2–4 and 11. Studio voices, responsive primitives and reading surfaces. */
[data-voice="parchment"][data-mode="light"] {
  --bg-canvas: oklch(96.4777% 0.012676 86.829); --bg-surface: oklch(93.5177% 0.018493 86.148); --bg-elevated: oklch(97.6520% 0.009800 87.470);
  --fg-primary: oklch(22.0958% 0.009870 67.279); --fg-muted: oklch(43.6981% 0.019947 70.207); --accent: oklch(42.9790% 0.100811 42.877); --fg-on-accent: oklch(100.0000% 0.000000 89.876);
  --border-control: oklch(58.7008% 0.027404 71.230); --border-subtle: oklch(85.7649% 0.022692 80.677);
  --tone-pos: oklch(43.4218% 0.089388 154.487); --tone-warn: oklch(46.4520% 0.098469 73.086); --tone-neg: oklch(45.4415% 0.156764 24.587); --tone-info: oklch(41.3570% 0.090503 248.920);
}
[data-voice="parchment"][data-mode="dark"] {
  --bg-canvas: oklch(19.8139% 0.007615 67.365); --bg-surface: oklch(23.5062% 0.010816 60.917); --bg-elevated: oklch(27.3531% 0.012740 62.071);
  --fg-primary: oklch(93.5972% 0.018907 83.064); --fg-muted: oklch(75.0348% 0.025183 73.530); --accent: oklch(72.2044% 0.115597 47.951); --fg-on-accent: oklch(19.8139% 0.007615 67.365);
  --border-control: oklch(60.3899% 0.027222 71.250); --border-subtle: oklch(32.3373% 0.016681 63.385);
  --tone-pos: oklch(74.2114% 0.120803 155.285); --tone-warn: oklch(79.4401% 0.133082 82.334); --tone-neg: oklch(69.7466% 0.158594 26.504); --tone-info: oklch(76.0044% 0.097576 244.395);
}
[data-voice="arcane"][data-mode="light"] {
  --bg-canvas: oklch(96.6768% 0.005753 264.532); --bg-surface: oklch(93.6316% 0.011619 264.509); --bg-elevated: oklch(98.7891% 0.002859 264.542);
  --fg-primary: oklch(21.4919% 0.026873 267.910); --fg-muted: oklch(45.0141% 0.043465 266.178); --accent: oklch(44.1516% 0.159176 283.004); --fg-on-accent: oklch(100.0000% 0.000000 89.876);
  --border-control: oklch(60.6514% 0.040235 266.469); --border-subtle: oklch(87.4927% 0.020736 264.461);
  --tone-pos: oklch(43.9890% 0.086877 161.532); --tone-warn: oklch(45.6365% 0.099394 69.144); --tone-neg: oklch(47.6323% 0.162882 16.473); --tone-info: oklch(44.4736% 0.106322 250.602);
}
[data-voice="arcane"][data-mode="dark"] {
  --bg-canvas: oklch(18.8269% 0.023397 268.709); --bg-surface: oklch(23.3556% 0.034186 268.796); --bg-elevated: oklch(28.0219% 0.042361 268.330);
  --fg-primary: oklch(95.1242% 0.014476 264.498); --fg-muted: oklch(75.9918% 0.041049 266.406); --accent: oklch(72.1134% 0.152648 286.615); --fg-on-accent: oklch(18.8269% 0.023397 268.709);
  --border-control: oklch(63.2199% 0.048574 264.139); --border-subtle: oklch(33.2746% 0.049875 268.100);
  --tone-pos: oklch(77.8386% 0.126113 163.272); --tone-warn: oklch(81.6515% 0.137928 81.338); --tone-neg: oklch(72.2123% 0.151255 12.465); --tone-info: oklch(76.8232% 0.123034 250.027);
}
[data-voice="editorial"][data-mode="light"] {
  --bg-canvas: oklch(100.0000% 0.000000 89.876); --bg-surface: oklch(96.9871% 0.001324 106.424); --bg-elevated: oklch(100.0000% 0.000000 89.876);
  --fg-primary: oklch(19.0839% 0.001983 106.586); --fg-muted: oklch(45.5786% 0.004785 106.588); --accent: oklch(41.3675% 0.088347 249.097); --fg-on-accent: oklch(100.0000% 0.000000 89.876);
  --border-control: oklch(61.1513% 0.008880 106.659); --border-subtle: oklch(89.4141% 0.005518 95.106);
  --tone-pos: oklch(43.5258% 0.092988 156.155); --tone-warn: oklch(46.3108% 0.100421 69.839); --tone-neg: oklch(46.6993% 0.166926 26.625); --tone-info: oklch(44.2874% 0.104309 249.238);
}
[data-voice="editorial"][data-mode="dark"] {
  --bg-canvas: oklch(18.2204% 0.000000 89.876); --bg-surface: oklch(22.2129% 0.000000 89.876); --bg-elevated: oklch(26.4480% 0.000000 89.876);
  --fg-primary: oklch(96.0593% 0.002653 106.449); --fg-muted: oklch(74.6158% 0.007052 106.569); --accent: oklch(75.9690% 0.101023 247.176); --fg-on-accent: oklch(18.2204% 0.000000 89.876);
  --border-control: oklch(60.4779% 0.008904 106.663); --border-subtle: oklch(31.6410% 0.003494 106.598);
  --tone-pos: oklch(75.5249% 0.124439 155.989); --tone-warn: oklch(80.7594% 0.134452 82.171); --tone-neg: oklch(71.3628% 0.150456 21.574); --tone-info: oklch(75.9690% 0.101023 247.176);
}
[data-voice="noir"][data-mode="light"] {
  --bg-canvas: oklch(95.9074% 0.007400 80.721); --bg-surface: oklch(91.4749% 0.014938 80.705); --bg-elevated: oklch(97.9553% 0.005714 84.566);
  --fg-primary: oklch(20.4184% 0.007569 48.330); --fg-muted: oklch(43.1152% 0.014538 51.056); --accent: oklch(44.4770% 0.126018 17.635); --fg-on-accent: oklch(100.0000% 0.000000 89.876);
  --border-control: oklch(58.1185% 0.019147 55.980); --border-subtle: oklch(84.9161% 0.019219 75.300);
  --tone-pos: oklch(43.0106% 0.081058 157.594); --tone-warn: oklch(45.9124% 0.100871 67.835); --tone-neg: oklch(45.7841% 0.161927 23.257); --tone-info: oklch(41.1280% 0.073018 246.440);
}
[data-voice="noir"][data-mode="dark"] {
  --bg-canvas: oklch(17.5892% 0.003853 345.707); --bg-surface: oklch(21.3342% 0.006057 337.828); --bg-elevated: oklch(25.0377% 0.009343 341.060);
  --fg-primary: oklch(93.8107% 0.010157 58.212); --fg-muted: oklch(73.9999% 0.016376 48.490); --accent: oklch(69.5782% 0.126592 14.066); --fg-on-accent: oklch(17.5892% 0.003853 345.707);
  --border-control: oklch(59.2859% 0.017508 352.342); --border-subtle: oklch(30.8715% 0.010067 345.975);
  --tone-pos: oklch(75.0573% 0.113984 157.750); --tone-warn: oklch(79.8792% 0.131439 81.371); --tone-neg: oklch(70.4578% 0.154054 17.434); --tone-info: oklch(75.5377% 0.081807 243.504);
}
:root {
  --font-editorial: "Newsreader", "Iowan Old Style", "Palatino Linotype", Georgia, serif;
  --font-ui: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-dyslexia: "Atkinson Hyperlegible", "OpenDyslexic", var(--font-ui);
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-prose: var(--user-prose-size, 1.0625rem);
  --text-lg: 1.1875rem;
  --text-xl: 1.5rem;
  --text-2xl: 1.875rem;
  --measure-prose: var(--user-prose-measure, 68ch);
  --leading-prose: var(--user-prose-leading, 1.72);
  --leading-ui: 1.45;
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-5: 20px; --space-6: 24px; --space-8: 32px; --space-10: 40px; --space-12: 48px;
  --radius-sm: 6px; --radius-md: 10px; --radius-lg: 14px; --radius-pill: 9999px;
  --dur-fast: 120ms;
  --dur-med: 200ms;
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --safe-top: env(safe-area-inset-top, 0px);
  --safe-bottom: env(safe-area-inset-bottom, 0px);
  --tap-min: 44px;
  --bar-height: 52px;
  --gutter: var(--space-8);
  font-size: 16px;
  scroll-padding-top: calc(var(--bar-height) + var(--safe-top) + 12px);
}
[data-voice] {
  color-scheme: light;
  --shadow-card: 0 1px 2px oklch(0% 0 0 / 0.06);
  --shadow-popover: 0 8px 24px oklch(0% 0 0 / 0.14);
  --focus-ring: 0 0 0 2px var(--bg-canvas), 0 0 0 4px var(--accent);
  background: var(--bg-canvas);
  color: var(--fg-primary);
  font: var(--text-base)/var(--leading-ui) var(--font-ui);
  overflow-wrap: anywhere;
}
[data-mode="dark"] {
  color-scheme: dark;
  --shadow-card: 0 1px 3px oklch(0% 0 0 / 0.35);
  --shadow-popover: 0 10px 28px oklch(0% 0 0 / 0.55);
}
*, *::before, *::after { box-sizing: border-box; min-width: 0; }
body, .studio { margin: 0; overflow-x: clip; }
body:has(dialog[open]) { overflow: hidden; }
.studio { min-height: 100dvh; padding-bottom: calc(112px + var(--safe-bottom)); }
h1, h2, h3, h4, dl, dd, p, blockquote, fieldset, ol { margin: 0; }
h1, h2, h3, .brand { font-family: var(--font-editorial); line-height: 1.15; }
h1 { font-size: var(--text-2xl); }
h2 { font-size: var(--text-xl); }
h3 { font-size: var(--text-lg); }
small, dt, .edition, .bar label { color: var(--fg-muted); font-size: var(--text-sm); }
button, input, select, summary {
  min-height: var(--tap-min);
  min-width: var(--tap-min);
  max-width: 100%;
  border: 1px solid var(--border-control);
  border-radius: var(--radius-sm);
  background: var(--bg-elevated);
  color: var(--fg-primary);
  font: 500 var(--text-sm)/1.3 var(--font-ui);
  padding: 6px 12px;
  accent-color: var(--accent);
}
button, select, summary { cursor: pointer; transition: background var(--dur-fast) var(--ease-out); }
button:disabled { opacity: .65; cursor: default; }
button:hover:not(:disabled, [aria-pressed="true"], [aria-checked="true"], [aria-current="page"], .primary), summary:hover {
  border-color: var(--accent); color: var(--accent); background: var(--bg-surface);
}
:focus-visible { outline: 2px solid transparent; box-shadow: var(--focus-ring); position: relative; z-index: 2; }
svg [role="button"]:focus-visible { outline-color: var(--accent); }
button.primary, button[aria-pressed="true"], button[aria-checked="true"], button[aria-current="page"], a[aria-current="page"] {
  background: var(--accent); color: var(--fg-on-accent); border-color: var(--accent);
}
button.danger { color: var(--tone-neg); border-color: currentColor; }
button.ghost, button.tree, button.dial, th button { border-color: transparent; background: transparent; color: var(--accent); }
button.ghost { text-decoration: underline; text-underline-offset: 3px; }
button[aria-label="Close"], button[aria-label="Dismiss receipt"] { text-decoration: none; font-size: var(--text-lg); }
[data-tone="pos"] { color: var(--tone-pos); }
[data-tone="warn"] { color: var(--tone-warn); }
[data-tone="info"] { color: var(--tone-info); }
[data-tone="neg"], [role="alert"] { color: var(--tone-neg); }
.stack { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: var(--space-3); }
.row, .brand, .bar, .bar label, .filters { display: flex; align-items: center; gap: var(--space-2); }
.row, .filters { flex-wrap: wrap; }
.wrap { max-width: 1200px; margin: auto; padding-inline: var(--gutter); }
header {
  position: sticky; top: 0; z-index: 5; background: var(--bg-surface); padding-top: var(--safe-top);
  box-shadow: 0 1px 0 var(--border-subtle);
}
.bar { height: var(--bar-height); }
.bar label span { font-size: var(--text-xs); font-weight: 600; }
.bar label:last-child { margin-left: var(--space-3); }
.brand { color: var(--accent); font-size: var(--text-lg); font-weight: 700; white-space: nowrap; }
.edition { margin-right: auto; padding-left: var(--space-3); border-left: 1px solid var(--border-control); margin-left: 4px; }
.filters { padding-block: var(--space-4); border-bottom: 1px solid var(--border-subtle); }
.filters button { border-radius: var(--radius-pill); }
.filters button:not([aria-pressed="true"], [aria-current="page"]) { border-color: transparent; background: transparent; }
.scene { display: grid; grid-template-columns: 1.1fr 1fr; align-items: center; gap: var(--space-8); padding-block: var(--space-8); }
.eyebrow { font-size: var(--text-xs); font-weight: 700; letter-spacing: .13em; text-transform: uppercase; color: var(--accent); }
.scene h1 { margin: var(--space-2) 0 var(--space-4); }
blockquote { border-inline-start: 3px solid; padding-inline-start: var(--space-4); max-width: var(--measure-prose); }
blockquote p, .plate em { font: var(--text-prose)/var(--leading-prose) var(--font-editorial); }
blockquote p { text-wrap: balance; }
cite { display: block; margin-top: var(--space-2); font: 600 var(--text-sm)/1.5 var(--font-ui); color: var(--speaker); }
.engraving { display: block; width: 100%; color: var(--accent); }
.scene .engraving { border-radius: var(--radius-lg); border: 1px solid var(--border-subtle); }
.chapter { padding-block: var(--space-6) var(--space-8); border-top: 1px solid var(--border-subtle); }
.filters + .chapter { border-top: 0; }
.section-title { display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: center; margin-bottom: var(--space-5); }
.section-title small { border-right: 1px solid var(--border-control); padding-right: var(--space-3); }
.section-title button { margin-left: auto; }
.view { gap: var(--space-4); }
.metrics { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; background: var(--bg-surface); border-radius: var(--radius-md); }
.metrics > div { padding: var(--space-4); border-inline-start: 1px solid var(--border-subtle); }
.metrics > div:first-child { border: 0; }
.metrics dd { margin-top: 4px; font: 600 var(--text-lg)/1.35 var(--font-editorial); }
.progress .row { justify-content: space-between; font-size: var(--text-sm); }
.progress .row span { margin-left: auto; text-align: right; }
.track { position: relative; height: 8px; margin-top: 8px; background: var(--border-subtle); border-radius: var(--radius-pill); }
.track div { border-radius: inherit; background: var(--accent); height: 100%; }
.track i { position: absolute; top: -3px; height: 14px; border-inline-start: 2px solid; }
.pill { display: inline-block; width: fit-content; padding: 4px 8px; font: 600 var(--text-xs)/1.3 var(--font-ui);
  background: color-mix(in oklch, currentColor 5%, var(--bg-canvas)); border: 1px solid currentColor; border-radius: var(--radius-pill); }
.hint-text { display: block; padding: 8px; font-size: var(--text-sm); }
.facts > div { display: grid; grid-template-columns: 1fr 2fr; gap: var(--space-3); padding-block: var(--space-3); border-bottom: 1px solid var(--border-subtle); }
.facts dt { align-self: center; }
.facts dd small { display: block; }
.facts.dense > div { padding-block: 4px; }
.entity { justify-self: start; }
.callout, .empty, .zone, .inspector, .ledger-card, .plate {
  background: var(--bg-elevated); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: var(--space-4);
}
.callout { border-inline-start: 4px solid currentColor; }
.callout p { margin-top: var(--space-1); color: var(--fg-primary); white-space: pre-line; }
.callout .row { margin-top: 12px; }
.empty { text-align: center; padding: var(--space-6); }
summary { background: transparent; display: flex; align-items: center; gap: var(--space-2); }
summary::before { content: "▸"; color: var(--accent); }
details[open] > summary::before { content: "▾"; }
details[open] > :not(summary) { margin-top: 8px; animation: reveal var(--dur-med) var(--ease-out); }
@keyframes reveal { from { opacity: 0; transform: translateY(-4px); } }
.ledger-window { max-height: 66dvh; overflow: auto; border: 1px solid var(--border-subtle); border-radius: var(--radius-md); }
.ledger table { width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 0; font-size: var(--text-sm); }
thead { position: sticky; top: 0; z-index: 3; background: var(--bg-surface); }
th, td { padding: 8px; border-bottom: 1px solid var(--border-subtle); text-align: start; }
th:first-child, th:nth-last-child(2), th:last-child { width: 20%; }
th button, .ledger-window button { padding-inline: 6px; }
th button { padding-inline: 0; text-align: start; }
.ledger-window tr:hover { background: var(--bg-surface); }
.ledger-window .row { gap: 4px; }
.diff { display: flex; align-items: center; gap: 8px; font-variant-numeric: tabular-nums; }
.diff small { display: block; }
.diff > span:last-child { color: var(--tone-pos); }
.ledger-card { border-radius: 0; }
.ledger-card .diff { justify-content: space-between; padding: 12px; background: var(--bg-surface); }
.dialog-head, .branch { justify-content: space-between; flex-wrap: nowrap; }
.dialog-head button { flex-shrink: 0; }
dialog, .receipt {
  border: 1px solid var(--border-control); border-radius: var(--radius-lg); padding: var(--space-5);
  background: var(--bg-elevated); color: var(--fg-primary); box-shadow: var(--shadow-popover);
}
dialog { width: min(440px, 95vw); max-height: 95dvh; animation: reveal var(--dur-med) var(--ease-out); }
dialog::backdrop { background: oklch(0% 0 0 / .42); }
.modal > * + * { margin-top: var(--space-4); }
dialog.drawer {
  position: fixed; inset: 0 0 0 auto; height: 100dvh; max-height: 100dvh; padding: 0; margin: 0;
  border-radius: var(--radius-md) 0 0 var(--radius-md); display: flex; flex-direction: column;
  animation-name: slide;
}
@keyframes slide { from { translate: 100% 0; } }
@keyframes rise { from { translate: 0 100%; } }
.dialog-head, form footer { padding: var(--space-4); }
.dialog-head { border-bottom: 1px solid var(--border-subtle); }
fieldset, form { border: 0; padding: 0; }
fieldset, .fields, form label, form footer { display: grid; gap: 8px; align-content: start; }
legend { padding: 0 0 8px; }
.fields { gap: 16px; overflow: auto; padding: var(--space-5); }
input::placeholder { color: var(--fg-muted); opacity: 1; }
form { display: flex; flex-direction: column; flex: 1; min-height: 0; }
form footer { margin-top: auto; border-top: 1px solid var(--border-subtle); background: var(--bg-surface); padding-bottom: calc(16px + var(--safe-bottom)); }
form footer .row { justify-content: flex-end; }
form footer p { font-size: var(--text-sm); }
.grab { display: none; }
.receipt { display: flex; flex-wrap: nowrap; font-size: var(--text-sm); }
.receipt div { flex: 1; }
.receipt button { flex-shrink: 0; }
.studio > .receipt { position: fixed; bottom: calc(12px + var(--safe-bottom)); left: 50%; translate: -50% 0; z-index: 6; width: min(560px, 95vw); }
.spinner { display: inline-block; border-radius: 50%; border: 2px solid; border-top-color: transparent; width: 1em; height: 1em; animation: spin 1s infinite linear; }
@keyframes spin { to { rotate: 360deg; } }
.split { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4); }
.split > section { max-height: 55dvh; overflow: auto; }
.delta { color: var(--fg-muted); }
.spine { list-style: none; border-left: 2px solid var(--border-control); padding-left: var(--space-6); margin-left: 8px; }
.spine li { position: relative; padding-bottom: var(--space-4); }
.spine li::before { content: ""; position: absolute; border-radius: 50%; width: 10px; height: 10px; background: var(--accent); top: 6px; left: -30px; }
.spine .badges { margin-top: 8px; }
.spatial { display: grid; gap: var(--space-4); }
.canvas { position: relative; background: var(--bg-elevated); border-radius: var(--radius-md); overflow: clip; }
.canvas svg { width: 100%; display: block; touch-action: none; user-select: none; }
.canvas text, .dial text { text-anchor: middle; font-family: var(--font-ui); }
.canvas text:not([fill]) { fill: currentColor; }
.canvas [role="button"] { cursor: pointer; }
.zoom { justify-content: center; padding: 8px; }
.skill circle { fill: var(--bg-canvas); stroke: var(--accent); }
.skill[data-state="active"] circle, .skill[aria-pressed="true"] circle { fill: var(--accent); stroke: var(--fg-on-accent); }
.skill[data-state="active"] text:first-of-type, .skill[aria-pressed="true"] text:first-of-type { fill: var(--fg-on-accent); }
.skill[aria-pressed="true"] circle:first-child { stroke: var(--accent); stroke-width: 4; }
.skill[data-state="locked"] circle { stroke: var(--border-control); stroke-dasharray: 3 2; }
.skill .caption { font-size: 12px; paint-order: stroke; stroke: var(--bg-elevated); stroke-width: 4px; }
.branch { width: 100%; display: flex; align-items: center; }
.inspector { align-self: start; }
.inspector select, .inspector-fields select { display: block; width: 100%; margin-top: 8px; }
.lenses small { margin-left: auto; }
.legend { color: var(--tone-info); }
.clocks, .carousel { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; touch-action: pan-x; padding: 5px; }
.clock, .carousel > article { scroll-snap-align: center; }
.clock { flex: 0 0 180px; }
.dial { display: grid; justify-items: center; padding: 4px; color: var(--fg-primary); }
.dial svg { width: 152px; }
.plates:not(.carousel) { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)); gap: 16px; }
.plate { padding: 0; border-radius: var(--radius-lg); overflow: clip; box-shadow: var(--shadow-card); }
.plate > div { padding: var(--space-5); }
.plate em { color: var(--fg-muted); }
.plate .metrics > div { padding: 8px 12px; }
.layout { justify-self: end; }
.carousel .plate { flex: 0 0 min(92%, 410px); }
.dots { justify-content: center; }
.dots button { border-radius: var(--radius-pill); }

@media (min-width: 1024px) {
  .spatial:has(aside) { grid-template-columns: minmax(0, 1fr) 280px; }
  .chapter:has(.progress) .view { grid-template-columns: minmax(0, 1fr) auto; align-items: center; }
  .chapter:has(.progress) .view > :is(div:first-child, .progress, details) { grid-column: 1 / -1; }
}
@media (min-width: 768px) and (max-width: 1023px) {
  :root { --gutter: var(--space-5); }
  .edition { display: none; }
  .brand { margin-right: auto; }
  .filters { gap: 4px; }
  .filters button { padding-inline: 10px; }
  th, td { padding: 6px 4px; font-size: var(--text-xs); }
  .ledger-window button { font-size: var(--text-xs); padding-inline: 2px; }
  .diff { flex-wrap: wrap; }
  .scene { gap: 16px; }
}
@media (max-width: 767px), (pointer: coarse) {
  :root { --tap-min: 44px; }
  button, input, select, summary { min-height: var(--tap-min); min-width: var(--tap-min); }
  input, select { font-size: 1rem; }
}
@media (max-width: 767px) {
  :root { --gutter: 16px; --bar-height: 48px; }
  .bar { gap: 4px; justify-content: space-between; }
  .bar .edition, .bar label span, .brand span { display: none; }
  .bar label:last-child { margin: 0; }
  .bar select, .bar button { padding-inline: 6px; font-size: var(--text-sm); }
  .brand { flex: 0 0 28px; }
  .bar button { flex-shrink: 0; }
  .filters { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; padding-block: 8px; }
  .filters button:first-child { grid-column: span 2; }
  .filters button { padding-inline: 8px; }
  .scene { grid-template-columns: 1fr; gap: 16px; padding-block: 20px; }
  .scene .engraving { max-height: 142px; }
  .scene h1 { margin-bottom: 12px; }
  .chapter { padding-block: var(--space-5); }
  .section-title { gap: 8px; margin-bottom: var(--space-4); }
  .section-title small { padding-right: 8px; }
  .metrics { grid-template-columns: repeat(2, 1fr); grid-auto-flow: row; }
  .metrics > div { padding: 12px; }
  .metrics > div:nth-child(odd) { border-inline-start: 0; }
  .metrics > div:nth-child(n+3) { border-top: 1px solid var(--border-subtle); }
  .metrics > div:last-child:nth-child(odd) { grid-column: 1 / -1; }
  .facts > div.long { grid-template-columns: 1fr; gap: 4px; }
  .callout .row { flex-direction: column; align-items: stretch; }
  .callout .action > button, .view > .action > button { width: 100%; }
  .split { grid-template-columns: 1fr; }
  .split > section { max-height: none; }
  .empty { padding: var(--space-3); }
  .segments { gap: 4px; }
  .segments button { flex: 1; padding-inline: 6px; }
  .segments.layout button { flex: auto; padding-inline: 12px; }
  .floors { position: sticky; top: calc(var(--bar-height) + var(--safe-top)); background: var(--bg-canvas); z-index: 3; gap: 4px; padding-block: 4px; }
  .floors button { padding-inline: 4px; }
  .lenses small { margin: 0; }
  .clock { flex-basis: 144px; }
  .dial svg { width: 128px; }
  dialog.drawer {
    inset: auto 0 0; width: 100%; max-width: none; height: 90vh; max-height: 90dvh;
    border-radius: var(--radius-lg) var(--radius-lg) 0 0; animation-name: rise;
  }
  dialog.drawer:has(> .inspector-fields) { height: auto; max-height: 65dvh; padding-bottom: var(--safe-bottom); }
  .drawer .dialog-head { position: relative; padding-top: var(--space-8); }
  .grab { display: grid; place-items: center; position: absolute; top: 0; left: 25%; width: 50%; height: 44px; touch-action: none; }
  .grab::before { content: ""; width: 44px; height: 5px; background: var(--border-control); border-radius: 4px; }
  .receipt { padding: 12px; gap: 4px; }
}
@media (max-width: 380px) {
  :root { --bar-height: 44px; --gutter: 12px; }
  .bar { padding-inline: 4px; }
  .bar select, .bar button { padding-inline: 4px; font-size: 13px; }
  .bar label:first-of-type { flex: 1; }
  .bar label:last-child { flex-shrink: 0; }
  .bar select { width: 100%; }
  .filters button { font-size: 13px; padding-inline: 4px; }
  .floors { gap: 2px; }
  .floors button { font-size: 12px; padding: 0; }
  .section-title { display: grid; }
  .section-title small { border: none; }
  .section-title button { margin: 0; }
  .section-title h2 { font-size: var(--text-lg); }
  .scene .engraving { max-height: 120px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}

@media (pointer: coarse) {
  .studio :is(button, input, select, summary, textarea, a, [role=button], [role=option]) {
    min-inline-size: 44px; min-block-size: 44px;
  }
  .studio a:not([hidden]) { display: inline-flex; align-items: center; }
}
@media (forced-colors: active) {
  [data-voice][data-mode] {
    --bg-canvas: Canvas; --bg-surface: Canvas; --bg-elevated: Canvas;
    --fg-primary: CanvasText; --fg-muted: CanvasText; --accent: LinkText; --fg-on-accent: Canvas;
    --tone-pos: CanvasText; --tone-info: CanvasText; --tone-neg: CanvasText; --tone-warn: CanvasText;
    --border-subtle: CanvasText; --border-control: ButtonText;
  }
  .studio :is(:focus-visible,[aria-current=page],[aria-selected=true],[aria-pressed=true]) {
    outline: 2px solid Highlight; outline-offset: -2px; text-decoration: underline;
  }
  .studio :is(button,dialog,[popover]) { border: 1px solid ButtonText; }
}
`;

// src/studio/hud/hud.css
var hud_default = `/* UX §§2, 3.3 and 11. A one-column reading surface inside the Spindle shadow root. */
:host { display: block; inline-size: 100%; min-width: 0; }
:host([hidden]) { display: none; }
:host > div { display: contents; }
.hud, .hud-widget { width: 100%; font-size: var(--text-sm); }
.hud { max-width: 440px; min-height: 100dvh; margin: auto; padding-bottom: var(--safe-bottom); }
.hud-line { display: flex; align-items: center; justify-content: space-between; gap: var(--space-2); }
.hud header { height: 44px; padding: 0 var(--space-2); gap: var(--space-1); }
.hud header strong, .hud-widget button { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hud header strong { margin-right: auto; }
.hud-road { flex: none; white-space: nowrap; font-size: var(--text-xs); color: var(--tone-warn); }
.hud-road.direct { color: var(--tone-info); }
.hud-road.relay { color: var(--fg-muted); }
.hud-road.offline { color: var(--tone-neg); }
.hud-link { display: inline-flex; align-items: center; flex: none; min-height: 44px;
  color: var(--accent); font-weight: 650; text-underline-offset: 3px; }
.hud > nav { display: grid; grid-template-columns: minmax(0,1fr) minmax(0,1fr) minmax(0,1.25fr); gap: var(--space-1);
  margin: 0 var(--space-2); height: 36px; border-radius: var(--radius-md); background: var(--bg-surface); }
.hud > nav button { padding: 0 4px 8px; position: relative; border: 0; background: transparent; isolation: isolate; }
.hud > nav button[aria-pressed=true]::before { content: ""; position: absolute; inset: 0 0 8px;
  z-index: -1; background: var(--accent); border-radius: var(--radius-sm); }
.hud-body { padding: var(--space-4); gap: var(--space-5); }
.hud h1 { font-size: var(--text-xl); }
.hud h2 { font-size: var(--text-lg); }
.hud-body > section + section { border-top: 1px solid var(--border-subtle); padding-top: var(--space-4); }
.hud time { font-variant-numeric: tabular-nums; color: var(--fg-muted); }
.hud-pill { padding: var(--space-1) var(--space-2); border-radius: var(--radius-pill);
  background: var(--bg-surface); font-weight: 550; font-size: var(--text-sm); }
.hud-hint { color: var(--fg-muted); }
.hud ul { margin: 0; padding-inline-start: var(--space-5); }
.hud li { margin-bottom: var(--space-2); line-height: 1.45; }
.hud li::marker { color: var(--accent); }
.hud footer, .hud > .hud-hint { padding: var(--space-2) var(--space-4); background: var(--bg-surface); }
.hud textarea, .hud input { display: block; margin-top: var(--space-2); width: 100%; padding: var(--space-3);
  border: 1px solid var(--border-control); border-radius: var(--radius-md); resize: vertical;
  font: var(--text-base)/var(--leading-ui) var(--font-ui); color: var(--fg-primary); background: var(--bg-elevated); }
.hud-reply { background: var(--bg-elevated); padding: var(--space-3); border-radius: var(--radius-md); }
.hud-reply p { white-space: pre-wrap; }
.hud-loading { padding: var(--space-4); }
.hud-loading i { height: 88px; background: var(--bg-surface); border-radius: var(--radius-md); }
.hud-loading i:first-child { height: 44px; }
.hud .metrics, .hud .plates:not(.carousel), .hud .split, .hud .spatial { grid-template-columns: minmax(0,1fr); }
.hud .metrics { grid-auto-flow: row; }
.hud textarea::placeholder { color: var(--fg-muted); opacity: 1; }
.hud button.primary:disabled { opacity: 1; background: var(--bg-surface); border-color: var(--border-control); color: var(--fg-muted); }
.hud .view { container-type: inline-size; }
.hud-widget { padding: 2px var(--space-3) 2px 2px; border-radius: var(--radius-md); box-shadow: var(--shadow-card); }
.hud-widget button { flex: 1; }

.hud { --tap-min: 44px; overflow-wrap: anywhere; }
.hud :is(button, input, select, summary, a) { min-height: 44px; min-width: 44px; }
.hud .hud-link { background: var(--accent); color: var(--fg-on-accent); padding-inline: 10px;
  border-radius: var(--radius-sm); text-decoration: none; }
.hud header .hud-link { font-size: var(--text-xs); padding-inline: 8px; }
.hud .ledger-filters, .hud .ledger select[aria-label="Sort entries"] { display: none; }
.hud progress { width: 100%; height: 10px; accent-color: var(--accent); }
.hud .hud-body .stack { min-width:0; }
.hud .hud-scene { gap: var(--space-2); }
.hud .hud-scene time { font-size: var(--text-sm); }
.hud .hud-pill { max-width: 100%; }
.hud .hud-body > section { min-width: 0; }
.hud .view .ledger-card { padding: var(--space-2); }
.hud .view .spatial { grid-template-columns: minmax(0, 1fr); }
.hud .view .facts > div { grid-template-columns: minmax(0, 1fr); }
.hud .view .clocks { overflow-x: auto; display: flex; scroll-snap-type: x proximity; }

.hud, .hud *, .hud *::before, .hud *::after { box-sizing: border-box; }
.hud .hud-body, .hud .hud-line > *, .hud > div, .hud .hud-body .row { min-width: 0; }
.hud .hud-body { grid-template-columns: minmax(0,1fr); }
.hud header .hud-link { min-width: 44px; max-width: 45%; line-height: 1.2; }
.hud .hud-now {
  display: grid; grid-template-columns: minmax(0,1fr) auto; align-items: center; gap: var(--space-2);
  border-inline-start: 3px solid currentColor; padding: var(--space-2); background: var(--bg-surface);
}
.hud .hud-now p { color: var(--fg-primary); white-space: pre-wrap; margin-block: var(--space-1); }
.hud .hud-now small { display: block; color: var(--fg-muted); font-variant-numeric: tabular-nums; }
.hud .hud-now .hud-link { max-width: 8rem; font-size: var(--text-sm); text-align: center; }
.hud .hud-now:has(p) { grid-template-columns: minmax(0,1fr); }
.hud .hud-now:has(p) .hud-link { max-width: 100%; justify-self: start; }
`;

// src/studio/hud/client.ts
function surface(root) {
  const shadow = root.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = studio_default.replaceAll(":root", ":host") + `
` + hud_default;
  const mount = document.createElement("div");
  shadow.append(style, mount);
  return mount;
}
function messageId() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = bytes[6] & 15 | 64;
  bytes[8] = bytes[8] & 63 | 128;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join("-");
}
function spindleClient(ctx) {
  const lifetime = new AbortController;
  function send(action, content = {}) {
    return new Promise((resolve, reject) => {
      const id = messageId();
      const abort = () => {
        finish();
        reject(Error("offline"));
      };
      const timer = setTimeout(abort, 30000);
      const finish = () => {
        clearTimeout(timer);
        lifetime.signal.removeEventListener("abort", abort);
        off();
      };
      const off = ctx.onBackendMessage((data) => {
        const result = data;
        if (result?.channel !== channel || result.id !== id)
          return;
        finish();
        if (result.error)
          reject(Error(result.error));
        else
          resolve(result.value);
      });
      lifetime.signal.addEventListener("abort", abort);
      try {
        ctx.sendToBackend({ channel, id, action, ...content });
      } catch {
        abort();
      }
    });
  }
  return {
    read: (pairing) => send(pairing ? "pair" : "read", { pairing }),
    castPage: (cursor, turn) => send("cast", { cursor, turn }),
    update: () => send("update"),
    ask: (question, turn, link) => send("ask", { question, turn, link }),
    toggle: (open) => send(open ? "close" : "open"),
    close: () => lifetime.abort()
  };
}
function hudFeed(client, initial) {
  let state = initial ? { snapshot: initial, status: initial.transport ?? "direct" } : { status: "connecting" };
  let next;
  let grace;
  let reading;
  let wakePending = false;
  let sharedReaders = 0;
  const listeners = new Set;
  function publish(value) {
    state = value;
    for (const listener of listeners)
      listener(state);
  }
  function startGrace() {
    clearTimeout(grace);
    grace = setTimeout(() => publish({ ...state, status: "offline" }), 2500);
  }
  function refresh(input) {
    if (reading)
      return input ? reading.then(() => refresh(input)) : reading;
    clearTimeout(next);
    if (input)
      publish({ status: "connecting" });
    else if (state.status === "offline")
      publish({ ...state, status: "connecting" });
    startGrace();
    reading = client.read(input).then((snapshot) => {
      clearTimeout(grace);
      publish({ status: snapshot.transport ?? "direct", snapshot });
    }, (error) => {
      if (error?.message === "skew") {
        clearTimeout(grace);
        publish({ status: "skew" });
      } else if (error?.message === "pair" || input) {
        clearTimeout(grace);
        publish({ status: "pair", rejected: !!input });
      }
    }).finally(() => {
      reading = undefined;
      if (wakePending) {
        wakePending = false;
        if (state.status !== "pair" && state.status !== "skew")
          wake();
        return;
      }
      if (listeners.size && !sharedReaders && !document.hidden && state.status !== "pair")
        next = setTimeout(wake, state.status === "direct" || state.status === "relay" ? 5000 : 1e4);
    });
    return reading;
  }
  function wake() {
    clearTimeout(next);
    clearTimeout(grace);
    if (document.hidden || !listeners.size)
      return;
    if (reading) {
      wakePending = true;
      startGrace();
    } else
      refresh();
  }
  function offline() {
    if (document.hidden || state.status === "pair" || state.status === "skew")
      return;
    clearTimeout(grace);
    publish({ ...state, status: "offline" });
  }
  function subscribe(fn) {
    listeners.add(fn);
    fn(state);
    if (listeners.size === 1) {
      document.addEventListener("visibilitychange", wake);
      window.addEventListener("online", wake);
      window.addEventListener("offline", offline);
      window.addEventListener("pageshow", wake);
      wake();
    }
    return () => {
      listeners.delete(fn);
      if (listeners.size)
        return;
      clearTimeout(next);
      clearTimeout(grace);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("online", wake);
      window.removeEventListener("offline", offline);
      window.removeEventListener("pageshow", wake);
    };
  }
  function follow(store, redraw) {
    let prior = "";
    sharedReaders++;
    clearTimeout(next);
    function update() {
      const scene = store.snapshot;
      if (scene?.veil !== "down")
        return;
      const current = JSON.stringify([
        store.headStateSeq,
        store.headTurnSeq,
        scene.canStop,
        scene.settlementStatus,
        store.needsYouNow[0]?.itemId,
        store.needsYouNow.length,
        store.transportState
      ]);
      if (current === prior)
        return;
      const first = !prior;
      prior = current;
      redraw();
      if (!first || state.snapshot?.headSeq !== store.headStateSeq)
        wake();
    }
    const detach = store.subscribe(update);
    update();
    return () => {
      detach();
      if (--sharedReaders === 0 && listeners.size && !document.hidden)
        wake();
    };
  }
  return {
    current: () => state,
    refresh,
    subscribe,
    follow,
    ask: client.ask.bind(client),
    castPage: client.castPage?.bind(client),
    update: () => client.update?.() ?? Promise.reject(Error("unavailable"))
  };
}
function useFeed(feed, visible = true, liveStore) {
  const [state, set] = d2(feed.current);
  A(() => visible ? feed.subscribe(set) : undefined, [feed, visible]);
  const [, redraw] = d2(0);
  const snapshot = state.snapshot;
  const scope = liveStore?.scope;
  const path = scope && snapshot && new URL(playLink(snapshot.studioUrl, snapshot.headSeq)).hash.split("?")[0];
  const store = visible && scope?.veil === "down" && path === "#/w/" + scope.worldId + "/b/" + scope.branchId + "/play" ? liveStore : undefined;
  A(() => store && feed.follow(store, () => redraw((n) => n + 1)), [feed, store]);
  const scene = store?.snapshot;
  if (snapshot && store && scene?.veil === "down") {
    const first = store.needsYouNow[0];
    return { ...state, snapshot: { ...snapshot, now: {
      ...snapshot.now,
      activeTurn: scene.canStop ? snapshot.now.activeTurn : null,
      settling: scene.settlementStatus === "updating",
      needsYouNow: { count: store.needsYouNow.length, oldestPrompt: first?.promptText }
    } } };
  }
  return state;
}

// node_modules/@earendil-works/pi-schema/dist/builders.js
function str(options = {}) {
  return { type: "string", ...options };
}
function num(options = {}) {
  return { type: "number", ...options };
}
function int(options = {}) {
  return { type: "integer", ...options };
}
function bool(options = {}) {
  return { type: "boolean", ...options };
}
function lit(value, options = {}) {
  return { const: value, ...options };
}
function oneOf(values, options = {}) {
  return { enum: values, ...options };
}
function union(schemas, options = {}) {
  return { anyOf: schemas, ...options };
}
function arr(items, options = {}) {
  return { type: "array", items, ...options };
}
function map(value, options = {}) {
  return { type: "object", additionalProperties: value, ...options };
}
function recursive(id, build) {
  return { ...build({ $ref: id }), $id: id };
}
class Optional {
  schema;
  constructor(schema) {
    this.schema = schema;
  }
}
function opt(schema) {
  return new Optional(schema);
}
function obj(properties, options = {}) {
  const { open, ...annotations } = options;
  const props = {};
  const required = [];
  for (const [name, property] of Object.entries(properties)) {
    if (property instanceof Optional)
      props[name] = property.schema;
    else {
      props[name] = property;
      required.push(name);
    }
  }
  return {
    type: "object",
    properties: props,
    ...required.length > 0 ? { required } : {},
    ...open === true ? {} : { additionalProperties: false },
    ...annotations
  };
}
// node_modules/@earendil-works/pi-schema/dist/checks.js
var ALWAYS = () => true;
var NEVER = () => false;
var IS_STRING = (v) => typeof v === "string";
var IS_NUMBER = (v) => Number.isFinite(v);
var IS_INTEGER = (v) => Number.isInteger(v);
var IS_BOOLEAN = (v) => typeof v === "boolean";
var IS_NULL = (v) => v === null;
var IS_ARRAY = (v) => Array.isArray(v);
var IS_BYTES = (v) => v instanceof Uint8Array;
var IS_BIGINT = (v) => typeof v === "bigint";
var IS_UNDEFINED = (v) => v === undefined;
var IS_OBJECT = (v) => isObject(v);
function isObject(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v) && !(v instanceof Uint8Array);
}
var TYPE_CHECKS = new Map([
  ["string", IS_STRING],
  ["number", IS_NUMBER],
  ["integer", IS_INTEGER],
  ["boolean", IS_BOOLEAN],
  ["null", IS_NULL],
  ["array", IS_ARRAY],
  ["object", IS_OBJECT],
  ["bytes", IS_BYTES],
  ["bigint", IS_BIGINT],
  ["undefined", IS_UNDEFINED]
]);
var leaves = new WeakMap([
  [IS_STRING, [1, undefined]],
  [IS_NUMBER, [2, undefined]],
  [IS_INTEGER, [3, undefined]],
  [IS_BOOLEAN, [4, undefined]],
  [IS_NULL, [5, undefined]],
  [ALWAYS, [6, undefined]]
]);
function leafOf(check) {
  return leaves.get(check);
}
function leaf(code, arg, check) {
  leaves.set(check, [code, arg]);
  return check;
}

class Bounds {
  min;
  max;
  xmin;
  xmax;
  constructor(min, max, xmin, xmax) {
    this.min = min;
    this.max = max;
    this.xmin = xmin;
    this.xmax = xmax;
  }
}
function leafOk(code, x, arg) {
  switch (code) {
    case 1:
      return typeof x === "string";
    case 2:
      return Number.isFinite(x);
    case 3:
      return Number.isInteger(x);
    case 4:
      return typeof x === "boolean";
    case 5:
      return x === null;
    case 7:
      return x === arg;
    case 8: {
      const list = arg;
      for (let i = 0;i < list.length; i++)
        if (list[i] === x)
          return true;
      return false;
    }
    case 9:
      return (typeBits(x) & arg) !== 0;
    case 10:
      return Number.isInteger(x) && inBounds(x, arg);
    case 11:
      return Number.isFinite(x) && inBounds(x, arg);
    case 12:
      return typeof x === "string" && lengthOk(x, arg.min, arg.max);
    case 13:
      return typeof x === "string" && arg.test(x);
    default:
      return true;
  }
}
function inBounds(x, b) {
  return x >= b.min && x <= b.max && x > b.xmin && x < b.xmax;
}
var GUARD_NONE = 0;
var GUARD_STRICT = 1;
var GUARD_LOOSE = 2;
var CODE = 15;
var REQUIRED = 16;
var INHERITED = 32;
function and(parts) {
  switch (parts.length) {
    case 0:
      return ALWAYS;
    case 1:
      return parts[0];
    case 2: {
      const [a, b] = parts;
      return (v) => a(v) && b(v);
    }
    case 3: {
      const [a, b, c] = parts;
      return (v) => a(v) && b(v) && c(v);
    }
    default:
      return (v) => {
        for (let i = 0;i < parts.length; i++)
          if (!parts[i](v))
            return false;
        return true;
      };
  }
}
function indirect(slot) {
  return (v) => slot.check(v);
}
function scopedCheck(scope, uri, check) {
  return (v) => {
    scope.push(uri);
    const ok = check(v);
    scope.pop();
    return ok;
  };
}
function typeCheck(types) {
  if (types.length === 1)
    return (typeof types[0] === "string" ? TYPE_CHECKS.get(types[0]) : undefined) ?? NEVER;
  return maskCheck(typeMask(types));
}
var TYPE_BITS = new Map([
  ["string", 1],
  ["number", 2],
  ["integer", 4],
  ["boolean", 8],
  ["null", 16],
  ["array", 32],
  ["object", 64],
  ["bytes", 128],
  ["bigint", 256],
  ["undefined", 512]
]);
function typeMask(types) {
  let mask = 0;
  for (const t of types)
    if (typeof t === "string")
      mask |= TYPE_BITS.get(t) ?? 0;
  return mask;
}
function typeBits(v) {
  switch (typeof v) {
    case "string":
      return 1;
    case "number":
      return Number.isInteger(v) ? 6 : Number.isFinite(v) ? 2 : 0;
    case "boolean":
      return 8;
    case "object":
      return v === null ? 16 : Array.isArray(v) ? 32 : v instanceof Uint8Array ? 128 : 64;
    case "bigint":
      return 256;
    case "undefined":
      return 512;
    default:
      return 0;
  }
}
function maskCheck(mask) {
  return leaf(9, mask, (v) => (typeBits(v) & mask) !== 0);
}
function maskedAnyCheck(mask, checks) {
  if (checks.length === 0)
    return maskCheck(mask);
  const rest = checks.length === 1 ? checks[0] : anyCheck(checks);
  return (v) => (typeBits(v) & mask) !== 0 || rest(v);
}
function bytesCheck(min, max) {
  return (v) => v instanceof Uint8Array && v.length >= min && v.length <= max;
}
function codePoints(s) {
  let n = 0;
  for (let i = 0;i < s.length; i++, n++) {
    const c = s.charCodeAt(i);
    if (c >= 55296 && c <= 56319 && i + 1 < s.length) {
      const next = s.charCodeAt(i + 1);
      if (next >= 56320 && next <= 57343)
        i++;
    }
  }
  return n;
}
function lengthOk(s, min, max) {
  const units = s.length;
  if (units < min)
    return false;
  if (units < 2 * min && codePoints(s) < min)
    return false;
  return units <= max || codePoints(s) <= max;
}
function stringCheck(strict, min, max, re, format) {
  if (re !== undefined && min === 0 && max === Number.POSITIVE_INFINITY && format === undefined) {
    return strict ? leaf(13, re, (v) => typeof v === "string" && re.test(v)) : (v) => typeof v !== "string" || re.test(v);
  }
  if (re === undefined && format === undefined) {
    return strict ? leaf(12, new Bounds(min, max, 0, 0), (v) => typeof v === "string" && lengthOk(v, min, max)) : (v) => typeof v !== "string" || lengthOk(v, min, max);
  }
  return (v) => {
    if (typeof v !== "string")
      return !strict;
    return lengthOk(v, min, max) && (re === undefined || re.test(v)) && (format === undefined || format(v));
  };
}
function numberCheck(mode, min, max, xmin, xmax, multipleOf) {
  const check = (v) => {
    if (typeof v !== "number" && typeof v !== "bigint")
      return mode === 0;
    if (mode === 3 ? typeof v !== "bigint" : mode !== 0 && !Number.isFinite(v))
      return false;
    if (mode === 2 && !Number.isInteger(v))
      return false;
    return v >= min && v <= max && v > xmin && v < xmax && (multipleOf === undefined || isMultiple(v, multipleOf));
  };
  const plain = typeof min === "number" && typeof max === "number" && typeof xmin === "number" && typeof xmax === "number";
  if (mode === 0 || mode === 3 || multipleOf !== undefined || !plain)
    return check;
  return leaf(mode === 2 ? 10 : 11, new Bounds(min, max, xmin, xmax), check);
}
function isMultiple(v, d) {
  if (typeof v === "bigint" || typeof d === "bigint") {
    if (typeof v === "number" && !Number.isInteger(v) || typeof d === "number" && !Number.isInteger(d))
      return false;
    const divisor = BigInt(d);
    return divisor !== 0n && BigInt(v) % divisor === 0n;
  }
  const q = v / d;
  if (Number.isInteger(q))
    return true;
  if (!Number.isFinite(q))
    return v % d === 0;
  const [vc, ve] = decimal(v);
  const [dc, de] = decimal(d);
  return ve >= de ? vc * 10n ** BigInt(ve - de) % dc === 0n : vc % (dc * 10n ** BigInt(de - ve)) === 0n;
}
function decimal(x) {
  const [mantissa, exponent = "0"] = Math.abs(x).toString().split("e");
  const point = mantissa.indexOf(".");
  const fraction = point < 0 ? 0 : mantissa.length - point - 1;
  return [BigInt(mantissa.replace(".", "")), Number(exponent) - fraction];
}
function guardObject(inner, strict) {
  return strict ? (v) => isObject(v) && inner(v) : (v) => !isObject(v) || inner(v);
}
function guardArray(inner, strict) {
  return strict ? (v) => Array.isArray(v) && inner(v) : (v) => !Array.isArray(v) || inner(v);
}
function declaredObject(entries, requiredCount, closed, guard) {
  const n = entries.length;
  return (v) => {
    if (guard !== GUARD_NONE && !isObject(v))
      return guard === GUARD_LOOSE;
    const o = v;
    let required = 0;
    let next = 0;
    for (const k in o) {
      let i = next;
      if (entries[i] !== k) {
        i = 0;
        while (i < n && entries[i] !== k)
          i += 3;
        if (i === n) {
          if (closed)
            return false;
          continue;
        }
      }
      next = i + 3;
      const x = o[k];
      const f = entries[i + 2];
      if (x === undefined && !(f & REQUIRED))
        continue;
      const c = f & CODE;
      if (c !== 0 ? !leafOk(c, x, entries[i + 1]) : !entries[i + 1](x))
        return false;
      if (f & REQUIRED)
        required++;
    }
    return required === requiredCount;
  };
}
function openObject(entries, keys, extraRequired, patterns, additional, guard) {
  const known = patterns.length > 0 || additional !== undefined ? new Set(keys) : undefined;
  return (v) => {
    if (guard !== GUARD_NONE && !isObject(v))
      return guard === GUARD_LOOSE;
    const o = v;
    for (let i = 0;i < entries.length; i += 3) {
      const k = entries[i];
      const x = o[k];
      const f = entries[i + 2];
      if (x === undefined && !(f & REQUIRED && Object.hasOwn(o, k)) || f & INHERITED && !Object.hasOwn(o, k)) {
        if (f & REQUIRED)
          return false;
        continue;
      }
      const c = f & CODE;
      if (c !== 0 ? !leafOk(c, x, entries[i + 1]) : !entries[i + 1](x))
        return false;
    }
    for (let i = 0;i < extraRequired.length; i++)
      if (!Object.hasOwn(o, extraRequired[i]))
        return false;
    if (known === undefined)
      return true;
    for (const k of Object.keys(o)) {
      let matched = known.has(k);
      for (let i = 0;i < patterns.length; i++) {
        if (patterns[i][0].test(k)) {
          matched = true;
          if (!patterns[i][1](o[k]))
            return false;
        }
      }
      if (!matched && additional !== undefined && !additional(o[k]))
        return false;
    }
    return true;
  };
}
function propertyNamesCheck(check) {
  return (v) => {
    for (const k in v)
      if (!check(k))
        return false;
    return true;
  };
}
function propertyCountCheck(min, max) {
  return (v) => {
    let n = 0;
    for (const _ in v)
      n++;
    return n >= min && n <= max;
  };
}
function dependentRequiredCheck(entries) {
  return (v) => {
    const o = v;
    for (const [k, list] of entries)
      if (Object.hasOwn(o, k)) {
        for (const r of list)
          if (!Object.hasOwn(o, r))
            return false;
      }
    return true;
  };
}
function dependentSchemasCheck(entries) {
  return (v) => {
    for (const [k, check] of entries)
      if (Object.hasOwn(v, k) && !check(v))
        return false;
    return true;
  };
}
var NO_LEAF = [0, undefined];
function listCheck(guard, min, max, prefix, rest) {
  const n = prefix.length;
  const [code, arg] = (rest === undefined ? undefined : leafOf(rest)) ?? NO_LEAF;
  return (v) => {
    if (!Array.isArray(v))
      return guard === GUARD_LOOSE;
    const length = v.length;
    if (length < min || length > max)
      return false;
    const m = length < n ? length : n;
    for (let i = 0;i < m; i++)
      if (!prefix[i](v[i]))
        return false;
    if (rest === undefined)
      return true;
    if (code !== 0) {
      for (let i = n;i < length; i++)
        if (!leafOk(code, v[i], arg))
          return false;
      return true;
    }
    for (let i = n;i < length; i++)
      if (!rest(v[i]))
        return false;
    return true;
  };
}
function itemsCheck(prefix, rest) {
  return listCheck(GUARD_NONE, 0, Number.POSITIVE_INFINITY, prefix, rest);
}
function lengthCheck(min, max) {
  return (v) => v.length >= min && v.length <= max;
}
function containsCheck(check, min, max) {
  return (v) => {
    const list = v;
    let n = 0;
    for (let i = 0;i < list.length; i++)
      if (check(list[i]) && ++n > max)
        return false;
    return n >= min;
  };
}
function uniqueCheck(v) {
  const list = v;
  for (let i = 1;i < list.length; i++)
    for (let j = 0;j < i; j++)
      if (deepEqual(list[i], list[j]))
        return false;
  return true;
}
function enumCheck(values) {
  const primitives = values.filter((x) => typeof x !== "object" || x === null);
  if (primitives.length === values.length && primitives.length <= 8) {
    return leaf(8, primitives, (v) => {
      for (let i = 0;i < primitives.length; i++)
        if (primitives[i] === v)
          return true;
      return false;
    });
  }
  const set = new Set(primitives);
  const objects = values.filter((x) => typeof x === "object" && x !== null);
  return (v) => set.has(v) || typeof v === "object" && objects.some((o) => deepEqual(v, o));
}
function constCheck(value) {
  if (typeof value !== "object" || value === null)
    return leaf(7, value, (v) => v === value);
  return (v) => deepEqual(v, value);
}
function anyCheck(checks) {
  return (v) => {
    for (let i = 0;i < checks.length; i++)
      if (checks[i](v))
        return true;
    return false;
  };
}
function oneCheck(checks) {
  return (v) => {
    let n = 0;
    for (let i = 0;i < checks.length; i++)
      if (checks[i](v) && ++n > 1)
        return false;
    return n === 1;
  };
}
function notCheck(check) {
  return (v) => !check(v);
}
function ifCheck(cond, then, otherwise) {
  return (v) => cond(v) ? then(v) : otherwise(v);
}
function taggedCheck(key, tags, checks) {
  return (v) => {
    if (!isObject(v))
      return false;
    const tag = v[key];
    for (let i = 0;i < tags.length; i++)
      if (tags[i] === tag)
        return checks[i](v);
    return false;
  };
}
function deepEqual(a, b) {
  if (a === b)
    return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null)
    return false;
  const array = Array.isArray(a);
  if (array !== Array.isArray(b))
    return false;
  if (array) {
    const x = a;
    const y = b;
    if (x.length !== y.length)
      return false;
    for (let i = 0;i < x.length; i++)
      if (!deepEqual(x[i], y[i]))
        return false;
    return true;
  }
  const x = a;
  const y = b;
  const keys = Object.keys(x);
  if (keys.length !== Object.keys(y).length)
    return false;
  for (const k of keys)
    if (!Object.hasOwn(y, k) || !deepEqual(x[k], y[k]))
      return false;
  return true;
}
// node_modules/@earendil-works/pi-schema/dist/resolver.js
var DEFAULT_BASE = "https://json-schema.invalid/root.json";

class Resolver {
  draft;
  rootBase = DEFAULT_BASE;
  baseOf = new Map;
  dynamicAnchors = new Map;
  root;
  options;
  registry = new Map;
  rejectUnresolved;
  unresolved = new Set;
  resources = new Map;
  anchors = new Map;
  indexed = false;
  constructor(root, options) {
    this.draft = options.draft === "7" ? "7" : "2020-12";
    this.root = root;
    this.options = options;
    this.rejectUnresolved = options.unresolvedRefs === "reject";
  }
  baseFor(node, base) {
    let indexed = this.baseOf.get(node);
    if (indexed !== undefined)
      return indexed;
    const id = node.$id;
    if (typeof id !== "string")
      return base;
    if (!this.indexed) {
      this.ensureIndexed();
      indexed = this.baseOf.get(node);
      if (indexed !== undefined)
        return indexed;
    }
    if (this.draft === "7" && (typeof node.$ref === "string" || id.startsWith("#")))
      return base;
    return documentOf(resolveUri(id, base));
  }
  ensureIndexed() {
    if (this.indexed)
      return;
    this.indexed = true;
    for (const [uri, schema] of Object.entries(this.options.schemas ?? {})) {
      this.registry.set(documentOf(resolveUri(uri, DEFAULT_BASE)), schema);
    }
    this.resources.set(DEFAULT_BASE, this.root);
    this.index(this.root, DEFAULT_BASE);
  }
  resolve(ref, base) {
    this.ensureIndexed();
    if (!this.rejectUnresolved)
      return this.find(ref, base);
    try {
      return this.find(ref, base);
    } catch {
      this.unresolved.add(resolveUri(ref, base));
      return { node: false, base };
    }
  }
  isUnresolved(ref, base) {
    return this.unresolved.has(resolveUri(ref, base));
  }
  find(ref, base) {
    const uri = resolveUri(ref, base);
    const doc = documentOf(uri);
    const fragment = uri.length > doc.length ? decodeURIComponent(uri.slice(doc.length + 1)) : "";
    const root = this.resources.has(doc) ? this.resources.get(doc) : this.load(doc);
    if (root === undefined)
      throw new Error(`Unresolved $ref ${ref} (no schema registered for ${doc})`);
    if (fragment === "")
      return { node: root, base: doc };
    if (fragment.startsWith("/"))
      return this.pointer(root, doc, fragment);
    const target = this.anchors.get(`${doc}#${fragment}`);
    if (target === undefined)
      throw new Error(`Unresolved $ref ${ref} (no anchor ${fragment} in ${doc})`);
    return { node: target, base: this.baseOf.get(target) ?? doc };
  }
  isResource(node, base) {
    this.ensureIndexed();
    return this.resources.get(base) === node;
  }
  index(node, base) {
    if (!isSchemaObject(node) || this.baseOf.has(node))
      return;
    let b = base;
    const refOnly = this.draft === "7" && typeof node.$ref === "string";
    if (!refOnly && typeof node.$id === "string") {
      if (this.draft === "7" && node.$id.startsWith("#"))
        this.anchors.set(documentOf(b) + node.$id, node);
      else {
        const uri = resolveUri(node.$id, b);
        b = documentOf(uri);
        this.resources.set(b, node);
        if (uri.length > b.length + 1)
          this.anchors.set(uri, node);
      }
    }
    this.baseOf.set(node, b);
    if (refOnly)
      return;
    if (this.draft !== "7") {
      if (typeof node.$anchor === "string")
        this.anchors.set(`${b}#${node.$anchor}`, node);
      if (typeof node.$dynamicAnchor === "string") {
        this.anchors.set(`${b}#${node.$dynamicAnchor}`, node);
        this.dynamicAnchors.set(`${b}#${node.$dynamicAnchor}`, node);
      }
    }
    for (const key of SCHEMA_KEYWORDS)
      this.index(node[key], b);
    for (const key of MAP_KEYWORDS) {
      const map = node[key];
      if (isSchemaObject(map))
        for (const k of Object.keys(map))
          this.index(map[k], b);
    }
    for (const key of ARRAY_KEYWORDS) {
      const list = node[key];
      if (Array.isArray(list))
        for (const s of list)
          this.index(s, b);
    }
  }
  load(doc) {
    const schema = this.registry.get(doc);
    if (schema === undefined)
      return;
    this.resources.set(doc, schema);
    this.index(schema, doc);
    return schema;
  }
  pointer(root, base, fragment) {
    let node = root;
    let b = base;
    for (const raw of fragment.split("/").slice(1)) {
      const key = raw.replace(/~1/g, "/").replace(/~0/g, "~");
      node = typeof node === "object" && node !== null && Object.hasOwn(node, key) ? node[key] : undefined;
      if (node === undefined)
        throw new Error(`Unresolved $ref #${fragment} in ${base}`);
      if (typeof node === "object" && node !== null)
        b = this.baseOf.get(node) ?? b;
    }
    return { node, base: b };
  }
}
var SCHEMA_KEYWORDS = [
  "additionalProperties",
  "propertyNames",
  "contains",
  "not",
  "if",
  "then",
  "else",
  "unevaluatedProperties",
  "unevaluatedItems",
  "additionalItems",
  "contentSchema",
  "items"
];
var MAP_KEYWORDS = ["properties", "patternProperties", "$defs", "definitions", "dependentSchemas", "dependencies"];
var ARRAY_KEYWORDS = ["allOf", "anyOf", "oneOf", "prefixItems", "items"];
function isSchemaObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function resolveUri(ref, base) {
  try {
    return new URL(ref, base).href;
  } catch {
    return ref.startsWith("#") ? documentOf(base) + ref : ref;
  }
}
function documentOf(uri) {
  const hash = uri.indexOf("#");
  return hash < 0 ? uri : uri.slice(0, hash);
}

// node_modules/@earendil-works/pi-schema/dist/shared.js
function sharedRegex(source) {
  const hit = regexes.get(source)?.deref();
  if (hit !== undefined)
    return hit;
  let re;
  try {
    re = new RegExp(source, "u");
  } catch {
    re = new RegExp(source);
  }
  regexes.set(source, new WeakRef(re));
  regexCleanup.register(re, source);
  return re;
}
var regexes = new Map;
var regexCleanup = new FinalizationRegistry((source) => {
  if (regexes.get(source)?.deref() === undefined)
    regexes.delete(source);
});

// node_modules/@earendil-works/pi-schema/dist/coerce.js
class Coercer {
  c;
  schema;
  entered = [];
  cuts = 0;
  memo = undefined;
  constructor(compiler, schema) {
    this.c = compiler;
    this.schema = schema;
  }
  coerce(value) {
    const base = this.c.r.rootBase;
    const withoutNulls = this.dropOptionalNulls(value, this.schema, base);
    return this.coerceTypes(this.convertOnly(withoutNulls), this.schema, base);
  }
  convertOnly(value) {
    try {
      return this.convert(this.schema, this.c.r.rootBase, value);
    } finally {
      this.memo = undefined;
      this.cuts = 0;
    }
  }
  reenter(node, base, value, memoize) {
    const entered = this.entered;
    for (let i = 0;i < entered.length; i += 2) {
      if (entered[i] === node && Object.is(entered[i + 1], value)) {
        this.cuts++;
        return value;
      }
    }
    const memo = memoize ? this.memo?.get(node) : undefined;
    if (memo?.has(value))
      return memo.get(value);
    const cuts = this.cuts;
    entered.push(node, value);
    let result;
    try {
      result = this.convert(node, base, value);
    } finally {
      entered.length -= 2;
    }
    if (memoize && this.cuts === cuts) {
      this.memo ??= new Map;
      let values = this.memo.get(node);
      if (values === undefined) {
        values = new Map;
        this.memo.set(node, values);
      }
      values.set(value, result);
    }
    return result;
  }
  passes(node, base, value) {
    try {
      return this.c.check(node, this.baseOf(node, base))(value);
    } catch {
      return;
    }
  }
  baseOf(node, base) {
    return isSchemaObject(node) ? this.c.r.baseFor(node, base) : base;
  }
  dropOptionalNulls(value, schema, base) {
    if (!isSchemaObject(schema))
      return value;
    const b = this.baseOf(schema, base);
    if (Array.isArray(value)) {
      return mapItems(value, (item, i) => {
        const itemSchema = itemSchemaAt(schema, i);
        return itemSchema === undefined ? item : this.dropOptionalNulls(item, itemSchema, b);
      });
    }
    if (!isPlainObject(value))
      return value;
    const properties = isSchemaObject(schema.properties) ? schema.properties : {};
    const patterns = isSchemaObject(schema.patternProperties) ? Object.entries(schema.patternProperties).map(([pattern, item]) => [sharedRegex(pattern), item]) : [];
    const additional = isSchemaObject(schema.additionalProperties) ? schema.additionalProperties : undefined;
    if (patterns.length === 0 && additional === undefined && !isSchemaObject(schema.properties))
      return value;
    const required = new Set(Array.isArray(schema.required) ? schema.required : []);
    let out;
    const set = (key, next) => {
      if (next === (out ?? value)[key])
        return;
      out ??= { ...value };
      out[key] = next;
    };
    for (const [key, property] of Object.entries(properties)) {
      if (!Object.hasOwn(value, key))
        continue;
      const isRef = isSchemaObject(property) && typeof property.$ref === "string";
      if (value[key] === null && !required.has(key) && !isRef && this.passes(property, b, null) === false) {
        out ??= { ...value };
        delete out[key];
        continue;
      }
      set(key, this.dropOptionalNulls(value[key], property, b));
    }
    if (patterns.length > 0 || additional !== undefined) {
      for (const key of Object.keys(value)) {
        let matched = Object.hasOwn(properties, key);
        for (const [pattern, item] of patterns) {
          if (!pattern.test(key))
            continue;
          matched = true;
          set(key, this.dropOptionalNulls((out ?? value)[key], item, b));
        }
        if (!matched && additional !== undefined)
          set(key, this.dropOptionalNulls(value[key], additional, b));
      }
    }
    return out ?? value;
  }
  convert(node, base, value) {
    if (!isSchemaObject(node))
      return value;
    const b = this.baseOf(node, base);
    if (typeof node.$ref === "string") {
      let target;
      try {
        target = this.c.r.resolve(node.$ref, b);
      } catch {
        return value;
      }
      return isSchemaObject(target.node) ? this.reenter(target.node, target.base, value, true) : value;
    }
    return this.convertNode(node, b, value);
  }
  convertNode(node, b, value) {
    if (Object.hasOwn(node, "const"))
      return convertLiteral(node.const, value);
    if (Array.isArray(node.enum))
      return this.convertEnum(node, node.enum, b, value);
    if (Array.isArray(node.anyOf))
      return this.convertUnion(node, node.anyOf, b, value);
    if (Array.isArray(node.oneOf))
      return this.convertUnion(node, node.oneOf, b, value);
    if (Array.isArray(node.allOf)) {
      let next = value;
      for (const member of node.allOf)
        next = this.convert(member, b, next);
      return this.convertMembers(node, b, next);
    }
    switch (node.type) {
      case "string":
        return orValue(tryString(value), value);
      case "number":
        return orValue(tryNumber(value), value);
      case "integer": {
        const result = tryNumber(value);
        return result === undefined ? value : Math.trunc(result.value);
      }
      case "boolean":
        return orValue(tryBoolean(value), value);
      case "null":
        return orValue(tryNull(value), value);
      case "bigint":
        return orValue(tryBigInt(value), value);
      case "undefined":
        return orValue(tryUndefined(value), value);
      case "array":
        return this.convertArray(node, b, value);
      case "object":
        return this.convertObject(node, b, value);
      case undefined:
        if (node.properties !== undefined || node.patternProperties !== undefined) {
          return this.convertObject(node, b, value);
        }
        if (node.items !== undefined || node.prefixItems !== undefined)
          return this.convertArray(node, b, value);
        return value;
      default:
        return value;
    }
  }
  convertEnum(node, values, base, value) {
    if (values.some((member) => member === value))
      return value;
    for (const member of values) {
      const candidate = convertLiteral(member, value);
      if (candidate !== value && this.passes(node, base, candidate) === true)
        return candidate;
    }
    return value;
  }
  convertUnion(node, branches, base, value) {
    if (branches.some((branch) => this.passes(branch, base, value) === true))
      return this.convertMembers(node, base, value);
    for (const branch of branches) {
      const candidate = this.convertMembers(node, base, this.convert(branch, base, value));
      if (this.passes(node, base, candidate) === true)
        return candidate;
    }
    return this.convertMembers(node, base, value);
  }
  convertMembers(node, base, value) {
    const declares = node.properties !== undefined || node.patternProperties !== undefined || node.additionalProperties !== undefined;
    return declares ? this.convertObject(node, base, value) : value;
  }
  convertArray(node, base, value) {
    const prefix = Array.isArray(node.items) ? node.items : Array.isArray(node.prefixItems) ? node.prefixItems : undefined;
    if (prefix !== undefined) {
      if (!Array.isArray(value))
        return value;
      const rest = Array.isArray(node.items) ? undefined : node.items;
      return mapItems(value, (item, i) => {
        const schema = i < prefix.length ? prefix[i] : rest;
        return schema === undefined ? item : this.convert(schema, base, item);
      });
    }
    if (Array.isArray(value)) {
      return node.items === undefined ? value : mapItems(value, (item) => this.convert(node.items, base, item));
    }
    const item = node.items;
    return [isSchemaObject(item) ? this.reenter(item, base, value, false) : value];
  }
  convertObject(node, base, value) {
    if (!isPlainObject(value))
      return value;
    const properties = isSchemaObject(node.properties) ? node.properties : {};
    const patterns = isSchemaObject(node.patternProperties) ? Object.entries(node.patternProperties).map(([pattern, schema]) => [sharedRegex(pattern), schema]) : [];
    const additional = isSchemaObject(node.additionalProperties) ? node.additionalProperties : undefined;
    let out;
    for (const key of Object.keys(value)) {
      if (value[key] === undefined)
        continue;
      let next = value[key];
      let matched = Object.hasOwn(properties, key);
      if (matched)
        next = this.convert(properties[key], base, next);
      for (const [pattern, schema] of patterns) {
        if (!pattern.test(key))
          continue;
        matched = true;
        next = this.convert(schema, base, next);
      }
      if (!matched && additional !== undefined)
        next = this.convert(additional, base, next);
      if (next !== value[key]) {
        out ??= { ...value };
        out[key] = next;
      }
    }
    return out ?? value;
  }
  coerceTypes(value, schema, base) {
    if (!isSchemaObject(schema))
      return value;
    const b = this.baseOf(schema, base);
    let next = value;
    if (Array.isArray(schema.allOf))
      for (const member of schema.allOf)
        next = this.coerceTypes(next, member, b);
    if (Array.isArray(schema.anyOf))
      next = this.coerceUnion(next, schema.anyOf, b);
    if (Array.isArray(schema.oneOf))
      next = this.coerceUnion(next, schema.oneOf, b);
    const types = typesOf(schema);
    const matchesUnionMember = types.length > 1 && types.some((type) => matchesType(next, type));
    if (types.length > 0 && !matchesUnionMember) {
      for (const type of types) {
        const candidate = coercePrimitive(next, type);
        if (candidate !== next) {
          next = candidate;
          break;
        }
      }
    }
    if (types.includes("object") && isPlainObject(next))
      next = this.coerceProperties(next, schema, b);
    if (types.includes("array") && Array.isArray(next))
      next = this.coerceItems(next, schema, b);
    return next;
  }
  coerceUnion(value, branches, base) {
    for (const branch of branches)
      if (this.passes(branch, base, value) === true)
        return value;
    for (const branch of branches) {
      const coerced = this.coerceTypes(value, branch, base);
      if (this.passes(branch, base, coerced) === true)
        return coerced;
    }
    return value;
  }
  coerceProperties(value, schema, base) {
    const properties = isSchemaObject(schema.properties) ? schema.properties : {};
    const patterns = isSchemaObject(schema.patternProperties) ? Object.entries(schema.patternProperties).map(([pattern, item]) => [sharedRegex(pattern), item]) : [];
    const additional = isSchemaObject(schema.additionalProperties) ? schema.additionalProperties : undefined;
    let out;
    const set = (key, next) => {
      if (next === (out ?? value)[key])
        return;
      out ??= { ...value };
      out[key] = next;
    };
    for (const [key, property] of Object.entries(properties)) {
      if (key in value)
        set(key, this.coerceTypes(value[key], property, base));
    }
    for (const key of Object.keys(value)) {
      let matched = Object.hasOwn(properties, key);
      for (const [pattern, item] of patterns) {
        if (!pattern.test(key))
          continue;
        matched = true;
        set(key, this.coerceTypes((out ?? value)[key], item, base));
      }
      if (!matched && additional !== undefined)
        set(key, this.coerceTypes(value[key], additional, base));
    }
    return out ?? value;
  }
  coerceItems(value, schema, base) {
    return mapItems(value, (item, i) => {
      const itemSchema = itemSchemaAt(schema, i);
      return isSchemaObject(itemSchema) ? this.coerceTypes(item, itemSchema, base) : item;
    });
  }
}
function itemSchemaAt(schema, index) {
  if (Array.isArray(schema.items))
    return schema.items[index];
  if (Array.isArray(schema.prefixItems) && index < schema.prefixItems.length)
    return schema.prefixItems[index];
  return schema.items;
}
function mapItems(items, map) {
  let out;
  for (let i = 0;i < items.length; i++) {
    const next = map(items[i], i);
    if (next === items[i])
      continue;
    out ??= items.slice();
    out[i] = next;
  }
  return out ?? items;
}
function orValue(result, value) {
  return result === undefined ? value : result.value;
}
function convertLiteral(literal, value) {
  if (literal === value)
    return value;
  const result = typeof literal === "string" ? tryString(value) : typeof literal === "number" ? tryNumber(value) : typeof literal === "boolean" ? tryBoolean(value) : typeof literal === "bigint" ? tryBigInt(value) : undefined;
  return result !== undefined && result.value === literal ? result.value : value;
}
function tryString(value) {
  if (typeof value === "bigint" || typeof value === "boolean" || isFiniteNumber(value))
    return { value: String(value) };
  if (value === null)
    return { value: "null" };
  if (typeof value === "string")
    return { value };
  if (value === undefined)
    return { value: "" };
  return;
}
var MAX_BIGINT = BigInt(Number.MAX_SAFE_INTEGER);
var MIN_BIGINT = BigInt(Number.MIN_SAFE_INTEGER);
function tryNumber(value) {
  if (typeof value === "bigint")
    return value <= MAX_BIGINT && value >= MIN_BIGINT ? { value: Number(value) } : undefined;
  if (typeof value === "boolean")
    return { value: value ? 1 : 0 };
  if (isFiniteNumber(value))
    return { value };
  if (value === null || value === undefined)
    return { value: 0 };
  if (typeof value !== "string")
    return;
  const coerced = +value;
  if (Number.isFinite(coerced))
    return { value: coerced };
  const lowercase = value.toLowerCase();
  if (lowercase === "false")
    return { value: 0 };
  if (lowercase === "true")
    return { value: 1 };
  const big = bigIntOfString(value);
  return big !== undefined && big <= MAX_BIGINT && big >= MIN_BIGINT ? { value: Number(big) } : undefined;
}
function bigIntOfString(value) {
  if (/^-?(0|[1-9]\d*)n$/.test(value))
    return BigInt(value.slice(0, -1));
  if (/^-?(0|[1-9]\d*)\.\d+$/.test(value))
    return BigInt(value.split(".")[0]);
  if (/^-?(0|[1-9]\d*)$/.test(value))
    return BigInt(value);
  return;
}
function tryBigInt(value) {
  if (typeof value === "bigint")
    return { value };
  if (typeof value === "boolean")
    return { value: value ? 1n : 0n };
  if (isFiniteNumber(value))
    return { value: BigInt(Math.trunc(value)) };
  if (value === null || value === undefined)
    return { value: 0n };
  if (typeof value !== "string")
    return;
  const big = bigIntOfString(value);
  if (big !== undefined)
    return { value: big };
  const lowercase = value.toLowerCase();
  return lowercase === "false" ? { value: 0n } : lowercase === "true" ? { value: 1n } : undefined;
}
function tryUndefined(value) {
  if (value === undefined || value === null || value === 0n || value === false || value === 0)
    return { value: undefined };
  if (typeof value !== "string")
    return;
  const lowercase = value.toLowerCase();
  return lowercase === "undefined" || lowercase === "null" || value === "" || value === "0" ? { value: undefined } : undefined;
}
function tryBoolean(value) {
  if (typeof value === "bigint")
    return value === 0n ? { value: false } : value === 1n ? { value: true } : undefined;
  if (typeof value === "boolean")
    return { value };
  if (isFiniteNumber(value))
    return value === 0 ? { value: false } : value === 1 ? { value: true } : undefined;
  if (value === null || value === undefined)
    return { value: false };
  if (typeof value !== "string")
    return;
  const lowercase = value.toLowerCase();
  if (lowercase === "false" || value === "0")
    return { value: false };
  if (lowercase === "true" || value === "1")
    return { value: true };
  return;
}
function tryNull(value) {
  if (typeof value === "bigint")
    return value === 0n ? { value: null } : undefined;
  if (typeof value === "boolean")
    return value === false ? { value: null } : undefined;
  if (isFiniteNumber(value))
    return value === 0 ? { value: null } : undefined;
  if (value === null || value === undefined)
    return { value: null };
  if (typeof value !== "string")
    return;
  const lowercase = value.toLowerCase();
  return lowercase === "undefined" || lowercase === "null" || value === "" || value === "0" ? { value: null } : undefined;
}
function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}
function typesOf(schema) {
  if (typeof schema.type === "string")
    return [schema.type];
  if (Array.isArray(schema.type))
    return schema.type.filter((type) => typeof type === "string");
  return [];
}
function matchesType(value, type) {
  switch (type) {
    case "number":
      return Number.isFinite(value);
    case "integer":
      return typeof value === "number" && Number.isInteger(value);
    case "boolean":
      return typeof value === "boolean";
    case "string":
      return typeof value === "string";
    case "null":
      return value === null;
    case "bigint":
      return typeof value === "bigint";
    case "undefined":
      return value === undefined;
    case "array":
      return Array.isArray(value);
    case "object":
      return isPlainObject(value);
    default:
      return false;
  }
}
function coercePrimitive(value, type) {
  switch (type) {
    case "number":
    case "integer": {
      if (value === null)
        return 0;
      if (typeof value === "string" && value.trim() !== "") {
        const parsed = Number(value);
        if (type === "number" ? Number.isFinite(parsed) : Number.isInteger(parsed))
          return parsed;
      }
      if (typeof value === "boolean")
        return value ? 1 : 0;
      return value;
    }
    case "boolean":
      if (value === null)
        return false;
      if (value === "true" || value === 1)
        return true;
      if (value === "false" || value === 0)
        return false;
      return value;
    case "string":
      if (value === null)
        return "";
      if (typeof value === "number" || typeof value === "boolean")
        return String(value);
      return value;
    case "null":
      return value === "" || value === 0 || value === false ? null : value;
    default:
      return value;
  }
}
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// node_modules/@earendil-works/pi-schema/dist/annotations.js
function newAnnotations() {
  return { props: null, allProps: false, items: 0, allItems: false, indexes: null };
}
function merge(a, b) {
  if (b.props !== null)
    for (const k of b.props)
      addProp(a, k);
  a.allProps ||= b.allProps;
  if (b.items > a.items)
    a.items = b.items;
  a.allItems ||= b.allItems;
  if (b.indexes !== null)
    for (const i of b.indexes)
      addIndex(a, i);
}
function addProp(a, key) {
  if (a.props === null)
    a.props = new Set;
  a.props.add(key);
}
function addIndex(a, index) {
  if (a.indexes === null)
    a.indexes = new Set;
  a.indexes.add(index);
}
var ANNOTATING_TRUE = () => true;
var ANNOTATING_FALSE = () => false;
function indirectAnnotating(slot) {
  return (v, a) => slot.check(v, a);
}
function ignoreAnnotations(check) {
  return (v) => check(v);
}
function withFreshAnnotations(check) {
  return (v) => check(v, newAnnotations());
}
function scopedAnnotating(scope, uri, check) {
  return (v, a) => {
    scope.push(uri);
    const ok = check(v, a);
    scope.pop();
    return ok;
  };
}
function isolateAnnotations(check) {
  return (v, a) => {
    const b = newAnnotations();
    if (!check(v, b))
      return false;
    merge(a, b);
    return true;
  };
}
function annotateAll(plain, parts) {
  return (v, a) => {
    if (!plain(v))
      return false;
    for (let i = 0;i < parts.length; i++)
      if (!parts[i](v, a))
        return false;
    return true;
  };
}
function annotateObject(props, patterns, additional) {
  const declared = new Set(props.map(([k]) => k));
  return (v, a) => {
    if (!isObject(v))
      return true;
    const seen = [];
    for (const [k, check] of props) {
      if (!Object.hasOwn(v, k))
        continue;
      if (!check(v[k]))
        return false;
      seen.push(k);
    }
    for (const k of Object.keys(v)) {
      let matched = declared.has(k);
      for (const [re, check] of patterns) {
        if (re.test(k)) {
          if (!check(v[k]))
            return false;
          matched = true;
          seen.push(k);
        }
      }
      if (!matched && additional !== undefined) {
        if (!additional(v[k]))
          return false;
        seen.push(k);
      }
    }
    for (const k of seen)
      addProp(a, k);
    return true;
  };
}
function annotateArray(prefix, rest, contains, minContains, maxContains) {
  return (v, a) => {
    if (!Array.isArray(v))
      return true;
    const m = Math.min(v.length, prefix.length);
    for (let i = 0;i < m; i++)
      if (!prefix[i](v[i]))
        return false;
    if (rest !== undefined) {
      for (let i = prefix.length;i < v.length; i++)
        if (!rest(v[i]))
          return false;
      a.allItems = true;
    }
    if (m > a.items)
      a.items = m;
    if (contains !== undefined) {
      let n = 0;
      for (let i = 0;i < v.length; i++) {
        if (contains(v[i])) {
          n++;
          addIndex(a, i);
        }
      }
      if (n < minContains || n > maxContains)
        return false;
    }
    return true;
  };
}
function annotateAny(branches, exactlyOne) {
  return (v, a) => {
    let n = 0;
    for (const branch of branches) {
      const b = newAnnotations();
      if (branch(v, b)) {
        n++;
        merge(a, b);
      }
    }
    return exactlyOne ? n === 1 : n > 0;
  };
}
function annotateIf(cond, then, otherwise) {
  return (v, a) => {
    const b = newAnnotations();
    if (cond(v, b)) {
      merge(a, b);
      return then === undefined || then(v, a);
    }
    return otherwise === undefined || otherwise(v, a);
  };
}
function annotateDependent(key, check) {
  return (v, a) => !isObject(v) || !Object.hasOwn(v, key) || check(v, a);
}
function unevaluatedProperties(check) {
  return (v, a) => {
    if (!isObject(v) || a.allProps)
      return true;
    for (const k of Object.keys(v))
      if (!(a.props?.has(k) ?? false) && !check(v[k]))
        return false;
    a.allProps = true;
    return true;
  };
}
function unevaluatedItems(check) {
  return (v, a) => {
    if (!Array.isArray(v) || a.allItems)
      return true;
    for (let i = a.items;i < v.length; i++)
      if (!(a.indexes?.has(i) ?? false) && !check(v[i]))
        return false;
    a.allItems = true;
    return true;
  };
}

// node_modules/@earendil-works/pi-schema/dist/compiler.js
var RESTART = Symbol("restart");

class Compiler {
  r;
  draft;
  formats;
  dynamic;
  schema;
  scope;
  cache = new Map;
  annotatingCache = new Map;
  constructor(schema, options, dynamic) {
    this.schema = schema;
    this.r = new Resolver(schema, options);
    this.draft = this.r.draft;
    this.formats = options.formats;
    this.dynamic = dynamic;
    this.scope = [];
  }
  root() {
    return this.check(this.schema, this.r.rootBase);
  }
  check(node, base) {
    if (node === true)
      return ALWAYS;
    if (node === false)
      return NEVER;
    if (!isSchemaObject(node))
      throw new Error(`A schema must be an object or a boolean, got ${JSON.stringify(node)}`);
    const cached = this.cache.get(node);
    if (cached !== undefined)
      return cached;
    const bare = this.bareType(node);
    if (bare !== undefined)
      return bare;
    const slot = { check: undefined };
    this.cache.set(node, indirect(slot));
    const check = this.build(node, this.r.baseFor(node, base));
    slot.check = check;
    this.cache.set(node, check);
    return check;
  }
  build(node, base) {
    if (this.draft === "7" && typeof node.$ref === "string")
      return this.ref(node.$ref, base);
    if (this.draft !== "7" && (node.unevaluatedProperties !== undefined || node.unevaluatedItems !== undefined)) {
      return withFreshAnnotations(this.annotating(node, base));
    }
    const check = this.plain(node, base);
    return this.dynamic && this.r.isResource(node, base) ? scopedCheck(this.scope, base, check) : check;
  }
  bareType(node) {
    let type;
    for (const k in node) {
      if (k === "type")
        type = node.type;
      else if (!NEUTRAL_KEYWORDS.has(k))
        return;
    }
    if (type === undefined)
      return ALWAYS;
    return typeof type === "string" ? TYPE_CHECKS.get(type) : undefined;
  }
  plain(node, base) {
    const parts = [];
    const types = node.type === undefined ? undefined : Array.isArray(node.type) ? node.type : [node.type];
    const single = types?.length === 1 ? types[0] : undefined;
    let typeInGroup = false;
    if (single === "bytes") {
      parts.push(bytesCheck(number(node.minLength) ?? 0, number(node.maxLength) ?? Number.POSITIVE_INFINITY));
      typeInGroup = true;
    } else {
      const string = this.stringGroup(node, single === "string");
      if (string !== undefined)
        parts.push(string);
      const numeric = single === "number" || single === "integer" || single === "bigint";
      const mode = single === "number" ? 1 : single === "integer" ? 2 : single === "bigint" ? 3 : 0;
      const number = this.numberGroup(node, mode);
      if (number !== undefined)
        parts.push(number);
      const object = this.objectGroup(node, base, single === "object");
      if (object !== undefined)
        parts.push(object);
      const array = this.arrayGroup(node, base, single === "array");
      if (array !== undefined)
        parts.push(array);
      typeInGroup = single === "string" && string !== undefined || numeric && number !== undefined || single === "object" && object !== undefined || single === "array" && array !== undefined;
    }
    if (types !== undefined && !typeInGroup)
      parts.unshift(typeCheck(types));
    this.inPlace(node, base, parts);
    return and(parts);
  }
  inPlace(node, base, parts) {
    if (Array.isArray(node.enum))
      parts.push(enumCheck(node.enum));
    if (Object.hasOwn(node, "const"))
      parts.push(constCheck(node.const));
    if (Array.isArray(node.allOf))
      parts.push(and(node.allOf.map((s) => this.check(s, base))));
    if (Array.isArray(node.anyOf))
      parts.push(this.union(node.anyOf, base, false));
    if (Array.isArray(node.oneOf))
      parts.push(this.union(node.oneOf, base, true));
    if (node.not !== undefined)
      parts.push(notCheck(this.check(node.not, base)));
    if (node.if !== undefined && (node.then !== undefined || node.else !== undefined)) {
      const then = node.then === undefined ? ALWAYS : this.check(node.then, base);
      const otherwise = node.else === undefined ? ALWAYS : this.check(node.else, base);
      parts.push(ifCheck(this.check(node.if, base), then, otherwise));
    }
    if (typeof node.$ref === "string")
      parts.push(this.ref(node.$ref, base));
    if (this.draft !== "7" && typeof node.$dynamicRef === "string") {
      parts.push(this.dynamicRef(node.$dynamicRef, base));
    }
  }
  union(branches, base, exactlyOne) {
    const checks = () => branches.map((s) => this.check(s, base));
    return constUnion(branches, exactlyOne) ?? this.tagged(branches, base) ?? (exactlyOne ? oneCheck(checks()) : anyOf(checks()));
  }
  ref(ref, base) {
    const target = this.r.resolve(ref, base);
    const check = this.check(target.node, target.base);
    return this.dynamic && target.base !== base ? scopedCheck(this.scope, target.base, check) : check;
  }
  dynamicRef(ref, base) {
    const resolved = this.bookended(ref, base);
    if (resolved === undefined)
      return this.ref(ref, base);
    const { initial, name } = resolved;
    const fallback = this.check(initial.node, initial.base);
    const lookup = this.dynamicLookup(name, (node, b) => this.check(node, b));
    const scope = this.scope;
    return (v) => {
      for (let i = 0;i < scope.length; i++) {
        const check = lookup(scope[i]);
        if (check !== null)
          return check(v);
      }
      return fallback(v);
    };
  }
  bookended(ref, base) {
    const initial = this.r.resolve(ref, base);
    const uri = resolveUri(ref, base);
    const name = uri.slice(documentOf(uri).length + 1);
    const anchored = isSchemaObject(initial.node) && initial.node.$dynamicAnchor === name;
    if (name === "" || name.startsWith("/") || !anchored)
      return;
    if (!this.dynamic)
      throw RESTART;
    return { initial, name };
  }
  dynamicLookup(name, compile) {
    const found = new Map;
    return (uri) => {
      const key = `${uri}#${name}`;
      let check = found.get(key);
      if (check === undefined) {
        const target = this.r.dynamicAnchors.get(key);
        check = target === undefined ? null : compile(target, this.r.baseOf.get(target) ?? uri);
        found.set(key, check);
      }
      return check;
    };
  }
  tagged(branches, base) {
    if (branches.length < 2)
      return;
    const resolved = [];
    for (const branch of branches) {
      if (!isSchemaObject(branch))
        return;
      const ref = typeof branch.$ref === "string" && Object.keys(branch).length === 1 ? branch.$ref : undefined;
      const node = ref === undefined ? branch : this.r.resolve(ref, this.r.baseFor(branch, base)).node;
      if (!isSchemaObject(node))
        return;
      resolved.push(node);
    }
    const first = resolved[0].properties;
    if (!isSchemaObject(first))
      return;
    for (const key of Object.keys(first)) {
      const tags = resolved.map((s) => tagOf(s, key));
      if (tags.some((t) => t === undefined) || new Set(tags).size !== tags.length)
        continue;
      return taggedCheck(key, tags, branches.map((s) => this.check(s, base)));
    }
    return;
  }
  stringGroup(node, strict) {
    const min = number(node.minLength) ?? 0;
    const max = number(node.maxLength) ?? Number.POSITIVE_INFINITY;
    const re = typeof node.pattern === "string" ? sharedRegex(node.pattern) : undefined;
    const format = this.formats !== undefined && typeof node.format === "string" && Object.hasOwn(this.formats, node.format) ? this.formats[node.format] : undefined;
    if (min === 0 && max === Number.POSITIVE_INFINITY && re === undefined && format === undefined)
      return;
    return stringCheck(strict, min, max, re, format);
  }
  numberGroup(node, mode) {
    const min = bound(node.minimum);
    const max = bound(node.maximum);
    const xmin = bound(node.exclusiveMinimum);
    const xmax = bound(node.exclusiveMaximum);
    const multipleOf = bound(node.multipleOf);
    if ([min, max, xmin, xmax, multipleOf].every((x) => x === undefined))
      return;
    const inf = Number.POSITIVE_INFINITY;
    return numberCheck(mode, min ?? -inf, max ?? inf, xmin ?? -inf, xmax ?? inf, multipleOf);
  }
  objectGroup(node, base, strict) {
    const onlyCore = OBJECT_EXTRAS.every((k) => node[k] === undefined);
    const core = this.objectCore(node, base, onlyCore ? strict ? GUARD_STRICT : GUARD_LOOSE : GUARD_NONE);
    if (core !== undefined && onlyCore)
      return core;
    const parts = core === undefined ? [] : [core];
    if (node.propertyNames !== undefined)
      parts.push(propertyNamesCheck(this.check(node.propertyNames, base)));
    const minProperties = number(node.minProperties);
    const maxProperties = number(node.maxProperties);
    if (minProperties !== undefined || maxProperties !== undefined) {
      parts.push(propertyCountCheck(minProperties ?? 0, maxProperties ?? Number.POSITIVE_INFINITY));
    }
    const dependentRequired = [];
    const dependentSchemas = [];
    if (this.draft !== "7") {
      for (const [k, list] of entries(node.dependentRequired))
        if (Array.isArray(list))
          dependentRequired.push([k, list]);
      for (const [k, s] of entries(node.dependentSchemas))
        dependentSchemas.push([k, this.check(s, base)]);
    }
    for (const [k, d] of entries(node.dependencies)) {
      if (Array.isArray(d))
        dependentRequired.push([k, d]);
      else
        dependentSchemas.push([k, this.check(d, base)]);
    }
    if (dependentRequired.length > 0)
      parts.push(dependentRequiredCheck(dependentRequired));
    if (dependentSchemas.length > 0)
      parts.push(dependentSchemasCheck(dependentSchemas));
    if (parts.length === 0)
      return strict ? IS_OBJECT : undefined;
    return guardObject(and(parts), strict);
  }
  objectCore(node, base, guard) {
    const properties = isSchemaObject(node.properties) ? node.properties : {};
    const required = Array.isArray(node.required) ? node.required.filter((k) => typeof k === "string") : [];
    const patterns = isSchemaObject(node.patternProperties) ? node.patternProperties : {};
    const additional = node.additionalProperties;
    const keys = Object.keys(properties);
    const patternKeys = Object.keys(patterns);
    if (keys.length + required.length + patternKeys.length === 0 && (additional === undefined || additional === true)) {
      return;
    }
    const entries = [];
    for (const k of keys) {
      const check = this.check(properties[k], base);
      const leaf = leafOf(check);
      const flags = (leaf?.[0] ?? 0) | (required.includes(k) ? REQUIRED : 0) | (k in Object.prototype ? INHERITED : 0);
      entries.push(k, leaf === undefined ? check : leaf[1], flags);
    }
    const extraRequired = required.filter((k) => !Object.hasOwn(properties, k));
    const pats = patternKeys.map((p) => [sharedRegex(p), this.check(patterns[p], base)]);
    const extra = additional === undefined || additional === true ? undefined : this.check(additional, base);
    if (pats.length === 0 && extraRequired.length === 0 && (extra === undefined || additional === false)) {
      const requiredCount = keys.filter((k) => required.includes(k)).length;
      return declaredObject(entries, requiredCount, additional === false, guard);
    }
    return openObject(entries, keys, extraRequired, pats, extra, guard);
  }
  arrayGroup(node, base, strict) {
    let prefix = [];
    let rest;
    if (Array.isArray(node.items)) {
      prefix = node.items;
      rest = node.additionalItems;
    } else {
      if (this.draft !== "7" && Array.isArray(node.prefixItems))
        prefix = node.prefixItems;
      rest = node.items;
    }
    const prefixChecks = prefix.map((s) => this.check(s, base));
    const restCheck = rest === undefined || rest === true ? undefined : this.check(rest, base);
    const minItems = number(node.minItems);
    const maxItems = number(node.maxItems);
    if (node.contains === undefined && node.uniqueItems !== true && (prefixChecks.length > 0 || restCheck !== undefined)) {
      const guard = strict ? GUARD_STRICT : GUARD_LOOSE;
      return listCheck(guard, minItems ?? 0, maxItems ?? Number.POSITIVE_INFINITY, prefixChecks, restCheck);
    }
    const parts = [];
    if (prefixChecks.length > 0 || restCheck !== undefined)
      parts.push(itemsCheck(prefixChecks, restCheck));
    if (minItems !== undefined || maxItems !== undefined) {
      parts.push(lengthCheck(minItems ?? 0, maxItems ?? Number.POSITIVE_INFINITY));
    }
    if (node.contains !== undefined) {
      const min = this.draft === "7" ? 1 : number(node.minContains) ?? 1;
      const max = this.draft === "7" ? Number.POSITIVE_INFINITY : number(node.maxContains) ?? Number.POSITIVE_INFINITY;
      parts.push(containsCheck(this.check(node.contains, base), min, max));
    }
    if (node.uniqueItems === true)
      parts.push(uniqueCheck);
    if (parts.length === 0)
      return strict ? IS_ARRAY : undefined;
    return guardArray(and(parts), strict);
  }
  annotating(node, base) {
    if (node === true)
      return ANNOTATING_TRUE;
    if (node === false)
      return ANNOTATING_FALSE;
    if (!isSchemaObject(node))
      throw new Error(`A schema must be an object or a boolean, got ${JSON.stringify(node)}`);
    const cached = this.annotatingCache.get(node);
    if (cached !== undefined)
      return cached;
    const slot = { check: undefined };
    this.annotatingCache.set(node, indirectAnnotating(slot));
    const check = this.buildAnnotating(node, this.r.baseFor(node, base));
    slot.check = check;
    this.annotatingCache.set(node, check);
    return check;
  }
  buildAnnotating(node, base) {
    const rest = {};
    let annotates = false;
    for (const k of Object.keys(node)) {
      if (ANNOTATING.has(k))
        annotates = true;
      else
        rest[k] = node[k];
    }
    const plain = this.plain(rest, base);
    const parts = [];
    if (annotates)
      this.annotatingParts(node, base, parts);
    const all = parts.length === 0 ? ignoreAnnotations(plain) : annotateAll(plain, parts);
    const own = node.unevaluatedProperties !== undefined || node.unevaluatedItems !== undefined ? isolateAnnotations(all) : all;
    return this.dynamic && this.r.isResource(node, base) ? scopedAnnotating(this.scope, base, own) : own;
  }
  annotatingParts(node, base, parts) {
    if (node.properties !== undefined || node.patternProperties !== undefined || node.additionalProperties !== undefined) {
      const props = entries(node.properties).map(([k, s]) => [k, this.check(s, base)]);
      const pats = entries(node.patternProperties).map(([p, s]) => [sharedRegex(p), this.check(s, base)]);
      const extra = node.additionalProperties === undefined ? undefined : this.check(node.additionalProperties, base);
      parts.push(annotateObject(props, pats, extra));
    }
    if (node.prefixItems !== undefined || node.items !== undefined || node.contains !== undefined) {
      const prefix = Array.isArray(node.prefixItems) ? node.prefixItems : Array.isArray(node.items) ? node.items : [];
      const rest = Array.isArray(node.items) ? node.additionalItems : node.items;
      parts.push(annotateArray(prefix.map((s) => this.check(s, base)), rest === undefined ? undefined : this.check(rest, base), node.contains === undefined ? undefined : this.check(node.contains, base), number(node.minContains) ?? 1, number(node.maxContains) ?? Number.POSITIVE_INFINITY));
    }
    if (Array.isArray(node.allOf))
      for (const s of node.allOf)
        parts.push(this.annotating(s, base));
    if (Array.isArray(node.anyOf))
      parts.push(annotateAny(node.anyOf.map((s) => this.annotating(s, base)), false));
    if (Array.isArray(node.oneOf))
      parts.push(annotateAny(node.oneOf.map((s) => this.annotating(s, base)), true));
    if (node.if !== undefined) {
      const then = node.then === undefined ? undefined : this.annotating(node.then, base);
      const otherwise = node.else === undefined ? undefined : this.annotating(node.else, base);
      parts.push(annotateIf(this.annotating(node.if, base), then, otherwise));
    }
    if (typeof node.$ref === "string")
      parts.push(this.annotatingRef(node.$ref, base));
    if (typeof node.$dynamicRef === "string")
      parts.push(this.annotatingDynamicRef(node.$dynamicRef, base));
    for (const [k, s] of entries(node.dependentSchemas))
      parts.push(annotateDependent(k, this.annotating(s, base)));
    if (node.unevaluatedProperties !== undefined) {
      parts.push(unevaluatedProperties(this.check(node.unevaluatedProperties, base)));
    }
    if (node.unevaluatedItems !== undefined)
      parts.push(unevaluatedItems(this.check(node.unevaluatedItems, base)));
  }
  annotatingRef(ref, base) {
    const target = this.r.resolve(ref, base);
    const check = this.annotating(target.node, target.base);
    return this.dynamic && target.base !== base ? scopedAnnotating(this.scope, target.base, check) : check;
  }
  annotatingDynamicRef(ref, base) {
    const resolved = this.bookended(ref, base);
    if (resolved === undefined)
      return this.annotatingRef(ref, base);
    const { initial, name } = resolved;
    const fallback = this.annotating(initial.node, initial.base);
    const lookup = this.dynamicLookup(name, (node, b) => this.annotating(node, b));
    const scope = this.scope;
    return (v, a) => {
      for (let i = 0;i < scope.length; i++) {
        const check = lookup(scope[i]);
        if (check !== null)
          return check(v, a);
      }
      return fallback(v, a);
    };
  }
}
var NEUTRAL_KEYWORDS = new Set([
  "$schema",
  "$comment",
  "title",
  "description",
  "default",
  "examples",
  "deprecated",
  "readOnly",
  "writeOnly",
  "$defs",
  "definitions",
  "contentEncoding",
  "contentMediaType",
  "minContains",
  "maxContains",
  "$vocabulary"
]);
var OBJECT_EXTRAS = [
  "propertyNames",
  "minProperties",
  "maxProperties",
  "dependentRequired",
  "dependentSchemas",
  "dependencies"
];
var ANNOTATING = new Set([
  "properties",
  "patternProperties",
  "additionalProperties",
  "prefixItems",
  "items",
  "additionalItems",
  "contains",
  "minContains",
  "maxContains",
  "allOf",
  "anyOf",
  "oneOf",
  "if",
  "then",
  "else",
  "$ref",
  "$dynamicRef",
  "dependentSchemas",
  "unevaluatedProperties",
  "unevaluatedItems"
]);
function constUnion(branches, exactlyOne) {
  const values = [];
  for (const branch of branches) {
    if (!isSchemaObject(branch) || !Object.hasOwn(branch, "const"))
      return;
    for (const k of Object.keys(branch))
      if (k !== "const" && !NEUTRAL_KEYWORDS.has(k))
        return;
    if (typeof branch.const === "object" && branch.const !== null)
      return;
    if (exactlyOne && values.includes(branch.const))
      return;
    values.push(branch.const);
  }
  return enumCheck(values);
}
function anyOf(checks) {
  const types = [];
  const rest = [];
  for (const check of checks) {
    const type = BARE_TYPES.get(check);
    if (type === undefined)
      rest.push(check);
    else
      types.push(type);
  }
  return types.length === 0 ? anyCheck(rest) : maskedAnyCheck(typeMask(types), rest);
}
var BARE_TYPES = new Map([...TYPE_CHECKS].map(([type, check]) => [check, type]));
function tagOf(branch, key) {
  const properties = branch.properties;
  if (branch.type !== "object" || !Array.isArray(branch.required) || !branch.required.includes(key))
    return;
  const tag = isSchemaObject(properties) ? properties[key] : undefined;
  if (!isSchemaObject(tag) || !Object.hasOwn(tag, "const"))
    return;
  return typeof tag.const === "object" && tag.const !== null ? undefined : tag.const;
}
function bound(value) {
  return typeof value === "number" || typeof value === "bigint" ? value : undefined;
}
function number(value) {
  return typeof value === "number" ? value : undefined;
}
function entries(value) {
  return isSchemaObject(value) ? Object.entries(value) : [];
}

// node_modules/@earendil-works/pi-schema/dist/explain.js
class Explainer {
  c;
  schema;
  memo = undefined;
  constructor(compiler, schema) {
    this.c = compiler;
    this.schema = schema;
    compiler.root();
  }
  errors(value) {
    const out = [];
    try {
      this.walk(this.schema, this.c.r.rootBase, value, "", out);
    } finally {
      this.memo = undefined;
    }
    if (out.length === 0)
      out.push({ path: "", keyword: "schema", message: "invalid" });
    return out;
  }
  ok(node, base, v) {
    return this.c.check(node, base)(v);
  }
  walk(node, base, v, path, out) {
    if (node === true)
      return;
    if (node === false) {
      out.push({ path, keyword: "false", message: "no value is allowed here" });
      return;
    }
    if (!isSchemaObject(node))
      return;
    const b = this.c.r.baseFor(node, base);
    if (this.ok(node, b, v))
      return;
    const start = out.length;
    const push = (keyword, message, at = path) => {
      out.push({ path: at, keyword, message });
    };
    if (this.c.draft === "7" && typeof node.$ref === "string") {
      this.walkRef(node.$ref, b, v, path, out);
      return;
    }
    if (node.type !== undefined) {
      const types = Array.isArray(node.type) ? node.type : [node.type];
      const checks = types.map((t) => (typeof t === "string" ? TYPE_CHECKS.get(t) : undefined) ?? NEVER);
      if (!checks.some((check) => check(v))) {
        push("type", `expected ${types.join(" or ")}, got ${typeName(v)}`);
        return;
      }
    }
    if (Array.isArray(node.enum) && !enumCheck(node.enum)(v))
      push("enum", `expected one of ${listValues(node.enum)}`);
    if (Object.hasOwn(node, "const") && !constCheck(node.const)(v))
      push("const", `expected ${JSON.stringify(node.const)}`);
    if (typeof v === "string" && node.type !== "bytes")
      this.walkString(node, v, push);
    if (v instanceof Uint8Array && node.type === "bytes")
      this.walkBytes(node, v, push);
    if (typeof v === "number" || typeof v === "bigint")
      this.walkNumber(node, v, push);
    if (isObject(v))
      this.walkObject(node, b, v, path, out, push);
    if (Array.isArray(v))
      this.walkArray(node, b, v, path, out, push);
    if (Array.isArray(node.allOf))
      for (const s of node.allOf)
        this.walk(s, b, v, path, out);
    if (Array.isArray(node.anyOf))
      this.walkUnion(node.anyOf, b, v, path, out, false);
    if (Array.isArray(node.oneOf))
      this.walkUnion(node.oneOf, b, v, path, out, true);
    if (node.not !== undefined && this.ok(node.not, b, v))
      push("not", "must not match the schema in not");
    if (node.if !== undefined) {
      const branch = this.ok(node.if, b, v) ? node.then : node.else;
      if (branch !== undefined)
        this.walk(branch, b, v, path, out);
    }
    if (typeof node.$ref === "string")
      this.walkRef(node.$ref, b, v, path, out);
    if (out.length === start && (node.unevaluatedProperties !== undefined || node.unevaluatedItems !== undefined)) {
      this.walkUnevaluated(node, b, v, path, out);
    }
    if (out.length === start && typeof node.$dynamicRef === "string") {
      push("$dynamicRef", "does not match the dynamically referenced schema");
    }
  }
  walkRef(ref, base, v, path, out) {
    const target = this.c.r.resolve(ref, base);
    if (target.node === false && this.c.r.isUnresolved(ref, base)) {
      out.push({ path, keyword: "$ref", message: `unresolved reference ${ref}` });
      return;
    }
    if (!isSchemaObject(target.node) || typeof v !== "object" || v === null) {
      this.walk(target.node, target.base, v, path, out);
      return;
    }
    this.memo ??= new Map;
    let values = this.memo.get(target.node);
    const known = values?.get(v);
    if (known !== undefined && known.path === path) {
      out.push(...known.errors);
      return;
    }
    const errors = [];
    this.walk(target.node, target.base, v, path, errors);
    if (values === undefined) {
      values = new Map;
      this.memo.set(target.node, values);
    }
    values.set(v, { path, errors });
    out.push(...errors);
  }
  walkString(node, v, push) {
    const n = codePoints(v);
    if (typeof node.minLength === "number" && n < node.minLength) {
      push("minLength", `expected at least ${node.minLength} characters`);
    }
    if (typeof node.maxLength === "number" && n > node.maxLength) {
      push("maxLength", `expected at most ${node.maxLength} characters`);
    }
    if (typeof node.pattern === "string" && !sharedRegex(node.pattern).test(v)) {
      push("pattern", `expected to match ${node.pattern}`);
    }
    const formats = this.c.formats;
    const format = formats !== undefined && typeof node.format === "string" && Object.hasOwn(formats, node.format) ? formats[node.format] : undefined;
    if (format !== undefined && !format(v))
      push("format", `expected format ${node.format}`);
  }
  walkBytes(node, v, push) {
    if (typeof node.minLength === "number" && v.length < node.minLength) {
      push("minLength", `expected at least ${node.minLength} bytes`);
    }
    if (typeof node.maxLength === "number" && v.length > node.maxLength) {
      push("maxLength", `expected at most ${node.maxLength} bytes`);
    }
  }
  walkNumber(node, v, push) {
    const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf } = node;
    if (isBound(minimum) && v < minimum)
      push("minimum", `expected >= ${minimum}`);
    if (isBound(maximum) && v > maximum)
      push("maximum", `expected <= ${maximum}`);
    if (isBound(exclusiveMinimum) && v <= exclusiveMinimum)
      push("exclusiveMinimum", `expected > ${exclusiveMinimum}`);
    if (isBound(exclusiveMaximum) && v >= exclusiveMaximum)
      push("exclusiveMaximum", `expected < ${exclusiveMaximum}`);
    if (isBound(multipleOf) && !isMultiple(v, multipleOf))
      push("multipleOf", `expected a multiple of ${multipleOf}`);
  }
  walkObject(node, b, v, path, out, push) {
    const properties = isSchemaObject(node.properties) ? node.properties : {};
    const required = Array.isArray(node.required) ? node.required : [];
    for (const k of required) {
      if (typeof k !== "string")
        continue;
      const accepted = v[k] === undefined && Object.hasOwn(properties, k) && this.ok(properties[k], b, undefined);
      if (!Object.hasOwn(v, k) || v[k] === undefined && !accepted)
        push("required", "missing", pointer(path, k));
    }
    for (const k of Object.keys(properties)) {
      if (Object.hasOwn(v, k) && v[k] !== undefined)
        this.walk(properties[k], b, v[k], pointer(path, k), out);
    }
    const patterns = isSchemaObject(node.patternProperties) ? Object.entries(node.patternProperties) : [];
    for (const k of Object.keys(v)) {
      let matched = Object.hasOwn(properties, k);
      for (const [p, s] of patterns) {
        if (sharedRegex(p).test(k)) {
          matched = true;
          this.walk(s, b, v[k], pointer(path, k), out);
        }
      }
      if (!matched && node.additionalProperties !== undefined) {
        if (node.additionalProperties === false)
          push("additionalProperties", "unknown field", pointer(path, k));
        else
          this.walk(node.additionalProperties, b, v[k], pointer(path, k), out);
      }
      if (node.propertyNames !== undefined && !this.ok(node.propertyNames, b, k)) {
        push("propertyNames", "invalid property name", pointer(path, k));
      }
    }
    const count = Object.keys(v).length;
    if (typeof node.minProperties === "number" && count < node.minProperties) {
      push("minProperties", `expected at least ${node.minProperties} properties`);
    }
    if (typeof node.maxProperties === "number" && count > node.maxProperties) {
      push("maxProperties", `expected at most ${node.maxProperties} properties`);
    }
    const dependencies = {
      ...this.c.draft === "7" || !isSchemaObject(node.dependentRequired) ? {} : node.dependentRequired,
      ...isSchemaObject(node.dependencies) ? node.dependencies : {}
    };
    for (const [k, d] of Object.entries(dependencies)) {
      if (!Object.hasOwn(v, k))
        continue;
      if (!Array.isArray(d))
        this.walk(d, b, v, path, out);
      else
        for (const r of d)
          if (!Object.hasOwn(v, r))
            push("dependentRequired", `required when ${k} is present`, pointer(path, r));
    }
    if (this.c.draft !== "7" && isSchemaObject(node.dependentSchemas)) {
      for (const [k, s] of Object.entries(node.dependentSchemas))
        if (Object.hasOwn(v, k))
          this.walk(s, b, v, path, out);
    }
  }
  walkArray(node, b, v, path, out, push) {
    let prefix = [];
    let rest;
    if (Array.isArray(node.items)) {
      prefix = node.items;
      rest = node.additionalItems;
    } else {
      if (this.c.draft !== "7" && Array.isArray(node.prefixItems))
        prefix = node.prefixItems;
      rest = node.items;
    }
    for (let i = 0;i < v.length; i++) {
      const s = i < prefix.length ? prefix[i] : rest;
      if (s !== undefined)
        this.walk(s, b, v[i], `${path}/${i}`, out);
    }
    if (typeof node.minItems === "number" && v.length < node.minItems) {
      push("minItems", `expected at least ${node.minItems} items`);
    }
    if (typeof node.maxItems === "number" && v.length > node.maxItems) {
      push("maxItems", `expected at most ${node.maxItems} items`);
    }
    if (node.uniqueItems === true && !uniqueCheck(v))
      push("uniqueItems", "expected unique items");
    if (node.contains !== undefined) {
      const draft7 = this.c.draft === "7";
      const min = draft7 || typeof node.minContains !== "number" ? 1 : node.minContains;
      const max = draft7 || typeof node.maxContains !== "number" ? Number.POSITIVE_INFINITY : node.maxContains;
      if (!containsCheck(this.c.check(node.contains, b), min, max)(v)) {
        push("contains", containsMessage(min, max));
      }
    }
  }
  walkUnion(branches, b, v, path, out, exactlyOne) {
    const matches = branches.filter((s) => this.ok(s, b, v)).length;
    if (matches === 1 || !exactlyOne && matches > 0)
      return;
    const keyword = exactlyOne ? "oneOf" : "anyOf";
    if (matches > 1) {
      out.push({ path, keyword, message: "matches more than one alternative" });
      return;
    }
    const tag = this.tagOf(branches, b);
    if (tag !== undefined && isObject(v)) {
      const i = tag.values.indexOf(v[tag.key]);
      if (i < 0)
        out.push({
          path: pointer(path, tag.key),
          keyword,
          message: `expected one of ${listValues(tag.values)}`
        });
      else
        this.walk(branches[i], b, v, path, out);
      return;
    }
    let best;
    for (const s of branches) {
      const errors = [];
      this.walk(s, b, v, path, errors);
      if (errors.length === 0)
        continue;
      const declared = isObject(v) ? this.declaredKeys(s, b, v) : 0;
      const better = best === undefined || declared > best.declared || declared === best.declared && errors[0].path.length > best.errors[0].path.length;
      if (better)
        best = { errors, declared };
    }
    out.push(...best?.errors ?? [{ path, keyword, message: "matches no alternative" }]);
  }
  declaredKeys(s, b, v) {
    const node = isSchemaObject(s) && typeof s.$ref === "string" ? this.c.r.resolve(s.$ref, this.c.r.baseFor(s, b)).node : s;
    const properties = isSchemaObject(node) && isSchemaObject(node.properties) ? node.properties : {};
    return Object.keys(v).filter((k) => Object.hasOwn(properties, k)).length;
  }
  tagOf(branches, b) {
    const resolved = branches.map((s) => isSchemaObject(s) && typeof s.$ref === "string" ? this.c.r.resolve(s.$ref, this.c.r.baseFor(s, b)).node : s);
    const first = resolved[0];
    if (!isSchemaObject(first) || !isSchemaObject(first.properties))
      return;
    for (const key of Object.keys(first.properties)) {
      const values = resolved.map((s) => {
        const tag = isSchemaObject(s) && isSchemaObject(s.properties) ? s.properties[key] : undefined;
        return isSchemaObject(tag) ? tag.const : undefined;
      });
      const primitive = values.every((x) => x !== undefined && (typeof x !== "object" || x === null));
      if (primitive && new Set(values).size === values.length)
        return { key, values };
    }
    return;
  }
  walkUnevaluated(node, b, v, path, out) {
    const { unevaluatedProperties, unevaluatedItems, $id: _id, ...rest } = node;
    const a = newAnnotations();
    this.c.annotating(rest, b)(v, a);
    if (isObject(v) && unevaluatedProperties !== undefined && !a.allProps) {
      for (const k of Object.keys(v)) {
        if (a.props?.has(k))
          continue;
        if (unevaluatedProperties === false) {
          out.push({ path: pointer(path, k), keyword: "unevaluatedProperties", message: "unknown field" });
        } else
          this.walk(unevaluatedProperties, b, v[k], pointer(path, k), out);
      }
    }
    if (Array.isArray(v) && unevaluatedItems !== undefined && !a.allItems) {
      for (let i = a.items;i < v.length; i++) {
        if (a.indexes?.has(i))
          continue;
        if (unevaluatedItems === false) {
          out.push({ path: `${path}/${i}`, keyword: "unevaluatedItems", message: "unexpected item" });
        } else
          this.walk(unevaluatedItems, b, v[i], `${path}/${i}`, out);
      }
    }
  }
}
var LISTED_VALUES = 20;
function listValues(values) {
  if (values.length <= LISTED_VALUES)
    return JSON.stringify(values);
  const listed = JSON.stringify(values.slice(0, LISTED_VALUES));
  return `${listed.slice(0, -1)}, ... and ${values.length - LISTED_VALUES} more]`;
}
function containsMessage(min, max) {
  if (max === Number.POSITIVE_INFINITY)
    return `expected at least ${min} matching ${min === 1 ? "item" : "items"}`;
  if (min === 0)
    return `expected at most ${max} matching ${max === 1 ? "item" : "items"}`;
  return `expected between ${min} and ${max} matching items`;
}
function isBound(value) {
  return typeof value === "number" || typeof value === "bigint";
}
function pointer(path, key) {
  return `${path}/${String(key).replace(/~/g, "~0").replace(/\//g, "~1")}`;
}
function typeName(v) {
  if (v === null)
    return "null";
  if (Array.isArray(v))
    return "array";
  if (v instanceof Uint8Array)
    return "bytes";
  if (typeof v === "bigint")
    return "bigint";
  if (typeof v === "number" && Number.isInteger(v))
    return "integer";
  if (typeof v === "number" && !Number.isFinite(v))
    return String(v);
  return typeof v;
}

// node_modules/@earendil-works/pi-schema/dist/validator.js
function compile(schema, options = NO_OPTIONS) {
  const check = compileCheck(schema, options);
  return options.coerce === true ? new CoercingValidator(schema, options, check) : new Validator(schema, options, check);
}
var NO_OPTIONS = Object.freeze({});

class Validator {
  check;
  schema;
  options;
  explainer = undefined;
  constructor(schema, options, check) {
    this.check = check;
    this.schema = schema;
    this.options = options;
  }
  errors(value) {
    if (this.check(value))
      return [];
    this.explainer ??= new Explainer(compiler(this.schema, this.options), this.schema);
    return this.explainer.errors(value);
  }
  validate(value) {
    return this.check(value) ? { ok: true, value } : { ok: false, errors: this.errors(value) };
  }
}

class CoercingValidator extends Validator {
  coercer = undefined;
  coerce(value) {
    this.coercer ??= new Coercer(compiler(this.schema, this.options), this.schema);
    return this.coercer.coerce(value);
  }
  parse(value) {
    return this.validate(this.coerce(value));
  }
}
function compileCheck(schema, options) {
  return compiler(schema, options).root();
}
function compiler(schema, options) {
  const plain = new Compiler(schema, options, false);
  try {
    plain.root();
    return plain;
  } catch (error) {
    if (error !== RESTART)
      throw error;
    return new Compiler(schema, options, true);
  }
}
// src/blueprints/viewspec/schema.ts
var VIEW_SPEC_HOST_SLOTS = [
  "play.pov.folio",
  "cast.dossier.tab",
  "wiki.entity.infobox",
  "world.atlas.lens",
  "gm.desk.panel",
  "timeline.receipt.card"
];
var VIEW_SPEC_V2_HOST_SLOTS = [...VIEW_SPEC_HOST_SLOTS, "world.systems.workspace"];
var audiences = ["pov_actor", "gm_steward", "author_horizon", "workshop_architect"];
var BlueprintAudienceSchema = oneOf(audiences);
var HOST_SLOT_ALLOWED_AUDIENCES = {
  "play.pov.folio": ["pov_actor"],
  "cast.dossier.tab": ["pov_actor", "gm_steward", "author_horizon"],
  "wiki.entity.infobox": audiences,
  "world.atlas.lens": audiences,
  "gm.desk.panel": ["gm_steward", "author_horizon"],
  "timeline.receipt.card": audiences,
  "world.systems.workspace": audiences
};
var text = str({ pattern: "\\S" });
var WORKSPACE_APP_IDS = [
  "atlas-maps",
  "finances-holdings",
  "fleet-transit",
  "belongings-wardrobe",
  "orgs-governance-people",
  "character-vitality-endeavors",
  "comms-broadcasts",
  "caseboard-vows-calendar"
];
var SUITE_IDS = ["space-world", "material-economy", "character-vitality", "society-intrigue"];
var autoBind = oneOf(["$povEntityId", "$selectedId", "$activePlaceId", "$activeOfficeId"]);
var semantic = oneOf([
  "--bg-canvas",
  "--bg-surface",
  "--bg-elevated",
  "--fg-primary",
  "--fg-muted",
  "--accent",
  "--fg-on-accent",
  "--border-control",
  "--border-subtle",
  "--tone-pos",
  "--tone-warn",
  "--tone-neg",
  "--tone-info"
]);
var OFFICE_AUTHORITY_GRANTS = [
  "treasury_spend",
  "fleet_dispatch",
  "property_access",
  "roster_assign",
  "policy_directive",
  "comms_broadcast"
];
var MAP_SCALES = ["world_region", "settlement_compound", "interior_floorplan", "vehicle_vessel_interior"];
var MAP_BACKINGS = ["vector_geometry", "illustrated_underlay", "geographic_tiles"];
var MapOverlayProjectionSchema = obj({
  layerId: text,
  label: text,
  tableId: text,
  geometryField: text,
  blueprintId: opt(text),
  iconGlyph: opt(text),
  semanticToken: opt(semantic),
  defaultVisible: opt(bool()),
  scales: opt(arr(oneOf(MAP_SCALES))),
  placeRefField: opt(text),
  fogPolicy: oneOf(["witnessed_only", "last_known_turn", "public_territory"])
});
var visibility = { audience: opt(BlueprintAudienceSchema), veilOpenOnly: opt(bool()), audiences: opt(arr(BlueprintAudienceSchema, { minItems: 1, uniqueItems: true })) };
var positive = num({ exclusiveMinimum: 0 });
var natural = int({ minimum: 0 });
var tone = oneOf(["info", "pos", "warn", "neg"]);
var badge = obj({ label: text, tone: opt(tone), icon: opt(text), tooltip: opt(text) });
var identity = { id: text, label: text };
var position = { x: num(), y: num() };
var ScalarAmountSchema = union([
  obj({ kind: lit("exact"), value: num(), unit: text, minorUnits: opt(natural) }),
  obj({ kind: lit("vague"), prose: text, band: oneOf(["trivial", "modest", "significant", "heavy", "ruinous"]), approxBand: opt(text) })
]);
var value = union([ScalarAmountSchema, text, num()]);
var arg = union([str(), num(), bool(), ScalarAmountSchema]);
var formArg = union([arg, obj({ minorUnits: int(), currency: text })]);
var field = {
  key: text,
  label: text,
  required: opt(bool()),
  autoBind: opt(autoBind),
  hiddenInVeilDown: opt(bool()),
  placeholder: opt(text),
  helpText: opt(text)
};
var bounds = { min: opt(num()), max: opt(num()), step: opt(positive) };
var FieldSchema = union([
  obj({ ...field, kind: lit("text"), multiline: opt(bool()) }),
  obj({ ...field, kind: lit("entity"), options: arr(obj(identity), { minItems: 1 }) }),
  obj({
    ...field,
    kind: lit("entity_query"),
    entityKinds: opt(arr(text, { minItems: 1, uniqueItems: true })),
    blueprintTable: opt(text),
    placeholder: opt(text),
    allowMultiple: opt(bool())
  }),
  obj({ ...field, kind: lit("number"), ...bounds, slider: opt(bool()) }),
  obj({ ...field, kind: lit("amount"), unit: text, ...bounds }),
  obj({ ...field, kind: lit("enum"), options: arr(text, { minItems: 1, uniqueItems: true }) }),
  obj({ ...field, kind: lit("toggle") }),
  obj({ ...field, kind: lit("currency"), currencyKey: opt(text), defaultCurrency: opt(text), minMajor: opt(num()), maxMajor: opt(num()), ...bounds, currency: opt(text), unit: opt(text), minorUnits: opt(int({ minimum: 0, maximum: 100 })) }),
  obj({ ...field, kind: lit("percent_bps"), minPct: opt(num()), maxPct: opt(num()), stepPct: opt(positive), ...bounds }),
  obj({ ...field, kind: lit("date_story"), includeTime: opt(bool()), format: opt(oneOf(["date", "clock_ms", "story"])) }),
  obj({ ...field, kind: lit("duration"), ...bounds, unit: opt(oneOf(["seconds", "minutes", "hours", "days"])) }),
  obj({ ...field, kind: lit("toggle_pill"), options: opt(arr(obj(identity), { minItems: 1 })) })
]);
var verb = { verb: text, audience: BlueprintAudienceSchema };
var ActionButtonSchema = obj({
  type: lit("ActionButton"),
  inspection: opt(bool()),
  shortcut: opt(obj({
    kind: oneOf(["pin_to_caseboard", "open_mind", "jump_atlas", "navigate"]),
    ref: opt(text),
    sourceKind: opt(oneOf(["chronicle_beat", "diegetic_artifact", "wiki_article", "entity", "manual"])),
    title: opt(text),
    app: opt(oneOf(WORKSPACE_APP_IDS)),
    spec: opt(text),
    tab: opt(text)
  })),
  label: text,
  ...verb,
  args: opt(map(arg)),
  variant: oneOf(["primary", "secondary", "ghost", "danger"]),
  confirm: opt(obj({ title: text, body: text }))
});
var VerbFormSchema = obj({
  type: lit("VerbForm"),
  requiredAuthorityGrant: opt(oneOf(OFFICE_AUTHORITY_GRANTS)),
  description: opt(text),
  amountObjects: opt(arr(text)),
  inspection: opt(bool()),
  triggerLabel: text,
  title: text,
  ...verb,
  inputSchemaRef: text,
  fields: arr(FieldSchema),
  defaults: opt(map(formArg)),
  previewMode: oneOf(["dry_run", "none"]),
  submitLabel: text
});
var action = union([ActionButtonSchema, VerbFormSchema]);
var EmptyNoticeSchema = obj({
  type: lit("EmptyNotice"),
  title: text,
  body: text,
  primaryAction: opt(action)
});
var MetricRowSchema = obj({
  type: lit("MetricRow"),
  ...visibility,
  items: arr(obj({
    ...visibility,
    label: text,
    value,
    unit: opt(text),
    delta: opt(value),
    tone: opt(tone),
    mobilePriority: opt(bool())
  }), { minItems: 1, maxItems: 4 })
});
var ProgressBarSchema = obj({
  type: lit("ProgressBar"),
  label: text,
  current: num(),
  max: positive,
  unit: opt(text),
  thresholds: opt(arr(obj({ at: num(), tone }))),
  vagueText: opt(text)
});
var pagination = opt(obj({ next: opt(text), previous: opt(text), total: opt(natural) }));
var LedgerTableSchema = obj({
  type: lit("LedgerTable"),
  rowAction: opt(obj({ button: ActionButtonSchema, recordArg: text, when: opt(obj({ field: text, equals: text })) })),
  columns: arr(obj({
    key: text,
    label: text,
    align: opt(oneOf(["left", "center", "right"])),
    format: opt(oneOf(["text", "number", "amount"]))
  }), { minItems: 2 }),
  primaryColumn: text,
  secondaryColumn: text,
  rows: arr(obj({
    id: text,
    parentId: opt(text),
    cells: map(value),
    diff: opt(obj({ before: value, after: value })),
    badge: opt(badge),
    actions: opt(arr(action))
  })),
  batchActions: opt(arr(action)),
  pagination,
  emptyNotice: EmptyNoticeSchema
});
var KeyValueListSchema = obj({
  type: lit("KeyValueList"),
  dense: opt(bool()),
  entries: arr(obj({
    label: text,
    value,
    entityRef: opt(text),
    tone: opt(tone),
    note: opt(text)
  }), { minItems: 1 })
});
var BadgeStripSchema = obj({ type: lit("BadgeStrip"), badges: arr(badge, { minItems: 1 }) });
var CalloutSchema = obj({
  type: lit("Callout"),
  tone,
  title: text,
  body: text,
  actions: opt(arr(action))
});
var TimelineListSchema = obj({
  type: lit("TimelineList"),
  pagination,
  items: arr(obj({
    actions: opt(arr(action)),
    id: text,
    storyDate: opt(text),
    wallTime: opt(num({ minimum: -8640000000000000, maximum: 8640000000000000 })),
    title: text,
    body: opt(text),
    badges: opt(arr(badge)),
    sourceReceiptRef: opt(text)
  })),
  filters: opt(arr(text)),
  emptyNotice: EmptyNoticeSchema
});
var EntityLinkSchema = obj({
  type: lit("EntityLink"),
  entityId: text,
  label: text,
  kindBadge: opt(text),
  aliasUsed: opt(text)
});
var ConstellationSchema = obj({
  type: lit("Constellation"),
  layout: oneOf(["radial", "tiered", "web", "sugiyama", "force"]),
  domainBadges: opt(arr(badge)),
  poolBar: opt(ProgressBarSchema),
  nodes: arr(obj({
    ...identity,
    entityId: opt(text),
    rank: opt(natural),
    maxRank: opt(natural),
    domainBadge: opt(badge),
    tier: opt(natural),
    state: opt(oneOf(["locked", "available", "active"])),
    summary: text,
    verbForm: opt(VerbFormSchema)
  }), { minItems: 1 }),
  edges: arr(obj({ from: text, to: text, kind: text, label: opt(text), polarity: opt(oneOf(["positive", "negative", "neutral"])) }))
});
var dimensions = { width: positive, height: positive };
var SpatialGeometryModeSchema = oneOf(["metric_grid", "hex_grid", "node_route_map"]);
var ParcelMapSchema = obj({
  type: lit("ParcelMap"),
  floors: opt(arr(obj(identity), { minItems: 1 })),
  activeFloorId: opt(text),
  geometryMode: opt(SpatialGeometryModeSchema),
  hexMeta: opt(obj({ radius: positive, orientation: oneOf(["pointy", "flat"]) })),
  routes: opt(arr(obj({ from: text, to: text, label: opt(text), weight: opt(positive), bidirectional: opt(bool()) }))),
  gridMeta: obj({ scaleMeters: positive, ...dimensions }),
  parcels: arr(obj({
    ...identity,
    floorId: opt(text),
    q: opt(int()),
    r: opt(int()),
    ...position,
    ...dimensions,
    anchorZone: text,
    metrics: opt(map(value))
  }), { minItems: 1 }),
  portals: arr(obj({
    ...identity,
    from: text,
    to: text,
    ...position,
    traversal: oneOf(["open", "closed", "locked", "barred"]),
    visual: oneOf(["clear", "tinted", "obscured", "opaque"]),
    attenuationDb: num({ minimum: 0 })
  })),
  tokens: arr(obj({ ...identity, parcelId: text, anchorZone: text, ...position, facingDeg: opt(num()) })),
  lenses: arr(obj({ ...identity, metricKey: text })),
  focusOverlay: opt(obj({ tokenId: text, clearMeters: positive, muffledMeters: positive, sightMeters: positive }))
});
var CycleDialSchema = obj({
  type: lit("CycleDial"),
  label: text,
  segments: int({ minimum: 1 }),
  filled: natural,
  currentPhaseLabel: text,
  nextThresholdLabel: opt(text),
  tone: opt(tone),
  interactiveVerb: opt(action)
});
var FolioCardSchema = obj({
  type: lit("FolioCard"),
  layout: oneOf(["grid", "deck"]),
  cards: arr(obj({
    id: text,
    title: text,
    provenance: opt(text),
    subtitle: opt(text),
    flavorCue: opt(text),
    imageMediaId: opt(text),
    metrics: opt(MetricRowSchema),
    badges: opt(arr(badge)),
    body: text,
    primaryAction: opt(action)
  })),
  emptyNotice: EmptyNoticeSchema
});
var MatrixGridSchema = obj({
  type: lit("MatrixGrid"),
  title: opt(text),
  rows: arr(obj(identity)),
  columns: arr(obj(identity)),
  cells: arr(obj({ rowId: text, columnId: text, value, tone: opt(tone), icon: opt(text), verbForm: opt(VerbFormSchema) })),
  pagination,
  emptyNotice: opt(EmptyNoticeSchema)
});
var BoardViewSchema = obj({
  type: lit("BoardView"),
  columns: arr(obj({
    ...identity,
    count: natural,
    actions: opt(arr(action)),
    cards: arr(obj({ id: text, title: text, subtitle: opt(text), body: opt(text), badges: opt(arr(badge)), actions: opt(arr(action)) })),
    pagination
  })),
  emptyNotice: EmptyNoticeSchema
});
var pin = obj({
  ...identity,
  ...position,
  layerId: opt(text),
  placeId: opt(text),
  entityId: opt(text),
  detail: opt(text),
  lastSeenTurn: opt(natural),
  visibleToEntityIds: opt(arr(text)),
  public: opt(bool())
});
var segment = obj({
  ...position,
  x2: num(),
  y2: num(),
  label: opt(text),
  attenuationDb: opt(num({ minimum: 0 })),
  visual: opt(oneOf(["clear", "opaque", "tinted", "obscured"])),
  traversal: opt(oneOf(["open", "closed", "locked", "barred"]))
});
var actionIdentity = { ...identity, icon: opt(text) };
var variant = oneOf(["primary", "secondary", "ghost"]);
var grant = oneOf(OFFICE_AUTHORITY_GRANTS);
var drawer = obj({
  ...actionIdentity,
  kind: lit("drawer"),
  ...verb,
  title: text,
  inputSchemaRef: text,
  fields: arr(FieldSchema),
  defaults: opt(map(formArg)),
  previewMode: oneOf(["dry_run", "none"]),
  submitLabel: text,
  variant: opt(oneOf(["primary", "secondary", "ghost", "danger"])),
  confirm: opt(obj({ title: text, body: text })),
  requiredAuthorityGrant: opt(grant),
  recordArg: opt(text),
  when: opt(obj({ field: text, equals: union([text, arr(text)]) })),
  writesManualWorldEdit: opt(bool())
});
var sourceKind = oneOf(["chronicle_beat", "diegetic_artifact", "wiki_article", "entity", "manual"]);
var navigate = obj({
  ...actionIdentity,
  kind: lit("navigate"),
  targetWorkspaceAppId: opt(oneOf(WORKSPACE_APP_IDS)),
  targetSpecId: opt(text),
  targetTabId: opt(text),
  variant: opt(variant),
  audience: opt(BlueprintAudienceSchema)
});
var toolbar = union([drawer, navigate]);
var rowAction = union([
  drawer,
  obj({ ...identity, kind: lit("pin_to_caseboard"), sourceKind, recordArg: text }),
  obj({ ...identity, kind: lit("open_mind"), entityField: text }),
  obj({ ...identity, kind: lit("jump_atlas"), placeField: text })
]);
var emptyNotice = obj({ type: lit("EmptyNotice"), title: text, body: text, primaryAction: opt(toolbar) });
var format = oneOf(["text", "number", "currency", "percent_bps", "duration", "date_story"]);
var dataField = { field: text, label: text, format: opt(format) };
var section = obj({ id: text, title: text, query: opt(text), veilOpenOnly: opt(bool()), fields: arr(obj({
  ...dataField,
  format: opt(union([format, lit("entity_link")])),
  veilOpenOnly: opt(bool())
})) });
var detailDrawer = obj({ titleField: text, subtitleField: opt(text), sections: arr(section), actions: arr(rowAction) });
var quickDockTile = obj({
  tileId: text,
  label: text,
  workspaceAppId: oneOf(WORKSPACE_APP_IDS),
  primaryBind: text,
  secondaryBind: opt(text),
  alertAggKey: opt(text),
  icon: text
});
var binding = { label: text, valueBind: opt(text), valueAgg: opt(text) };
var switcher = obj({ enabled: bool(), povLabelTemplate: text, worldLabel: text, defaultScope: lit("pov") });
var actingAs = obj({ enabled: bool(), grants: arr(grant, { uniqueItems: true }), personalLabel: text });
var header = obj({
  type: lit("PortfolioHeader"),
  hero: obj({
    ...binding,
    format: opt(oneOf(["text", "number", "currency"])),
    subtitle: opt(text),
    veilSplit: opt(obj({ povLabel: text, gmLabel: text, gmAggKey: text, deltaSummary: text }))
  }),
  kpis: arr(obj({ ...binding, unit: opt(text), format: opt(format), tone: opt(tone), mobilePriority: opt(bool()), veilOpenOnly: opt(bool()) }), { maxItems: 4 }),
  scopeSwitcher: switcher,
  actingAs: opt(actingAs),
  toolbarActions: arr(toolbar)
});
var queryCollection = { query: text, emptyNotice };
var actions = { rowActions: opt(arr(rowAction)) };
var grid = obj({
  type: lit("CardGrid"),
  ...queryCollection,
  ...actions,
  columns: opt(obj({ desktop: positive, tablet: positive, mobile: positive })),
  card: obj({
    idField: text,
    titleField: text,
    subtitleField: opt(text),
    avatarEntityField: opt(text),
    badgeField: opt(text),
    statusToneMap: opt(map(tone)),
    metrics: opt(arr(obj(dataField))),
    footerAction: opt(rowAction),
    gauges: opt(arr(obj({
      label: text,
      currentField: text,
      maxField: opt(text),
      maxLiteral: opt(positive),
      unit: opt(text),
      toneThresholds: opt(arr(obj({ below: num(), tone })))
    })))
  })
});
var ledger = obj({
  type: lit("LedgerTable"),
  ...queryCollection,
  ...actions,
  columns: arr(obj({ key: text, label: text, align: opt(oneOf(["left", "center", "right"])), format: opt(format) }), { minItems: 2 }),
  primaryColumn: text,
  secondaryColumn: text
});
var board = obj({
  type: lit("TransferAndSlotBoard"),
  slotDeck: opt(obj({
    label: text,
    query: text,
    slots: arr(text),
    presetQuery: opt(text),
    swapPresetAction: opt(drawer)
  })),
  containers: arr(obj({
    ...identity,
    query: text,
    capacityUsedField: opt(text),
    capacityMaxField: opt(text),
    unit: opt(text),
    presumedLensNote: opt(text)
  })),
  transferAction: drawer,
  mobileMoveSheetLabel: text,
  itemActions: opt(arr(rowAction)),
  emptyNotice
});
var tracks = obj({
  type: lit("ClockAndTrackGrid"),
  ...queryCollection,
  layout: oneOf(["clocks", "tracks", "mixed"]),
  titleField: text,
  subtitleField: opt(text),
  currentField: text,
  maxField: text,
  stageLabelField: opt(text),
  sensationSummaryField: opt(text),
  allocationBadgesField: opt(text),
  toneMap: opt(map(tone)),
  stepActions: opt(arr(rowAction))
});
var deck = obj({
  type: lit("ThreadedChannelDeck"),
  deviceFilterQuery: text,
  threadsQuery: text,
  messagesQuery: text,
  broadcastsQuery: opt(text),
  composeAction: drawer,
  broadcastAction: opt(drawer),
  markReadAction: opt(drawer),
  pinToCaseboardEnabled: bool(),
  mobileBackLabel: text,
  emptyNotice
});
var atlas = obj({
  type: lit("MapCanvas"),
  defaultScale: oneOf(MAP_SCALES),
  supportedScales: arr(oneOf(MAP_SCALES)),
  supportedBackings: arr(oneOf(MAP_BACKINGS)),
  defaultBacking: oneOf(MAP_BACKINGS),
  tileSource: obj({
    originPolicy: lit("self"),
    routeTemplate: lit("/api/v1/worlds/:w/branches/:b/atlas/tiles/:sourceId/:z/:x/:y"),
    defaultSourceId: text,
    fallbackBacking: lit("vector_geometry"),
    externalProxyOptInOnly: lit(true)
  }),
  fogPolicy: obj({ serverFiltered: lit(true), visitedDimLabelTemplate: text, omitUnseenInVeilDown: lit(true) }),
  mobileContract: obj({
    activeStageTouchAction: lit("none"),
    inlinePreviewTouchAction: lit("pan-y"),
    minPinTapPx: lit(44),
    clusterOnZoomOut: lit(true),
    halfSheetPinDetail: lit(true),
    floatingScaleBreadcrumb: lit(true),
    explicitMoveConfirm: lit(true)
  }),
  overlays: arr(MapOverlayProjectionSchema),
  pinDetailDrawer: detailDrawer,
  toolbarActions: arr(toolbar)
});
var graph = obj({
  type: lit("GraphCanvas"),
  mode: oneOf(["hierarchy", "network", "caseboard"]),
  layoutAlgorithm: oneOf(["sugiyama", "force", "spatial_corkboard"]),
  nodeQuery: text,
  edgeQuery: text,
  nodeGrammars: arr(obj({ kind: text, label: text, glyph: text, borderToken: semantic, fillToken: semantic, badgeField: opt(text) })),
  edgeGrammars: arr(obj({
    kind: text,
    label: text,
    strokeStyle: oneOf(["solid", "dashed", "dotted"]),
    polarity: opt(oneOf(["positive", "negative", "neutral"])),
    strokeToken: semantic,
    arrowHead: oneOf(["none", "target", "both"])
  })),
  mobileDefaultView: lit("list_grouped"),
  fullscreenCanvasToggle: lit(true),
  rovingTabIndex: lit(true),
  pinToCaseboardSources: opt(arr(sourceKind)),
  nodeInspectorActions: arr(rowAction),
  toolbarActions: arr(toolbar),
  emptyNotice
});
var pairs = obj({ type: lit("KeyValueList"), dense: opt(bool()), entries: arr(obj({
  label: text,
  valueBind: text,
  format: opt(format),
  tone: opt(tone),
  note: opt(text),
  veilOpenOnly: opt(bool())
})) });
var timeline = obj({ type: lit("TimelineList"), ...queryCollection, ...actions, filters: opt(arr(text)) });
var callout = obj({ type: lit("Callout"), title: text, body: text, tone, actions: opt(arr(toolbar)) });
var tabProps = { ...identity, icon: opt(text), badgeAggKey: opt(text), audiences: opt(arr(BlueprintAudienceSchema)), veilOpenOnly: opt(bool()) };
var shellProps = {
  type: lit("WorkspaceShell"),
  workspaceAppId: oneOf(WORKSPACE_APP_IDS),
  suiteId: oneOf(SUITE_IDS),
  header,
  detailDrawer: opt(detailDrawer),
  quickDockTile: opt(quickDockTile)
};
var v3Leaves = [header, grid, ledger, board, tracks, deck, atlas, graph, pairs, timeline, callout, emptyNotice];
var tabBase = obj(tabProps);
var shellBase = obj(shellProps);
var ViewSpecV3NodeSchema = recursive("ViewSpecV3Node", (self) => {
  const tabs = obj({ type: lit("TabGroup"), defaultTabId: text, localHorizontalScroll: lit(true), tabs: arr(obj({ ...tabProps, nodes: arr(self) }), { minItems: 1 }) });
  return union([...v3Leaves, tabs, obj({ ...shellProps, tabs: opt(tabs), body: opt(arr(self)) })]);
});
var MapCanvasSchema = obj({
  type: lit("MapCanvas"),
  maps: arr(obj({
    ...identity,
    scale: oneOf(MAP_SCALES),
    backing: oneOf(MAP_BACKINGS),
    ...dimensions,
    metersPerPixel: positive,
    parentId: opt(text),
    placeId: opt(text),
    imageMediaId: opt(text),
    sourceId: opt(text),
    zoom: opt(natural),
    latitude: opt(num()),
    longitude: opt(num()),
    walls: opt(arr(segment)),
    portals: opt(arr(segment)),
    pins: opt(arr(pin)),
    tokens: opt(arr(pin)),
    speedMetersPerSecond: opt(positive),
    sourceDb: opt(num())
  })),
  layers: opt(arr(obj({ ...identity, projection: opt(bool()), nextCursor: opt(text) }))),
  moveAction: opt(action),
  tokenId: opt(text),
  inline: opt(bool())
});
var GraphCanvasSchema = obj({
  type: lit("GraphCanvas"),
  mode: oneOf(["hierarchy", "network", "caseboard"]),
  boardId: opt(text),
  nodes: arr(obj({ ...identity, state: opt(oneOf(["locked", "available", "active"])), entityId: opt(text), summary: opt(text), group: opt(text), lens: opt(text), posX: opt(num()), posY: opt(num()), ...visibility })),
  edges: arr(obj({
    from: text,
    to: text,
    kind: text,
    label: opt(text),
    polarity: opt(oneOf(["positive", "negative", "neutral"])),
    tension: opt(num()),
    lens: opt(text),
    ...visibility
  })),
  actions: opt(arr(action))
});
var TransferAndSlotBoardSchema = obj({
  type: lit("TransferAndSlotBoard"),
  slots: arr(obj(identity)),
  containers: arr(obj({ ...identity, parentId: opt(text), capacity: opt(positive), used: opt(num()), unit: opt(text), presumedLensNote: opt(text) })),
  items: arr(obj({ ...identity, slotId: opt(text), actions: opt(arr(action)), containerId: opt(text), detail: opt(text), quantity: opt(num()) })),
  moveAction: opt(action),
  moveLabel: opt(text),
  itemArg: opt(text),
  destinationArg: opt(text),
  slotArg: opt(text)
});
var ClockAndTrackGridSchema = obj({
  type: lit("ClockAndTrackGrid"),
  pagination,
  clocks: opt(arr(CycleDialSchema)),
  tracks: arr(obj({
    ...identity,
    kind: oneOf(["condition", "recovery", "trait", "skill", "allocation", "clock"]),
    current: num(),
    max: positive,
    unit: opt(text),
    detail: opt(text),
    tone: opt(tone),
    actions: opt(arr(action))
  }))
});
var ThreadedChannelDeckSchema = obj({
  type: lit("ThreadedChannelDeck"),
  channels: arr(obj({ ...identity, device: opt(text), actions: opt(arr(action)), unread: opt(natural) })),
  messages: arr(obj({ id: text, channelId: text, actions: opt(arr(action)), sender: text, body: text, time: opt(text), outgoing: opt(bool()), queued: opt(bool()) })),
  compose: opt(VerbFormSchema),
  backLabel: opt(text),
  channelArg: opt(text)
});
var CardGridSchema = obj({ type: lit("CardGrid"), pagination, cards: arr(obj({
  id: text,
  detailId: opt(text),
  title: text,
  body: opt(text),
  subtitle: opt(text),
  entityId: opt(text),
  badge: opt(badge),
  gauges: opt(arr(ProgressBarSchema)),
  imageMediaId: opt(text),
  actions: opt(arr(action)),
  ...visibility
})), emptyNotice: EmptyNoticeSchema });
var leaves2 = [
  MapCanvasSchema,
  GraphCanvasSchema,
  TransferAndSlotBoardSchema,
  ClockAndTrackGridSchema,
  ThreadedChannelDeckSchema,
  CardGridSchema,
  obj({ type: lit("PortfolioHeader"), ...visibility, hero: opt(obj({ label: text, value, subtitle: opt(text) })), scopeSwitcher: opt(switcher), actingAs: opt(actingAs), items: arr(obj({
    ...visibility,
    label: text,
    value,
    unit: opt(text),
    tone: opt(tone),
    mobilePriority: opt(bool())
  }), { maxItems: 4 }) }),
  obj({ type: lit("ToolbarActions"), actions: arr(action) }),
  obj({ type: lit("RowActions"), actions: arr(action) }),
  MatrixGridSchema,
  BoardViewSchema,
  MetricRowSchema,
  ProgressBarSchema,
  LedgerTableSchema,
  KeyValueListSchema,
  BadgeStripSchema,
  CalloutSchema,
  ActionButtonSchema,
  VerbFormSchema,
  TimelineListSchema,
  EntityLinkSchema,
  EmptyNoticeSchema,
  ConstellationSchema,
  ParcelMapSchema,
  CycleDialSchema,
  FolioCardSchema
];
function accordion(child) {
  return obj({ type: lit("Accordion"), summary: text, badge: opt(badge), defaultOpen: opt(bool()), children: arr(child) });
}
function comparison(child) {
  return obj({
    type: lit("ComparisonSplit"),
    leftLabel: text,
    rightLabel: text,
    rightVeilOpenOnly: opt(bool()),
    left: arr(child),
    right: arr(child),
    deltaSummary: opt(text)
  });
}
var ViewNodeSchema = recursive("ViewNode", (self) => union([
  ...leaves2,
  accordion(self),
  comparison(self),
  obj({ type: lit("WorkspaceShell"), title: opt(text), children: arr(self) }),
  obj({ type: lit("TabGroup"), defaultTabId: opt(text), tabs: arr(obj({ ...identity, ...visibility, children: arr(self) })) })
]));
var AccordionSchema = accordion(ViewNodeSchema);
var ComparisonSplitSchema = comparison(ViewNodeSchema);
var WorkspaceArchetypeSchema = oneOf(["ledger", "constellation", "dossier", "spatial_overlay", "timeline", "board"]);
var NamedQuerySchema = obj({
  tableId: text,
  blueprintId: opt(text),
  lens: opt(oneOf(["presumed_self", "legal_omniscient", "witnessed_only"])),
  sortBy: opt(oneOf(["sortNum", "sortText", "recordId"])),
  direction: opt(oneOf(["asc", "desc"])),
  filters: opt(map(union([text, num(), arr(text)]))),
  limit: opt(int({ minimum: 1, maximum: 50 })),
  aggregate: opt(oneOf(["count", "sum", "min", "max"])),
  field: opt(oneOf(["sortNum", "numA", "numB"])),
  groupBy: opt(text),
  byCurrency: opt(bool()),
  veilOpenOnly: opt(bool())
});
var viewMetadata = {
  version: opt(oneOf([2, 3])),
  blueprintId: opt(text),
  suiteId: opt(oneOf(SUITE_IDS)),
  workspaceAppId: opt(oneOf(WORKSPACE_APP_IDS)),
  extendsWorkspace: opt(obj({ target: text, titleOverride: opt(text), tabId: opt(text), priority: opt(int()) })),
  partialAudienceStrip: opt(lit(true)),
  mapOverlayProjections: opt(arr(MapOverlayProjectionSchema)),
  subtitle: opt(text),
  workspace: opt(obj({
    archetype: WorkspaceArchetypeSchema,
    id: opt(text),
    query: opt(text),
    title: opt(text),
    detailQuery: opt(text),
    geometryMode: opt(SpatialGeometryModeSchema)
  })),
  queries: opt(map(NamedQuerySchema)),
  $bind: opt(map(text)),
  $agg: opt(map(text)),
  readOnlyMode: opt(oneOf(["strip_with_fallback", "omit_panel"])),
  readOnlyCopy: opt(text)
};
var ViewSpecDocumentSchema = obj({ ...viewMetadata, specId: opt(text), title: opt(text), hostSlot: oneOf(VIEW_SPEC_V2_HOST_SLOTS), nodes: arr(ViewNodeSchema, { minItems: 1 }) });
var ViewSpecV3DocumentSchema = obj({
  ...viewMetadata,
  version: lit(3),
  specId: text,
  title: text,
  blueprintId: text,
  suiteId: oneOf(SUITE_IDS),
  workspaceAppId: oneOf(WORKSPACE_APP_IDS),
  audiences: arr(BlueprintAudienceSchema, { minItems: 1 }),
  partialAudienceStrip: lit(true),
  queries: map(NamedQuerySchema),
  readOnlyMode: oneOf(["strip_with_fallback", "omit_panel"]),
  hostSlot: oneOf(VIEW_SPEC_V2_HOST_SLOTS),
  nodes: arr(ViewSpecV3NodeSchema, { minItems: 1 })
});
// src/blueprints/viewspec/human-copy.ts
var banned = [
  "Supporting Ensemble Group",
  "ensemble_member",
  "Choose the model in Antigravity",
  "Open Antigravity on this machine",
  "clockRateRatio",
  "livedElapsedMs",
  "castLineTrusted",
  "portrayalMode",
  "offscreen_character_beat",
  "startAtClockMs",
  "endAtClockMs",
  "salienceRank",
  "in the smallest currency unit",
  "in parts per ten thousand",
  "minorUnits",
  "<s by=",
  "[phone]",
  "[imsg]",
  "[dcmsg]",
  "migration/v4.json",
  "Choose an action available to this viewer",
  "World Info",
  "ProtectedUnknownLock",
  "Carried in Seat Window (KV Hit)",
  "Dry-Run",
  "Provisional Entity Triage",
  "POV Folio",
  "Due at world time (ms)",
  "QuickJS",
  "ViewSpec JSON",
  "Record now",
  "Settle now",
  "Read again",
  "Read them again",
  "weighs ",
  "reckoned",
  "Now, at the chat's head",
  "Spawn someone",
  "No chat",
  "Check the tags",
  "Use tags",
  "Use two steps",
  "Audio: not said, so it is sent",
  "rpe_review Consent Inbox",
  "ACP Harness",
  "agy acp",
  "the six facts",
  "Let go"
];
var plumbing = [
  /\b(?:bps|cents)\b/i,
  /\b(?:Conservation|Loom|Ingestion|z[0-3]|D\d+)\b/i,
  /\b[A-Z][a-z]+[A-Z][a-z]+[A-Z]\w*\b/,
  /[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}/i,
  /\btalk-[\da-f]{6,}/i,
  /(?:#\d{4,}|\b(?:mem|m|p|(?:st-)?character-c)-\d+\b)/i,
  /\b[a-z][a-z0-9]*(?:_[a-z0-9]+)+\b/i,
  /\brph\.session\s*\(/i,
  /\b(?:sticky|cooldown|ENOENT|ACTORS: lead|ROOMS: No rooms yet)\b/i,
  /\bBOOKS\b/,
  /^\s*(?:Evidence|seat)\s*$/i
];
function auditHumanCopy(text) {
  const normalized = text.replaceAll("’", "'").replace(/\s+/g, " ");
  const lower = normalized.toLowerCase();
  return [
    ...banned.filter((word) => lower.includes(word.toLowerCase())),
    ...plumbing.flatMap((pattern) => normalized.match(pattern)?.slice(0, 1) ?? [])
  ];
}

// src/blueprints/viewspec/validator.ts
var declarations = compile(ViewSpecV3DocumentSchema);
var documentValidator = compile(ViewSpecDocumentSchema);
var executable = /<\s*(?:\/?\s*[a-z][\w:-]*(?:\s|\/?>|$)|[!?])|javascript\s*:|\bon\w+\s*=|@import\b|url\s*\(|[{}]\s*[-\w]+\s*:/i;
var inlineStyle = /(?:^|[;\s])(?:--[\w-]+|(?:background|border|font|margin|padding|text|grid|flex|animation)(?:-[\w-]+)?|display|position|color|opacity|width|height|transform|visibility|z-index)\s*:/i;
var primary = /^(?:title|subtitle|label|summary|triggerLabel|submitLabel|leftLabel|rightLabel|currentPhaseLabel|nextThresholdLabel|readOnlyCopy|placeholder|kindBadge|aliasUsed)$/;
var keyName = /\b[a-z][a-z0-9]*[A-Z]\w*\b/;
var recordContainers = new Set(["rows", "cells", "cards", "items", "defaults", "args", "tokens", "parcels", "routes"]);
function isPlainViewText(text) {
  return !executable.test(text) && !inlineStyle.test(text);
}
function unique(values) {
  return new Set(values).size === values.length;
}
function inspect(node, allowed, scope, errors) {
  if (node.type === "ActionButton" || node.type === "VerbForm") {
    if (!allowed.includes(node.audience) || !(node.type === "ActionButton" && node.shortcut) && scope.verbAudience && scope.verbAudience(node.verb) !== node.audience) {
      errors.add("Match the action to its declared audience and panel.");
    }
    if (node.type === "VerbForm" && (!unique(node.fields.map((f) => f.key)) || node.fields.some((f) => ["__proto__", "constructor", "prototype"].includes(f.key) || ("min" in f) && f.min !== undefined && f.max !== undefined && f.min > f.max))) {
      errors.add("Give each input its own name and check the minimum and maximum values.");
    }
  }
  if ((node.type === "MetricRow" || node.type === "PortfolioHeader") && node.items.filter((item) => item.mobilePriority).length > 3) {
    errors.add("Choose at most three figures to show first on phones.");
  }
  if (node.type === "LedgerTable") {
    const keys = node.columns.map((c) => c.key);
    if (!unique(keys) || node.primaryColumn === node.secondaryColumn || ![node.primaryColumn, node.secondaryColumn].every((k) => keys.includes(k) && node.rows.every((r) => Object.hasOwn(r.cells, k)))) {
      errors.add("Choose two different populated columns for the heading and subtitle of each mobile card.");
    }
    const ids = new Set;
    for (const row of node.rows) {
      if (ids.has(row.id) || row.parentId && !ids.has(row.parentId)) {
        errors.add("Give every entry a unique reference and put it after its parent.");
      }
      ids.add(row.id);
    }
  }
  if (node.type === "MatrixGrid") {
    const rows = node.rows.map((r) => r.id), columns = node.columns.map((r) => r.id);
    if (!unique(rows) || !unique(columns) || !unique(node.cells.map((c) => JSON.stringify([c.rowId, c.columnId]))) || node.cells.some((c) => !rows.includes(c.rowId) || !columns.includes(c.columnId)))
      errors.add("Give each cell a single matching row and column.");
  }
  if (node.type === "BoardView" && (!unique(node.columns.map((c) => c.id)) || !unique(node.columns.flatMap((c) => c.cards.map((card) => card.id))) || node.columns.some((c) => c.count < c.cards.length || c.count > c.cards.length && !c.pagination)))
    errors.add("Check each stage count and give every card a different reference. Add pages for more cards.");
  if (node.type === "CycleDial" && node.filled > node.segments)
    errors.add("Use at most one mark per clock segment.");
  if (node.type === "Constellation") {
    const ids = node.nodes.map((n) => n.id);
    if (!unique(ids) || node.edges.some((e) => !ids.includes(e.from) || !ids.includes(e.to))) {
      errors.add("Give each point its own reference and connect only points on the chart.");
    }
  }
  if (node.type === "MapCanvas" && (!unique(node.maps.map((m) => m.id)) || node.maps.some((m) => m.backing === "illustrated_underlay" && !m.imageMediaId || m.zoom != null && m.zoom > 26)))
    errors.add("Give each map a unique name, an illustration when needed and a supported zoom.");
  if (node.type === "GraphCanvas" && (!unique(node.nodes.map((n) => n.id)) || node.mode === "caseboard" && node.edges.some((e) => !["supports", "contradicts", "suspect", "alibi", "motive", "timeline"].includes(e.kind))))
    errors.add("Check point names and the connection type on the board.");
  if (node.type === "TabGroup" && !unique(node.tabs.map((t) => t.id)))
    errors.add("Give each tab its own name.");
  if (node.type === "ParcelMap") {
    const floors = node.floors?.map((f) => f.id) ?? [];
    const rooms = node.parcels.map((p) => p.id);
    const ids = node.tokens.map((t) => t.id);
    if (node.geometryMode === "hex_grid" && !node.hexMeta || node.geometryMode === "node_route_map" && !node.routes || node.routes?.some((r) => !rooms.includes(r.from) || !rooms.includes(r.to)))
      errors.add("Check the map scale and connect routes to places on this map.");
    if (!unique(floors) || !unique(rooms) || !unique(ids) || node.activeFloorId && !floors.includes(node.activeFloorId) || node.parcels.some((p) => floors.length ? !floors.includes(p.floorId ?? "") : !!p.floorId) || node.tokens.some((t) => !rooms.includes(t.parcelId)) || node.portals.some((p) => !rooms.includes(p.from) || !rooms.includes(p.to)) || node.focusOverlay && !ids.includes(node.focusOverlay.tokenId)) {
      errors.add("Check the floors, rooms and people on the plan. Each needs a matching location and a unique reference.");
    }
  }
}
function readOnlyView(view) {
  if (view.readOnlyMode === "omit_panel")
    return null;
  const copy = structuredClone(view);
  function strip(value) {
    if (!value || typeof value !== "object")
      return;
    for (const [key, child] of Object.entries(value)) {
      if (["args", "defaults", "cells", "metrics"].includes(key) && !Array.isArray(child))
        continue;
      if (["actions", "batchActions", "rowAction", "primaryAction", "verbForm", "interactiveVerb", "moveAction", "compose"].includes(key)) {
        Reflect.deleteProperty(value, key);
      } else if (Array.isArray(child)) {
        const kept = child.filter((v) => v?.type !== "ActionButton" && v?.type !== "VerbForm" && v?.type !== "RowActions" && v?.type !== "ToolbarActions");
        Reflect.set(value, key, kept);
        kept.forEach(strip);
      } else
        strip(child);
    }
  }
  strip(copy.nodes);
  copy.nodes = copy.nodes.filter((n) => n.type !== "ActionButton" && n.type !== "VerbForm" && n.type !== "ToolbarActions" && n.type !== "RowActions");
  const fallback = copy.readOnlyCopy?.trim();
  const generic = !fallback || fallback === "Manage in Full Studio ↗" || fallback === "Manage these details in Full Studio.";
  if (generic) {
    delete copy.readOnlyCopy;
    copy.nodes = copy.nodes.filter((n) => n.type !== "Callout" || n.title !== "Read only" || !["Manage in Full Studio ↗", "Manage these details in Full Studio."].includes(n.body));
  } else if (!copy.nodes.some((n) => n.type === "Callout" && n.title === "Read only" && n.body === fallback)) {
    copy.nodes.push({ type: "Callout", title: "Read only", tone: "info", body: fallback });
  }
  return copy.nodes.length ? copy : null;
}
function projectAudience(input, allowed, pov) {
  const view = structuredClone(input);
  const down = !allowed.some((a) => a !== "pov_actor");
  const hidden = new Set(Object.entries(view.queries ?? {}).filter(([, q]) => down && (q.veilOpenOnly || q.lens === "legal_omniscient")).map(([name]) => name));
  const privateLabels = new Set;
  for (const bindings of [view.$agg, view.$bind])
    for (const [key, path] of Object.entries(bindings ?? {})) {
      if (hidden.has(path.split(".")[0])) {
        privateLabels.add(key.replace(/\.(plus|minus)$/, ""));
        delete bindings[key];
      }
    }
  for (const name of hidden)
    delete view.queries[name];
  if (view.workspace?.detailQuery && hidden.has(view.workspace.detailQuery))
    delete view.workspace.detailQuery;
  if (view.workspace?.query && hidden.has(view.workspace.query))
    view.nodes = [];
  function keep(item) {
    if (!item || typeof item !== "object")
      return true;
    const value = item;
    if (down && value.veilOpenOnly || Array.isArray(value.audiences) && !value.audiences.some((a) => allowed.includes(a)) || value.audience && !allowed.includes(value.audience))
      return false;
    if (typeof value.label === "string" && privateLabels.has(value.label))
      return false;
    for (const [key, child] of Object.entries(value)) {
      if (key === "args" || key === "defaults") {
        if (pov && child && typeof child === "object") {
          for (const [k, v] of Object.entries(child))
            if (v === "$povEntityId")
              Reflect.set(child, k, pov);
        }
        continue;
      }
      if (key === "cells" && !Array.isArray(child))
        continue;
      if (Array.isArray(child)) {
        const result = [];
        for (const member of child) {
          if (down && member?.type === "ComparisonSplit" && member.rightVeilOpenOnly)
            result.push(...projectAudience({ hostSlot: view.hostSlot, nodes: member.left }, allowed, pov).nodes);
          else if (keep(member))
            result.push(member);
        }
        value[key] = result;
      } else if (!keep(child))
        delete value[key];
    }
    if (value.type === "GraphCanvas" && down) {
      const nodes = new Set(value.nodes.map((n) => n.id));
      value.edges = value.edges.filter((e) => nodes.has(e.from) && nodes.has(e.to));
    }
    if (value.type === "ComparisonSplit" && down && Array.isArray(value.right) && !value.right.length) {
      const children = value.left;
      for (const key of Object.keys(value))
        delete value[key];
      value.type = "WorkspaceShell";
      value.children = children;
    }
    if (value.type === "LedgerTable" && value.rowAction && !Object.hasOwn(value.rowAction, "button"))
      delete value.rowAction;
    if (value.type === "MetricRow" || value.type === "PortfolioHeader")
      return !!value.hero || !!value.items.length;
    if (down && (value.hiddenInVeilDown || value.lens === "legal_omniscient"))
      return false;
    if (value.type === "RowActions" || value.type === "ToolbarActions")
      return !!value.actions.length;
    if (value.type === "TabGroup")
      return !!value.tabs.length;
    return !Array.isArray(value.children) || !!value.children.length;
  }
  const root = { nodes: view.nodes };
  keep(root);
  view.nodes = root.nodes;
  return view;
}
function humanFields(value, strict, errors) {
  if (!value || typeof value !== "object")
    return;
  if ("type" in value && value.type === "VerbForm") {
    const form = value;
    form.fields = form.fields.flatMap((field) => {
      if (field.kind !== "number" && field.kind !== "text" && field.kind !== "amount")
        return [field];
      const percent = /(bps|basispoints)$/i.test(field.key) || /parts per ten thousand|\bbps\b/i.test(field.label);
      if (!percent && !/(?:cents|minor(?:units)?)$/i.test(field.key) && !/smallest (?:currency )?unit|\bcents\b/i.test(field.label))
        return [field];
      if (strict)
        errors.add("Use a formatted amount or percentage for this input.");
      if (field.key === "minorUnits" && field.kind === "number")
        return [{ ...field, label: "Decimal places" }];
      const label = field.label.replace(/ in (?:the smallest (?:currency )?unit|parts per ten thousand).*$/i, "").replace(/\b(cents|bps)\b/gi, "").trim();
      const { key, required } = field;
      const limits = field.kind === "number" ? { min: field.min, max: field.max, step: field.step } : {};
      return [{ key, required, ...limits, kind: percent ? "percent_bps" : "currency", label: (label || (percent ? "Share" : "Amount")) + (percent ? " (%)" : "") }];
    });
  }
  for (const v of Object.values(value))
    humanFields(v, strict, errors);
}
function validateViewSpec(input, scope = {}) {
  const errors = new Set;
  try {
    let visit = function(value, key = "", recordText = false) {
      if (typeof value === "string") {
        if (!isPlainViewText(value))
          errors.add("Use plain text. Remove markup, styles and scripts.");
        if (!recordText && primary.test(key) && (keyName.test(value) || auditHumanCopy(value).length)) {
          errors.add("Use a readable name such as “Soil fertility” in place of an internal key or identifier.");
        }
      } else if (Array.isArray(value)) {
        for (const item of value)
          visit(item, "", recordText);
      } else if (value && typeof value === "object") {
        if ("type" in value && typeof value.type === "string" && key !== "cells" && key !== "defaults" && key !== "args") {
          inspect(value, allowed, scope, errors);
        }
        for (const [name, item] of Object.entries(value)) {
          if (!isPlainViewText(name))
            errors.add("Remove markup and styles from field names.");
          visit(item, name, recordText || scope.runtimeBound === true && recordContainers.has(name));
        }
      }
    };
    const parsed = documentValidator.validate(input);
    if (!parsed.ok) {
      for (const { path, keyword } of parsed.errors) {
        if (/\/(primaryColumn|secondaryColumn)$/.test(path))
          errors.add("Choose a heading and a subtitle column for mobile ledger cards.");
        else if (path.endsWith("/emptyNotice"))
          errors.add("Add an empty notice explaining what this collection will hold.");
        else if (keyword === "maxItems")
          errors.add("Split the figures into groups of up to four.");
        else
          errors.add("Check the required fields and value types for this component in Blueprint Forge.");
      }
      return { ok: false, errors: [...errors] };
    }
    const { hostSlot } = parsed.value;
    const permissions = HOST_SLOT_ALLOWED_AUDIENCES[hostSlot];
    const viewer = scope.audiences ?? (hostSlot === "wiki.entity.infobox" || hostSlot === "world.atlas.lens" || hostSlot === "timeline.receipt.card" ? ["pov_actor"] : permissions);
    const allowed = permissions.filter((a) => viewer.includes(a));
    const projected = scope.authoring ? structuredClone(parsed.value) : projectAudience(parsed.value, allowed, scope.povEntityId);
    humanFields(projected.nodes, projected.version === 3, errors);
    const view = scope.readOnlyCompanion ? readOnlyView(projected) : projected;
    if (!view)
      return scope.hostSlot && scope.hostSlot !== hostSlot ? { ok: false, errors: ["Choose the correct panel."] } : { ok: true, value: { ...parsed.value, nodes: [] }, errors: [] };
    if ((view.workspace || view.queries) && !view.readOnlyMode)
      errors.add("Choose how this panel appears on a read-only screen.");
    for (const binding of [...Object.values(view.$bind ?? {}), ...Object.values(view.$agg ?? {})]) {
      const [query] = binding.split(".");
      if (/(^|\.)\d+(\.|$)/.test(binding) || !["$selectedId", "$povEntityId", "$activePlaceId", "$activeOfficeId"].includes(query) && !Object.hasOwn(view.queries ?? {}, query))
        errors.add("Bind the panel to a named query without numbered positions.");
    }
    if (scope.hostSlot && hostSlot !== scope.hostSlot)
      errors.add("Choose a view made for this panel.");
    visit(view);
    return errors.size ? { ok: false, errors: [...errors] } : { ok: true, value: view, errors: [] };
  } catch {
    return { ok: false, errors: ["Check for circular references or excessive nesting in Blueprint Forge."] };
  }
}
// data-src/themes/cast-inks.json
var cast_inks_default = {
  version: 3,
  swatches: [
    { light: "#A400DC", dark: "#FF00EC" },
    { light: "#1F3600", dark: "#65A000" },
    { light: "#000065", dark: "#36D5FF" },
    { light: "#467100", dark: "#E7FF00" },
    { light: "#4100C8", dark: "#8B7DFF" },
    { light: "#57003A", dark: "#FF9FE0" },
    { light: "#020400", dark: "#C2C783" },
    { light: "#883600", dark: "#FF7B00" },
    { light: "#655F8C", dark: "#948D90" },
    { light: "#C60068", dark: "#FA4F8B" },
    { light: "#00426B", dark: "#FFFBFF" },
    { light: "#002536", dark: "#00C49B" },
    { light: "#391100", dark: "#B9A200" },
    { light: "#5E3664", dark: "#D099AA" },
    { light: "#582D1C", dark: "#F9EA92" },
    { light: "#007079", dark: "#00FFCA" },
    { light: "#99485D", dark: "#CB7A5C" },
    { light: "#000023", dark: "#8FBFBD" },
    { light: "#75008D", dark: "#DE5CD1" },
    { light: "#5F40B0", dark: "#CEBDFF" },
    { light: "#0C1900", dark: "#88BC00" },
    { light: "#4B5342", dark: "#B9EF81" },
    { light: "#0043A8", dark: "#00BDD1" },
    { light: "#00483F", dark: "#8FDE00" },
    { light: "#8D004C", dark: "#FF85A4" },
    { light: "#005FD7", dark: "#00F3FB" },
    { light: "#0025FF", dark: "#438DFF" },
    { light: "#304F00", dark: "#A1FB00" },
    { light: "#210029", dark: "#D2BCB1" },
    { light: "#B23E00", dark: "#E3956B" },
    { light: "#5C0067", dark: "#C575B6" },
    { light: "#675A00", dark: "#E1D500" },
    { light: "#3D3383", dark: "#C8D5E8" },
    { light: "#3E007A", dark: "#D59DFF" },
    { light: "#A40075", dark: "#FF70CC" },
    { light: "#0000D6", dark: "#00A1DD" },
    { light: "#6B31FF", dark: "#B769FF" },
    { light: "#414E76", dark: "#00A097" },
    { light: "#000E3C", dark: "#9BFFFF" },
    { light: "#453CDB", dark: "#8391CD" },
    { light: "#5500A1", dark: "#B488EE" },
    { light: "#B600AF", dark: "#FF35BB" },
    { light: "#7800D0", dark: "#DD77FF" },
    { light: "#37274E", dark: "#D7E8C6" },
    { light: "#766158", dark: "#97933B" },
    { light: "#8644C2", dark: "#FF89FF" },
    { light: "#0000A1", dark: "#95C7FF" },
    { light: "#843670", dark: "#FFB5C6" },
    { light: "#6C203B", dark: "#FEA98A" },
    { light: "#9100AF", dark: "#FF5AF1" },
    { light: "#413E44", dark: "#90A87A" },
    { light: "#005963", dark: "#00E1B2" },
    { light: "#001019", dark: "#8FE1C5" },
    { light: "#764450", dark: "#FFD0B8" },
    { light: "#0E000D", dark: "#FFFFCB" },
    { light: "#290053", dark: "#A1A3B7" },
    { light: "#8F00FE", dark: "#DC4AFF" },
    { light: "#322C29", dark: "#A3D76A" },
    { light: "#002775", dark: "#8BE2FF" },
    { light: "#9A3C99", dark: "#E08DCF" },
    { light: "#34009F", dark: "#A7AAE9" },
    { light: "#2A4DFF", dark: "#5AB6FF" },
    { light: "#1F0500", dark: "#FFFF76" },
    { light: "#684588", dark: "#EDE3FF" },
    { light: "#4C00FF", dark: "#839CFF" },
    { light: "#36122D", dark: "#B99683" },
    { light: "#790066", dark: "#DD7790" },
    { light: "#4D5BBA", dark: "#65A3B6" },
    { light: "#0062A1", dark: "#24D4D2" },
    { light: "#AB004E", dark: "#F95900" },
    { light: "#453C00", dark: "#C1BF00" },
    { light: "#440051", dark: "#FFC8FF" }
  ]
};

// src/studio/tokens/palettes.ts
var darkInks = new Map(cast_inks_default.swatches.map((s) => [s.light, s.dark]));
var TOKENS = [
  "--bg-canvas",
  "--bg-surface",
  "--bg-elevated",
  "--fg-primary",
  "--fg-muted",
  "--accent",
  "--fg-on-accent",
  "--border-control",
  "--border-subtle",
  "--tone-pos",
  "--tone-warn",
  "--tone-neg",
  "--tone-info"
];
function palette(...colors) {
  if (colors.length !== TOKENS.length)
    throw Error("Incomplete surface palette");
  return Object.fromEntries(TOKENS.map((key, i) => [key, colors[i]]));
}
var PALETTES = {
  parchment: {
    light: palette("#F7F3EA", "#EFE9DC", "#FAF7F0", "#1E1A16", "#595046", "#7C3A1D", "#FFFFFF", "#877A6B", "#D8CFC0", "#1F5F3A", "#7A4F01", "#9B2226", "#1D4E7A"),
    dark: palette("#181512", "#221D19", "#2C2621", "#F0E9DC", "#B8AC9D", "#E08E63", "#181512", "#8C7F70", "#3A322B", "#66C28A", "#E6B34B", "#F07167", "#7AB8EB")
  },
  arcane: {
    light: palette("#F2F4F8", "#E6EAF2", "#FAFBFD", "#141926", "#4A556E", "#4B3FA6", "#FFFFFF", "#77829B", "#CFD6E4", "#176143", "#7A4B00", "#A4243B", "#1D568C"),
    dark: palette("#0F131E", "#171D2E", "#20283E", "#EAEFF9", "#A5B1CC", "#9F94FF", "#0F131E", "#7B8AA8", "#2B3550", "#5ED0A0", "#F0B94D", "#F4798B", "#74B9FF")
  },
  editorial: {
    light: palette("#FFFFFF", "#F5F5F4", "#FFFFFF", "#141413", "#575754", "#1F4E79", "#FFFFFF", "#84847E", "#DDDCD8", "#18603B", "#7C4D00", "#A32020", "#1B568A"),
    dark: palette("#121212", "#1B1B1B", "#252525", "#F2F2F0", "#ADADA8", "#7BB7EE", "#121212", "#82827C", "#323230", "#66C78E", "#EBB74E", "#F27878", "#7BB7EE")
  },
  noir: {
    light: palette("#F4F1EC", "#E8E2D8", "#FAF8F4", "#1A1614", "#574E49", "#8C2F39", "#FFFFFF", "#847870", "#D5CCC0", "#215D3E", "#7C4B00", "#9E1F28", "#264E70"),
    dark: palette("#121011", "#1B181A", "#252023", "#F0E9E4", "#B4A8A2", "#E07A85", "#121011", "#877A7F", "#342E31", "#6AC492", "#E8B44F", "#F0737C", "#82B6E0")
  }
};
function linear(hex) {
  if (!/^#[\da-f]{6}$/i.test(hex))
    throw RangeError("Use a six-digit hex color.");
  return [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
}
function toOklch(hex) {
  const [r, g, b] = linear(hex);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const axis = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { L, C: Math.hypot(a, axis), h: Math.atan2(axis, a) };
}
var radians = Math.PI / 180;
var statusHues = Object.values(PALETTES).flatMap((v) => [v.light, v.dark]).flatMap((p) => [p["--tone-neg"], p["--tone-warn"], p["--tone-pos"]].map((hex) => toOklch(hex).h));

// src/studio/tokens/index.ts
function useMode() {
  const query = "(prefers-color-scheme: dark)";
  const [dark, setDark] = d2(() => typeof matchMedia === "function" && matchMedia(query).matches);
  A(() => {
    if (typeof matchMedia !== "function")
      return;
    const media = matchMedia(query);
    const change = () => setDark(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  return dark ? "dark" : "light";
}
function placeTitle(place, scene) {
  const title = scene?.split(" · ")[0].trim();
  if (!place)
    return scene;
  return title && title !== place && /^(?:[FB]\d+|SB|Roof|Grounds)$/i.test(place) ? title + " · " + place : place;
}

// src/studio/workshop/http.ts
var jargon = /\b(?:QuickJS|ViewSpec|JSONB?|SAVEPOINT|WASM|BlueprintBudgetFault)\b/i;
function words(value, fallback) {
  if (typeof value !== "string")
    return fallback;
  const clean = value.replace(/\b[a-z][a-z0-9]*(?:_[a-z0-9]+)+\b/gi, (part) => part.replaceAll("_", " "));
  return clean.trim() && !jargon.test(clean) && !auditHumanCopy(clean).length && !/\b[a-f0-9]{64}\b/i.test(clean) ? clean : fallback;
}

class SignInRequired extends Error {
}

class StudioError extends Error {
  error;
  constructor(error) {
    super(words(error.message, "Check the latest values and try again."));
    this.error = error;
  }
}

class GatewayError extends StudioError {
  upstream;
  constructor(status = 0, upstream) {
    super({
      code: "gateway_timeout",
      message: "The server connection was interrupted.",
      details: { status, gateway: true }
    });
    this.upstream = upstream;
  }
}
async function studioFetch(url, init) {
  try {
    const response = await fetch(url, init);
    if ([502, 504, 524].includes(response.status)) {
      const body = await readJson(response, init.signal);
      if (typeof body?.error?.code === "string" && typeof body?.error?.message === "string")
        throw new StudioError(body.error);
      throw new GatewayError(response.status);
    }
    if (response.headers.get("content-type")?.toLowerCase().startsWith("text/html"))
      throw new GatewayError(response.status);
    return response;
  } catch (error) {
    if (init.signal?.aborted || error instanceof StudioError)
      throw error;
    throw new GatewayError;
  }
}
async function readJson(response, signal) {
  try {
    const text = await response.text();
    const type = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
    if (type !== "application/json" && !type?.endsWith("+json"))
      throw new GatewayError(response.status);
    return JSON.parse(text);
  } catch (error) {
    if (signal?.aborted)
      throw signal.reason;
    throw new GatewayError(response.status);
  }
}
async function studioJson(response, signal) {
  if (response.ok)
    return readJson(response, signal);
  const body = await readJson(response, signal);
  if (typeof body?.error?.message === "string")
    throw new StudioError(body.error);
  throw Error("Unexpected response");
}
function explain(error) {
  if (error instanceof SignInRequired)
    return "Sign in again to continue.";
  return error instanceof StudioError ? error.message : "Couldn’t confirm the result. Check your connection and refresh before trying again.";
}
function studioRequests(baseUrl) {
  const root = baseUrl.replace(/\/+$/, "") + "/api/v1";
  let session;
  async function read(path, init) {
    const res = await studioFetch(root + path, { credentials: "same-origin", ...init });
    if (res.status === 401 || res.status === 403) {
      session = undefined;
      throw new SignInRequired;
    }
    return studioJson(res, init.signal);
  }
  async function token() {
    try {
      const value = await read("/auth/session", {});
      if (!value.csrfToken)
        throw Error("Missing session");
      return value.csrfToken;
    } catch (e) {
      session = undefined;
      throw e;
    }
  }
  return {
    get(path, signal) {
      return read(path, { signal });
    },
    async write(path, body, signal, method = "POST") {
      const csrf = await (session ??= token());
      if (body instanceof FormData)
        return read(path, { method, signal, body, headers: { "x-rpe-csrf": csrf } });
      return read(path, {
        method,
        signal,
        body: JSON.stringify(body),
        headers: { "content-type": "application/json", "x-rpe-csrf": csrf }
      });
    }
  };
}
// node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
var o3 = 0;
function u3(t, e, n2, f, u, i) {
  e || (e = {});
  var a, c, l = e;
  if ("ref" in l && typeof t != "function")
    for (c in l = {}, e)
      c == "ref" ? a = e[c] : l[c] = e[c];
  var p = { type: t, props: l, key: n2, ref: a, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: undefined, __v: --o3, __i: -1, __u: 0 };
  return (u || i) && (p.__source = u, p.__self = i), n.vnode && n.vnode(p), p;
}

// src/studio/workshop/state.tsx
function useRead(load, deps, delay = 0) {
  const [attempt, retry] = d2(0);
  const request = b2(() => load, [...deps, attempt]);
  const [result, set] = d2();
  A(() => {
    const controller = new AbortController;
    const { signal } = controller;
    const run = async () => {
      try {
        const data = await request(signal);
        if (!signal.aborted)
          set({ request, data });
      } catch (error) {
        if (!signal.aborted)
          set({ request, error });
      }
    };
    const timer = delay ? setTimeout(() => void run(), delay) : undefined;
    if (!delay)
      run();
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [request, delay]);
  return { ...result?.request === request ? result : {}, refresh: () => retry((n) => n + 1) };
}
function useAction() {
  const running = T2(false);
  const [busy, setBusy] = d2(false);
  const [error, setError] = d2();
  async function run(action) {
    if (running.current)
      return;
    running.current = true;
    setBusy(true);
    setError(undefined);
    try {
      await action();
    } catch (e) {
      setError(e instanceof Error ? e : new Error);
    } finally {
      running.current = false;
      setBusy(false);
    }
  }
  return { run, busy, error };
}
function ReadStatus({ error, refresh, label }) {
  if (error)
    return u3("aside", {
      class: "callout",
      "data-tone": "warn",
      children: [
        u3("h4", {
          children: [
            label,
            " unavailable"
          ]
        }),
        u3("p", {
          role: "alert",
          children: explain(error)
        }),
        u3("div", {
          class: "row",
          children: u3("button", {
            onClick: refresh,
            children: "Retry"
          })
        })
      ]
    });
  return u3("div", {
    class: "stack studio-placeholder",
    role: "status",
    "aria-label": "Loading " + label,
    "aria-busy": "true",
    children: [
      u3("div", {}),
      u3("div", {}),
      u3("div", {})
    ]
  });
}
function PageButtons({ previous, next, move }) {
  return previous || next ? u3("div", {
    class: "row",
    children: [
      previous && u3("button", {
        type: "button",
        onClick: () => move(),
        children: "Previous"
      }),
      next && u3("button", {
        type: "button",
        onClick: () => move(next),
        children: "Next"
      })
    ]
  }) : null;
}
function usePages() {
  const [cursors, set] = d2([]);
  return {
    cursor: cursors.at(-1),
    previous: !!cursors.length,
    reset: () => set([]),
    move: (cursor) => set(cursor ? [...cursors, cursor] : cursors.slice(0, -1))
  };
}

// src/studio/graphs/PinToCaseboard.tsx
function PinToCaseboard(props) {
  const { source } = props, { busy, run, error } = useAction();
  const [saved, remember] = d2("");
  const key = JSON.stringify([source.sourceKind, source.sourceRef, source.boardId]), done = key === saved;
  return u3(M, {
    children: [
      u3("button", {
        type: "button",
        disabled: done || busy,
        onClick: (e) => {
          e.stopPropagation();
          run(async () => {
            if ("onPinToCaseboard" in props)
              await props.onPinToCaseboard(source);
            else
              await props.client.write("/caseboard/pins", source);
            remember(key);
          });
        },
        children: done ? "Pinned to Caseboard" : busy ? "Pinning…" : "Pin to Caseboard"
      }),
      error && u3("span", {
        role: "alert",
        children: explain(error)
      })
    ]
  });
}

// src/studio/play/client.ts
var encode = encodeURIComponent;
function veilHeaders(scope) {
  if (scope.principalKind === "owner" && scope.veilOpen)
    return { "X-Rpe-Veil": "open" };
  return { "X-Rpe-Veil": "down", ...scope.seatId && { "X-Rpe-Step-Into-Seat": scope.seatId } };
}
function createHttpPlayClient(scope, baseUrl = "") {
  const http = studioRequests(baseUrl);
  const root = baseUrl.replace(/\/+$/, "") + "/api/v1";
  const branches = "/worlds/" + encode(scope.worldId) + "/branches";
  const branch = branches + "/" + encode(scope.branchId);
  const headers = veilHeaders(scope);
  let session;
  const identify = () => session ??= http.get("/auth/session").catch((error) => {
    session = undefined;
    throw error;
  });
  async function request(path, init) {
    const res = await studioFetch(root + path, {
      credentials: "same-origin",
      ...init,
      headers: { ...headers, ...init.headers },
      cache: "no-store"
    });
    if (res.status === 401) {
      session = undefined;
      throw new SignInRequired;
    }
    if (!res.ok) {
      if (res.status === 403)
        session = undefined;
      return studioJson(res, init.signal);
    }
    return res;
  }
  async function write(path, body, signal, method = "POST") {
    const { csrfToken } = await identify();
    if (!csrfToken)
      throw new SignInRequired;
    const response = await request(path, {
      method,
      signal,
      body: body instanceof FormData ? body : JSON.stringify(body),
      headers: { ...!(body instanceof FormData) && { "content-type": "application/json" }, "x-rpe-csrf": csrfToken }
    });
    return studioJson(response, signal);
  }
  return {
    settings: http,
    sessionId: async () => (await identify()).sessionId,
    async get(path, signal) {
      return studioJson(await request(branch + path, { signal }), signal);
    },
    write: (path, body, signal, method) => write(branch + path, body, signal, method),
    async media(hash, thumb, signal) {
      return (await request(branch + "/media/" + encode(hash) + (thumb ? "?thumbnail=true" : ""), { signal })).blob();
    },
    async exportChapter(query) {
      return (await request(branch + "/chronicle/export?" + query, {})).blob();
    },
    fork: (label, forkTurnSeq) => write(branches, { label, forkTurnSeq, parentBranchId: scope.branchId })
  };
}

// src/studio/components/reads.ts
function branchBase(host) {
  const hash = typeof location !== "undefined" && location.hash.match(/^#\/w\/([^/?#]+)\/b\/([^/?#]+)/);
  if (host.worldId && host.branchId)
    return "/api/v1/worlds/" + encodeURIComponent(host.worldId) + "/branches/" + encodeURIComponent(host.branchId);
  return hash ? "/api/v1/worlds/" + hash[1] + "/branches/" + hash[2] : undefined;
}
function slotParams(host, blueprintId, queryId, recordCursor) {
  const params = new URLSearchParams({ blueprintId, queryId });
  if (host.entityId)
    params.set("entityId", host.entityId);
  if (recordCursor)
    params.set("recordCursor", recordCursor);
  return params;
}

class PermissionRequired extends Error {
}
async function readPage(host, path, params, signal) {
  const pin = host.asOfStateSeq;
  if (pin != null)
    params.set("asOfStateSeq", String(pin));
  if (host.realityId)
    params.set("realityId", host.realityId);
  const headers = { "x-rpe-veil": host.veil ?? "down" };
  if (host.seatId)
    headers["x-rpe-step-into-seat"] = host.seatId;
  const url = params.size ? path + "?" + params : path;
  let result;
  if (host.get)
    result = await host.get(url, signal, headers);
  else {
    const base = branchBase(host);
    if (!base)
      throw Error("Open a world first.");
    const response = await fetch(base + url, {
      signal,
      credentials: "same-origin",
      cache: "no-store",
      headers
    });
    if ([401, 403].includes(response.status))
      throw new PermissionRequired;
    if (!response.ok)
      throw Error("Couldn’t load this view.");
    result = await response.json();
  }
  signal.throwIfAborted();
  if (pin != null && result.asOfStateSeq != null && result.asOfStateSeq !== pin)
    throw Error("The scene changed.");
  return result;
}
var names = {
  journal: "Payment history",
  upcoming: "Invoices & Upcoming",
  property: "Property & Shares",
  offices: "Offices & Succession",
  charters: "Group charters",
  cargo: "Cargo spaces",
  passengers: "People aboard",
  clocks: "Personal clocks",
  openVotes: "Open votes",
  observedCalendar: "Observed calendar",
  observedWeather: "Observed weather"
};
function workspacePanels(item) {
  const titles = new Map(item.specs?.map((spec) => [spec.specId, spec.title]));
  const seen = new Set;
  return [...new Set([item.specId, ...item.specIds ?? [], ...titles.keys()])].map((specId, index) => {
    let title = words(titles.get(specId) ?? (specId === item.specId ? item.title : names[specId] ?? specId), "Workspace");
    if (seen.has(title))
      title = names[specId] ?? title;
    if (seen.has(title))
      title += " (" + (index + 1) + ")";
    seen.add(title);
    return { specId, title };
  });
}
async function readWorkspaceManifest(host, signal, cursor) {
  const groups = new Map, seen = new Set;
  const workspaceTitles = Object.create(null);
  let next = cursor, at = host.asOfStateSeq;
  const slot = "world.systems.workspace";
  do {
    const params = new URLSearchParams;
    if (next)
      params.set("cursor", next);
    const data = await readPage({ ...host, asOfStateSeq: at }, "/viewspecs/manifest", params, signal);
    at ??= data.asOfStateSeq;
    if (data.asOfStateSeq !== at || at == null || !Array.isArray(data.worldSystemsRail))
      throw Error("Unexpected workspace list");
    Object.assign(workspaceTitles, data.workspaceTitles);
    for (const entry of data.worldSystemsRail) {
      const item = { ...data.hostSlotSpecs?.[slot]?.find((s) => s.blueprintId === entry.blueprintId && s.specId === entry.specId), ...entry };
      const prior = groups.get(item.blueprintId);
      groups.set(item.blueprintId, prior ? { ...prior, specs: [...workspacePanels(prior), ...workspacePanels(item)] } : item);
    }
    next = data.nextCursor;
    if (next && seen.has(next))
      throw Error("Workspace list changed");
    if (next)
      seen.add(next);
  } while (next);
  return { rail: [...groups.values()], workspaceTitles, asOfStateSeq: at };
}

// src/studio/components/interactive-primitives.tsx
var View = K(undefined);
function useView() {
  const context = w2(View);
  if (!context)
    throw Error("Mount components inside the view renderer.");
  return context;
}
function Dialog({ title, close, children, drawer = false, busy = false, fullscreen = false }) {
  const ref = T2(null);
  const titleId = P2();
  const start = T2(undefined);
  F2(() => {
    const dialog = ref.current;
    const previous = document.activeElement;
    dialog.showModal();
    const viewport = window.visualViewport;
    const resize = () => {
      if (!viewport)
        return;
      dialog.style.setProperty("--panel-height", viewport.height + "px");
      dialog.style.setProperty("--panel-inset", Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) + "px");
    };
    resize();
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", resize);
    return () => {
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", resize);
      dialog.close();
      if ((previous instanceof HTMLElement || previous instanceof SVGElement) && previous.isConnected)
        previous.focus({ preventScroll: true });
    };
  }, []);
  return u3("dialog", {
    ref,
    "aria-labelledby": titleId,
    class: fullscreen ? "full-stage" : drawer ? "drawer" : "modal",
    onCancel: (e) => {
      e.preventDefault();
      if (!busy)
        close();
    },
    children: [
      u3("div", {
        class: "dialog-head row",
        children: [
          drawer && u3("div", {
            class: "grab",
            "aria-hidden": "true",
            onPointerDown: (e) => {
              start.current = e.clientY;
              e.currentTarget.setPointerCapture(e.pointerId);
            },
            onPointerMove: (e) => {
              if (start.current !== undefined && ref.current)
                ref.current.style.translate = `0 ${Math.max(0, e.clientY - start.current)}px`;
            },
            onLostPointerCapture: (e) => {
              if (ref.current)
                ref.current.style.translate = "";
              if (!busy && start.current !== undefined && e.clientY - start.current > 80)
                close();
              start.current = undefined;
            }
          }),
          u3("h3", {
            id: titleId,
            children: title
          }),
          u3("button", {
            class: "ghost",
            disabled: busy,
            onClick: close,
            "aria-label": fullscreen ? "Done" : "Close",
            type: "button",
            children: fullscreen ? "Done" : "×"
          })
        ]
      }),
      children
    ]
  });
}
function useChange() {
  const { host, readOnly } = useView();
  const reason = typeof readOnly === "string" ? readOnly : readOnly ? "This view is read only. Return to the live scene to make changes." : undefined;
  const [receipt, setReceipt] = d2();
  const [busy, setBusy] = d2(false);
  const [error, setError] = d2("");
  const running = T2(false);
  async function run(action, args = {}) {
    if (running.current || readOnly)
      return;
    running.current = true;
    setBusy(true);
    setError("");
    try {
      if (action) {
        const saved = await host.commit(action, args);
        if (host.showReceipt)
          host.showReceipt(saved);
        else
          setReceipt(saved);
      } else if (receipt) {
        await receipt.undo();
        setReceipt(undefined);
      }
      return true;
    } catch (error) {
      setError(action ? explain(error) : "Couldn’t undo this change. Check for newer changes first.");
      return false;
    } finally {
      running.current = false;
      setBusy(false);
    }
  }
  const result = u3(M, {
    children: [
      receipt && u3("div", {
        class: "receipt row",
        role: "status",
        children: [
          u3("div", {
            children: [
              u3("strong", {
                children: "Change Receipt"
              }),
              u3("p", {
                children: receipt.summary
              })
            ]
          }),
          u3("button", {
            type: "button",
            onClick: () => run(),
            disabled: !!readOnly || busy,
            title: reason,
            children: receipt.undoLabel ?? "Undo"
          })
        ]
      }),
      error && u3("p", {
        role: "alert",
        children: error
      })
    ]
  });
  function begin() {
    setReceipt(undefined);
    setError("");
  }
  return { run, busy, result, receipt, begin, reason };
}
function Shortcut({ node, primary }) {
  const { host, readOnly } = useView(), s = node.shortcut;
  const [error, fail] = d2("");
  const { branchId, worldId, seatId, veil } = host;
  if (readOnly)
    return null;
  if (s.kind === "pin_to_caseboard" && s.ref && s.sourceKind && worldId && branchId)
    return u3(PinToCaseboard, {
      client: createHttpPlayClient({
        worldId,
        branchId,
        seatId,
        veilOpen: veil === "open",
        principalKind: veil === "open" ? "owner" : "seat_player"
      }),
      source: { sourceRef: s.ref, sourceKind: s.sourceKind, title: s.title ?? node.label }
    });
  async function go() {
    if (s.kind === "open_mind" && s.ref)
      return host.openEntity(s.ref);
    const root = location.hash.match(/^#\/w\/[^/]+\/b\/[^/?]+/)?.[0];
    if (s.kind === "jump_atlas" && s.ref && root) {
      location.hash = root + "/world/map/" + encodeURIComponent(s.ref);
      return;
    }
    if (s.kind === "navigate") {
      if (!s.app && !s.spec && s.tab) {
        window.dispatchEvent(new CustomEvent("workspace-tab", { detail: s.tab }));
        return;
      }
      const { rail } = await readWorkspaceManifest(host, new AbortController().signal);
      const item = rail.find((i) => (!s.app || i.workspaceAppId === s.app) && (!s.spec || i.specId === s.spec || i.specIds?.includes(s.spec)));
      if (item && root) {
        location.hash = root + "/world/systems/" + encodeURIComponent(item.blueprintId) + "/" + encodeURIComponent(s.spec ?? item.specId) + (s.tab ? "?tab=" + encodeURIComponent(s.tab) : "");
        return;
      }
    }
    throw Error("Open this workspace in Studio to continue.");
  }
  return u3(M, {
    children: [
      u3("button", {
        class: primary ? "primary" : undefined,
        type: "button",
        onClick: () => void go().catch((e) => fail(explain(e))),
        children: node.label
      }),
      error && u3("p", {
        role: "alert",
        children: error
      })
    ]
  });
}
function ActionButton({ node, primary }) {
  const { workspace } = useView();
  if (node.shortcut)
    return u3(Shortcut, {
      node,
      primary
    });
  if (workspace || node.inspection)
    return u3(ActionDrawer, {
      primary,
      node: {
        type: "VerbForm",
        inspection: node.inspection,
        triggerLabel: node.label,
        title: node.confirm?.title ?? node.label,
        inputSchemaRef: node.verb,
        verb: node.verb,
        audience: node.audience,
        fields: [],
        previewMode: "dry_run",
        submitLabel: node.label,
        defaults: node.args
      },
      description: node.confirm?.body
    });
  return u3(DirectButton, {
    node,
    primary
  });
}
function DirectButton({ node, primary }) {
  const [open, setOpen] = d2(false);
  const { busy, result, run, reason } = useChange();
  A(() => {
    if (reason)
      setOpen(false);
  }, [reason]);
  const confirm2 = node.confirm ?? (node.variant === "danger" ? { title: node.label + "?", body: "Confirm this change before continuing." } : undefined);
  const invoke = async () => {
    await run(node, node.args);
    setOpen(false);
  };
  const caption = busy ? u3(M, {
    children: [
      u3("span", {
        class: "spinner"
      }),
      " Saving…"
    ]
  }) : node.label;
  return u3("div", {
    class: "action",
    children: [
      u3("button", {
        class: primary == null ? node.variant : primary ? "primary" : "secondary",
        type: "button",
        "aria-busy": busy,
        disabled: busy || !!reason,
        title: reason,
        onClick: () => confirm2 ? setOpen(true) : invoke(),
        children: caption
      }),
      open && !reason && confirm2 && u3(Dialog, {
        busy,
        title: confirm2.title,
        close: () => setOpen(false),
        children: [
          u3("p", {
            children: confirm2.body
          }),
          u3("div", {
            class: "row",
            children: [
              u3("button", {
                disabled: busy,
                onClick: () => setOpen(false),
                children: "Cancel"
              }),
              u3("button", {
                disabled: busy,
                class: node.variant,
                onClick: invoke,
                children: caption
              })
            ]
          })
        ]
      }),
      result
    ]
  });
}
function AmountInput({ field, value, set }) {
  const estimate = typeof value === "object" && !Array.isArray(value) && "kind" in value && value.kind === "vague";
  return u3("fieldset", {
    children: [
      u3("legend", {
        children: field.label
      }),
      u3("div", {
        class: "row",
        children: [
          u3("button", {
            type: "button",
            "aria-pressed": !estimate,
            onClick: () => estimate && set(),
            children: "Exact"
          }),
          u3("button", {
            type: "button",
            "aria-pressed": estimate,
            onClick: () => !estimate && set({ kind: "vague", prose: "", band: "modest" }),
            children: "Estimate"
          })
        ]
      }),
      estimate ? u3(M, {
        children: [
          u3("label", {
            children: [
              "Description",
              u3("input", {
                value: value.prose,
                required: true,
                onInput: (e) => set({ ...value, prose: e.currentTarget.value })
              })
            ]
          }),
          !isPlainViewText(value.prose) && u3("small", {
            role: "alert",
            children: "Use plain words without markup or styles."
          }),
          u3("label", {
            children: [
              "Approximate size",
              u3("select", {
                value: value.band,
                onChange: (e) => set({ ...value, band: e.currentTarget.value }),
                children: ["trivial", "modest", "significant", "heavy", "ruinous"].map((b) => u3("option", {
                  value: b,
                  children: b[0].toUpperCase() + b.slice(1)
                }))
              })
            ]
          })
        ]
      }) : u3("label", {
        children: [
          field.unit,
          u3("input", {
            type: "number",
            inputMode: "decimal",
            required: field.required,
            value: typeof value === "object" && !Array.isArray(value) && "kind" in value && value.kind === "exact" ? value.value : "",
            min: field.min,
            max: field.max,
            step: field.step ?? "any",
            onInput: (e) => set(e.currentTarget.value ? { kind: "exact", unit: field.unit, value: e.currentTarget.valueAsNumber } : undefined)
          })
        ]
      })
    ]
  });
}
async function pickerPage(host, field, q, cursor, signal) {
  const params = new URLSearchParams({ q, limit: "25" });
  if (cursor)
    params.set("cursor", cursor);
  if (field.entityKinds)
    params.set("kinds", field.entityKinds.join(","));
  if (field.blueprintTable)
    params.set("blueprintTable", field.blueprintTable);
  const page = host.pickEntities ? await host.pickEntities(field, q, cursor, signal, host.asOfStateSeq) : await readPage(host, "/entities/picker", params, signal);
  if (host.asOfStateSeq != null && page.asOfStateSeq != null && host.asOfStateSeq !== page.asOfStateSeq)
    throw Error("The scene changed.");
  if (!Array.isArray(page.items) || page.items.some((r) => !r.displayName || !r.entityId && !(field.blueprintTable && r.recordId)))
    throw Error("Invalid search results");
  if (!field.blueprintTable)
    return page;
  const options = new Map;
  for (const row of page.items) {
    if (field.key === "modifierId" && Array.isArray(row.data?.modifiers)) {
      if (host.povEntityId && row.entityId !== host.povEntityId)
        continue;
      for (const m of row.data.modifiers) {
        if (!m || typeof m.id !== "string" || !m.id.trim())
          continue;
        const displayName = m.label ?? m.source ?? m.id;
        if (typeof displayName !== "string" || q && ![displayName, m.source].some((s) => typeof s === "string" && s.toLowerCase().includes(q.toLowerCase())))
          continue;
        options.set(m.id, { entityId: m.id, displayName, kind: "Modifier", subtitle: row.displayName });
      }
    } else {
      const value = row.data?.[field.key];
      const entityId = typeof value === "string" ? value : row.recordId ?? row.entityId;
      options.set(entityId, { ...row, entityId });
    }
  }
  return { ...page, items: [...options.values()] };
}
function EntityQueryPicker({ field, value, set, host: provided }) {
  const context = w2(View);
  const host = provided ?? context?.host;
  if (!host)
    throw Error("Provide a world to search.");
  const list = P2();
  const [cursorTrail, move] = d2([]);
  const [query, edit] = d2(""), [retry, reload] = d2(0), [active, highlight] = d2(-1);
  const [page, show] = d2(), [failed, fail] = d2();
  const [labels, name] = d2({});
  const [open, expand] = d2(() => Array.isArray(value) ? value.length > 0 : !!value);
  const selected = Array.isArray(value) ? value : typeof value === "string" ? [value] : [];
  const multiple = field.kind === "entity_query" && field.allowMultiple;
  const pin = T2(host.asOfStateSeq);
  const cursor = cursorTrail.at(-1);
  const signature = JSON.stringify(field);
  const focused = T2(-1);
  F2(() => {
    pin.current = host.asOfStateSeq;
    move([]);
    show(undefined);
    name({});
  }, [host.asOfStateSeq, host.seatId, host.realityId, host.veil, host.worldId, host.branchId, signature]);
  A(() => {
    const controller = new AbortController, { signal } = controller;
    show(undefined);
    fail(undefined);
    focused.current = -1;
    highlight(-1);
    if (!open)
      return;
    if (field.kind === "entity") {
      const matches = field.options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()) || o.id === value && !query);
      const at = cursor ? matches.findIndex((o) => o.id === cursor) + 1 : 0;
      const items = matches.slice(at, at + 25).map((o) => ({ entityId: o.id, displayName: o.label, kind: "" }));
      show({ items, nextCursor: at + 25 < matches.length ? items.at(-1)?.entityId : null });
      return;
    }
    const timer = setTimeout(() => {
      pickerPage({ ...host, asOfStateSeq: pin.current }, field, query.trim(), cursor, signal).then((data) => {
        if (signal.aborted)
          return;
        pin.current ??= data.asOfStateSeq;
        const chosen = data.items.filter((row) => selected.includes(row.entityId));
        if (chosen.length)
          name((current) => ({ ...current, ...Object.fromEntries(chosen.map((row) => [row.entityId, row.displayName])) }));
        show(data);
      }, (error) => {
        if (!signal.aborted)
          fail(error);
      });
    }, 180);
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [host.asOfStateSeq, host.seatId, host.realityId, host.veil, host.worldId, host.branchId, signature, query, cursor, retry, open]);
  function toggle(id, label) {
    const ids = selected.includes(id) ? selected.filter((s) => s !== id) : multiple ? [...selected, id] : [id];
    name({ ...labels, [id]: label });
    set(ids.length ? multiple ? ids : ids[0] : undefined);
    if (!multiple && ids.length)
      expand(false);
  }
  const rows = page?.items ?? [];
  return u3("fieldset", {
    class: "stack entity-picker",
    children: [
      u3("legend", {
        children: field.label
      }),
      !!selected.length && u3("div", {
        class: "row",
        children: selected.map((id, i) => {
          const label = labels[id] ?? rows.find((r) => r.entityId === id)?.displayName ?? (field.kind === "entity" ? field.options.find((o) => o.id === id)?.label : undefined) ?? "Selection " + (i + 1);
          return u3("button", {
            type: "button",
            onClick: () => {
              toggle(id, label);
              expand(true);
            },
            children: [
              "Remove ",
              words(label, "selection"),
              " ×"
            ]
          });
        })
      }),
      u3("input", {
        type: "search",
        list: undefined,
        role: "combobox",
        "aria-label": "Find " + field.label,
        "aria-expanded": open,
        "aria-controls": list,
        "aria-autocomplete": "list",
        "aria-activedescendant": open && rows[active] ? list + "-" + active : undefined,
        placeholder: field.kind === "entity_query" && field.placeholder || "Search by name",
        value: query,
        onInput: (e) => {
          edit(e.currentTarget.value);
          move([]);
          expand(true);
        },
        onFocus: () => expand(true),
        onClick: () => expand(true),
        onKeyDown: (e) => {
          if (e.key === "Escape" && open) {
            e.preventDefault();
            e.stopPropagation();
            expand(false);
          }
          if (e.key === "Enter") {
            e.preventDefault();
            const row = rows[focused.current];
            if (row && open)
              toggle(row.entityId, row.displayName);
            else
              expand(true);
          }
          if (!["ArrowDown", "ArrowUp"].includes(e.key))
            return;
          e.preventDefault();
          expand(true);
          if (!rows.length)
            return;
          const next = focused.current < 0 ? e.key === "ArrowDown" ? 0 : rows.length - 1 : (focused.current + (e.key === "ArrowDown" ? 1 : -1) + rows.length) % rows.length;
          focused.current = next;
          highlight(next);
          document.getElementById(list + "-" + next)?.scrollIntoView({ block: "nearest" });
        }
      }),
      open && u3(M, {
        children: [
          failed ? u3("div", {
            role: "alert",
            children: [
              failed instanceof PermissionRequired ? "Sign in to search." : "Search couldn’t load.",
              u3("button", {
                type: "button",
                onClick: () => reload(retry + 1),
                children: "Retry"
              })
            ]
          }) : u3("small", {
            role: "status",
            children: !page ? "Searching…" : !rows.length ? "No matches. Try another name." : rows.length + " results"
          }),
          u3("div", {
            role: "listbox",
            id: list,
            "aria-label": field.label,
            "aria-multiselectable": !!multiple,
            children: rows.map((row, i) => u3("button", {
              type: "button",
              id: list + "-" + i,
              role: "option",
              "aria-selected": selected.includes(row.entityId),
              tabIndex: -1,
              "data-active": active === i,
              onClick: () => toggle(row.entityId, row.displayName),
              children: [
                row.portraitThumbSha256 && u3("span", {
                  class: "thumb",
                  children: host.illustration(row.portraitThumbSha256)
                }),
                u3("span", {
                  children: [
                    words(row.displayName, "Unnamed"),
                    " ",
                    row.kind && "· " + words(row.kind, "Record"),
                    row.subtitle && u3("small", {
                      children: words(row.subtitle, "")
                    })
                  ]
                })
              ]
            }, row.entityId))
          }),
          u3("div", {
            class: "row",
            children: [
              cursor && u3("button", {
                type: "button",
                onClick: () => move(cursorTrail.slice(0, -1)),
                children: "Previous"
              }),
              page?.nextCursor && u3("button", {
                type: "button",
                onClick: () => move([...cursorTrail, page.nextCursor]),
                children: "Next"
              })
            ]
          })
        ]
      })
    ]
  });
}
function HumanAmount({ field, value, set }) {
  const percent = field.kind === "percent_bps";
  const code = !percent && (field.currency ?? field.unit);
  const currency = code && /^[A-Z]{3}$/.test(code) && Intl.supportedValuesOf("currency").includes(code) ? new Intl.NumberFormat("en-US", { style: "currency", currency: code }) : undefined;
  const places = percent ? 2 : field.minorUnits ?? 2;
  const unit = percent ? "%" : currency?.formatToParts(0).find((p) => p.type === "currency")?.value ?? (code || "$");
  const format = (n) => {
    if (typeof n !== "number")
      return "";
    const digits = Math.abs(n).toString().padStart(places + 1, "0");
    const whole = digits.slice(0, digits.length - places).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    const decimals = places ? "." + digits.slice(-places) : "";
    return (n < 0 ? "-" : "") + (percent ? "" : unit + (unit.length > 1 ? " " : "")) + whole + decimals + (percent ? "%" : "");
  };
  const [raw, edit] = d2(() => format(value));
  const [bad, invalid] = d2(false);
  return u3("label", {
    children: [
      field.label,
      " ",
      !field.label.includes(unit) && "(" + unit + ")",
      u3("input", {
        type: "text",
        inputMode: "decimal",
        value: raw,
        required: field.required,
        "aria-invalid": bad,
        onBlur: () => {
          if (!bad)
            edit(format(value));
        },
        onInput: (e) => {
          const source = e.currentTarget.value.trim();
          edit(e.currentTarget.value);
          const signed = source.startsWith("-");
          let s = signed ? source.slice(1).trim() : source;
          if (percent && s.endsWith("%"))
            s = s.slice(0, -1).trim();
          if (code && s.startsWith(code))
            s = s.slice(code.length).trim();
          else if (!percent && s.startsWith(unit))
            s = s.slice(unit.length).trim();
          const [whole, frac = ""] = s.split(".");
          const n = (signed ? -1 : 1) * Number(whole.replaceAll(",", "") + frac.padEnd(places, "0"));
          const ok = /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?$/.test(s) && frac.length <= places && Number.isSafeInteger(n) && (!percent || n >= 0 && n <= 1e4);
          invalid(!ok && !!source);
          e.currentTarget.setCustomValidity(!ok && source ? "Check the amount and decimal places." : "");
          set(ok ? n : undefined);
        }
      }),
      bad && u3("small", {
        role: "alert",
        children: percent ? "Use 0 to 100% with up to two decimals." : "Use up to " + places + " decimal places."
      })
    ]
  });
}
function Duration({ field, value, set }) {
  const units = { seconds: 1000, minutes: 60000, hours: 3600000, days: 86400000 };
  const [unit, select] = d2(field.unit ?? "minutes");
  return u3("fieldset", {
    children: [
      u3("legend", {
        children: field.label
      }),
      u3("div", {
        class: "row",
        children: [
          u3("input", {
            type: "number",
            min: "0",
            step: "any",
            "aria-label": field.label,
            required: field.required,
            value: typeof value === "number" ? value / units[unit] : "",
            onInput: (e) => set(e.currentTarget.value ? Math.round(e.currentTarget.valueAsNumber * units[unit]) : undefined)
          }),
          u3("select", {
            "aria-label": "Time unit",
            value: unit,
            onChange: (e) => select(e.currentTarget.value),
            children: Object.keys(units).map((u) => u3("option", {
              value: u,
              children: u
            }))
          })
        ]
      })
    ]
  });
}
function StoryDate({ field, value, set }) {
  const [raw, edit] = d2(() => {
    if (typeof value !== "number")
      return String(value ?? "");
    const date = new Date(value);
    if (!Number.isFinite(date.getTime()))
      return "";
    return date.toISOString().slice(0, field.includeTime ? 23 : 10).replace(/(T\d\d:\d\d):00\.000$/, "$1").replace(/\.000$/, "");
  });
  return u3("label", {
    children: [
      field.label,
      u3("input", {
        type: field.includeTime ? "datetime-local" : "date",
        required: field.required,
        step: "any",
        value: raw,
        onInput: (e) => {
          const input = e.currentTarget, source = input.value;
          edit(source);
          if (!source) {
            if (!input.validity.badInput)
              set(undefined);
            return;
          }
          if (field.format !== "clock_ms")
            return set(source);
          const parsed = Number.isFinite(input.valueAsNumber) ? input.valueAsNumber : Date.parse(source + (field.includeTime ? "Z" : "T00:00:00Z"));
          if (Number.isFinite(parsed))
            set(parsed);
        }
      })
    ]
  });
}
function InputField({ field, value, set }) {
  switch (field.kind) {
    case "currency":
    case "percent_bps":
      return u3(HumanAmount, {
        field,
        value,
        set
      });
    case "duration":
      return u3(Duration, {
        field,
        value,
        set
      });
    case "date_story":
      return field.format === "story" ? u3("label", {
        children: [
          field.label,
          u3("input", {
            required: field.required,
            value: String(value ?? ""),
            onInput: (e) => set(e.currentTarget.value)
          })
        ]
      }) : u3(StoryDate, {
        field,
        value,
        set
      });
    case "entity":
    case "entity_query":
      return u3(EntityQueryPicker, {
        field,
        value,
        set
      });
    case "amount":
      return u3(AmountInput, {
        field,
        value,
        set
      });
    case "enum":
      return u3("fieldset", {
        children: [
          u3("legend", {
            children: field.label
          }),
          u3("div", {
            class: "row",
            children: field.options.map((choice) => u3("button", {
              type: "button",
              "aria-pressed": choice === value,
              onClick: () => set(choice),
              children: choice
            }))
          })
        ]
      });
    case "toggle_pill":
      if (field.options)
        return u3("fieldset", {
          children: [
            u3("legend", {
              children: field.label
            }),
            field.options.map((o) => u3("button", {
              class: "pill",
              type: "button",
              "aria-pressed": value === o.id,
              onClick: () => set(o.id),
              children: o.label
            }))
          ]
        });
    case "toggle":
      return u3("button", {
        class: "pill",
        type: "button",
        role: "switch",
        "aria-checked": !!value,
        onClick: () => set(!value),
        children: [
          field.label,
          " · ",
          value ? "On" : "Off"
        ]
      });
    case "number": {
      const props = {
        min: field.min,
        max: field.max,
        step: field.step ?? "any",
        value: typeof value === "number" ? value : "",
        onInput: (e) => {
          const input = e.currentTarget;
          set(input.value ? input.valueAsNumber : undefined);
        }
      };
      return u3("label", {
        children: [
          field.label,
          " ",
          field.slider ? u3(M, {
            children: [
              u3("output", {
                children: String(value ?? "")
              }),
              u3("input", {
                type: "range",
                ...props
              })
            ]
          }) : u3("input", {
            type: "number",
            required: field.required,
            ...props
          })
        ]
      });
    }
    case "text": {
      if (/(?:^id$|I(?:d|D)s?$|_ids?$|uuid$|UUID$)/.test(field.key) || /\b(?:UUIDs?|(?:entity|record|actor|character) IDs?)\b/i.test(field.label))
        return u3(EntityQueryPicker, {
          field: { ...field, kind: "entity_query", allowMultiple: /Ids$|_ids$/.test(field.key) },
          value,
          set
        });
      if (field.multiline)
        return u3("label", {
          children: [
            field.label,
            u3("textarea", {
              placeholder: field.placeholder,
              required: field.required,
              value: String(value ?? ""),
              onInput: (e) => set(e.currentTarget.value)
            })
          ]
        });
      return u3("label", {
        children: [
          field.label,
          u3("input", {
            placeholder: field.placeholder,
            value: String(value ?? ""),
            required: field.required,
            onInput: (e) => set(e.currentTarget.value)
          })
        ]
      });
    }
  }
}
function ready(fields, args) {
  return fields.every((f) => {
    const v = args[f.key];
    if (v === undefined)
      return !f.required;
    switch (f.kind) {
      case "currency":
      case "duration":
      case "percent_bps":
      case "amount":
      case "number": {
        if (f.kind === "amount" && typeof v === "object" && !Array.isArray(v) && "kind" in v && v.kind === "vague")
          return !!v.prose.trim() && isPlainViewText(v.prose);
        const n = f.kind === "amount" && typeof v === "object" && !Array.isArray(v) && "kind" in v && v.kind === "exact" && v.unit === f.unit ? v.value : v;
        if (f.kind === "percent_bps")
          return typeof n === "number" && Number.isSafeInteger(n) && n >= 0 && n <= 1e4 && n / 100 >= (f.minPct ?? 0) && n / 100 <= (f.maxPct ?? 100) && n >= (f.min ?? 0) && n <= (f.max ?? 1e4) && (f.stepPct == null || (n - Math.round((f.minPct ?? 0) * 100)) % Math.round(f.stepPct * 100) === 0);
        if (f.kind === "currency" && (typeof n !== "number" || !Number.isSafeInteger(n) || n / 10 ** (f.minorUnits ?? 2) < (f.minMajor ?? -Infinity) || n / 10 ** (f.minorUnits ?? 2) > (f.maxMajor ?? Infinity)))
          return false;
        return typeof n === "number" && Number.isFinite(n) && n >= (f.min ?? -Infinity) && n <= (f.max ?? Infinity);
      }
      case "enum":
        return typeof v === "string" && f.options.includes(v);
      case "entity_query":
        return f.allowMultiple ? Array.isArray(v) && !!v.length : typeof v === "string" && !!v;
      case "entity":
        return f.options.some((o) => o.id === v);
      case "date_story":
        return f.format === "clock_ms" ? typeof v === "number" && Number.isFinite(v) : typeof v === "string" && !!v.trim();
      case "toggle_pill":
        if (f.options)
          return f.options.some((o) => o.id === v);
      case "toggle":
        return typeof v === "boolean";
      case "text":
        return Array.isArray(v) ? !!v.length && /Ids$|_ids$/.test(f.key) : typeof v === "string" && (!f.required || !!v.trim());
    }
  });
}
function ActionDrawer({ node, description, primary = true }) {
  const { host, workspace } = useView();
  const token = (field) => field.autoBind ?? (node.audience === "pov_actor" && ["actorEntityId", "actorId", "entityId", "observerEntityId", "senderEntityId", "proposerEntityId"].includes(field.key) ? "$povEntityId" : undefined);
  const defaults = () => {
    const values = { ...node.defaults };
    for (const field of node.fields) {
      if (field.kind === "toggle_pill" && !field.options && values[field.key] === undefined)
        values[field.key] = false;
      const amount = values[field.key];
      if (field.kind === "currency" && amount && typeof amount === "object" && "currency" in amount)
        values[field.key] = amount.minorUnits;
      const t = token(field);
      if (t) {
        const id = t === "$povEntityId" ? host.povEntityId : t === "$selectedId" ? host.selectedId : t === "$activeOfficeId" ? host.actingAsOfficeId : host.activePlaceId;
        if (t === "$selectedId" && values[field.key] && values[field.key] !== t)
          continue;
        if (id)
          values[field.key] = id;
        else
          delete values[field.key];
      }
    }
    return values;
  };
  const [args, setArgs] = d2(node.defaults ?? {});
  const [open, setOpen] = d2(false);
  const [trial, setTrial] = d2();
  const change = useChange();
  const dry = node.inspection || workspace || node.previewMode === "dry_run";
  const accountId = args.sourceAccountId ?? args.accountId ?? args.payerAccountId ?? args.destAccountId ?? host.selectedId;
  const currentAccount = typeof accountId === "string" ? host.account?.(accountId) : undefined;
  const lookup = open && node.fields.some((f) => f.kind === "currency") && !currentAccount && typeof accountId === "string" && host.get && host.specId && host.blueprintId && accountId !== host.selectedId ? accountId : undefined;
  const [account, loaded] = d2();
  A(() => {
    if (!lookup)
      return;
    const controller = new AbortController;
    const params = new URLSearchParams({ blueprintId: host.blueprintId, currencyAccountId: lookup });
    readPage(host, "/viewspecs/" + encodeURIComponent(host.specId), params, controller.signal).then((data) => loaded({ ...data, id: lookup }), (e) => {
      if (!controller.signal.aborted)
        loaded({ id: lookup, error: explain(e) });
    });
    return () => controller.abort();
  }, [lookup, host.asOfStateSeq, host.specId, host.blueprintId]);
  const scale = currentAccount ?? (lookup && lookup === account?.id ? account : undefined);
  const submitted = { ...args };
  const fields = node.fields.map((f) => {
    if (f.kind !== "currency")
      return f;
    const code = args[f.currencyKey ?? "currency"];
    const prior = node.defaults?.[f.key];
    const denomination = prior && typeof prior === "object" && "currency" in prior ? prior.currency : undefined;
    const currency = scale?.currency ?? (typeof code === "string" ? code : denomination ?? f.currency ?? f.defaultCurrency ?? f.unit);
    const minorUnits = scale?.minorUnits ?? (typeof args.minorUnits === "number" ? args.minorUnits : f.minorUnits ?? 2);
    const minor = args[f.key];
    if (node.amountObjects?.includes(f.key) && typeof minor === "number" && currency)
      submitted[f.key] = { minorUnits: minor, currency };
    return { ...f, currency, minorUnits };
  });
  const missingGrant = node.requiredAuthorityGrant && host.actingAsOfficeId && !host.grants?.includes(node.requiredAuthorityGrant);
  const missingContext = fields.find((f) => token(f) && f.required && !args[f.key]);
  const valid = !missingContext && (!lookup || !!scale?.currency) && !missingGrant && ready(fields, args) && fields.every((f) => f.kind !== "currency" || args[f.key] === undefined || !node.amountObjects?.includes(f.key) || !!f.currency);
  const key = JSON.stringify([host.worldId, host.branchId, host.realityId, host.povEntityId, host.actingAsOfficeId, host.asOfStateSeq, node.verb, node.defaults, submitted, valid]);
  const current = trial?.inputs === args && trial.key === key ? trial : undefined;
  A(() => {
    if (change.reason) {
      setOpen(false);
      setTrial(undefined);
      return;
    }
    if (!open || !dry || !valid || change.receipt)
      return;
    const controller = new AbortController;
    const { signal } = controller;
    const timer = window.setTimeout(() => {
      host.preview(node, submitted, signal).then((summary) => {
        if (!signal.aborted)
          setTrial({ inputs: args, summary, key });
      }).catch((e) => {
        if (!signal.aborted)
          setTrial({ inputs: args, error: explain(e), key });
      });
    }, 150);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [open, host, args, node, key, dry, valid, change.receipt, change.reason]);
  const disabled = !!change.reason || change.busy || !valid || dry && !current?.summary;
  return u3("div", {
    class: "action",
    children: [
      u3("button", {
        class: primary ? "primary" : undefined,
        disabled: !!change.reason || change.busy,
        title: change.reason,
        onClick: () => {
          change.begin();
          setArgs(defaults());
          setTrial(undefined);
          setOpen(true);
        },
        children: node.triggerLabel
      }),
      open && !change.reason && u3(Dialog, {
        drawer: true,
        title: node.title,
        busy: change.busy,
        close: () => setOpen(false),
        children: change.receipt ? u3("div", {
          class: "fields",
          children: [
            change.result,
            u3("button", {
              onClick: () => setOpen(false),
              children: "Done"
            })
          ]
        }) : u3("form", {
          onSubmit: (e) => {
            e.preventDefault();
            if (node.inspection) {
              setOpen(false);
              return;
            }
            if (!disabled)
              change.run(node, submitted).then((ok) => {
                if (ok && host.showReceipt)
                  setOpen(false);
              });
          },
          children: [
            (description ?? node.description) && u3("p", {
              children: description ?? node.description
            }),
            lookup && !scale?.currency && u3("p", {
              role: "status",
              children: account?.id === lookup ? account.error : "Reading the account currency…"
            }),
            missingContext && u3("p", {
              role: "alert",
              children: token(missingContext) === "$activeOfficeId" ? "Choose an office first." : token(missingContext) === "$selectedId" ? "Select an entry first." : token(missingContext) === "$activePlaceId" ? "Choose a location first." : "Choose a viewpoint character first."
            }),
            missingGrant && u3("p", {
              role: "alert",
              children: "This office doesn’t have permission for this action."
            }),
            u3("fieldset", {
              class: "fields",
              disabled: change.busy,
              children: fields.filter((field) => !token(field)).map((field) => u3("div", {
                children: [
                  field.helpText && u3("small", {
                    children: field.helpText
                  }),
                  !(field.kind === "currency" && lookup && !scale?.currency) && u3(InputField, {
                    field,
                    value: args[field.key],
                    set: (v) => {
                      const next = { ...args };
                      if (v === undefined)
                        delete next[field.key];
                      else
                        next[field.key] = v;
                      if (["accountId", "sourceAccountId", "currency", "minorUnits"].includes(field.key)) {
                        for (const f of fields)
                          if (f.kind === "currency")
                            delete next[f.key];
                      }
                      setArgs(next);
                    }
                  }, field.key + (field.kind === "currency" ? String(field.minorUnits) + field.currency + accountId : ""))
                ]
              }, field.key))
            }),
            u3("footer", {
              children: [
                dry && u3("div", {
                  role: "status",
                  children: [
                    u3("strong", {
                      children: node.inspection ? "Result" : "Preview"
                    }),
                    u3("p", {
                      children: !valid ? "Check the required details to preview." : !current ? "Calculating…" : current.summary ?? current.error ?? "The preview failed. Check the values and try again."
                    })
                  ]
                }),
                change.result,
                u3("div", {
                  class: "row",
                  children: [
                    dry && u3("button", {
                      type: "button",
                      disabled: !valid || change.busy,
                      onClick: () => setArgs({ ...args }),
                      children: "Preview"
                    }),
                    u3("button", {
                      class: "primary",
                      type: "submit",
                      disabled,
                      children: node.inspection ? "Done" : change.busy ? "Saving…" : node.submitLabel
                    })
                  ]
                })
              ]
            })
          ]
        })
      }),
      !open && change.result
    ]
  });
}
function ComparisonSplit({ node }) {
  const { mobile, render } = useView();
  const [tab, setTab] = d2(0);
  const labels = [node.leftLabel, node.rightLabel, "Differences"];
  const panels = T2([]);
  return u3("section", {
    class: "stack",
    children: [
      mobile && u3("div", {
        class: "segments row",
        children: labels.map((name, i) => u3("button", {
          "aria-pressed": i === tab,
          onClick: () => setTab(i),
          children: name
        }))
      }),
      (!mobile || tab === 2) && node.deltaSummary && u3("p", {
        class: "delta",
        children: node.deltaSummary
      }),
      u3("div", {
        class: "split",
        children: [node.left, node.right].map((side, i) => {
          if (mobile && tab !== 2 && tab !== i)
            return null;
          const nodes = mobile && tab === 2 ? side.filter((n, k) => JSON.stringify(n) !== JSON.stringify((i ? node.left : node.right)[k])) : side;
          return u3("section", {
            class: "stack",
            ref: (el) => {
              panels.current[i] = el;
            },
            onScroll: (e) => {
              const target = panels.current[1 - i], here = e.currentTarget;
              if (mobile || !target)
                return;
              const top = here.scrollTop / Math.max(1, here.scrollHeight - here.clientHeight) * (target.scrollHeight - target.clientHeight);
              if (Math.abs(top - target.scrollTop) > 1)
                target.scrollTop = top;
            },
            children: [
              u3("h4", {
                children: labels[i]
              }),
              nodes.length ? render(nodes) : "No differences."
            ]
          }, i);
        })
      })
    ]
  });
}
var wallTime = new Intl.DateTimeFormat("en-US", { month: "2-digit", day: "2-digit", year: "numeric", hour: "numeric", minute: "2-digit" });
function TimelineList({ node }) {
  const { render, host, composition } = useView();
  const [filter, setFilter] = d2("");
  const { pagination } = node;
  const items = node.items.filter((i) => !filter || i.badges?.some((b) => b.label === filter));
  return u3("section", {
    class: "stack",
    children: [
      node.filters && u3("div", {
        class: "row",
        children: ["", ...node.filters].map((f) => u3("button", {
          "aria-pressed": f === filter,
          onClick: () => setFilter(f),
          children: f || "All"
        }))
      }),
      items.length ? u3("ol", {
        class: "spine",
        children: items.map((i) => u3("li", {
          children: [
            u3("small", {
              children: [
                i.storyDate,
                " ",
                i.wallTime !== undefined && u3("time", {
                  children: wallTime.format(i.wallTime)
                })
              ]
            }),
            u3("h4", {
              children: i.title
            }),
            i.body && u3("p", {
              children: i.body
            }),
            i.badges?.length ? render([{ type: "BadgeStrip", badges: i.badges }]) : null,
            i.actions && render(i.actions),
            i.sourceReceiptRef && u3("button", {
              class: "ghost",
              onClick: () => host.openReceipt(i.sourceReceiptRef),
              children: "View receipt ↗"
            })
          ]
        }, i.id))
      }) : render([node.emptyNotice]),
      pagination && u3("nav", {
        class: "row",
        "aria-label": "Timeline pages",
        children: [
          composition?.previous ? u3("button", {
            onClick: composition.previous,
            children: "Previous"
          }) : pagination.previous && u3("button", {
            onClick: () => host.page(pagination.previous, host.asOfStateSeq),
            children: "Previous"
          }),
          u3("span", {
            children: [
              pagination.total ?? node.items.length,
              " entries"
            ]
          }),
          pagination.next && u3("button", {
            onClick: () => host.page(pagination.next, host.asOfStateSeq),
            children: "Next"
          })
        ]
      })
    ]
  });
}

// src/studio/components/core-primitives.tsx
var number2 = new Intl.NumberFormat("en-US", { maximumFractionDigits: 20 });
function displayText(value) {
  if (typeof value !== "object")
    return String(value);
  return value.kind === "vague" ? value.prose : `${number2.format(value.value)} ${value.unit}`;
}
function Value({ value, format }) {
  if (typeof value === "object" && value.kind === "vague") {
    return u3(M, {
      children: [
        value.prose,
        " ",
        u3("span", {
          class: "pill",
          "data-tone": "warn",
          title: value.approxBand ?? value.band,
          children: "~est"
        })
      ]
    });
  }
  return u3(M, {
    children: typeof value === "number" && format === "number" ? number2.format(value) : displayText(value)
  });
}
function Badge({ badge }) {
  const [open, setOpen] = d2(false);
  const name = u3(M, {
    children: [
      badge.icon && u3("span", {
        "aria-hidden": "true",
        children: [
          badge.icon,
          " "
        ]
      }),
      badge.label
    ]
  });
  return badge.tooltip ? u3("span", {
    class: "hint",
    children: [
      u3("button", {
        type: "button",
        class: "pill",
        "data-tone": badge.tone,
        "aria-expanded": open,
        onClick: () => setOpen(!open),
        onKeyDown: (e) => {
          if (e.key === "Escape")
            setOpen(false);
        },
        children: [
          name,
          " ⓘ"
        ]
      }),
      open && u3("span", {
        class: "hint-text",
        children: badge.tooltip
      })
    ]
  }) : u3("span", {
    class: "pill",
    "data-tone": badge.tone,
    children: name
  });
}
function BadgeStrip({ node }) {
  return u3("div", {
    class: "row badges",
    children: node.badges.map((badge) => u3(Badge, {
      badge
    }))
  });
}
function MetricRow({ node }) {
  const { mobile } = useView();
  const [all, setAll] = d2(false);
  const limited = mobile && node.items.length > 3;
  const items = limited ? [...node.items].sort((a, b) => Number(!!b.mobilePriority) - Number(!!a.mobilePriority)).slice(all ? 3 : 0, all ? 4 : 3) : node.items;
  return u3("div", {
    children: [
      u3("dl", {
        class: "metrics",
        children: items.map((i) => u3("div", {
          children: [
            u3("dt", {
              children: i.label
            }),
            u3("dd", {
              "data-tone": i.tone,
              children: [
                u3(Value, {
                  value: i.value
                }),
                " ",
                i.unit && u3("small", {
                  children: i.unit
                }),
                i.delta !== undefined && u3("small", {
                  children: [
                    " · ",
                    u3(Value, {
                      value: i.delta
                    })
                  ]
                })
              ]
            })
          ]
        }))
      }),
      limited && u3("button", {
        class: "ghost",
        "aria-expanded": all,
        onClick: () => setAll(!all),
        children: all ? "Main figures" : "More figures"
      })
    ]
  });
}
function ProgressBar({ node }) {
  const percent = (value) => Math.max(0, Math.min(100, value / node.max * 100)) + "%";
  const caption = node.vagueText ?? `${node.current} / ${node.max} ${node.unit ?? ""}`;
  return u3("div", {
    class: "progress",
    children: [
      u3("div", {
        class: "row",
        children: [
          u3("strong", {
            children: node.label
          }),
          u3("span", {
            children: caption
          })
        ]
      }),
      u3("div", {
        class: "track",
        role: "progressbar",
        "aria-label": node.label,
        "aria-valuemin": 0,
        "aria-valuemax": node.max,
        "aria-valuenow": Math.max(0, Math.min(node.current, node.max)),
        "aria-valuetext": caption,
        children: [
          u3("div", {
            style: { width: percent(node.current) }
          }),
          node.thresholds?.map((t) => u3("i", {
            "data-tone": t.tone,
            title: String(t.at),
            style: { left: percent(t.at) }
          }))
        ]
      })
    ]
  });
}
function EntityLink({ node }) {
  const { host } = useView();
  return u3("button", {
    class: "ghost entity",
    onClick: () => host.openEntity(node.entityId),
    children: [
      node.aliasUsed ?? node.label,
      " ",
      node.kindBadge && u3("span", {
        class: "pill",
        children: node.kindBadge
      }),
      " ↗"
    ]
  });
}
function KeyValueList({ node }) {
  const { host } = useView();
  return u3("dl", {
    class: node.dense ? "facts dense" : "facts",
    children: node.entries.map((e) => u3("div", {
      class: displayText(e.value).length > 28 ? "long" : "",
      children: [
        u3("dt", {
          children: e.label
        }),
        u3("dd", {
          "data-tone": e.tone,
          children: [
            e.entityRef ? u3("button", {
              class: "ghost",
              onClick: () => host.openEntity(e.entityRef),
              children: [
                u3(Value, {
                  value: e.value
                }),
                " ↗"
              ]
            }) : u3(Value, {
              value: e.value
            }),
            e.note && u3("small", {
              children: e.note
            })
          ]
        })
      ]
    }))
  });
}
function Callout({ node }) {
  const { render } = useView();
  return u3("aside", {
    class: "callout",
    "data-tone": node.tone,
    children: [
      u3("h4", {
        children: node.title
      }),
      u3("p", {
        children: node.body
      }),
      node.actions && u3("div", {
        class: "row",
        children: render(node.actions)
      })
    ]
  });
}
function Accordion({ node }) {
  const { render } = useView();
  const [open, setOpen] = d2(node.defaultOpen ?? false);
  return u3("details", {
    open,
    onToggle: (e) => setOpen(e.currentTarget.open),
    children: [
      u3("summary", {
        children: node.summary
      }),
      u3("div", {
        class: "stack",
        children: [
          node.badge && u3(Badge, {
            badge: node.badge
          }),
          open && render(node.children)
        ]
      })
    ]
  });
}
function EmptyNotice({ node }) {
  const { render } = useView();
  return u3("div", {
    class: "empty stack",
    children: [
      u3("h4", {
        children: node.title
      }),
      u3("p", {
        children: node.body
      }),
      node.primaryAction && render([node.primaryAction])
    ]
  });
}
function Diff({ diff }) {
  return u3("div", {
    class: "diff",
    children: [
      u3("span", {
        children: [
          u3("small", {
            children: "Before"
          }),
          u3(Value, {
            value: diff.before
          })
        ]
      }),
      u3("span", {
        "aria-hidden": "true",
        children: "→"
      }),
      u3("span", {
        children: [
          u3("small", {
            children: "After"
          }),
          u3(Value, {
            value: diff.after
          })
        ]
      })
    ]
  });
}
function compare(a, b) {
  const x = typeof a === "object" && a.kind === "exact" ? a.value : a;
  const y = typeof b === "object" && b.kind === "exact" ? b.value : b;
  return typeof x === "number" && typeof y === "number" ? x - y : displayText(a ?? "").localeCompare(displayText(b ?? ""), "en", { numeric: true });
}
function outline(rows, sort, direction, collapsed) {
  const groups = new Map;
  for (const row of rows) {
    const group = groups.get(row.parentId) ?? [];
    group.push(row);
    groups.set(row.parentId, group);
  }
  const flat = [];
  function add(id, depth = 0) {
    const siblings = groups.get(id);
    if (!siblings)
      return;
    if (sort)
      siblings.sort((a, b) => direction * compare(a.cells[sort], b.cells[sort]));
    for (const row of siblings) {
      flat.push({ row, depth, branch: groups.has(row.id) });
      if (!collapsed.has(row.id))
        add(row.id, depth + 1);
    }
  }
  add();
  return flat;
}
function useWindow(rows, mobile) {
  const ref = T2(null);
  const [top, setTop] = d2(0);
  const [height, setHeight] = d2(600);
  const sizes = b2(() => new Map, [mobile]);
  const [revision, resize] = d2(0);
  const offsets = b2(() => {
    const prefix = [0];
    for (const { row } of rows)
      prefix.push(prefix.at(-1) + (sizes.get(row.id) ?? (mobile ? 112 : 88)));
    return prefix;
  }, [rows, sizes, mobile, revision]);
  function index(y) {
    let lo = 0, hi = rows.length;
    while (lo < hi) {
      const mid = lo + hi >>> 1;
      if (offsets[mid + 1] <= y)
        lo = mid + 1;
      else
        hi = mid;
    }
    return lo;
  }
  const start = Math.max(0, index(top) - 3), end = Math.min(rows.length, index(top + height) + 4);
  F2(() => {
    const container = ref.current;
    if (!container)
      return;
    const observer = new ResizeObserver((entries) => {
      let changed = false;
      for (const entry of entries) {
        const el = entry.target;
        if (el === container) {
          setHeight(el.clientHeight);
          continue;
        }
        const id = el.dataset.entry, size = el.getBoundingClientRect().height;
        if (size && sizes.get(id) !== size) {
          sizes.set(id, size);
          changed = true;
        }
      }
      if (changed)
        resize((r) => r + 1);
    });
    observer.observe(container);
    for (const el of container.querySelectorAll("[data-entry]"))
      observer.observe(el);
    return () => observer.disconnect();
  }, [rows, start, end, sizes]);
  return { ref, start, end, before: offsets[start], after: offsets.at(-1) - offsets[end], setTop };
}
function SelectedDetails({ id }) {
  const { composition, render, readOnly } = useView();
  const [nodes, show] = d2(), [failed, fail] = d2(false), [attempt, retry] = d2(0);
  A(() => {
    if (!composition?.detail)
      return;
    const controller = new AbortController;
    fail(false);
    composition.detail(id, controller.signal).then((spec) => {
      const result = validateViewSpec(spec, { readOnly });
      if (result.ok)
        show(result.value.nodes);
      else
        fail(true);
    }).catch(() => {
      if (!controller.signal.aborted)
        fail(true);
    });
    return () => controller.abort();
  }, [id, attempt]);
  if (!composition?.detail)
    return null;
  if (failed)
    return u3("div", {
      role: "alert",
      children: [
        "Details couldn’t load. ",
        u3("button", {
          onClick: () => retry(attempt + 1),
          children: "Retry"
        })
      ]
    });
  return nodes ? u3(M, {
    children: render(nodes)
  }) : u3("p", {
    role: "status",
    children: "Loading details…"
  });
}
function LedgerTable({ node }) {
  const { render, mobile, host, composition } = useView();
  const [detail, inspect] = d2("");
  const [term, search] = d2(""), [column, choose] = d2(""), [value, filter] = d2("");
  const { columns, primaryColumn, secondaryColumn, pagination } = node;
  const remote = composition?.search;
  const key = column === "status" ? "statusKey" : column;
  const indexed = !!remote && ["statusKey", "sortText", "tags", "uniqueKey"].includes(key);
  const selection = indexed && value ? key + "=" + value : "";
  const last = T2("");
  A(() => {
    if (!remote)
      return;
    const signature = term + "|" + selection;
    if (signature === (last.current || "|"))
      return;
    const timer = setTimeout(() => {
      last.current = signature;
      remote({ q: term.trim(), filters: indexed && value ? { [key]: value } : {} });
    }, 240);
    return () => clearTimeout(timer);
  }, [term, selection]);
  const filtered = b2(() => {
    const matches = (s, q) => displayText(s ?? "").toLowerCase().includes(q.trim().toLowerCase());
    if ((remote || !term) && (!column || !value || indexed))
      return node.rows;
    return node.rows.filter((r) => (remote || !term || Object.values(r.cells).some((v) => matches(v, term))) && (!column || !value || indexed || matches(r.cells[column], value))).map((r) => ({ ...r, parentId: undefined }));
  }, [term, node.rows, value, column, indexed, !!remote]);
  const [sort, setSort] = d2("");
  const [direction, setDirection] = d2(1);
  const [collapsed, setCollapsed] = d2(new Set);
  const rows = b2(() => outline(filtered, sort, direction, collapsed), [filtered, sort, direction, collapsed]);
  const w = useWindow(rows, mobile);
  F2(() => {
    w.ref.current?.scrollTo(0, 0);
    w.setTop(0);
  }, [filtered]);
  const joined = composition?.columns ?? [];
  const extensions = composition?.actions ?? [];
  const selected = node.rows.find((r) => r.id === detail);
  const status = columns.find((c) => /^(status|statusLabel|statusKey)$/.test(c.key));
  const amount = columns.find((c) => c.format === "amount" || /^(balance|amount|price|value)(Label|Minor)?$/.test(c.key));
  const paged = !!(remote || pagination?.previous || pagination?.next || composition?.previous);
  const diff = node.rows.some((r) => r.diff);
  const count = pagination?.total ?? node.rows.length;
  const actionable = !!extensions.length || node.rows.some((r) => r.actions?.length);
  function badges(row, full = false) {
    const base = row.badge ?? ((mobile || full) && status && row.cells[status.key] ? { label: displayText(row.cells[status.key]) } : undefined);
    const candidates = (composition?.badges ?? []).flatMap((p) => {
      const label = p.value(row.id);
      return label ? [{ label, tooltip: p.label, tone: p.tone(row.id) }] : [];
    });
    const severity = { neg: 3, warn: 2, info: 1, pos: 0 };
    candidates.sort((a, b) => severity[b.tone ?? "pos"] - severity[a.tone ?? "pos"]);
    const seen = new Set(base ? [base.label.trim().toLowerCase()] : []);
    const extra = candidates.filter((b) => {
      const key = b.label.trim().toLowerCase();
      if (seen.has(key))
        return false;
      seen.add(key);
      return true;
    });
    const visible = full ? extra : extra.slice(0, mobile ? 1 : 2);
    if (!base && !visible.length)
      return null;
    return u3("div", {
      class: "row badges",
      children: [
        base && u3(Badge, {
          badge: base
        }),
        visible.map((b) => u3(Badge, {
          badge: b
        })),
        !full && !mobile && extra.length > 2 && u3("details", {
          children: [
            u3("summary", {
              children: [
                "+",
                extra.length - 2
              ]
            }),
            extra.slice(2).map((b) => u3(Badge, {
              badge: b
            }))
          ]
        })
      ]
    });
  }
  const visible = rows.slice(w.start, w.end);
  function sortBy(key) {
    setSort(key);
    setDirection(sort === key ? -direction : 1);
    w.ref.current?.scrollTo(0, 0);
  }
  function heading({ row, branch, depth }) {
    const folded = collapsed.has(row.id);
    return u3("div", {
      style: { paddingInlineStart: Math.min(depth, 4) * 8 + "px" },
      children: [
        branch && u3("button", {
          class: "tree",
          "aria-label": `${folded ? "Expand" : "Collapse"} ${displayText(row.cells[primaryColumn])}`,
          "aria-expanded": !folded,
          onClick: () => {
            const next = new Set(collapsed);
            if (folded)
              next.delete(row.id);
            else
              next.add(row.id);
            setCollapsed(next);
          },
          children: folded ? "▸" : "▾"
        }),
        u3("button", {
          class: "ghost entry-title",
          onClick: () => inspect(row.id),
          children: u3("strong", {
            children: u3(Value, {
              value: row.cells[primaryColumn]
            })
          })
        }),
        !mobile && badges(row)
      ]
    });
  }
  function actions(row, all = false) {
    const base = row.actions ?? [];
    const choices = [...base.map((a) => render([a])), ...extensions.map((p) => u3("button", {
      onClick: () => composition?.select(p, row.id),
      children: p.label
    }))];
    if (!choices.length)
      return null;
    return u3("div", {
      class: "row",
      children: all ? choices : u3(M, {
        children: [
          choices[0],
          choices.length > 1 && u3("button", {
            "aria-label": "More actions",
            onClick: () => inspect(row.id),
            children: "⋯"
          })
        ]
      })
    });
  }
  function fields(row, list) {
    return u3("dl", {
      class: "facts dense",
      children: list.map((c) => u3("div", {
        children: [
          u3("dt", {
            children: c.label
          }),
          u3("dd", {
            children: u3(Value, {
              value: row.cells[c.key] ?? "—",
              format: c.format
            })
          })
        ]
      }))
    });
  }
  const span = columns.length + Math.min(2, joined.length) + Number(diff) + Number(actionable);
  const gap = (height) => u3("tr", {
    "aria-hidden": "true",
    children: u3("td", {
      style: { height: height + "px", padding: 0, border: 0 },
      colSpan: span
    })
  });
  return u3("section", {
    class: "ledger stack",
    children: [
      u3("div", {
        class: "row ledger-filters",
        children: [
          u3("input", {
            type: "search",
            "aria-label": "Search entries",
            placeholder: !remote && paged ? "Search this page" : "Search entries",
            value: term,
            onInput: (e) => search(e.currentTarget.value)
          }),
          u3("select", {
            "aria-label": "Filter by column",
            value: column,
            onChange: (e) => {
              choose(e.currentTarget.value);
              filter("");
            },
            children: [
              u3("option", {
                value: "",
                children: "All columns"
              }),
              columns.map((c) => u3("option", {
                value: c.key,
                children: c.label
              }))
            ]
          }),
          column && u3("input", {
            type: "search",
            "aria-label": "Column filter",
            value,
            placeholder: paged && !indexed ? "Filter this page" : "Filter by value",
            onInput: (e) => filter(e.currentTarget.value)
          })
        ]
      }),
      u3("div", {
        class: "row",
        children: [
          u3("strong", {
            children: [
              count,
              " ",
              count === 1 ? "entry" : "entries"
            ]
          }),
          node.batchActions && render(node.batchActions),
          composition?.previous ? u3("button", {
            onClick: composition.previous,
            children: "Previous"
          }) : pagination?.previous && u3("button", {
            onClick: () => host.page(pagination.previous, host.asOfStateSeq),
            children: "Previous"
          }),
          pagination?.next && u3("button", {
            onClick: () => host.page(pagination.next, host.asOfStateSeq),
            children: "Next"
          }),
          mobile && !paged && u3("select", {
            "aria-label": "Sort entries",
            value: sort,
            onChange: (e) => sortBy(e.currentTarget.value),
            children: [
              u3("option", {
                value: "",
                children: "Ledger order"
              }),
              columns.map((c) => u3("option", {
                value: c.key,
                children: c.label
              }))
            ]
          })
        ]
      }),
      selected && u3(Dialog, {
        drawer: true,
        title: displayText(selected.cells[primaryColumn]),
        close: () => inspect(""),
        children: u3("div", {
          class: "stack fields",
          children: [
            badges(selected, true),
            fields(selected, columns),
            selected.diff && u3(Diff, {
              diff: selected.diff
            }),
            [...joined, ...composition?.sections ?? []].map((p) => u3("div", {
              class: "row",
              children: [
                u3("strong", {
                  children: p.label
                }),
                p.value(selected.id) || "—",
                p.specId && u3("button", {
                  onClick: () => composition?.select(p, selected.id),
                  children: [
                    "Open ",
                    p.label
                  ]
                })
              ]
            })),
            u3(SelectedDetails, {
              id: selected.id
            }, selected.id),
            actions(selected, true)
          ]
        })
      }),
      !rows.length ? term || value ? u3("p", {
        children: "No matches. Try a different search."
      }) : render([node.emptyNotice]) : u3("div", {
        class: "ledger-window",
        tabIndex: 0,
        role: "region",
        "aria-label": "Ledger entries",
        ref: w.ref,
        onScroll: (e) => w.setTop(e.currentTarget.scrollTop),
        children: mobile ? u3(M, {
          children: [
            u3("div", {
              style: { height: w.before + "px" }
            }),
            visible.map((item) => {
              const { row } = item;
              const balance = amount ? row.cells[amount.key] : row.diff?.after;
              const subtitle = row.cells[secondaryColumn];
              const caption = joined.find((p) => p.value(row.id))?.value(row.id) ?? row.cells.custodian ?? row.cells.owner;
              return u3("article", {
                "data-entry": row.id,
                class: "ledger-card",
                onClick: (e) => {
                  if (!e.target.closest("button,summary"))
                    inspect(row.id);
                },
                children: [
                  u3("div", {
                    class: "card-line",
                    children: [
                      heading(item),
                      balance != null && u3("strong", {
                        children: u3(Value, {
                          value: balance
                        })
                      })
                    ]
                  }),
                  u3("div", {
                    class: "card-line",
                    children: [
                      u3("span", {
                        children: amount?.key !== secondaryColumn && u3(Value, {
                          value: subtitle
                        })
                      }),
                      caption && u3("small", {
                        children: u3(Value, {
                          value: caption
                        })
                      })
                    ]
                  }),
                  badges(row),
                  !!row.actions?.length && actions(row)
                ]
              }, row.id);
            }),
            u3("div", {
              style: { height: w.after + "px" }
            })
          ]
        }) : u3("table", {
          "aria-rowcount": rows.length + 1,
          children: [
            u3("thead", {
              children: u3("tr", {
                children: [
                  columns.map((c) => u3("th", {
                    "aria-sort": sort === c.key ? direction === 1 ? "ascending" : "descending" : "none",
                    children: paged ? c.label : u3("button", {
                      onClick: () => sortBy(c.key),
                      children: [
                        c.label,
                        " ",
                        sort === c.key ? direction === 1 ? "↑" : "↓" : "↕"
                      ]
                    })
                  })),
                  joined.slice(0, 2).map((c) => u3("th", {
                    children: c.label
                  })),
                  diff && u3("th", {
                    children: "Reconciliation"
                  }),
                  actionable && u3("th", {
                    children: "Review"
                  })
                ]
              })
            }),
            u3("tbody", {
              children: [
                gap(w.before),
                visible.map((item, i) => u3("tr", {
                  "data-entry": item.row.id,
                  "aria-rowindex": w.start + i + 2,
                  children: [
                    columns.map((c) => u3("td", {
                      style: { textAlign: c.align },
                      children: c.key === primaryColumn ? heading(item) : u3(Value, {
                        value: item.row.cells[c.key] ?? "—",
                        format: c.format
                      })
                    })),
                    joined.slice(0, 2).map((c) => u3("td", {
                      children: c.value(item.row.id) || "—"
                    })),
                    diff && u3("td", {
                      children: item.row.diff && u3(Diff, {
                        diff: item.row.diff
                      })
                    }),
                    actionable && u3("td", {
                      children: actions(item.row)
                    })
                  ]
                }, item.row.id)),
                gap(w.after)
              ]
            })
          ]
        })
      })
    ]
  });
}
function Pager({ pagination }) {
  const { host, composition } = useView();
  if (!pagination)
    return null;
  return u3("nav", {
    class: "row",
    "aria-label": "Pages",
    children: [
      composition?.previous ? u3("button", {
        onClick: composition.previous,
        children: "Previous"
      }) : pagination.previous && u3("button", {
        onClick: () => host.page(pagination.previous, host.asOfStateSeq),
        children: "Previous"
      }),
      pagination.total != null && u3("span", {
        children: [
          pagination.total,
          " entries"
        ]
      }),
      pagination.next && u3("button", {
        onClick: () => host.page(pagination.next, host.asOfStateSeq),
        children: "Next"
      })
    ]
  });
}
function MatrixGrid({ node }) {
  const { render, mobile } = useView();
  const [term, search] = d2(""), [selected, select] = d2("");
  const cells = b2(() => new Map(node.cells.map((cell) => [JSON.stringify([cell.rowId, cell.columnId]), cell])), [node]);
  const rows = node.rows.filter((r) => r.label.toLowerCase().includes(term.trim().toLowerCase()));
  const active = rows.find((r) => r.id === selected) ?? rows[0];
  const cell = (row, column) => {
    const item = cells.get(JSON.stringify([row, column]));
    return item ? u3("div", {
      "data-tone": item.tone,
      children: [
        item.icon && u3("span", {
          "aria-hidden": "true",
          children: [
            item.icon,
            " "
          ]
        }),
        u3(Value, {
          value: item.value
        }),
        item.verbForm && render([item.verbForm])
      ]
    }) : "—";
  };
  if (!node.rows.length || !node.columns.length)
    return u3(M, {
      children: [
        node.emptyNotice ? render([node.emptyNotice]) : u3("p", {
          children: "No entries to compare."
        }),
        u3(Pager, {
          pagination: node.pagination
        })
      ]
    });
  return u3("section", {
    class: "stack ledger",
    children: [
      node.title && u3("h3", {
        children: node.title
      }),
      mobile ? u3(M, {
        children: [
          u3("label", {
            class: "stack",
            children: [
              "Find a row",
              u3("input", {
                type: "search",
                value: term,
                onInput: (e) => search(e.currentTarget.value)
              })
            ]
          }),
          !active ? u3("p", {
            children: "No matching rows."
          }) : u3(M, {
            children: [
              u3("label", {
                class: "stack",
                children: [
                  "Compare",
                  u3("select", {
                    value: active.id,
                    onChange: (e) => select(e.currentTarget.value),
                    children: rows.map((r) => u3("option", {
                      value: r.id,
                      children: r.label
                    }, r.id))
                  })
                ]
              }),
              u3("dl", {
                class: "stack",
                children: node.columns.map((c) => u3("div", {
                  class: "zone",
                  children: [
                    u3("dt", {
                      children: c.label
                    }),
                    u3("dd", {
                      children: cell(active.id, c.id)
                    })
                  ]
                }, c.id))
              })
            ]
          })
        ]
      }) : u3("div", {
        class: "ledger-window",
        children: u3("table", {
          style: { minWidth: (node.columns.length + 1) * 132 },
          children: [
            u3("thead", {
              children: u3("tr", {
                children: [
                  u3("th", {
                    scope: "col",
                    children: "Comparison"
                  }),
                  node.columns.map((c) => u3("th", {
                    scope: "col",
                    children: c.label
                  }))
                ]
              })
            }),
            u3("tbody", {
              children: node.rows.map((r) => u3("tr", {
                children: [
                  u3("th", {
                    scope: "row",
                    children: r.label
                  }),
                  node.columns.map((c) => u3("td", {
                    children: cell(r.id, c.id)
                  }))
                ]
              }, r.id))
            })
          ]
        })
      }),
      u3(Pager, {
        pagination: node.pagination
      })
    ]
  });
}
function BoardView({ node }) {
  const { render, mobile, readOnly, host } = useView();
  const [selected, select] = d2(""), [term, search] = d2(""), [id, inspect] = d2("");
  const [receipt, show] = d2(), [error, fail] = d2(""), [busy, wait] = d2(false);
  const origin = node.columns.find((c) => c.cards.some((card) => card.id === id));
  const detail = origin?.cards.find((c) => c.id === id);
  const movable = !readOnly && !!host.moveCard;
  const drag = T2("");
  async function move(cardId, to) {
    if (busy || !movable || !cardId || node.columns.find((c) => c.id === to)?.cards.some((c) => c.id === cardId))
      return;
    wait(true);
    fail("");
    try {
      const change = await host.moveCard(cardId, to);
      if (host.showReceipt)
        host.showReceipt(change);
      else
        show(change);
      inspect("");
      select(to);
    } catch {
      fail("Couldn’t move this card. Check the destination and try again.");
    } finally {
      wait(false);
    }
  }
  const active = node.columns.find((c) => c.id === selected) ?? node.columns[0];
  if (!active)
    return u3(M, {
      children: render([node.emptyNotice])
    });
  return u3("section", {
    class: "stack",
    children: [
      u3("input", {
        type: "search",
        "aria-label": "Filter cards",
        placeholder: "Find a card, cost or tag",
        value: term,
        onInput: (e) => search(e.currentTarget.value)
      }),
      error && !detail && u3("p", {
        role: "alert",
        children: error
      }),
      receipt && u3("div", {
        class: "receipt row",
        role: "status",
        children: [
          receipt.summary,
          u3("button", {
            disabled: busy,
            onClick: async () => {
              wait(true);
              fail("");
              try {
                await receipt.undo();
                show(undefined);
              } catch {
                fail("Couldn’t undo this move. Check for newer changes.");
              } finally {
                wait(false);
              }
            },
            children: "Undo"
          })
        ]
      }),
      !node.columns.some((c) => c.count) && render([node.emptyNotice]),
      mobile && u3("nav", {
        class: "segments row",
        "aria-label": "Stages",
        children: node.columns.map((c) => u3("button", {
          "aria-pressed": active === c,
          onClick: () => select(c.id),
          children: [
            c.label,
            " · ",
            c.count
          ]
        }))
      }),
      u3("div", {
        class: mobile ? "stack" : "plates board-lanes",
        children: (mobile ? [active] : node.columns).map((c) => {
          const cards = c.cards.filter((card) => [card.title, card.subtitle, card.body, ...(card.badges ?? []).map((b) => b.label)].join(" ").toLowerCase().includes(term.trim().toLowerCase()));
          return u3("section", {
            class: "stack",
            onDragOver: (e) => {
              if (drag.current)
                e.preventDefault();
            },
            onDrop: (e) => {
              if (drag.current) {
                e.preventDefault();
                move(drag.current, c.id);
                drag.current = "";
              }
            },
            children: [
              !mobile && u3("h4", {
                children: [
                  c.label,
                  " · ",
                  c.count
                ]
              }),
              c.actions && render(c.actions),
              cards.map((card) => u3("article", {
                class: "plate",
                draggable: movable && !mobile && !busy,
                onDragStart: (e) => {
                  drag.current = card.id;
                  e.dataTransfer?.setData("text/plain", card.title);
                },
                onDragEnd: () => drag.current = "",
                children: u3("div", {
                  class: "stack",
                  children: [
                    u3("h4", {
                      children: u3("button", {
                        class: "ghost",
                        onClick: () => inspect(card.id),
                        children: card.title
                      })
                    }),
                    card.subtitle && u3("small", {
                      children: card.subtitle
                    }),
                    card.badges?.length ? u3(BadgeStrip, {
                      node: { type: "BadgeStrip", badges: card.badges }
                    }) : null,
                    card.body && u3("p", {
                      children: card.body
                    }),
                    card.actions && render(card.actions)
                  ]
                })
              }, card.id)),
              !cards.length && u3("p", {
                children: term ? "No matching cards." : "No cards in this stage."
              }),
              u3(Pager, {
                pagination: c.pagination
              })
            ]
          }, c.id);
        })
      }),
      detail && u3(Dialog, {
        drawer: true,
        title: detail.title,
        busy,
        close: () => inspect(""),
        children: u3("div", {
          class: "stack fields",
          children: [
            u3("small", {
              children: [
                origin?.label,
                " · ",
                detail.subtitle
              ]
            }),
            detail.badges?.length ? u3(BadgeStrip, {
              node: { type: "BadgeStrip", badges: detail.badges }
            }) : null,
            detail.body && u3("p", {
              children: detail.body
            }),
            detail.actions && render(detail.actions),
            movable && node.columns.filter((c) => c !== origin).map((c) => u3("button", {
              disabled: busy,
              onClick: () => move(id, c.id),
              children: [
                "Move to ",
                c.label
              ]
            })),
            error && u3("p", {
              role: "alert",
              children: error
            })
          ]
        })
      })
    ]
  });
}

// src/studio/components/expressive-primitives.tsx
var between = (n, min, max) => Math.max(min, Math.min(max, n));
function polar(radius, degrees) {
  const radians = degrees * Math.PI / 180;
  return { x: radius * Math.cos(radians), y: radius * Math.sin(radians) };
}
function Canvas({ width, height, label, children, hold, clear, fullscreen = false, anchor }) {
  const { desktop } = useView();
  const interactive = desktop || fullscreen || !!anchor;
  const svg = T2(null);
  const [bounds, measure] = d2({ width: 0, height: 0 });
  F2(() => {
    if (!anchor)
      return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height)
        measure({ width, height });
    });
    observer.observe(svg.current);
    return () => observer.disconnect();
  }, [!!anchor]);
  const pad = anchor ? 24 : 0;
  const w = anchor ? Math.max(width, bounds.width || width) + 2 * pad : width;
  const h = anchor && bounds.width ? Math.min(height, w * bounds.height / bounds.width) : height;
  const initial = {
    x: (width - w) / 2,
    y: anchor ? between(anchor.y - h / 2, 0, height - h) : 0,
    zoom: 1
  };
  const [camera, set] = d2(initial);
  F2(() => set(initial), [width, height, w, h, anchor]);
  const pointers = T2(new Map);
  const moved = T2(false);
  const timer = T2(undefined);
  const maxZoom = Math.max(6, width / 260, height / 360);
  const cancel = () => clearTimeout(timer.current);
  A(() => {
    const interrupt = (e) => {
      if (!e.isPrimary)
        cancel();
    };
    window.addEventListener("pointerdown", interrupt, true);
    window.addEventListener("blur", cancel);
    return () => {
      cancel();
      window.removeEventListener("pointerdown", interrupt, true);
      window.removeEventListener("blur", cancel);
    };
  }, [hold, interactive]);
  const frame = (zoom, x = camera.x, y = camera.y) => {
    const k = between(zoom, 1, maxZoom);
    const remaining = width - w / k;
    return {
      x: remaining < -2 * pad ? remaining / 2 : between(x, -pad, remaining + pad),
      y: between(y, 0, height - h / k),
      zoom: k
    };
  };
  function zoom(factor) {
    const next = between(camera.zoom * factor, 1, maxZoom);
    const d = (1 / camera.zoom - 1 / next) / 2;
    set(frame(next, camera.x + w * d, camera.y + h * d));
  }
  function point(e) {
    return new DOMPoint(e.clientX, e.clientY).matrixTransform(e.currentTarget.getScreenCTM().inverse());
  }
  function down(e) {
    const target = e.target;
    cancel();
    moved.current = false;
    if (!interactive)
      return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size > 1)
      moved.current = true;
    else if (hold && !target.closest('[role="button"]')) {
      const destination = point(e);
      timer.current = setTimeout(() => {
        moved.current = true;
        hold(destination);
      }, 350);
    }
    target.setPointerCapture(e.pointerId);
  }
  function move(e) {
    const prev = pointers.current.get(e.pointerId);
    if (!prev)
      return;
    const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
    if (!moved.current && Math.hypot(dx, dy) < 4)
      return;
    cancel();
    moved.current = true;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const other = [...pointers.current].find(([id]) => id !== e.pointerId)?.[1];
    if (other)
      zoom(Math.hypot(e.clientX - other.x, e.clientY - other.y) / Math.max(1, Math.hypot(prev.x - other.x, prev.y - other.y)));
    else {
      const scale = e.currentTarget.getScreenCTM().a;
      set(frame(camera.zoom, camera.x - dx / scale, camera.y - dy / scale));
    }
  }
  function up(e) {
    pointers.current.delete(e.pointerId);
    cancel();
    if (!moved.current && !e.target.closest('[role="button"]'))
      clear?.();
  }
  return u3("div", {
    class: "canvas",
    children: [
      u3("svg", {
        ref: svg,
        class: anchor && "connections",
        role: "group",
        style: { touchAction: desktop || fullscreen ? "none" : "pan-y" },
        onKeyDown: (e) => {
          if (e.key === "+" || e.key === "-" || e.key === "=") {
            e.preventDefault();
            zoom(e.key === "-" ? 0.75 : 1.5);
            return;
          }
          if (!e.key.startsWith("Arrow"))
            return;
          const items = [...e.currentTarget.querySelectorAll('[role="button"]')];
          const index = items.indexOf(e.target);
          if (index < 0)
            return;
          e.preventDefault();
          const offset = ["ArrowDown", "ArrowRight"].includes(e.key) ? 1 : -1;
          const next = items[(index + offset + items.length) % items.length];
          items[index].tabIndex = -1;
          next.tabIndex = 0;
          next.focus({ preventScroll: true });
          const { e: x, f: y } = next.transform.baseVal.consolidate().matrix;
          set(frame(camera.zoom, x - w / (2 * camera.zoom), y - h / (2 * camera.zoom)));
        },
        "aria-label": label,
        viewBox: [camera.x, camera.y, w / camera.zoom, h / camera.zoom].join(" "),
        onPointerDown: down,
        onPointerMove: move,
        onPointerUp: up,
        onClickCapture: (e) => {
          if (e.detail && moved.current)
            e.stopPropagation();
        },
        onPointerCancel: (e) => {
          cancel();
          moved.current = true;
          pointers.current.delete(e.pointerId);
        },
        children
      }),
      u3("div", {
        class: "row zoom",
        children: [
          anchor && h / camera.zoom < height && u3("button", {
            "aria-label": "Pan up",
            disabled: camera.y <= 0,
            onClick: () => set(frame(camera.zoom, camera.x, camera.y - 0.72 * h / camera.zoom)),
            children: "↑"
          }),
          u3("button", {
            "aria-label": "Zoom out",
            disabled: camera.zoom === 1,
            onClick: () => zoom(0.75),
            children: "−"
          }),
          u3("button", {
            onClick: () => set(initial),
            children: anchor ? "Reset" : "Fit"
          }),
          u3("button", {
            "aria-label": "Zoom in",
            disabled: camera.zoom === maxZoom,
            onClick: () => zoom(1.5),
            children: "+"
          }),
          anchor && h / camera.zoom < height && u3("button", {
            "aria-label": "Pan down",
            disabled: camera.y >= height - h / camera.zoom,
            onClick: () => set(frame(camera.zoom, camera.x, camera.y + 0.72 * h / camera.zoom)),
            children: "↓"
          })
        ]
      })
    ]
  });
}
function activate(fn, first = true) {
  return {
    role: "button",
    tabIndex: first ? 0 : -1,
    onClick: fn,
    onFocus: (e) => {
      const target = e.currentTarget;
      for (const item of target.ownerSVGElement.querySelectorAll('[role="button"]'))
        item.tabIndex = item === target ? 0 : -1;
    },
    onKeyDown: (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fn();
      }
    }
  };
}
function Inspector({ title, close, children }) {
  const { desktop } = useView();
  return !desktop ? u3(Dialog, {
    drawer: true,
    title,
    close,
    children: u3("div", {
      class: "fields inspector-fields",
      children
    })
  }) : u3("aside", {
    class: "inspector stack",
    children: [
      u3("h3", {
        children: title
      }),
      children,
      u3("button", {
        onClick: close,
        children: "Close"
      })
    ]
  });
}
function rankGraph(node, levels) {
  const incoming = Map.groupBy(node.edges, (e) => e.to), outgoing = Map.groupBy(node.edges, (e) => e.from);
  const open = new Set(levels.keys()), left = [], right = [];
  const degree = new Map([...open].map((id) => [id, { in: incoming.get(id)?.length ?? 0, out: outgoing.get(id)?.length ?? 0 }]));
  while (open.size) {
    let pick = "", best = -Infinity, sink = false;
    for (const id of open) {
      const d = degree.get(id);
      if (!d.in || !d.out) {
        pick = id;
        sink = !!d.in;
        break;
      }
      if (d.out - d.in > best) {
        pick = id;
        best = d.out - d.in;
      }
    }
    open.delete(pick);
    (sink ? right : left).push(pick);
    for (const { to } of outgoing.get(pick) ?? [])
      degree.get(to).in--;
    for (const { from } of incoming.get(pick) ?? [])
      degree.get(from).out--;
  }
  const order = left.concat(right.reverse()), seen = new Set;
  const parents = new Map;
  for (const id of order) {
    const prior = [...(incoming.get(id) ?? []).map((e) => e.from), ...(outgoing.get(id) ?? []).map((e) => e.to)].filter((p) => seen.has(p));
    for (const p of prior)
      levels.set(id, Math.max(levels.get(id), levels.get(p) + 1));
    parents.set(id, prior);
    seen.add(id);
  }
  return parents;
}
function coordinates(node) {
  const force = node.layout === "force";
  const layered = !force && (node.layout === "sugiyama" || node.layout === "tiered" || node.nodes.length > 10);
  const index = new Map(node.nodes.map((n, i) => [n.id, i]));
  const levels = new Map(node.nodes.map((n) => [n.id, n.tier ?? 0]));
  const parents = layered ? rankGraph(node, levels) : new Map;
  const byLevel = Map.groupBy(node.nodes, (n) => levels.get(n.id));
  const tiers = [...byLevel.keys()].sort((a, b) => a - b);
  const across = Math.max(4, Math.ceil(Math.sqrt(node.nodes.length * 1.2)));
  const linked = new Set(node.edges.flatMap((e) => [e.from, e.to]));
  const loose = layered ? node.nodes.filter((n) => !linked.has(n.id)) : [];
  const ranks = layered ? tiers.map((t) => byLevel.get(t).filter((n) => linked.has(n.id))).filter((group) => group.length) : tiers.map((t) => byLevel.get(t));
  const widest = Math.max(Math.min(across, loose.length), ...ranks.map((n) => n.length));
  const width = layered ? Math.max(400, widest * 180 + 160) : force ? across * 165 : 560;
  const height = layered ? Math.max(260, (ranks.length + Math.ceil(loose.length / across)) * 140) : force ? Math.max(3, Math.ceil(node.nodes.length / across) + 1) * 120 : 320;
  const points = new Map;
  ranks.forEach((group, j) => {
    if (layered) {
      const center = (id) => {
        const edges = parents.get(id) ?? [];
        return edges.reduce((n, e) => n + (points.get(e)?.x ?? 0), 0) / Math.max(1, edges.length);
      };
      group.sort((a, b) => center(a.id) - center(b.id));
    }
    group.forEach((n, i) => {
      const offset = polar(115 * j / Math.max(1, tiers.length - 1), i * 360 / group.length - 90);
      const web = polar(115, index.get(n.id) * 360 / node.nodes.length - 90);
      const spiral = polar(Math.sqrt((points.size + 0.5) / node.nodes.length) * 0.41, 137.508 * points.size);
      const pos = force ? { x: width * (0.5 + spiral.x), y: height * (0.5 + spiral.y) } : layered ? { x: width / 2 + (i - (group.length - 1) / 2) * 180, y: (j + 0.5) * 140 } : node.layout === "web" || j === 0 && group.length > 1 ? { x: 280 + 1.7 * web.x, y: 155 + web.y } : { x: 280 + 1.7 * offset.x, y: 155 + offset.y };
      points.set(n.id, pos);
    });
  });
  loose.forEach((n, i) => {
    const row = Math.floor(i / across), count = Math.min(across, loose.length - row * across);
    points.set(n.id, { x: width / 2 + (i % across - (count - 1) / 2) * 180, y: 70 + (ranks.length + row) * 140 });
  });
  if (force)
    for (let step = 0;step < 7; step++) {
      for (const e of node.edges) {
        const a = points.get(e.from), b = points.get(e.to);
        const dx = b.x - a.x, dy = b.y - a.y;
        const k = 0.03 * (1 - 145 / Math.max(1, Math.hypot(dx, dy)));
        a.x += dx * k;
        a.y += dy * k;
        b.x -= dx * k;
        b.y -= dy * k;
      }
    }
  if (force) {
    const rows = height / 120;
    const occupied = new Uint8Array(across * rows);
    for (const p of points.values()) {
      const x = between(Math.floor(p.x / 165), 0, across - 1), y = between(Math.floor(p.y / 120), 0, rows - 1);
      let best = Infinity, cell = -1;
      for (let r = 0;cell === -1 && r < Math.max(across, rows); r++) {
        for (let j = Math.max(0, y - r);j <= Math.min(rows - 1, y + r); j++) {
          for (let i = Math.max(0, x - r);i <= Math.min(across - 1, x + r); i++) {
            if (occupied[j * across + i] || Math.max(Math.abs(i - x), Math.abs(j - y)) !== r)
              continue;
            const distance = ((i + 0.5) * 165 - p.x) ** 2 + ((j + 0.5) * 120 - p.y) ** 2;
            if (distance < best) {
              best = distance;
              cell = j * across + i;
            }
          }
        }
      }
      occupied[cell] = 1;
      p.x = (cell % across + 0.5) * 165;
      p.y = (Math.floor(cell / across) + 0.5) * 120;
    }
  }
  return { tiers, points, width, height, byLevel, levels, layered };
}
function routeEdge(a, b, span, width, lane) {
  if (a === b)
    return { d: `M${a.x - 20} ${a.y - 14} c-68 -65 108 -65 40 0`, x: a.x, y: a.y - 52 };
  const dx = b.x - a.x, dy = b.y - a.y, length = Math.hypot(dx, dy);
  const offset = 26 / length;
  if (span <= 1)
    return {
      d: `M${a.x + dx * offset} ${a.y + dy * offset} L${b.x - dx * offset} ${b.y - dy * offset}`,
      x: a.x + dx * 0.5,
      y: a.y + dy * 0.5 + 12
    };
  const side = a.x + b.x === width ? dy < 0 ? -1 : 1 : a.x + b.x < width ? -1 : 1;
  const gutter = side < 0 ? 54 + lane % 6 * 7 : width - 54 - lane % 6 * 7;
  const start = a.y + (dy > 0 ? 72 : -52), end = b.y + (dy > 0 ? -52 : 72);
  return {
    d: `M${a.x + side * 26} ${a.y} H${a.x + side * 78} V${start} H${gutter} V${end} H${b.x + side * 78} V${b.y} H${b.x + side * 26}`,
    x: (gutter + b.x + side * 78) / 2,
    y: end - 6
  };
}
function caption(e) {
  return (e.polarity === "positive" ? "+ " : e.polarity === "negative" ? "− " : "") + (e.label ?? e.kind);
}
function category(label) {
  return label.replace(/\b[a-z]/g, (c) => c.toUpperCase());
}
function Constellation({ node }) {
  const { mobile, desktop, render, host } = useView();
  const marker = P2();
  const first = node.edges[0]?.from ?? node.nodes[0].id;
  const [id, set] = d2(desktop ? first : "");
  const [inspect, show] = d2(false);
  A(() => {
    if (desktop || mobile)
      show(false);
  }, [desktop, mobile]);
  const nodes = b2(() => new Map(node.nodes.map((n) => [n.id, n])), [node]);
  const selected = nodes.get(id);
  const { tiers, points, width, height, byLevel, levels, layered } = b2(() => coordinates(node), [node]);
  const [canvas, toggle] = d2(false);
  A(() => {
    if (desktop)
      toggle(false);
  }, [desktop]);
  const paths = b2(() => {
    const routes = node.edges.map((edge, i) => {
      const span = layered ? Math.abs(levels.get(edge.to) - levels.get(edge.from)) : 1;
      return { ...routeEdge(points.get(edge.from), points.get(edge.to), span, width, i), edge };
    });
    for (const row of Map.groupBy(routes, (path) => path.y).values()) {
      if (row.length < 2)
        continue;
      const ends = [];
      for (const path of row.sort((a, b) => a.x - b.x)) {
        const half = caption(path.edge).length * 4 + 8;
        let line = 0;
        while (ends[line] > path.x - half)
          line++;
        ends[line] = path.x + half;
        path.y += line * 20 - 6;
      }
    }
    return routes;
  }, [node, points, levels, layered, width]);
  const header = u3(M, {
    children: [
      node.poolBar && render([node.poolBar]),
      node.domainBadges?.length ? render([{ type: "BadgeStrip", badges: node.domainBadges }]) : null,
      !desktop && !canvas && u3("button", {
        onClick: () => toggle(true),
        children: mobile ? "Inspect Graph" : "Fullscreen Graph"
      })
    ]
  });
  const details = selected && u3(M, {
    children: [
      selected.domainBadge ? render([{ type: "BadgeStrip", badges: [{ ...selected.domainBadge, label: category(selected.domainBadge.label) }] }]) : selected.state && u3("span", {
        class: "pill",
        children: category(selected.state)
      }),
      selected.rank != null && u3("strong", {
        children: [
          "Rank ",
          selected.rank,
          selected.maxRank != null && " / " + selected.maxRank
        ]
      }),
      u3("p", {
        children: selected.summary.replace(/^./, (c) => c.toUpperCase())
      }),
      selected.entityId && u3("button", {
        onClick: () => {
          show(false);
          toggle(false);
          host.openEntity(selected.entityId);
        },
        children: "Inspect Entity ↗"
      }),
      node.edges.filter((e) => e.from === id || e.to === id).map((e) => {
        const other = nodes.get(e.from === id ? e.to : e.from);
        return u3("button", {
          class: "ghost",
          onClick: () => set(other.id),
          children: [
            e.from === id ? "→ " : "← ",
            caption(e),
            " · ",
            other.label
          ]
        });
      }),
      selected.state !== "locked" && selected.verbForm && render([selected.verbForm])
    ]
  });
  if (mobile && !canvas)
    return u3("section", {
      class: "stack",
      children: [
        header,
        u3("h4", {
          children: "Tree List"
        }),
        tiers.map((tier) => u3("section", {
          class: "stack",
          children: [
            tiers.length > 1 && u3("h4", {
              children: [
                "Tier ",
                tier + 1
              ]
            }),
            byLevel.get(tier).map((n) => u3("div", {
              children: [
                u3("button", {
                  class: "branch",
                  "aria-expanded": id === n.id,
                  onClick: () => set(n.id === id ? "" : n.id),
                  children: [
                    n.label,
                    " ",
                    n.rank != null && u3("small", {
                      children: [
                        "Rank ",
                        n.rank,
                        n.maxRank && "/" + n.maxRank
                      ]
                    }),
                    " ",
                    u3("span", {
                      children: [
                        n.domainBadge?.label ?? n.state,
                        " ",
                        id === n.id ? "−" : "+"
                      ]
                    })
                  ]
                }),
                id === n.id && u3("div", {
                  class: "inspector stack",
                  children: details
                })
              ]
            }))
          ]
        }))
      ]
    });
  const graph = u3("section", {
    class: "stack",
    children: [
      header,
      u3("div", {
        class: "spatial",
        children: [
          u3(Canvas, {
            fullscreen: canvas,
            width,
            height,
            label: "Connections",
            clear: () => set(""),
            anchor: points.get(first),
            children: [
              u3("defs", {
                children: ["pos", "neg", "info", "muted"].map((tone) => u3("marker", {
                  id: marker + tone,
                  markerWidth: "8",
                  markerHeight: "8",
                  refX: "7",
                  refY: "4",
                  orient: "auto",
                  children: u3("path", {
                    d: "M0 0 L8 4 L0 8 Z",
                    fill: tone === "muted" ? "var(--fg-muted)" : "var(--tone-" + tone + ")"
                  })
                }))
              }),
              paths.map((path) => {
                const e = path.edge;
                const tone = e.polarity === "positive" ? "pos" : e.polarity === "negative" ? "neg" : e.kind === "office" || e.kind === "deliberation" ? "info" : "muted";
                const color = tone === "muted" ? "var(--fg-muted)" : "var(--tone-" + tone + ")";
                return u3("g", {
                  children: [
                    u3("path", {
                      d: path.d,
                      stroke: color,
                      "stroke-width": "1.8",
                      fill: "none",
                      "marker-end": `url(#${marker + tone})`,
                      "stroke-dasharray": tone === "neg" ? "6 3" : tone === "muted" ? "3 4" : undefined,
                      children: u3("title", {
                        children: caption(e)
                      })
                    }),
                    u3("text", {
                      x: path.x,
                      y: path.y,
                      "font-size": "12",
                      fill: color,
                      "paint-order": "stroke",
                      stroke: "var(--bg-elevated)",
                      "stroke-width": "4",
                      children: caption(e)
                    })
                  ]
                });
              }),
              node.nodes.map((n) => {
                const { x, y } = points.get(n.id);
                return u3("g", {
                  ...activate(() => {
                    set(n.id);
                    show(!desktop);
                  }, n.id === first),
                  "aria-label": [n.label, n.domainBadge?.label ?? n.state].filter(Boolean).join(", "),
                  "aria-pressed": id === n.id,
                  class: "skill",
                  "data-state": n.state,
                  transform: `translate(${x} ${y})`,
                  children: [
                    u3("circle", {
                      r: "24"
                    }),
                    u3("circle", {
                      r: "18"
                    }),
                    u3("title", {
                      children: n.label
                    }),
                    u3("text", {
                      y: "5",
                      children: n.rank ?? (n.state === "active" ? "✦" : n.state === "locked" ? "−" : "+")
                    }),
                    u3("text", {
                      y: "41",
                      class: "caption",
                      children: n.label.length > 22 ? n.label.slice(0, 21) + "…" : n.label
                    }),
                    (n.domainBadge || n.rank != null) && u3("text", {
                      y: "56",
                      class: "caption",
                      "data-tone": n.domainBadge?.tone,
                      children: [n.domainBadge?.label, n.rank != null && "Rank " + n.rank + (n.maxRank ? "/" + n.maxRank : "")].filter(Boolean).join(" · ")
                    })
                  ]
                });
              })
            ]
          }),
          selected && (desktop || inspect) && u3(Inspector, {
            title: selected.label,
            close: () => {
              set("");
              show(false);
            },
            children: details
          })
        ]
      })
    ]
  });
  return canvas ? u3(Dialog, {
    title: "Connections",
    fullscreen: true,
    close: () => {
      toggle(false);
      show(false);
    },
    children: graph
  }) : graph;
}
function Overlay({ node, focus }) {
  const { scaleMeters: scale } = node.gridMeta;
  const overlay = node.focusOverlay;
  if (!overlay)
    return null;
  const radius = overlay.sightMeters / scale;
  const end = polar(radius, 33);
  return u3("g", {
    "pointer-events": "none",
    transform: `translate(${focus.x} ${focus.y}) rotate(${focus.facingDeg ?? 0})`,
    children: [
      u3("path", {
        d: `M0 0 L${end.x} ${-end.y} A${radius} ${radius} 0 0 1 ${end.x} ${end.y} Z`,
        fill: "var(--tone-warn)",
        "fill-opacity": ".23",
        stroke: "var(--tone-warn)",
        "stroke-width": ".05"
      }),
      u3("g", {
        fill: "none",
        stroke: "var(--tone-info)",
        "stroke-width": ".08",
        children: [
          u3("circle", {
            r: overlay.clearMeters / scale
          }),
          u3("circle", {
            r: overlay.muffledMeters / scale,
            "stroke-dasharray": ".24 .16"
          })
        ]
      })
    ]
  });
}
function ParcelMap({ node }) {
  const { mobile, desktop, host, readOnly } = useView();
  const [drawing, draw] = d2(false);
  const [plan, setPlan] = d2(false);
  const list = mobile && !plan && !drawing;
  const [armed, arm] = d2(false);
  const [destination, pickDestination] = d2("");
  const [receipt, record] = d2(), [busy, wait] = d2(false), [error, fail] = d2("");
  const compact = !desktop;
  const [floorId, floor] = d2(node.activeFloorId ?? node.floors?.[0].id);
  const [lens, pick] = d2(node.lenses[0]?.id);
  const [focusId, focus] = d2(node.focusOverlay?.tokenId ?? "");
  const [inspect, show] = d2(false);
  const grid = P2();
  const { width, height, scaleMeters } = node.gridMeta;
  const route = node.geometryMode === "node_route_map", hex = node.geometryMode === "hex_grid" && node.hexMeta;
  const rooms = node.parcels.filter((p) => p.floorId === floorId).map((p) => {
    if (!hex || p.q == null || p.r == null)
      return p;
    const { radius: s, orientation } = hex;
    const x = orientation === "flat" ? 1.5 * p.q : Math.sqrt(3) * (p.q + p.r / 2);
    const y = orientation === "flat" ? Math.sqrt(3) * (p.r + p.q / 2) : 1.5 * p.r;
    return { ...p, x: width / 2 + (x - 1) * s, y: height / 2 + (y - 1) * s, width: 2 * s, height: 2 * s };
  });
  const tokens = node.tokens.filter((t) => rooms.some((r) => r.id === t.parcelId));
  const portals = node.portals.filter((p) => rooms.some((r) => r.id === p.from));
  const selected = tokens.find((t) => t.id === focusId);
  const metric = node.lenses.find((l) => l.id === lens)?.metricKey;
  const read = (room) => metric && room.metrics?.[metric] !== undefined ? displayText(room.metrics[metric]) : "";
  function clear() {
    focus("");
    show(false);
    pickDestination("");
    arm(false);
  }
  function choose(id) {
    focus(id);
    show(!desktop);
    pickDestination("");
    arm(true);
  }
  async function move(room, point) {
    if (!selected || readOnly || busy)
      return;
    wait(true);
    fail("");
    try {
      const change = await host.moveToken(selected.id, room.id, point?.x ?? room.x + room.width / 2, point?.y ?? room.y + room.height / 2);
      if (change && host.showReceipt)
        host.showReceipt(change);
      else if (change)
        record(change);
      else
        draw(false);
      show(false);
      pickDestination("");
      arm(false);
    } catch {
      fail("Couldn’t move this person. Check the destination and try again.");
    } finally {
      wait(false);
    }
  }
  function held(p) {
    const room = rooms.find((r) => {
      const dx = Math.abs(p.x - r.x - r.width / 2), dy = Math.abs(p.y - r.y - r.height / 2);
      if (hex) {
        const [a, b] = hex.orientation === "flat" ? [dx, dy] : [dy, dx];
        return b <= Math.sqrt(3) * hex.radius / 2 && a + b / Math.sqrt(3) <= hex.radius;
      }
      if (route)
        return (2 * dx / r.width) ** 2 + (2 * dy / r.height) ** 2 <= 1;
      return dx <= r.width / 2 && dy <= r.height / 2;
    });
    if (room)
      move(room, route || hex ? undefined : p);
  }
  A(() => {
    if (desktop)
      show(false);
  }, [desktop]);
  A(() => {
    const dismiss = (e) => {
      if (e.key === "Escape" && !document.querySelector("dialog[open]"))
        clear();
    };
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, []);
  const strip = u3("div", {
    class: "row floors",
    children: node.floors?.map((f) => u3("button", {
      "aria-pressed": floorId === f.id,
      onClick: () => {
        floor(f.id);
        clear();
      },
      children: f.label
    }))
  });
  const panel = selected && u3(Inspector, {
    title: selected.label,
    close: () => desktop ? clear() : show(false),
    children: [
      u3("p", {
        children: [
          rooms.find((r) => r.id === selected.parcelId)?.label,
          " · ",
          selected.anchorZone
        ]
      }),
      node.focusOverlay && u3("div", {
        class: "stack legend",
        children: [
          u3("span", {
            "data-tone": "warn",
            children: [
              "◢ Sightline · ",
              node.focusOverlay.sightMeters,
              " m"
            ]
          }),
          u3("span", {
            children: [
              "— Clear speech · ",
              node.focusOverlay.clearMeters,
              " m"
            ]
          }),
          u3("span", {
            children: [
              "┄ Muffled speech · ",
              node.focusOverlay.muffledMeters,
              " m"
            ]
          })
        ]
      }),
      !readOnly && u3(M, {
        children: [
          u3("label", {
            children: [
              "Move to",
              u3("select", {
                value: destination,
                onChange: (e) => pickDestination(e.currentTarget.value),
                children: [
                  u3("option", {
                    value: "",
                    children: "Choose a destination"
                  }),
                  rooms.filter((r) => r.id !== selected.parcelId).map((r) => u3("option", {
                    value: r.id,
                    children: r.label
                  }))
                ]
              })
            ]
          }),
          u3("button", {
            class: "primary",
            disabled: !destination || busy,
            onClick: () => {
              const room = rooms.find((r) => r.id === destination);
              if (room)
                move(room);
            },
            children: "Move here"
          }),
          error && u3("p", {
            role: "alert",
            children: error
          })
        ]
      })
    ]
  });
  const content = u3("section", {
    class: "stack",
    children: [
      mobile && !drawing && u3("div", {
        class: "row segments",
        role: "group",
        "aria-label": "Map display",
        children: [
          u3("button", {
            "aria-pressed": list,
            onClick: () => {
              setPlan(false);
              clear();
            },
            children: "Room List"
          }),
          u3("button", {
            "aria-pressed": !list,
            onClick: () => {
              setPlan(true);
              clear();
            },
            children: "Floor Plan"
          })
        ]
      }),
      compact && !drawing && !list && u3("div", {
        class: "row",
        children: u3("button", {
          class: "primary",
          onClick: () => draw(true),
          children: "Interact / Fullscreen Map"
        })
      }),
      strip,
      u3("div", {
        class: "row lenses",
        children: [
          node.lenses.map((l) => u3("button", {
            "aria-pressed": lens === l.id,
            onClick: () => pick(l.id),
            children: l.label
          })),
          u3("small", {
            children: route ? "Travel routes" : (hex ? "One hex" : "One square") + " · " + scaleMeters + " m"
          })
        ]
      }),
      list && u3("div", {
        class: "stack",
        children: rooms.map((r) => {
          const group = tokens.filter((t) => t.parcelId === r.id);
          return u3("div", {
            class: "zone stack",
            children: [
              u3("h4", {
                children: [
                  r.label,
                  " · ",
                  group.length,
                  " ",
                  group.length === 1 ? "person" : "people"
                ]
              }),
              u3("small", {
                children: [r.anchorZone, read(r)].filter(Boolean).join(" · ")
              }),
              route && node.routes?.filter((e) => e.from === r.id || e.bidirectional && e.to === r.id).map((e) => u3("p", {
                children: [
                  e.label ?? "Route",
                  " → ",
                  node.parcels.find((t) => t.id === (e.from === r.id ? e.to : e.from))?.label
                ]
              })),
              u3("div", {
                class: "row",
                children: group.map((t) => u3("button", {
                  "aria-pressed": t === selected,
                  onClick: () => choose(t.id),
                  children: t.label
                }))
              })
            ]
          });
        })
      }),
      !list && u3("div", {
        class: "spatial",
        children: [
          u3(Canvas, {
            width,
            height,
            fullscreen: drawing,
            label: route ? "Travel routes" : hex ? "Regions" : "Floor plan",
            clear,
            hold: !readOnly && selected && armed && !busy ? held : undefined,
            children: [
              u3("defs", {
                children: u3("pattern", {
                  id: grid,
                  width: "1",
                  height: "1",
                  patternUnits: "userSpaceOnUse",
                  children: u3("path", {
                    d: "M1 0H0V1",
                    stroke: "var(--border-subtle)",
                    "stroke-width": ".055",
                    fill: "none"
                  })
                })
              }),
              route && node.routes?.map((edge) => {
                const a = rooms.find((r) => r.id === edge.from), b = rooms.find((r) => r.id === edge.to);
                if (!a || !b)
                  return null;
                const x = a.x + a.width / 2, y = a.y + a.height / 2, u = b.x + b.width / 2, v = b.y + b.height / 2;
                return u3("g", {
                  children: [
                    u3("line", {
                      x1: x,
                      y1: y,
                      x2: u,
                      y2: v,
                      stroke: "var(--accent)",
                      "stroke-width": ".14"
                    }),
                    u3("text", {
                      x: (x + u) / 2,
                      y: (y + v) / 2 - 0.3,
                      "font-size": ".8",
                      "paint-order": "stroke",
                      stroke: "var(--bg-elevated)",
                      "stroke-width": ".32",
                      children: [
                        edge.bidirectional ? "↔ " : "→ ",
                        edge.weight,
                        " ",
                        edge.label
                      ]
                    })
                  ]
                });
              }),
              rooms.map((r) => route ? u3("ellipse", {
                cx: r.x + r.width / 2,
                cy: r.y + r.height / 2,
                rx: r.width / 2,
                ry: r.height / 2,
                fill: "var(--bg-surface)",
                stroke: "currentColor",
                "stroke-width": ".14"
              }) : hex ? u3("polygon", {
                points: Array.from({ length: 6 }, (_, i) => {
                  const p = polar(hex.radius, i * 60 + (hex.orientation === "flat" ? 0 : 30));
                  return [r.x + r.width / 2 + p.x, r.y + r.height / 2 + p.y].join(",");
                }).join(" "),
                fill: "var(--bg-surface)",
                stroke: "currentColor",
                "stroke-width": ".12"
              }) : u3("rect", {
                x: r.x,
                y: r.y,
                width: r.width,
                height: r.height,
                fill: `url(#${grid})`,
                stroke: "currentColor",
                "stroke-width": ".16"
              })),
              portals.map((p) => u3("g", {
                transform: `translate(${p.x} ${p.y})`,
                children: [
                  u3("path", {
                    d: "M0 -1V1",
                    stroke: "var(--bg-elevated)",
                    "stroke-width": ".22"
                  }),
                  u3("path", {
                    d: "M0 -1H2 A2 2 0 0 1 0 1",
                    fill: "none",
                    stroke: "var(--accent)",
                    "stroke-width": ".08"
                  }),
                  p.traversal !== "open" && u3("g", {
                    children: [
                      u3("title", {
                        children: [
                          p.label,
                          " · ",
                          p.traversal,
                          " · ",
                          p.attenuationDb,
                          " dB loss"
                        ]
                      }),
                      u3("path", {
                        d: "M0 -1V1",
                        stroke: "var(--tone-neg)",
                        "stroke-width": ".22"
                      }),
                      u3("rect", {
                        x: "-2.8",
                        y: "1.2",
                        width: "5.6",
                        height: "1.55",
                        rx: ".35",
                        fill: "var(--bg-elevated)",
                        stroke: "var(--tone-neg)",
                        "stroke-width": ".08"
                      }),
                      u3("text", {
                        y: "2.3",
                        "font-size": ".92",
                        fill: "var(--tone-neg)",
                        children: [
                          p.traversal === "closed" ? "▣" : "\uD83D\uDD12",
                          " ",
                          p.attenuationDb,
                          " dB"
                        ]
                      })
                    ]
                  })
                ]
              })),
              selected && u3(Overlay, {
                node,
                focus: selected
              }),
              rooms.map((r) => u3("g", {
                "pointer-events": "none",
                "paint-order": "stroke",
                stroke: "var(--bg-elevated)",
                "stroke-width": ".2",
                children: [
                  u3("text", {
                    x: r.x + r.width / 2,
                    y: r.y + (hex || route ? r.height / 2 : 1.4),
                    "font-size": mobile ? 1 : 0.82,
                    children: r.label
                  }),
                  u3("text", {
                    x: r.x + r.width / 2,
                    y: r.y + (hex || route ? r.height / 2 + 1.2 : 2.6),
                    "font-size": mobile ? 0.95 : 0.72,
                    fill: "var(--accent)",
                    children: read(r)
                  })
                ]
              })),
              tokens.map((t, i) => u3("g", {
                transform: `translate(${t.x} ${t.y})`,
                "data-token": readOnly ? undefined : t.id,
                class: "person",
                "aria-label": t.label,
                "aria-pressed": selected === t,
                ...activate(() => choose(t.id), i === 0),
                children: [
                  u3("circle", {
                    r: width * (mobile ? 0.08 : 0.04),
                    fill: "transparent"
                  }),
                  u3("circle", {
                    r: ".8",
                    stroke: "var(--bg-elevated)",
                    "stroke-width": ".1",
                    fill: "var(--accent)"
                  }),
                  u3("text", {
                    y: ".25",
                    "font-size": ".75",
                    fill: "var(--fg-on-accent)",
                    children: t.label[0]
                  })
                ]
              }))
            ]
          }, floorId),
          desktop && panel
        ]
      }),
      compact && inspect && panel,
      !inspect && error && u3("p", {
        role: "alert",
        children: error
      }),
      receipt && u3("div", {
        role: "status",
        class: "row",
        children: [
          receipt.summary,
          u3("button", {
            disabled: busy,
            onClick: async () => {
              wait(true);
              fail("");
              try {
                await receipt.undo();
                record(undefined);
              } catch {
                fail("Couldn’t undo this move. Check for newer changes.");
              } finally {
                wait(false);
              }
            },
            children: "Undo"
          })
        ]
      }),
      (desktop || drawing) && !readOnly && selected && armed && u3("small", {
        children: [
          "Hold a destination to move ",
          selected.label,
          " there."
        ]
      }),
      (desktop || drawing) && u3("div", {
        class: "row",
        children: tokens.map((t) => u3("button", {
          "aria-pressed": t === selected,
          onClick: () => choose(t.id),
          children: t.label
        }))
      }),
      !!portals.length && u3("details", {
        children: [
          u3("summary", {
            children: "Doors and sound"
          }),
          portals.map((p) => u3("p", {
            children: [
              u3("strong", {
                children: p.label
              }),
              " · ",
              p.traversal,
              " · ",
              p.visual,
              " · ",
              p.attenuationDb,
              " dB loss"
            ]
          }))
        ]
      })
    ]
  });
  return drawing ? u3(Dialog, {
    title: route ? "Travel routes" : hex ? "Regions" : "Floor plan",
    fullscreen: true,
    busy,
    close: () => {
      draw(false);
      show(false);
    },
    children: content
  }) : content;
}
function CycleDial({ node }) {
  const { render } = useView();
  const [open, set] = d2(false);
  const percent = 100 * node.filled / node.segments;
  const segment = 100 / node.segments;
  return u3("article", {
    class: "clock stack",
    children: [
      u3("button", {
        class: "dial",
        "aria-expanded": open,
        onClick: () => set(!open),
        children: [
          u3("svg", {
            viewBox: "-60 -60 120 120",
            "aria-hidden": "true",
            "data-tone": node.tone,
            children: [
              u3("g", {
                transform: "rotate(-90)",
                fill: "none",
                "stroke-width": "20",
                children: [
                  u3("circle", {
                    r: "43",
                    stroke: "var(--border-subtle)"
                  }),
                  u3("circle", {
                    r: "43",
                    pathLength: "100",
                    stroke: "currentColor",
                    "stroke-dasharray": `${percent} 100`
                  }),
                  u3("circle", {
                    r: "43",
                    pathLength: "100",
                    stroke: "var(--bg-canvas)",
                    "stroke-dasharray": `${segment * 0.06} ${segment * 0.94}`
                  })
                ]
              }),
              u3("text", {
                y: "5",
                "font-size": "15",
                fill: "currentColor",
                children: [
                  node.filled,
                  "/",
                  node.segments
                ]
              })
            ]
          }),
          u3("strong", {
            children: node.label
          }),
          u3("small", {
            children: node.currentPhaseLabel
          })
        ]
      }),
      open && u3("div", {
        class: "stack",
        children: [
          node.nextThresholdLabel ?? `${node.segments - node.filled} marks left`,
          node.interactiveVerb && render([node.interactiveVerb])
        ]
      })
    ]
  });
}
function FolioCard({ node }) {
  const { mobile, render, host } = useView();
  const [layout, set] = d2();
  const [index, select] = d2(0);
  const track = T2(null);
  const multiple = node.cards.length > 1;
  const deck = multiple && (layout ?? (mobile ? "deck" : node.layout)) === "deck";
  if (!node.cards.length)
    return u3(M, {
      children: render([node.emptyNotice])
    });
  return u3("section", {
    class: "stack",
    children: [
      multiple && u3("div", {
        class: "row segments layout",
        children: [
          u3("button", {
            "aria-pressed": deck,
            onClick: () => {
              set("deck");
              select(0);
            },
            children: "Deck"
          }),
          u3("button", {
            "aria-pressed": !deck,
            onClick: () => set("grid"),
            children: mobile ? "List" : "Grid"
          })
        ]
      }),
      u3("div", {
        ref: track,
        class: deck ? "plates carousel" : "plates",
        onScroll: (e) => {
          const el = e.currentTarget;
          const stride = el.children[1]?.offsetLeft - el.children[0].offsetLeft;
          if (stride > 0)
            select(el.scrollLeft >= el.scrollWidth - el.clientWidth - 1 ? node.cards.length - 1 : el.scrollLeft < 1 ? 0 : Math.round((el.scrollLeft + (el.clientWidth - stride) / 2) / stride));
        },
        children: node.cards.map((card) => u3("article", {
          class: "plate",
          title: card.provenance,
          children: [
            card.imageMediaId && host.illustration(card.imageMediaId),
            u3("div", {
              class: "stack",
              children: [
                card.subtitle && u3("small", {
                  class: "eyebrow",
                  children: card.subtitle
                }),
                u3("h3", {
                  children: card.title
                }),
                card.flavorCue && u3("em", {
                  children: card.flavorCue
                }),
                u3("p", {
                  children: card.body
                }),
                card.badges?.length ? render([{ type: "BadgeStrip", badges: card.badges }]) : null,
                card.metrics && render([card.metrics]),
                card.primaryAction && render([card.primaryAction])
              ]
            })
          ]
        }, card.id))
      }),
      deck && u3("div", {
        class: "row dots",
        children: node.cards.map((card, i) => u3("button", {
          "aria-label": `Show ${card.title}`,
          "aria-pressed": index === i,
          onClick: () => track.current?.children[i].scrollIntoView({ block: "nearest", inline: "center" }),
          children: "●"
        }))
      })
    ]
  });
}

// src/studio/components/WorkspaceShell.tsx
function portfolio(page) {
  return page.spec?.nodes.find((n) => n.type === "PortfolioHeader");
}
function ScopeSwitcher({ page, change }) {
  const { host } = useView();
  const scope = portfolio(page)?.scopeSwitcher;
  if (scope?.enabled === false || host.veil !== "open" || !page.povEntityId)
    return null;
  const template = scope?.povLabelTemplate ?? "My {title}";
  const name = page.povName?.trim();
  const mine = template.replace(/\(\$povName\)|\$povName|\{title\}/g, (token) => token === "{title}" ? page.spec?.title ?? "world" : token.startsWith("(") ? name ? "(" + name + ")" : "" : name ?? "you").trim();
  return u3("label", {
    children: [
      "Scope",
      u3("select", {
        disabled: !change,
        value: page.wholeWorld ? "world" : "mine",
        onChange: (e) => change?.(e.currentTarget.value === "world"),
        children: [
          u3("option", {
            value: "mine",
            children: mine
          }),
          u3("option", {
            value: "world",
            children: scope?.worldLabel ?? "Whole World"
          })
        ]
      })
    ]
  });
}
function ActingAs({ page, change }) {
  const acting = portfolio(page)?.actingAs;
  const grants = new Set(acting?.enabled ? acting.grants : []);
  for (const ext of Object.values(page.extensions ?? {}))
    if (ext.status === "ok")
      for (const kind of ext.grants ?? [])
        grants.add(kind);
  const offices = page.offices?.filter((o) => !acting && !grants.size || o.grants?.some((k) => grants.has(k)));
  if (!offices?.length && !page.actingAsOfficeId)
    return null;
  return u3("label", {
    children: [
      "Acting as",
      u3("select", {
        disabled: !change,
        value: page.actingAsOfficeId ?? "",
        onChange: (e) => change?.(false, e.currentTarget.value || undefined),
        children: [
          u3("option", {
            value: "",
            children: acting?.personalLabel ?? "Myself"
          }),
          offices?.map((o) => u3("option", {
            value: o.id,
            children: o.label
          }, o.id))
        ]
      })
    ]
  });
}
function ToolbarActions({ actions, primaryFirst = true }) {
  const { readOnly } = useView();
  return !readOnly && actions.length ? u3("div", {
    class: "ws-toolbar",
    role: "group",
    "aria-label": "Actions",
    children: actions.map((node, index) => node.type === "VerbForm" ? u3(ActionDrawer, {
      node,
      primary: primaryFirst && index === 0
    }, node.verb + ":" + node.triggerLabel) : u3(ActionButton, {
      node,
      primary: primaryFirst && index === 0
    }, node.verb + ":" + node.label))
  }) : null;
}
function RowActions({ actions }) {
  const { render, readOnly } = useView();
  return !readOnly && actions.length ? u3("details", {
    children: [
      u3("summary", {
        children: "Actions"
      }),
      u3("div", {
        class: "row",
        children: render(actions)
      })
    ]
  }) : null;
}
function PortfolioHeader({ node }) {
  return u3("header", {
    children: [
      node.hero && u3(M, {
        children: [
          u3("h3", {
            children: node.hero.label
          }),
          u3("strong", {
            class: "ws-stat",
            children: node.hero.value.toString()
          }),
          node.hero.subtitle && u3("p", {
            children: node.hero.subtitle
          })
        ]
      }),
      node.items.length > 0 && u3(MetricRow, {
        node: { type: "MetricRow", items: node.items }
      })
    ]
  });
}
function WorkspaceShell({ page, change, nodes, children }) {
  const { render, host } = useView();
  const actions = nodes.filter((n) => n.type === "ActionButton" || n.type === "VerbForm");
  const rest = nodes.filter((n) => n.type !== "ActionButton" && n.type !== "VerbForm");
  return u3("section", {
    class: "ws-shell stack",
    children: [
      page && u3("div", {
        class: "ws-controls row",
        children: [
          u3(ScopeSwitcher, {
            page,
            change
          }),
          u3(ActingAs, {
            page,
            change
          })
        ]
      }),
      children,
      u3("div", {
        class: "stack",
        children: [
          u3(ToolbarActions, {
            actions
          }),
          render(rest)
        ]
      }, JSON.stringify([page?.specId, host.povEntityId, host.actingAsOfficeId, page?.wholeWorld]))
    ]
  });
}
function tabContents(children, render) {
  const result = [];
  let actions = [], content = [];
  function toolbar() {
    if (!actions.length)
      return;
    result.push(u3(ToolbarActions, {
      actions,
      primaryFirst: result.length === 0
    }));
    actions = [];
  }
  for (const child of children) {
    if (child.type === "ActionButton" || child.type === "VerbForm" || child.type === "ToolbarActions") {
      if (content.length)
        result.push(render(content));
      content = [];
      if (child.type === "ToolbarActions")
        actions.push(...child.actions);
      else
        actions.push(child);
    } else {
      toolbar();
      content.push(child);
    }
  }
  toolbar();
  if (content.length)
    result.push(render(content));
  return result;
}
function TabGroup({ node }) {
  const { render } = useView();
  const [id, select] = d2(() => new URLSearchParams(location.hash.split("?")[1]).get("tab") ?? node.defaultTabId ?? "");
  A(() => {
    const open = (event) => {
      const target = event.detail;
      if (node.tabs.some((t) => t.id === target))
        select(target);
    };
    window.addEventListener("workspace-tab", open);
    return () => window.removeEventListener("workspace-tab", open);
  }, [node.tabs]);
  const tab = node.tabs.find((t) => t.id === id) ?? node.tabs[0];
  return tab && u3("section", {
    class: "stack",
    children: [
      u3("nav", {
        class: "ws-tabs",
        "aria-label": "Workspace sections",
        children: node.tabs.map((t) => u3("button", {
          type: "button",
          "aria-pressed": tab === t,
          onClick: (e) => {
            select(t.id);
            const b = e.currentTarget, bar = b.parentElement;
            bar.scrollLeft += b.getBoundingClientRect().left - bar.getBoundingClientRect().left - (bar.clientWidth - b.offsetWidth) / 2;
          },
          children: t.label
        }, t.id))
      }),
      u3("div", {
        class: "stack",
        children: tabContents(tab.children, render)
      }, tab.id)
    ]
  });
}
function PageControls({ pagination }) {
  const { host, composition } = useView();
  if (!pagination || !pagination.next && !composition?.previous)
    return null;
  return u3("nav", {
    class: "row",
    "aria-label": "Collection pages",
    children: [
      composition?.previous && u3("button", {
        onClick: composition.previous,
        children: "Previous"
      }),
      pagination.next && u3("button", {
        onClick: () => host.page(pagination.next, host.asOfStateSeq),
        children: "Next"
      })
    ]
  });
}
function CardDetails({ id }) {
  const { render, composition, host } = useView();
  const [nodes, show] = d2(), [failed, fail] = d2(false), [attempt, retry] = d2(0);
  A(() => {
    const controller = new AbortController;
    fail(false);
    composition?.detail?.(id, controller.signal).then((spec) => {
      if (controller.signal.aborted)
        return;
      const result = validateViewSpec(spec, {
        runtimeBound: true,
        povEntityId: host.povEntityId,
        audiences: host.veil === "down" ? ["pov_actor"] : undefined
      });
      if (result.ok)
        show(result.value.nodes);
      else
        fail(true);
    }).catch(() => {
      if (!controller.signal.aborted)
        fail(true);
    });
    return () => controller.abort();
  }, [id, host.asOfStateSeq, attempt]);
  if (failed)
    return u3("p", {
      role: "alert",
      children: [
        "Details couldn’t load. ",
        u3("button", {
          onClick: () => retry(attempt + 1),
          children: "Retry"
        })
      ]
    });
  return nodes ? u3(M, {
    children: render(nodes)
  }) : u3("p", {
    role: "status",
    children: "Loading details…"
  });
}
function CardGrid({ node }) {
  const { render, host, composition } = useView();
  const [id, inspect] = d2();
  const selected = node.cards.find((c) => id && c.detailId === id);
  return node.cards.length ? u3(M, {
    children: [
      u3("div", {
        class: "ws-grid",
        children: node.cards.map((c) => u3("article", {
          class: "ws-panel stack",
          children: [
            c.imageMediaId && host.illustration(c.imageMediaId),
            u3("h3", {
              children: c.title
            }),
            c.subtitle && u3("small", {
              children: c.subtitle
            }),
            c.detailId && composition?.detail && u3("button", {
              onClick: () => inspect(c.detailId),
              children: "View details"
            }),
            c.entityId && u3("button", {
              onClick: () => host.openEntity(c.entityId),
              children: "View profile"
            }),
            c.badge && u3("span", {
              class: "pill",
              "data-tone": c.badge.tone,
              children: c.badge.label
            }),
            c.body && u3("p", {
              children: c.body
            }),
            c.gauges?.map((g) => u3(ProgressBar, {
              node: g
            })),
            u3(RowActions, {
              actions: c.actions ?? []
            })
          ]
        }, c.id))
      }),
      u3(PageControls, {
        pagination: node.pagination
      }),
      selected && id && u3(Dialog, {
        drawer: true,
        title: selected.title,
        close: () => inspect(undefined),
        children: u3(CardDetails, {
          id
        }, id)
      })
    ]
  }) : u3(M, {
    children: render([node.emptyNotice])
  });
}
function withArgs(action, args) {
  return action.type === "VerbForm" ? { ...action, defaults: { ...action.defaults, ...args } } : { ...action, args: { ...action.args, ...args } };
}
function TransferAndSlotBoard({ node }) {
  const { render, readOnly } = useView();
  const [moving, move] = d2(), [query, search] = d2("");
  const chosen = node.items.find((i) => i.id === moving);
  const containers = new Map(node.containers.map((c) => [c.id, c]));
  const transfer = node.destinationArg === "toContainerId";
  function moveArgs(item, destination, slot = false) {
    const args = { [node.itemArg ?? "itemId"]: item.id };
    if (transfer && item.containerId)
      args.fromContainerId = item.containerId;
    if (destination)
      args[slot ? node.slotArg ?? "slotId" : node.destinationArg ?? "containerId"] = destination;
    return args;
  }
  const path = (id) => {
    const names = [], seen = new Set;
    let entry = containers.get(id);
    while (entry && !seen.has(entry.id)) {
      seen.add(entry.id);
      names.unshift(entry.label);
      entry = entry.parentId ? containers.get(entry.parentId) : undefined;
    }
    return { name: names.join(" › "), seen };
  };
  const item = (i) => u3("div", {
    class: "row ws-item",
    children: [
      u3("span", {
        children: [
          i.label,
          i.quantity != null && " × " + i.quantity,
          i.detail && u3("small", {
            children: i.detail
          })
        ]
      }),
      u3(RowActions, {
        actions: i.actions ?? []
      }),
      node.moveAction && !readOnly && u3("button", {
        onClick: () => {
          search("");
          move(i.id);
        },
        children: node.moveLabel ?? "Move to…"
      })
    ]
  }, i.id);
  const loose = node.items.filter((i) => !i.slotId && !containers.has(i.containerId ?? ""));
  return u3("section", {
    class: "stack",
    children: [
      !!node.slots.length && u3("h3", {
        children: "Equipped"
      }),
      u3("div", {
        class: "ws-grid",
        children: node.slots.map((slot) => {
          const gear = node.items.filter((i) => i.slotId === slot.id);
          return u3("article", {
            class: "ws-panel",
            children: [
              u3("h4", {
                children: slot.label
              }),
              gear.length ? gear.map(item) : u3("small", {
                children: "Free"
              })
            ]
          }, slot.id);
        })
      }),
      u3("h3", {
        children: "Carried and stored"
      }),
      u3("div", {
        class: "ws-grid",
        children: [
          loose.length > 0 && u3("article", {
            class: "ws-panel",
            children: [
              u3("h4", {
                children: "On person"
              }),
              loose.map(item)
            ]
          }),
          node.containers.map((c) => {
            const contents = node.items.filter((i) => !i.slotId && i.containerId === c.id);
            return u3("article", {
              class: "ws-panel",
              children: [
                u3("h4", {
                  children: path(c.id).name
                }),
                c.presumedLensNote && u3("small", {
                  children: c.presumedLensNote
                }),
                c.capacity != null && c.used != null && u3(ProgressBar, {
                  node: { type: "ProgressBar", label: "Capacity", current: c.used, max: c.capacity, unit: c.unit }
                }),
                contents.length ? contents.map(item) : u3("small", {
                  children: "Empty"
                })
              ]
            }, c.id);
          })
        ]
      }),
      chosen && node.moveAction && !readOnly && u3(Dialog, {
        drawer: true,
        title: "Move " + chosen.label + " to…",
        close: () => move(undefined),
        children: [
          u3("label", {
            children: [
              "Find a destination",
              u3("input", {
                type: "search",
                value: query,
                onInput: (e) => search(e.currentTarget.value)
              })
            ]
          }),
          u3("div", {
            class: "stack",
            children: [
              ...node.containers.map((c) => ({ id: c.id, name: path(c.id).name, slot: false })),
              ...(!node.destinationArg || node.slotArg ? node.slots : []).map((s) => ({ id: s.id, name: s.label, slot: true }))
            ].filter((d) => d.name.toLowerCase().includes(query.toLowerCase()) && (d.slot ? chosen.slotId !== d.id : d.id !== chosen.containerId && !path(d.id).seen.has(chosen.id))).map((d) => {
              const action = withArgs(node.moveAction, moveArgs(chosen, d.id, d.slot));
              return render([action.type === "VerbForm" ? { ...action, triggerLabel: d.name } : { ...action, label: d.name }]);
            })
          }),
          node.moveAction.type === "VerbForm" && node.destinationArg && render([withArgs({
            ...node.moveAction,
            triggerLabel: "Choose another destination…"
          }, moveArgs(chosen))])
        ]
      })
    ]
  });
}
function ClockAndTrackGrid({ node }) {
  return u3(M, {
    children: [
      u3("section", {
        class: "ws-grid",
        children: [
          node.clocks?.map((c) => u3(CycleDial, {
            node: c
          })),
          node.tracks.map((t) => u3("article", {
            class: "ws-panel stack",
            "data-tone": t.tone,
            children: [
              t.kind === "clock" ? u3(CycleDial, {
                node: {
                  type: "CycleDial",
                  label: t.label,
                  segments: t.max,
                  filled: t.current,
                  currentPhaseLabel: t.detail ?? t.unit ?? t.label,
                  tone: t.tone
                }
              }) : t.kind === "trait" || t.kind === "skill" ? u3(M, {
                children: [
                  u3("h4", {
                    children: t.label
                  }),
                  u3("strong", {
                    class: "ws-stat",
                    children: [
                      t.current,
                      " / ",
                      t.max,
                      " ",
                      t.unit
                    ]
                  })
                ]
              }) : u3(ProgressBar, {
                node: { type: "ProgressBar", current: t.current, max: t.max, label: t.label, unit: t.unit }
              }),
              t.kind !== "clock" && t.detail && u3("p", {
                children: t.detail
              }),
              u3(ToolbarActions, {
                actions: t.actions ?? []
              })
            ]
          }, t.id))
        ]
      }),
      u3(PageControls, {
        pagination: node.pagination
      })
    ]
  });
}
function findDeck(nodes, id) {
  for (const node of nodes) {
    if (node.type === "ThreadedChannelDeck" && node.channels.some((c) => c.id === id))
      return node;
    if (node.type === "WorkspaceShell" || node.type === "TabGroup") {
      const deck = findDeck(node.type === "WorkspaceShell" ? node.children : node.tabs.flatMap((t) => t.children), id);
      if (deck)
        return deck;
    }
  }
}
function ThreadedChannelDeck({ node }) {
  const { mobile, render, readOnly, host, composition } = useView();
  const [device, filter] = d2(""), [id, open] = d2(host.selectedId ?? ""), [term, search] = d2("");
  const devices = [...new Set(node.channels.flatMap((c) => c.device ? [c.device] : []))];
  const channels = node.channels.filter((c) => (!device || device === c.device) && c.label.toLowerCase().includes(term.toLowerCase()));
  const channel = channels.find((c) => c.id === id) ?? (!mobile && channels[0] || undefined);
  const target = channel && channel.id !== "broadcasts" && channel.id !== host.selectedId && composition?.detail ? channel.id : undefined;
  const read = useRead(async (signal) => {
    if (!target)
      return;
    const spec = await composition.detail(target, signal);
    const result = validateViewSpec(spec, {
      runtimeBound: true,
      povEntityId: host.povEntityId,
      audiences: host.veil === "down" ? ["pov_actor"] : undefined
    });
    const deck = result.ok && findDeck(result.value.nodes, target);
    if (!deck)
      throw Error("Conversation unavailable.");
    return deck;
  }, [target, host.asOfStateSeq, host.realityId, host.blueprintId, host.specId, host.povEntityId, host.actingAsOfficeId, host.veil, host.seatId]);
  const deck = target ? read.data : node;
  const thread = deck?.messages.filter((m) => m.channelId === channel?.id);
  return u3("div", {
    class: "ws-inbox",
    "data-mobile": mobile,
    children: [
      (!mobile || !channel) && u3("nav", {
        class: "stack",
        "aria-label": "Inbox",
        children: [
          !!devices.length && u3("label", {
            children: [
              "Device",
              u3("select", {
                value: device,
                onChange: (e) => {
                  filter(e.currentTarget.value);
                  open("");
                },
                children: [
                  u3("option", {
                    value: "",
                    children: "All devices"
                  }),
                  devices.map((d) => u3("option", {
                    value: d,
                    children: d
                  }))
                ]
              })
            ]
          }),
          u3("input", {
            type: "search",
            "aria-label": "Search channels",
            placeholder: "Filter threads…",
            value: term,
            onInput: (e) => search(e.currentTarget.value)
          }),
          channels.map((c) => u3("button", {
            "aria-pressed": c === channel,
            onClick: () => open(c.id),
            children: [
              c.label,
              !!c.unread && u3("span", {
                class: "pill",
                children: [
                  c.unread,
                  " unread"
                ]
              })
            ]
          }, c.id)),
          !channels.length && u3("p", {
            children: "No matching conversations."
          })
        ]
      }),
      channel && u3("section", {
        class: "stack",
        children: [
          mobile && u3("button", {
            onClick: () => open(""),
            children: node.backLabel ?? "← Back to Inbox"
          }),
          u3("h3", {
            children: channel.label
          }),
          u3(ToolbarActions, {
            actions: channel.actions ?? []
          }),
          !thread ? u3(ReadStatus, {
            ...read,
            label: "Messages"
          }) : u3("div", {
            class: "ws-thread stack",
            children: [
              thread.map((m) => u3("article", {
                class: "ws-panel",
                "data-outgoing": m.outgoing,
                children: [
                  u3("strong", {
                    children: m.sender
                  }),
                  " ",
                  u3("small", {
                    children: [
                      m.time,
                      " ",
                      m.queued && "Queued for next turn"
                    ]
                  }),
                  u3("p", {
                    children: m.body
                  }),
                  u3(RowActions, {
                    actions: m.actions ?? []
                  })
                ]
              }, m.id)),
              !thread.length && u3("p", {
                children: "No messages yet."
              })
            ]
          }),
          deck?.compose && channel.id !== "broadcasts" && !readOnly && render([withArgs(deck.compose, { [deck.channelArg ?? "channelId"]: channel.id })])
        ]
      }, channel.id)
    ]
  });
}

// src/studio/maps/MapCanvas.tsx
var titles = {
  world_region: "World & region",
  settlement_compound: "Settlement & grounds",
  interior_floorplan: "Floor plan",
  vehicle_vessel_interior: "Vehicle & vessel"
};
var clamp = (v, min, max) => Math.max(min, Math.min(max, v));
var dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
var metric = (m) => m >= 1000 ? +(m / 1000).toPrecision(3) + " km" : +m.toPrecision(3) + " m";
function crosses(a, b, s) {
  const dx = b.x - a.x, dy = b.y - a.y, wx = s.x2 - s.x, wy = s.y2 - s.y;
  const d = dx * wy - dy * wx;
  if (!d)
    return;
  const t = ((s.x - a.x) * wy - (s.y - a.y) * wx) / d, u = ((s.x - a.x) * dy - (s.y - a.y) * dx) / d;
  if (t >= 0 && t <= 1 && u >= 0 && u <= 1)
    return t;
}
function measure(frame, a, b) {
  const d = dist(a, b) * frame.metersPerPixel;
  let loss = 20 * Math.log10(Math.max(1, d)), sight = "Clear", blocked = false;
  const portals = (frame.portals ?? []).flatMap((s) => {
    const at = crosses(a, b, s);
    return at === undefined ? [] : [{ at, s }];
  });
  const walls = (frame.walls ?? []).filter((w) => {
    const at = crosses(a, b, w);
    return at !== undefined && !portals.some((p) => Math.abs(p.at - at) < 0.000001);
  });
  for (const s of [...walls, ...portals.map((p) => p.s)]) {
    const open = s.traversal === "open";
    loss += s.attenuationDb ?? (open ? 0 : 18);
    if (!open)
      blocked = true;
    if ((s.visual ?? (open ? "clear" : "opaque")) === "opaque")
      sight = "Blocked";
    else if (s.visual && s.visual !== "clear" && sight !== "Blocked")
      sight = "Obscured";
  }
  const seconds = Math.ceil(d / (frame.speedMetersPerSecond ?? 1.4));
  const eta = seconds < 60 ? seconds + " sec" : Math.ceil(seconds / 60) + " min";
  return metric(d) + " · " + (blocked ? "Route obstructed" : "ETA " + eta) + " · " + sight + " sightline · " + Math.round((frame.sourceDb ?? 60) - loss) + " dB from " + (frame.sourceDb ?? 60) + " dB";
}
function tiles(frame, root, width, height, scale, left, top) {
  const base = frame.zoom ?? 0, z = clamp(Math.round(base + Math.log2(scale)), 0, 26);
  const n = 2 ** z, size = 256 * scale * 2 ** (base - z);
  const lat = clamp(frame.latitude ?? 0, -85.0511, 85.0511) * Math.PI / 180;
  const u = ((frame.longitude ?? 0) + 180) / 360, v = (1 - Math.asinh(Math.tan(lat)) / Math.PI) / 2;
  const originX = left + frame.width * scale / 2 - u * n * size, originY = top + frame.height * scale / 2 - v * n * size;
  const result = [];
  for (let y = Math.max(0, Math.floor(-originY / size));y < Math.min(n, Math.ceil((height - originY) / size)); y++) {
    for (let x = Math.max(0, Math.floor(-originX / size));x < Math.min(n, Math.ceil((width - originX) / size)); x++) {
      const url = root + "/atlas/tiles/" + encodeURIComponent(frame.sourceId ?? "natural-earth") + "/" + [z, x, y].join("/");
      result.push(u3("img", {
        src: url,
        alt: "",
        draggable: false,
        style: { left: originX + x * size, top: originY + y * size, width: size + 0.5, height: size + 0.5 }
      }, url));
    }
  }
  return result;
}
function clusters(pins, screen, width, height) {
  const groups = new Map;
  for (const p of pins) {
    let { x, y } = screen(p);
    if (x < 0 || y < 0 || x > width || y > height)
      continue;
    x = clamp(x, 22, width - 22);
    y = clamp(y, 22, height - 22);
    const i = Math.floor(x / 45), j = Math.floor(y / 45);
    let found;
    for (let a = i - 1;a <= i + 1 && !found; a++)
      for (let b = j - 1;b <= j + 1; b++) {
        const group = groups.get(a + ":" + b);
        if (group && Math.abs(group.x - x) < 45 && Math.abs(group.y - y) < 45) {
          found = group;
          break;
        }
      }
    if (found)
      found.pins.push(p);
    else
      groups.set(i + ":" + j, { x, y, pins: [p] });
  }
  return [...groups.values()];
}
function MapCanvas({ node }) {
  const [id, select] = d2(), [full, expand] = d2(false);
  const frame = node.maps.find((m) => m.id === id) ?? node.maps[0];
  if (!frame)
    return u3("p", {
      children: "No maps in this view."
    });
  const stage = u3("section", {
    class: "ws-spatial stack",
    children: [
      u3("div", {
        class: "row",
        children: [
          frame.parentId && u3("button", {
            onClick: () => select(frame.parentId),
            children: "↑ Up one level"
          }),
          u3("label", {
            children: [
              "Map",
              u3("select", {
                value: frame.id,
                onChange: (e) => select(e.currentTarget.value),
                children: node.maps.map((m) => u3("option", {
                  value: m.id,
                  children: [
                    titles[m.scale],
                    " · ",
                    m.label
                  ]
                }))
              })
            ]
          }),
          !full && u3("button", {
            onClick: () => expand(true),
            children: "Full map"
          })
        ]
      }),
      u3(MapStage, {
        frame,
        node,
        full,
        select
      }, frame.id)
    ]
  });
  return full ? u3(Dialog, {
    title: frame.label,
    fullscreen: true,
    close: () => expand(false),
    children: stage
  }) : stage;
}
function MapStage({ frame, node, full, select }) {
  const { host, readOnly, render } = useView(), root = branchBase(host);
  const stage = T2(null);
  const [{ width, height }, resize] = d2({ width: 0, height: 0 });
  const [{ zoom, x, y }, position] = d2({ zoom: 1, x: 0, y: 0 });
  const [source, browse] = d2("");
  const pages = usePages();
  const [hidden, hide] = d2([]), [selected, pick] = d2([]);
  const [layers, configure] = d2(false), [query, search] = d2("");
  const [tool, choose] = d2("pan"), [points, mark] = d2([]);
  const [error, fail] = d2("");
  const [reload, retry] = d2(0);
  const pointers = T2(new Map), moved = T2(false), origin = T2({ x: 0, y: 0 });
  F2(() => {
    const observer = new ResizeObserver(([e]) => resize({ width: e.contentRect.width, height: e.contentRect.height }));
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);
  const geo = frame.backing === "geographic_tiles", fit = Math.min(width / frame.width, height / frame.height);
  const scale = (fit || 1) * zoom, left = (width - frame.width * scale) / 2 + x, top = (height - frame.height * scale) / 2 + y;
  const screen = (p) => ({ x: left + p.x * scale, y: top + p.y * scale });
  const local = (p) => ({ x: clamp((p.x - left) / scale, 0, frame.width), y: clamp((p.y - top) / scale, 0, frame.height) });
  const overlay = useRead(async (signal) => {
    if (!source || !host.specId)
      return;
    const params = new URLSearchParams({ overlayLayer: source, q: query });
    if (host.blueprintId)
      params.set("blueprintId", host.blueprintId);
    if (pages.cursor)
      params.set("overlayCursor", pages.cursor);
    return readPage(host, "/viewspecs/" + encodeURIComponent(host.specId), params, signal);
  }, [host.specId, host.blueprintId, host.asOfStateSeq, host.povEntityId, source, pages.cursor, source && query], query && source ? 180 : 0);
  const projected = overlay.data?.pins.filter((p) => p.placeId ? p.placeId === (frame.placeId ?? frame.id) : frame.scale === "world_region");
  const pins = [...projected ?? [], ...(frame.pins ?? []).filter((p) => !source || p.layerId !== source), ...frame.tokens ?? []].filter((p) => !p.layerId || !hidden.includes(p.layerId));
  const groups = clusters(pins, screen, width, height);
  const inline = node.inline && !full;
  function pan(dx, dy, factor = 1, at = { x: width / 2, y: height / 2 }) {
    const next = clamp(zoom * factor, 0.5, Math.max(64, geo ? 2 ** (26 - (frame.zoom ?? 0)) : 64)), k = next / zoom;
    const a = frame.width * scale * k / 2, b = frame.height * scale * k / 2;
    position({ zoom: next, x: clamp(x * k + (at.x - width / 2) * (1 - k) + dx, -a, a), y: clamp(y * k + (at.y - height / 2) * (1 - k) + dy, -b, b) });
  }
  function tap(p) {
    if (tool === "pan")
      return;
    mark(tool === "ruler" && points.length === 1 ? [points[0], p] : [p]);
  }
  function point(e) {
    const r = stage.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  const tick = 10 ** Math.floor(Math.log10(100 * frame.metersPerPixel / scale));
  const bar = [5, 2, 1].map((k) => k * tick).find((m) => m * scale / frame.metersPerPixel <= 100) ?? tick;
  const segment = (s, portal) => u3("line", {
    x1: s.x,
    y1: s.y,
    x2: s.x2,
    y2: s.y2,
    stroke: portal ? "var(--accent)" : "var(--fg-primary)",
    strokeWidth: portal ? 6 : 3,
    strokeDasharray: s.traversal === "open" ? "5 4" : undefined,
    vectorEffect: "non-scaling-stroke",
    children: u3("title", {
      children: [s.label, s.visual, s.traversal].filter(Boolean).join(" · ")
    })
  });
  const move = node.moveAction && points[0] && withArgs(node.moveAction, { mapId: frame.id, ...points[0], ...node.tokenId && { tokenId: node.tokenId } });
  return u3(M, {
    children: [
      u3("div", {
        class: "row",
        children: [
          u3("button", {
            "aria-label": "Zoom out",
            onClick: () => pan(0, 0, 0.5),
            children: "−"
          }),
          u3("button", {
            onClick: () => position({ zoom: 1, x: 0, y: 0 }),
            children: "Fit"
          }),
          u3("button", {
            "aria-label": "Zoom in",
            onClick: () => pan(0, 0, 2),
            children: "+"
          }),
          u3("button", {
            onClick: () => {
              configure(true);
              search("");
            },
            children: "Layers & pins"
          }),
          u3("button", {
            "aria-pressed": tool === "ruler",
            onClick: () => {
              mark([]);
              choose(tool === "ruler" ? "pan" : "ruler");
            },
            children: "Measure"
          }),
          !readOnly && node.moveAction && u3("button", {
            "aria-pressed": tool === "move",
            onClick: () => {
              mark([]);
              choose(tool === "move" ? "pan" : "move");
            },
            children: "Move"
          })
        ]
      }),
      u3("div", {
        ref: stage,
        tabIndex: 0,
        class: "ws-map",
        "aria-label": frame.label + ". Use arrows to pan and Enter to select the centre.",
        style: { touchAction: inline ? "pan-y" : "none" },
        "data-full": full,
        onKeyDown: (e) => {
          if (e.target !== stage.current)
            return;
          const step = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] };
          if (step[e.key]) {
            e.preventDefault();
            pan(step[e.key][0], step[e.key][1]);
          }
          if (e.key === "Enter")
            tap(local({ x: width / 2, y: height / 2 }));
          if (e.key === "+" || e.key === "-")
            pan(0, 0, e.key === "+" ? 2 : 0.5);
        },
        onPointerDown: (e) => {
          if (e.target !== stage.current || e.button !== 0)
            return;
          e.currentTarget.setPointerCapture(e.pointerId);
          origin.current = point(e);
          moved.current = !!pointers.current.size;
          pointers.current.set(e.pointerId, origin.current);
        },
        onPointerMove: (e) => {
          const before = pointers.current.get(e.pointerId);
          if (!before)
            return;
          const now = point(e);
          if (!moved.current && dist(origin.current, now) < 5)
            return;
          moved.current = true;
          const other = [...pointers.current.values()].find((p) => p !== before);
          if (other)
            pan(0, 0, dist(now, other) / Math.max(1, dist(before, other)), other);
          else
            pan(now.x - before.x, now.y - before.y);
          pointers.current.set(e.pointerId, now);
        },
        onPointerCancel: (e) => pointers.current.delete(e.pointerId),
        onPointerUp: (e) => {
          if (pointers.current.delete(e.pointerId) && !moved.current)
            tap(local(point(e)));
        },
        children: [
          !!width && geo && root && tiles(frame, root, width, height, scale, left, top),
          frame.backing === "illustrated_underlay" && frame.imageMediaId && u3("div", {
            class: "ws-underlay",
            style: { left, top, width: frame.width * scale, height: frame.height * scale },
            children: root ? u3("img", {
              alt: frame.label,
              src: root + "/media/" + encodeURIComponent(frame.imageMediaId),
              onError: () => fail("The map illustration couldn’t load.")
            }, reload) : host.illustration(frame.imageMediaId)
          }),
          u3("svg", {
            width: "100%",
            height: "100%",
            "aria-hidden": "true",
            children: u3("g", {
              transform: "translate(" + left + " " + top + ") scale(" + scale + ")",
              children: [
                frame.walls?.map((w) => segment(w, false)),
                frame.portals?.map((p) => segment(p, true)),
                points.length === 2 && u3("line", {
                  x1: points[0].x,
                  x2: points[1].x,
                  y1: points[0].y,
                  y2: points[1].y,
                  stroke: "var(--accent)",
                  strokeWidth: "3",
                  vectorEffect: "non-scaling-stroke"
                }),
                points.map((p) => u3("circle", {
                  cx: p.x,
                  cy: p.y,
                  r: 6 / scale,
                  fill: "var(--accent)",
                  stroke: "var(--bg-surface)",
                  strokeWidth: 2 / scale
                }))
              ]
            })
          }),
          groups.map((g) => u3("button", {
            class: "ws-pin",
            style: { left: g.x, top: g.y },
            "aria-label": g.pins.length === 1 ? g.pins[0].label : g.pins.length + " pins",
            title: g.pins[0].label,
            onClick: () => tool === "pan" ? pick(g.pins) : tap(g.pins[0]),
            children: g.pins.length === 1 ? "◆" : g.pins.length
          })),
          u3("small", {
            class: "ws-scale",
            children: [
              u3("i", {
                style: { width: bar * scale / frame.metersPerPixel }
              }),
              metric(bar)
            ]
          }),
          tool !== "pan" && u3("span", {
            class: "ws-crosshair",
            children: "+"
          })
        ]
      }),
      (error || geo && !root) && u3("p", {
        role: "alert",
        children: [
          error || "Open a world to load its geographic tiles.",
          error && u3("button", {
            onClick: () => {
              fail("");
              retry((n) => n + 1);
            },
            children: "Retry"
          })
        ]
      }),
      geo && u3("small", {
        children: "Offline overview · Natural Earth"
      }),
      tool === "ruler" && u3("output", {
        children: points.length === 2 ? measure(frame, points[0], points[1]) : points.length ? "Choose the end point." : "Choose a start point."
      }),
      tool === "move" && !readOnly && u3("div", {
        class: "row",
        children: move ? render([move.type === "VerbForm" ? { ...move, triggerLabel: "Move here", submitLabel: "Move here", previewMode: "dry_run" } : { ...move, label: "Move here", confirm: move.confirm ?? { title: "Move here?", body: "Confirm this destination on " + frame.label + "." } }]) : "Select a destination, then confirm."
      }),
      (layers || !!selected.length) && u3(Dialog, {
        drawer: true,
        title: layers ? "Layers & pins" : selected.length > 1 ? "Nearby pins" : selected[0].label,
        close: () => {
          pick([]);
          configure(false);
        },
        children: u3("div", {
          class: "ws-half stack",
          children: [
            layers && u3(M, {
              children: [
                node.layers?.map((l) => u3("label", {
                  class: "row",
                  children: [
                    u3("input", {
                      type: "checkbox",
                      checked: !hidden.includes(l.id),
                      onChange: (e) => hide(e.currentTarget.checked ? hidden.filter((id) => id !== l.id) : [...hidden, l.id])
                    }),
                    l.label
                  ]
                })),
                host.specId && node.layers?.some((l) => l.projection) && u3("label", {
                  children: [
                    "Browse a layer",
                    u3("select", {
                      value: source,
                      onChange: (e) => {
                        browse(e.currentTarget.value);
                        search("");
                        pages.reset();
                      },
                      children: [
                        u3("option", {
                          value: "",
                          children: "All visible pins"
                        }),
                        node.layers.filter((l) => l.projection).map((l) => u3("option", {
                          value: l.id,
                          children: [
                            l.label,
                            l.nextCursor ? " · more pins" : ""
                          ]
                        }))
                      ]
                    })
                  ]
                }),
                u3("input", {
                  type: "search",
                  placeholder: "Find a pin",
                  "aria-label": "Find a pin",
                  value: query,
                  onInput: (e) => {
                    search(e.currentTarget.value);
                    pages.reset();
                  }
                }),
                source && !overlay.data && u3(ReadStatus, {
                  ...overlay,
                  label: "Map pins"
                }),
                source && u3(PageButtons, {
                  ...pages,
                  next: overlay.data?.nextCursor ?? null
                })
              ]
            }),
            (layers ? pins : selected).filter((p) => !layers || (!source || p.layerId === source) && p.label.toLowerCase().includes(query.toLowerCase())).map((p) => u3("article", {
              class: "ws-panel stack",
              children: [
                u3("strong", {
                  children: p.label
                }),
                p.detail && u3("p", {
                  children: p.detail
                }),
                p.lastSeenTurn != null && u3("small", {
                  children: [
                    "Last seen Turn #",
                    p.lastSeenTurn
                  ]
                }),
                u3("button", {
                  onClick: () => {
                    const zoom = Math.max(2, 1 / fit);
                    position({ zoom, x: (frame.width / 2 - p.x) * zoom * fit, y: (frame.height / 2 - p.y) * zoom * fit });
                    pick([]);
                    configure(false);
                  },
                  children: "Locate"
                }),
                p.entityId && u3("button", {
                  onClick: () => {
                    pick([]);
                    configure(false);
                    host.openEntity(p.entityId);
                  },
                  children: "Inspect"
                }),
                p.placeId && node.maps.filter((m) => m !== frame && m.placeId === p.placeId).map((m) => u3("button", {
                  onClick: () => select(m.id),
                  children: [
                    "Enter ",
                    m.label
                  ]
                }))
              ]
            }, p.id)),
            !pins.length && u3("p", {
              children: "No pins on the visible layers."
            })
          ]
        })
      })
    ]
  });
}

// src/studio/graphs/GraphCanvas.tsx
var names2 = { chronicle_beat: "Story", diegetic_artifact: "Evidence", entity: "People & places", wiki_article: "Wiki", manual: "Notes" };
var path = "/caseboard/pins";
function clueRef() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = bytes[6] & 15 | 64;
  bytes[8] = bytes[8] & 63 | 128;
  return [...bytes].map((n, i) => ([4, 6, 8, 10].includes(i) ? "-" : "") + n.toString(16).padStart(2, "0")).join("");
}
var byId = (a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
var gap = 184;
var step = 122;
function neighbours(nodes, links) {
  const to = new Map(nodes.map((v) => [v.id, []]));
  const from = new Map(nodes.map((v) => [v.id, []]));
  for (const link of links)
    if (to.has(link.to) && from.has(link.from)) {
      from.get(link.from).push(link.to);
      to.get(link.to).push(link.from);
    }
  return { from, to };
}
function hierarchy(nodes, links) {
  const { from, to } = neighbours(nodes, links);
  const rank = new Map, rows = [];
  const pending = new Map(nodes.map((v) => [v.id, to.get(v.id).length]));
  const queue = nodes.filter((v) => !pending.get(v.id)).map((v) => v.id);
  let head = 0, next = 0;
  while (pending.size) {
    if (head === queue.length) {
      while (!pending.has(nodes[next].id))
        next++;
      queue.push(nodes[next].id);
    }
    const id = queue[head++];
    if (!pending.delete(id))
      continue;
    const level = rank.get(id) ?? 0;
    (rows[level] ??= []).push(id);
    for (const child of from.get(id))
      if (pending.has(child)) {
        rank.set(child, Math.max(level + 1, rank.get(child) ?? 0));
        pending.set(child, pending.get(child) - 1);
        if (!pending.get(child))
          queue.push(child);
      }
  }
  const order = new Map;
  const index = (row) => row.forEach((id, i) => order.set(id, i));
  rows.forEach(index);
  for (let pass = 0;pass < 6; pass++)
    for (const row of pass % 2 ? [...rows].reverse() : rows) {
      const average = new Map(row.map((id) => {
        const near = (pass % 2 ? from : to).get(id);
        return [id, near.length ? near.reduce((s, k) => s + order.get(k), 0) / near.length : order.get(id)];
      }));
      row.sort((a, b) => average.get(a) - average.get(b));
      index(row);
    }
  const positions = new Map;
  const width = Math.max(1, ...rows.map((row) => row.length));
  rows.forEach((row, j) => row.forEach((id, i) => positions.set(id, { x: (i + (width - row.length) / 2) * gap, y: j * step })));
  return positions;
}
function drawing(mode, vertices, links, focus) {
  const nodes = [...vertices].sort(byId);
  if (mode === "hierarchy")
    return hierarchy(nodes, links);
  const points = new Map;
  if (mode === "caseboard") {
    const columns = Math.ceil(Math.sqrt(nodes.length));
    nodes.forEach((v, i) => points.set(v.id, v.posX != null || v.posY != null ? { x: v.posX ?? 0, y: v.posY ?? 0 } : { x: i % columns * gap, y: Math.floor(i / columns) * step }));
    return points;
  }
  const { from, to } = neighbours(nodes, links);
  const degree = (v) => from.get(v.id).length + to.get(v.id).length;
  nodes.sort((a, b) => Number(b.id === focus) - Number(a.id === focus) || degree(b) - degree(a));
  const centre = nodes.shift();
  if (!centre)
    return points;
  const radius = Math.ceil((Math.sqrt(1 + nodes.length * 4 / 3) - 1) / 2) * gap;
  points.set(centre.id, { x: radius, y: radius });
  for (let ring = 1, start = 0;start < nodes.length; ring++) {
    const count = Math.min(nodes.length - start, ring * 6);
    for (let i = 0;i < count; i++) {
      const angle = 2 * Math.PI * i / count - Math.PI / 2;
      points.set(nodes[start++].id, { x: radius + ring * gap * Math.cos(angle), y: radius + ring * gap * Math.sin(angle) });
    }
  }
  return points;
}
function linkText(link) {
  return [link.label ?? link.kind, link.polarity, link.tension != null ? "Tension " + link.tension : undefined].filter(Boolean).join(" · ");
}
function GraphCanvas({ node }) {
  const { host } = useView();
  return u3(Board, {
    node
  }, JSON.stringify([node.boardId, node.mode, host.worldId, host.branchId, host.realityId, host.seatId, host.veil, host.povEntityId]));
}
function Board({ node }) {
  const { host, mobile, readOnly } = useView(), board = node.mode === "caseboard";
  const [canvas, display] = d2(!mobile), [lens, filter] = d2(""), [query, search] = d2("");
  const [selected, select] = d2(""), [focus, centre] = d2(""), [scale, zoom] = d2(1);
  const [editing, edit] = d2(false), [title, name] = d2(""), [note, write] = d2("");
  const [active, drag] = d2();
  const [revision, refresh] = d2();
  const [local, layout] = d2({});
  const dragStart = T2(undefined);
  const scroller = T2(null);
  const buttons = T2(new Map);
  const pages = usePages(), action = useAction();
  const { worldId, branchId, seatId, veil, realityId, asOfStateSeq } = host;
  const client = b2(() => worldId && branchId ? createHttpPlayClient({
    worldId,
    branchId,
    seatId,
    principalKind: veil === "open" ? "owner" : "seat_player",
    veilOpen: veil === "open"
  }) : undefined, [worldId, branchId, seatId, veil]);
  const writable = board && !readOnly && !!client;
  const cut = revision == null || readOnly ? asOfStateSeq : Math.max(asOfStateSeq ?? 0, revision);
  const pins = useRead(async (signal) => {
    if (!board || !client)
      return;
    const q = new URLSearchParams({ boardId: node.boardId ?? "default", q: query });
    if (pages.cursor)
      q.set("cursor", pages.cursor);
    return readPage({ ...host, asOfStateSeq: cut }, path, q, signal);
  }, [board, client, node.boardId, query, pages.cursor, cut, realityId], query ? 180 : 0);
  const saved = b2(() => new Map(pins.data?.items.map((p) => [p.pinId, p])), [pins.data]);
  const all = b2(() => {
    const merged = new Map(node.nodes.map((v) => [v.id, v]));
    for (const pin of saved.values())
      merged.set(pin.pinId, {
        ...merged.get(pin.pinId),
        id: pin.pinId,
        label: pin.title,
        group: names2[pin.sourceKind],
        summary: pin.excerptMd,
        posX: pin.posX,
        posY: pin.posY,
        ...pin.sourceKind === "entity" && { entityId: pin.sourceRef }
      });
    return [...merged.values()];
  }, [node.nodes, saved]);
  const lenses = [...new Set([...all, ...node.edges].flatMap((v) => v.lens ? [v.lens] : []))];
  const vertices = b2(() => all.filter((n) => (!lens || !n.lens || lens === n.lens) && [n.label, n.summary, n.group].join(" ").toLowerCase().includes(query.toLowerCase())), [all, lens, query]);
  const byKey = new Map(vertices.map((v) => [v.id, v]));
  const links = b2(() => {
    const ids = new Set(vertices.map((v) => v.id));
    return node.edges.filter((e) => ids.has(e.from) && ids.has(e.to) && (!lens || !e.lens || e.lens === lens));
  }, [node.edges, vertices, lens]);
  const auto = b2(() => drawing(node.mode, vertices, links, focus), [node.mode, vertices, links, focus]);
  F2(() => {
    const el = scroller.current;
    if (!canvas || !el || node.mode === "caseboard")
      return;
    const root = auto.values().next().value;
    if (root)
      el.scrollTo(root.x * scale + gap / 2 - el.clientWidth / 2, root.y * scale + step / 2 - el.clientHeight / 2);
  }, [canvas, auto, node.mode]);
  const at = (id) => active?.id === id ? active.point : Object.hasOwn(local, id) ? local[id] : auto.get(id);
  const coords = vertices.map((v) => at(v.id));
  const width = Math.max(0, ...coords.map((p) => p.x)) * scale + gap + 36;
  const height = Math.max(0, ...coords.map((p) => p.y)) * scale + step + 36;
  const centreOf = (id) => ({ x: at(id).x * scale + gap / 2, y: at(id).y * scale + step / 2 });
  const current = byKey.get(selected), pin = saved.get(selected);
  const groups = new Map;
  for (const v of vertices) {
    const key = v.group ?? "Connections";
    if (!groups.has(key))
      groups.set(key, []);
    groups.get(key).push(v);
  }
  const busy = action.busy;
  function save(data, remove = false) {
    if (!writable || !client)
      return;
    action.run(async () => {
      const body = { realityId, expectedHeadSeq: pins.data?.asOfStateSeq ?? cut };
      const result = await client.write(remove ? path + "/" + encodeURIComponent(data.pinId) : path, remove ? body : { ...body, ...data }, undefined, remove ? "DELETE" : "POST");
      refresh(result.headSeq);
      if (remove)
        select("");
      if (editing) {
        name("");
        write("");
        edit(false);
        search("");
        pages.reset();
      }
      await host.refresh?.();
    });
  }
  function move(id, point) {
    const prior = saved.get(id);
    if (prior) {
      const { pinId, sourceKind, sourceRef, title, boardId } = prior;
      save({ pinId, sourceKind, sourceRef, title, boardId, posX: point.x, posY: point.y });
    } else
      layout((old) => ({ ...old, [id]: point }));
  }
  function go(id) {
    select(id);
    const { x, y } = centreOf(id), el = scroller.current;
    if (el)
      el.scrollTo(x - el.clientWidth / 2, y - el.clientHeight / 2);
  }
  return u3("section", {
    class: "ws-spatial stack",
    children: [
      u3("div", {
        class: "row",
        children: [
          u3("input", {
            type: "search",
            value: query,
            placeholder: board ? "Find evidence" : "Find a connection",
            "aria-label": "Search graph",
            onInput: (e) => {
              search(e.currentTarget.value);
              pages.reset();
            }
          }),
          !!lenses.length && u3("label", {
            children: [
              "Perspective",
              u3("select", {
                value: lens,
                onChange: (e) => filter(e.currentTarget.value),
                children: [
                  u3("option", {
                    value: "",
                    children: "All known"
                  }),
                  lenses.map((l) => u3("option", {
                    children: l
                  }))
                ]
              })
            ]
          }),
          u3("button", {
            "aria-pressed": !canvas,
            onClick: () => display(false),
            children: "List / Group"
          }),
          u3("button", {
            "aria-pressed": canvas,
            onClick: () => display(true),
            children: "Canvas"
          }),
          writable && u3("button", {
            disabled: busy,
            onClick: () => edit(true),
            children: "Add clue"
          })
        ]
      }),
      u3(ToolbarActions, {
        actions: node.actions ?? []
      }),
      action.error && u3("p", {
        role: "alert",
        children: explain(action.error)
      }),
      busy && u3("output", {
        children: "Saving to Caseboard…"
      }),
      board && client && !pins.data && u3(ReadStatus, {
        ...pins,
        label: "Caseboard pins"
      }),
      !vertices.length && (!board || !client || pins.data) && u3("p", {
        children: query ? "No matches. Try another search." : "No visible connections yet."
      }),
      !!vertices.length && (canvas ? u3(M, {
        children: [
          u3("div", {
            class: "row",
            children: [
              u3("button", {
                onClick: () => zoom(Math.max(0.6, scale - 0.2)),
                "aria-label": "Zoom out",
                children: "−"
              }),
              u3("button", {
                onClick: () => {
                  zoom(1);
                  centre("");
                  layout({});
                  scroller.current?.scrollTo(0, 0);
                },
                children: "Reset view"
              }),
              u3("button", {
                onClick: () => zoom(Math.min(3, scale + 0.2)),
                "aria-label": "Zoom in",
                children: "+"
              }),
              u3("label", {
                children: [
                  "Find on canvas",
                  u3("select", {
                    value: current?.id ?? "",
                    onChange: (e) => go(e.currentTarget.value),
                    children: [
                      u3("option", {
                        value: "",
                        disabled: true,
                        children: "Choose"
                      }),
                      vertices.map((v) => u3("option", {
                        value: v.id,
                        children: v.label
                      }))
                    ]
                  })
                ]
              })
            ]
          }),
          u3("div", {
            ref: scroller,
            class: "ws-web",
            "data-mode": node.mode,
            children: u3("div", {
              style: { width, height, position: "relative" },
              children: [
                u3("svg", {
                  width,
                  height,
                  "aria-label": "Connections",
                  children: links.map((e) => {
                    const a = centreOf(e.from), b = centreOf(e.to), hot = e.from === selected || e.to === selected;
                    const stroke = e.kind === "contradicts" || e.polarity === "negative" ? "var(--tone-neg)" : e.kind === "supports" || e.polarity === "positive" ? "var(--tone-pos)" : "var(--fg-muted)";
                    const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2;
                    return u3("g", {
                      children: [
                        u3("title", {
                          children: linkText(e)
                        }),
                        u3("path", {
                          d: "M" + a.x + " " + a.y + " L" + b.x + " " + b.y,
                          stroke,
                          strokeDasharray: e.kind === "suspect" ? "5 4" : e.polarity === "negative" ? "10 4" : undefined,
                          strokeWidth: (hot ? 3 : 1.5) + Math.min(4, Math.abs(e.tension ?? 0) * 2)
                        }),
                        u3("path", {
                          transform: "translate(" + x + " " + y + ") rotate(" + Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI + ")",
                          d: "M-7 -6 L6 0 L-7 6Z",
                          fill: stroke
                        }),
                        (hot || board) && u3("text", {
                          x,
                          y: y - 9,
                          textAnchor: "middle",
                          children: e.label ?? e.kind
                        })
                      ]
                    });
                  })
                }),
                vertices.map((v, index) => {
                  const pos = centreOf(v.id), free = !busy && (node.mode === "network" || writable && saved.has(v.id));
                  const selected = current ? current.id === v.id : index === 0;
                  return u3("button", {
                    class: "ws-vertex",
                    "aria-pressed": current?.id === v.id,
                    "data-drag": free,
                    ref: (el) => {
                      if (el)
                        buttons.current.set(v.id, el);
                      else
                        buttons.current.delete(v.id);
                    },
                    tabIndex: selected ? 0 : -1,
                    onKeyDown: (event) => {
                      const count = vertices.length;
                      const next = event.key === "Home" ? 0 : event.key === "End" ? count - 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? (index + count - 1) % count : event.key === "ArrowRight" || event.key === "ArrowDown" ? (index + 1) % count : undefined;
                      if (next === undefined)
                        return;
                      event.preventDefault();
                      const id = vertices[next].id;
                      go(id);
                      buttons.current.get(id)?.focus({ preventScroll: true });
                    },
                    title: v.label,
                    style: { left: pos.x, top: pos.y, width: Math.max(92, Math.min(160, scale * 158)) },
                    onClick: () => select(v.id),
                    onPointerDown: (e) => {
                      if (!free || e.button !== 0)
                        return;
                      e.currentTarget.setPointerCapture(e.pointerId);
                      dragStart.current = { id: v.id, pointer: e.pointerId, left: e.clientX, top: e.clientY, start: at(v.id) };
                    },
                    onPointerMove: (e) => {
                      const d = dragStart.current;
                      if (!d || d.pointer !== e.pointerId)
                        return;
                      if (Math.hypot(e.clientX - d.left, e.clientY - d.top) < 6)
                        return;
                      d.point = { x: Math.max(0, d.start.x + (e.clientX - d.left) / scale), y: Math.max(0, d.start.y + (e.clientY - d.top) / scale) };
                      drag({ id: d.id, point: d.point });
                    },
                    onPointerCancel: () => {
                      dragStart.current = undefined;
                      drag(undefined);
                    },
                    onPointerUp: (e) => {
                      const d = dragStart.current;
                      if (d?.pointer !== e.pointerId)
                        return;
                      dragStart.current = undefined;
                      drag(undefined);
                      if (d.point)
                        move(d.id, d.point);
                    },
                    children: u3("span", {
                      children: v.label
                    })
                  }, v.id);
                })
              ]
            })
          })
        ]
      }) : u3("div", {
        class: "ws-grid",
        children: [...groups].map(([group, rows]) => u3("section", {
          class: "ws-panel stack",
          children: [
            u3("h4", {
              children: group
            }),
            rows.map((v) => u3("button", {
              "aria-pressed": selected === v.id,
              onClick: () => select(v.id),
              children: v.label
            }, v.id))
          ]
        }))
      })),
      current && u3("aside", {
        class: "ws-panel stack",
        children: [
          u3("h4", {
            children: current.label
          }),
          current.summary && u3("p", {
            children: current.summary
          }),
          u3("div", {
            class: "row",
            children: [
              node.mode === "network" && u3("button", {
                onClick: () => {
                  centre(current.id);
                  layout({});
                },
                children: "Centre network here"
              }),
              current.entityId && u3("button", {
                onClick: () => host.openEntity(current.entityId),
                children: "Inspect"
              }),
              writable && pin && u3(M, {
                children: [
                  [[0, -1, "↑"], [-1, 0, "←"], [1, 0, "→"], [0, 1, "↓"]].map(([dx, dy, label]) => u3("button", {
                    "aria-label": "Move " + label,
                    disabled: busy,
                    onClick: () => move(current.id, {
                      x: Math.max(0, at(current.id).x + dx * gap),
                      y: Math.max(0, at(current.id).y + dy * step)
                    }),
                    children: label
                  })),
                  u3("button", {
                    disabled: busy,
                    onClick: () => {
                      if (confirm("Remove this pin from the board?"))
                        save(pin, true);
                    },
                    children: "Remove pin"
                  })
                ]
              })
            ]
          }),
          links.filter((e) => e.from === selected || e.to === selected).map((e) => {
            const out = e.from === selected, id = out ? e.to : e.from;
            return u3("button", {
              onClick: () => go(id),
              children: [
                out ? "→" : "←",
                " ",
                linkText(e),
                " · ",
                byKey.get(id)?.label
              ]
            });
          })
        ]
      }),
      board && u3(PageButtons, {
        ...pages,
        next: pins.data?.nextCursor ?? null
      }),
      editing && u3(Dialog, {
        drawer: true,
        title: "Add clue",
        busy,
        close: () => edit(false),
        children: u3("form", {
          class: "stack",
          onSubmit: (e) => {
            e.preventDefault();
            save({
              sourceKind: "manual",
              sourceRef: clueRef(),
              boardId: node.boardId,
              title: title.trim(),
              excerptMd: note
            });
          },
          children: [
            u3("label", {
              children: [
                "Title",
                u3("input", {
                  required: true,
                  maxLength: 512,
                  value: title,
                  onInput: (e) => name(e.currentTarget.value)
                })
              ]
            }),
            u3("label", {
              children: [
                "Details",
                u3("textarea", {
                  rows: 5,
                  value: note,
                  onInput: (e) => write(e.currentTarget.value)
                })
              ]
            }),
            action.error && u3("p", {
              role: "alert",
              children: explain(action.error)
            }),
            u3("button", {
              disabled: busy || !title.trim(),
              children: busy ? "Pinning…" : "Pin to Caseboard"
            })
          ]
        })
      })
    ]
  });
}

// src/studio/components/EntityQuickInspector.tsx
function label(value) {
  return words(value.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase()), "Details");
}
function fullRecord(host, entityId, { kind, inspectorTarget: target }) {
  const match = location.hash.match(/^(#\/w\/[^/?#]+\/b\/[^/?#]+)/);
  const root = host.worldId && host.branchId ? "#/w/" + encodeURIComponent(host.worldId) + "/b/" + encodeURIComponent(host.branchId) : match?.[1];
  if (!root)
    return;
  const area = kind === "person" ? "cast" : kind === "place" ? "map" : "belongings";
  const destination = target ? ["systems", target.blueprintId, target.targetSpecId].map(encodeURIComponent).join("/") : area + "/" + encodeURIComponent(entityId);
  const params = new URLSearchParams(location.hash.split("?")[1]);
  const query = new URLSearchParams;
  for (const key of ["asOfTurnSeq", "realityId", "seatId"])
    if (params.has(key))
      query.set(key, params.get(key));
  if (target) {
    query.set("entityId", entityId);
    query.set("workspaceAppId", target.workspaceAppId);
  }
  if (host.realityId)
    query.set("realityId", host.realityId);
  return root + "/world/" + destination + (query.size ? "?" + query : "");
}
function EntityQuickInspector({ host, entityId, close, asOfStateSeq = host.asOfStateSeq }) {
  const scope = w2(View);
  const { data, error, refresh } = useRead((signal) => readPage({ ...host, asOfStateSeq }, "/entities/" + encodeURIComponent(entityId) + "/quick-inspector", new URLSearchParams, signal), [entityId, asOfStateSeq, host.worldId, host.branchId, host.veil, host.seatId, host.realityId]);
  const href = data && fullRecord(host, entityId, data);
  return u3(Dialog, {
    drawer: true,
    title: words(data?.displayName ?? "", "") || "Details",
    close,
    children: u3("div", {
      class: "stack fields",
      children: error ? u3("div", {
        role: "alert",
        children: [
          error instanceof PermissionRequired ? "You don’t have access to these details." : "Couldn’t load these details.",
          u3("button", {
            onClick: refresh,
            children: "Retry"
          })
        ]
      }) : !data ? u3("p", {
        role: "status",
        children: "Loading…"
      }) : u3(M, {
        children: [
          u3("dl", {
            class: "facts",
            children: [
              u3("div", {
                children: [
                  u3("dt", {
                    children: "Kind"
                  }),
                  u3("dd", {
                    children: label(data.kind)
                  })
                ]
              }),
              u3("div", {
                children: [
                  u3("dt", {
                    children: "Location"
                  }),
                  u3("dd", {
                    children: words(data.location?.displayName ?? "", "Unknown")
                  })
                ]
              }),
              u3("div", {
                children: [
                  u3("dt", {
                    children: "Ownership"
                  }),
                  u3("dd", {
                    children: data.ownership.length ? data.ownership.map((r) => u3("p", {
                      children: [
                        label(r.type),
                        " · ",
                        words(r.displayName, "Unknown")
                      ]
                    })) : "Unknown"
                  })
                ]
              }),
              !!data.roles.length && u3("div", {
                children: [
                  u3("dt", {
                    children: "Roles"
                  }),
                  u3("dd", {
                    children: data.roles.map((r) => u3("p", {
                      children: [
                        words(r.officeTitle ?? "", "Officer"),
                        " · ",
                        words(r.displayName, "Unknown")
                      ]
                    }))
                  })
                ]
              }),
              !!data.perceivedStance?.length && u3("div", {
                children: [
                  u3("dt", {
                    children: "Apparent stance"
                  }),
                  u3("dd", {
                    children: data.perceivedStance.map((r) => u3("p", {
                      children: [
                        u3("strong", {
                          children: label(r.claimFacet)
                        }),
                        " · ",
                        words(r.claimMd, r.stance ? label(r.stance) : "Unknown")
                      ]
                    }))
                  })
                ]
              })
            ]
          }),
          scope && !scope.readOnly && host.worldId && host.branchId && u3(PinToCaseboard, {
            source: { sourceKind: "entity", sourceRef: entityId, title: data.displayName },
            client: createHttpPlayClient({
              worldId: host.worldId,
              branchId: host.branchId,
              seatId: host.seatId,
              principalKind: host.veil === "open" ? "owner" : "seat_player",
              veilOpen: host.veil === "open"
            })
          }),
          href ? u3("a", {
            class: "full-record",
            href,
            onClick: close,
            children: [
              words(data.inspectorTarget?.label ?? "", "Open Full Record"),
              " ↗"
            ]
          }) : u3("button", {
            onClick: () => {
              close();
              host.openEntity(entityId);
            },
            children: "Open Full Record ↗"
          }),
          Object.values(data.facets).flat().map((f) => u3("section", {
            class: "stack",
            children: [
              u3("h4", {
                children: words(f.title, "Details")
              }),
              u3(ViewSpecRenderer, {
                host: { ...host, asOfStateSeq: data.asOfStateSeq, realityId: data.realityId },
                scope: { readOnly: true },
                blueprintId: f.blueprintId,
                specId: f.specId,
                entityId,
                extensions: f.extensions,
                extensionFaults: f.extensionFaults,
                document: { nodes: f.nodes, hostSlot: f.hostSlot }
              })
            ]
          }))
        ]
      })
    })
  });
}

// src/studio/components/workspace.tsx
function field2(data, key) {
  return key.split(".").reduce((v, k) => v && typeof v === "object" && Object.hasOwn(v, k) ? v[k] : undefined, data);
}
function combine(page) {
  const faults = new Set((page.extensionFaults ?? []).map((f) => f.blueprintId));
  const columns = [], badges = [], sections = [], actions = [], tabs = [];
  for (const [blueprintId, ext] of Object.entries(page.extensions ?? {})) {
    let collect = function(parts, out) {
      if (ext.status !== "ok")
        return;
      for (const part of parts ?? []) {
        const key = part.query ?? slots.query ?? "";
        const data = key === slots.query || !key ? ext.data : ext.queries?.[key];
        if (!indexes.has(key))
          indexes.set(key, new Map((data ?? []).flatMap((r) => r.parentRecordId ? [[r.parentRecordId, r]] : [])));
        const index = indexes.get(key);
        out.push({ ...part, blueprintId, specId: part.specId ?? slots.subTabs?.[0]?.specId, tone(id) {
          const row = index.get(id), v = part.field ? field2(row?.data, part.field) : undefined;
          const tone = field2(v, "tone") ?? field2(row?.data, "tone");
          if (tone === "neg" || tone === "warn" || tone === "pos" || tone === "info")
            return tone;
        }, value(id) {
          const row = index.get(id);
          if (!row)
            return "";
          const v = part.field ? field2(row.data, part.field) : row.aggregate;
          const label = field2(v, "label") ?? field2(v, "prose");
          const unit = field2(v, "unit"), amount = field2(v, "value");
          if (typeof label === "string")
            return words(label, "");
          if (typeof unit === "string" && typeof amount === "number")
            return words(amount + " " + unit, "");
          return typeof v === "number" ? String(v) : typeof v === "string" ? words(v, "") : "";
        } });
      }
    };
    if (ext.status === "faulted")
      faults.add(blueprintId);
    if (faults.has(blueprintId) || ext.status !== "ok" || !ext.slots)
      continue;
    const slots = ext.slots;
    const indexes = new Map;
    collect(slots.joinedColumns, columns);
    collect(slots.badges, badges);
    collect(slots.detailSections, sections);
    collect(slots.rowActions, actions);
    collect(slots.subTabs, tabs);
  }
  for (const list of [columns, badges, sections, actions, tabs])
    list.sort((a, b) => (a.priority ?? 0) - (b.priority ?? 0));
  return { columns, badges, sections, actions, tabs, faults };
}
function request(host, specId, blueprintId, signal, { q, filters, wholeWorld, actingAsOfficeId }, cursor, selectedId) {
  const params = new URLSearchParams;
  if (wholeWorld)
    params.set("scope", "world");
  if (actingAsOfficeId)
    params.set("actingAsOfficeId", actingAsOfficeId);
  if (blueprintId)
    params.set("blueprintId", blueprintId);
  if (q)
    params.set("q", q);
  if (Object.keys(filters).length)
    params.set("filters", JSON.stringify(filters));
  if (cursor)
    params.set("cursor", cursor);
  if (selectedId)
    params.set("selectedId", selectedId);
  return readPage(host, "/viewspecs/" + encodeURIComponent(specId), params, signal);
}
var empty = { q: "", filters: {} };
function aborted(error) {
  return error instanceof Error && error.name === "AbortError";
}
function ExtensionView({ selection, host, scope }) {
  const { part, id } = selection;
  const [page, load] = d2();
  const [failed, fail] = d2(false), [attempt, retry] = d2(0);
  A(() => {
    const controller = new AbortController;
    const { signal } = controller;
    fail(false);
    async function fetchPanel() {
      if (!part.specId)
        throw Error("Choose a view.");
      const next = await request(host, part.specId, part.blueprintId, signal, { ...empty, actingAsOfficeId: host.actingAsOfficeId }, undefined, id);
      if (!next.spec)
        throw Error("View unavailable.");
      if (part.verb) {
        let action = function(value) {
          if (!value || typeof value !== "object")
            return;
          if ("type" in value && (value.type === "VerbForm" || value.type === "ActionButton")) {
            const n = value;
            if (n.verb === part.verb || n.verb.endsWith("." + part.verb))
              return n;
            return;
          }
          for (const [key, child] of Object.entries(value))
            if (!["defaults", "args", "cells"].includes(key)) {
              const result = action(child);
              if (result)
                return result;
            }
        };
        const form = action(next.spec.nodes);
        if (!form)
          throw Error("Action unavailable.");
        if (form.type === "VerbForm" && selection.parentTable && id) {
          const references = form.fields.filter((f) => f.kind === "entity_query" && f.blueprintTable === selection.parentTable && !f.allowMultiple);
          if (references.length === 1)
            form.defaults = { ...form.defaults, [references[0].key]: id };
        }
        next.spec = { ...next.spec, nodes: [form] };
      }
      if (!signal.aborted)
        load(next);
    }
    fetchPanel().catch((error) => {
      if (!signal.aborted && !aborted(error))
        fail(true);
    });
    return () => controller.abort();
  }, [attempt, part.key, id, host.asOfStateSeq, host.actingAsOfficeId]);
  if (failed)
    return u3("div", {
      role: "alert",
      children: [
        part.label,
        " couldn’t load. ",
        u3("button", {
          onClick: () => retry(attempt + 1),
          children: "Retry"
        })
      ]
    });
  if (!page)
    return u3("p", {
      role: "status",
      children: [
        "Loading ",
        part.label,
        "…"
      ]
    });
  const owner = host.forBlueprint?.(part.blueprintId);
  return u3(ViewSpecRenderer, {
    document: page,
    host: owner ?? host,
    scope: { ...scope, readOnly: scope?.readOnly || !owner }
  });
}
function project(page) {
  const spec = page.spec;
  if (!spec || !Array.isArray(spec.nodes))
    return spec;
  if (spec.nodes.some((n) => !n || typeof n !== "object"))
    return spec;
  const records = new Map(page.items?.map((r) => [r.recordId, r.data]));
  const nodes = spec.nodes.map((node) => {
    if (node.type !== "TimelineList" && node.type !== "LedgerTable" && node.type !== "MatrixGrid")
      return node;
    const pagination = { ...node.pagination, ...!spec.partialAudienceStrip && page.nextCursor && { next: page.nextCursor } };
    if (node.type === "TimelineList" && Array.isArray(node.items) && node.items.every((i) => i && typeof i === "object"))
      return { ...node, pagination, items: node.items.map((i) => {
        const data = records.get(i.id), turn = field2(data, "turnSeq"), date = field2(data, "storyDate");
        const receipt = field2(data, "sourceReceiptRef") ?? field2(data, "receiptId");
        return {
          ...i,
          ...typeof date === "string" ? { storyDate: date } : typeof turn === "number" && { storyDate: "Turn " + turn },
          ...typeof receipt === "string" && { sourceReceiptRef: receipt }
        };
      }) };
    if (node.type === "LedgerTable" && "statusBadgeColumn" in node && Array.isArray(node.rows) && node.rows.every((r) => r && typeof r === "object")) {
      const { statusBadgeColumn: key, ...table } = node;
      if (typeof key === "string")
        return { ...table, pagination, rows: node.rows.map((row) => {
          const v = row.cells?.[key];
          return !row.badge && typeof v === "string" ? { ...row, badge: { label: v } } : row;
        }) };
    }
    return { ...node, pagination };
  });
  if (spec.readOnlyCopy && nodes.some((n) => n.type === "Callout" && n.title === "Read only" && n.body === spec.readOnlyCopy)) {
    const { readOnlyCopy, ...projected } = spec;
    return { ...projected, nodes };
  }
  return { ...spec, nodes };
}
function WorkspaceSettlement({ specId, blueprintId, host, store }) {
  const [, redraw] = d2(0);
  const veil = host.veil === "open" ? "showrunner" : "down";
  const scoped = store && store.scope.worldId === host.worldId && store.scope.branchId === host.branchId && store.scope.veil === veil ? store : undefined;
  A(() => {
    if (!scoped)
      return;
    try {
      const detach = scoped.subscribe(() => redraw((n) => n + 1));
      return () => {
        try {
          detach();
        } catch (error) {
          if (!aborted(error))
            throw error;
        }
      };
    } catch (error) {
      if (!aborted(error))
        throw error;
    }
  }, [scoped]);
  const snapshot = scoped?.snapshot;
  const read = !!host.get && (!scoped || snapshot?.veil === "down" && snapshot.settlementStatus === "updating");
  const status = useRead(async (signal) => {
    if (read)
      return host.get("/promises?limit=1", signal);
  }, [read, scoped, host.worldId, host.branchId, host.seatId, host.realityId, veil, scoped?.headStateSeq ?? host.asOfStateSeq]);
  const result = status.data;
  if (aborted(status.error))
    return null;
  if (read && status.error)
    return u3("div", {
      class: "row",
      role: "status",
      children: [
        "Update status unavailable.",
        u3("button", {
          onClick: status.refresh,
          children: "Retry"
        })
      ]
    });
  const matches = (ids) => ids.includes(specId) || !!blueprintId && (ids.includes(blueprintId) || ids.includes(blueprintId + ":" + specId));
  let turnSeq;
  if (veil === "down") {
    if (!read || result?.veil !== "down" || !result.updating || !matches(result.witnessedWorkspaceIds))
      return null;
  } else {
    const settlement = snapshot?.veil === "showrunner" ? snapshot.settlement : result?.veil === "showrunner" ? result : undefined;
    if (!settlement || settlement.stage === "idle" || !matches(settlement.affectedWorkspaceIds))
      return null;
    turnSeq = settlement.settlingTurnSeq;
  }
  return u3("p", {
    class: "workspace-settlement",
    role: "status",
    children: veil === "down" ? "World updating…" : turnSeq != null ? "Settling Turn #" + turnSeq + " · updating…" : "Updating world details…"
  });
}
function useWorkspace(input, source, scope) {
  const [active, show] = d2();
  const current = b2(() => active?.input === input ? active : { page: input, trail: [], filter: empty }, [active, input]);
  const { page, trail, filter } = current;
  const [pending, wait] = d2(false), [error, fail] = d2("");
  const [selection, select] = d2();
  const [entity, inspect] = d2("");
  const controller = T2(undefined);
  const specId = page.specId ?? page.spec?.specId;
  const slot = page.spec?.hostSlot;
  const embedded = slot && slot !== "world.systems.workspace";
  const connected = !!source.get || !!branchBase(source);
  const remote = !!specId && connected && !scope?.readOnlyCompanion;
  const host = b2(() => ({
    ...source,
    specId,
    blueprintId: page.blueprintId,
    povEntityId: page.povEntityId ?? source.povEntityId ?? source.seatId,
    activePlaceId: page.activePlaceId,
    selectedId: page.selectedId,
    grants: page.offices?.find((o) => o.id === page.actingAsOfficeId)?.grants,
    account(id) {
      const r = [...page.items ?? [], ...Object.values(page.related ?? {}).flatMap((p) => p.items)].find((r) => r.recordId === id && r.tableId === "accounts");
      const currency = field2(r?.data, "currency"), minorUnits = field2(r?.data, "minorUnits");
      return typeof currency === "string" && typeof minorUnits === "number" ? { currency, minorUnits } : undefined;
    },
    actingAsOfficeId: page.actingAsOfficeId,
    entityId: page.entityId ?? source.entityId,
    asOfStateSeq: page.asOfStateSeq ?? source.asOfStateSeq,
    realityId: page.realityId ?? source.realityId,
    ...connected && !scope?.readOnlyCompanion && { openEntity: inspect }
  }), [source, specId, page, page.blueprintId, page.povEntityId, page.actingAsOfficeId, page.entityId, page.asOfStateSeq, page.realityId, connected, scope?.readOnlyCompanion]);
  const parts = b2(() => combine(page), [page]);
  const document2 = b2(() => project(page), [page]);
  async function load(next, search, extension, wake = false) {
    if (!specId)
      return;
    controller.current?.abort();
    const { signal } = controller.current = new AbortController;
    wait(true);
    fail("");
    try {
      const reader = wake ? { ...host, asOfStateSeq: undefined } : host;
      let result;
      if (embedded && page.blueprintId) {
        const params = slotParams(reader, page.blueprintId, specId, next.at(-1));
        const response = await readPage(reader, "/viewspecs/" + encodeURIComponent(slot), params, signal);
        const card = response.items.find((c) => c.specId === specId && c.blueprintId === page.blueprintId);
        if (!card)
          throw Error("Unavailable");
        result = {
          ...card,
          spec: card.viewSpec,
          asOfStateSeq: response.asOfStateSeq,
          realityId: response.realityId,
          entityId: card.entityId ?? host.entityId
        };
      } else
        result = await request(reader, specId, page.blueprintId, signal, search, next.at(-1));
      if (!result.spec)
        throw Error("Unavailable");
      if (extension) {
        const fixed = result.extensions?.[extension];
        if (!fixed || fixed.status !== "ok")
          throw Error("Unavailable");
        result = {
          ...page,
          extensions: { ...page.extensions, [extension]: fixed },
          extensionFaults: page.extensionFaults?.filter((f) => f.blueprintId !== extension)
        };
      }
      if (!signal.aborted)
        show({ input, page: result, trail: next, filter: search });
    } catch (error) {
      if (!signal.aborted && !aborted(error))
        fail(extension ? "This addition is still unavailable." : "Couldn’t update this view. Refresh to try again.");
    } finally {
      if (!signal.aborted)
        wait(false);
    }
  }
  A(() => {
    wait(false);
    fail("");
    return () => controller.current?.abort();
  }, [input]);
  A(() => {
    if (scope?.readOnlyCompanion || !source.refresh && !remote)
      return;
    let timer;
    const wake = () => {
      clearTimeout(timer);
      if (globalThis.document.visibilityState === "hidden")
        return;
      timer = setTimeout(() => {
        if (source.refresh)
          Promise.resolve().then(() => source.refresh()).catch((error) => {
            if (!aborted(error))
              fail("Couldn’t refresh this view.");
          });
        else
          load([], filter, undefined, true);
      }, 40);
    };
    globalThis.document.addEventListener("visibilitychange", wake);
    window.addEventListener("pageshow", wake);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pageshow", wake);
      globalThis.document.removeEventListener("visibilitychange", wake);
    };
  }, [source, page, remote]);
  const reader = b2(() => {
    const bind = (a, args) => page.actingAsOfficeId && a.audience === "pov_actor" ? { ...args, actingAsOfficeId: page.actingAsOfficeId } : args;
    return {
      ...host,
      preview: (a, args, signal) => host.preview(a, bind(a, args), signal),
      commit: (a, args) => host.commit(a, bind(a, args)),
      page: (cursor) => {
        if (!remote)
          return source.page(cursor, host.asOfStateSeq);
        const prev = trail.at(-2) ?? "";
        load(trail.length && cursor === prev ? trail.slice(0, -1) : [...trail, cursor], filter);
      }
    };
  }, [host, current.page, remote, trail]);
  const composition = {
    ...parts,
    select: (part, id) => {
      const table = page.items?.find((item) => item.recordId === id)?.tableId;
      select({ part, id, parentTable: table && page.blueprintId ? page.blueprintId + ":" + table : undefined });
    },
    actions: scope?.readOnly || scope?.readOnlyCompanion || !source.forBlueprint ? [] : parts.actions,
    previous: remote && trail.length ? () => void load(trail.slice(0, -1), filter) : undefined,
    detail: remote && !embedded && (page.spec?.workspace?.detailQuery || page.spec?.partialAudienceStrip) ? async (id, signal) => {
      const result = await request(host, specId, page.blueprintId, signal, filter, trail.at(-1), id);
      if (!result.spec)
        throw Error("Unavailable");
      return { ...result.spec, nodes: result.spec.nodes.filter((n) => n.type !== "LedgerTable") };
    } : undefined,
    search: remote && !embedded && (page.spec?.workspace?.query || page.spec?.partialAudienceStrip) ? (search) => void load([], { ...filter, ...search }) : undefined
  };
  async function retry(id) {
    try {
      if (source.retryExtension)
        await source.retryExtension(id, host.asOfStateSeq);
      else if (remote)
        await load(trail, filter, id);
      else if (source.refresh)
        await source.refresh();
      else
        fail("Reconnect to the world to retry this addition.");
    } catch (error) {
      if (!aborted(error))
        fail("This addition is still unavailable.");
    }
  }
  const tab = selection && !selection.id ? selection.part : undefined;
  const header = u3(M, {
    children: [
      scope?.hostSlot === "world.systems.workspace" && !scope.readOnly && !scope.readOnlyCompanion && !embedded && specId && host.veil && u3(WorkspaceSettlement, {
        specId,
        blueprintId: page.blueprintId ?? input.blueprintId,
        host,
        store: input.liveStore
      }),
      [...parts.faults].map((id) => u3("div", {
        class: "row extension-warning",
        role: "status",
        children: [
          words(id.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[.-]/g, " ").replace(/^./, (c) => c.toUpperCase()), "This addition"),
          " couldn’t load ·",
          u3("button", {
            disabled: pending,
            onClick: () => retry(id),
            children: "Retry"
          })
        ]
      }, id)),
      error && u3("p", {
        role: "alert",
        children: error
      }),
      pending && u3("small", {
        role: "status",
        children: "Updating…"
      }),
      !!parts.tabs.length && u3("nav", {
        class: "row segments",
        "aria-label": "Views",
        children: [
          u3("button", {
            "aria-pressed": !tab,
            onClick: () => select(undefined),
            children: page.spec?.title ?? "Overview"
          }),
          parts.tabs.length <= 4 && parts.tabs.map((p) => u3("button", {
            "aria-pressed": p.key === tab?.key,
            onClick: () => select({ part: p }),
            children: p.label
          })),
          parts.tabs.length > 4 && u3("select", {
            "aria-label": "More views",
            value: tab?.key ?? "",
            onChange: (e) => {
              const part = parts.tabs.find((t) => t.key === e.currentTarget.value);
              select(part ? { part } : undefined);
            },
            children: [
              u3("option", {
                value: "",
                children: "Choose view ▾"
              }),
              parts.tabs.map((p) => u3("option", {
                value: p.key,
                children: p.label
              }))
            ]
          })
        ]
      })
    ]
  });
  const panel = selection && u3(ExtensionView, {
    selection,
    host,
    scope
  }, selection.part.key + selection.id);
  return {
    host: reader,
    composition,
    document: document2,
    header,
    entity,
    inspect,
    page,
    switchScope: remote && !embedded && !pending ? (wholeWorld, actingAsOfficeId) => {
      select(undefined);
      load([], { ...filter, wholeWorld, actingAsOfficeId });
    } : undefined,
    tab: tab && panel,
    dialog: selection?.id && u3(Dialog, {
      drawer: true,
      title: selection.part.label,
      close: () => select(undefined),
      children: panel
    })
  };
}

// src/studio/components/workspace-studio.css
var workspace_studio_default = `/* UX §4. Fit each reading order inside its host, including a narrow drawer. */
:is(.studio,[data-voice]) .full-record { display:inline-flex;align-items:center;justify-content:center;
  min-width:44px;min-height:44px;color:var(--accent);font-weight:650; }
:is(.studio,[data-voice]) .canvas .connections { height:clamp(340px,56dvh,680px); }
:is(.studio,[data-voice]) .full-stage .canvas .connections { height:clamp(260px,74dvh,860px); }
:is(.studio,[data-voice]) .view[data-workspace] { grid-template-columns:minmax(0,1fr); }
:is(.studio,[data-voice]) .view[hidden] { display:none; }
:is(.studio,[data-voice]) .chapter .view[data-workspace] { grid-template-columns:minmax(0,1fr);align-items:start; }
:is(.studio,[data-voice]) .chapter .view[data-workspace="dossier"]:not([data-compact="true"]) { grid-template-columns:minmax(0,1fr) auto; }
:is(.studio,[data-voice]) .view[data-workspace="dossier"] > :is(.progress,.clocks,details,section,:first-child) { grid-column:1/-1; }
:is(.studio,[data-voice]) .ledger-card { cursor:pointer;display:grid;gap:4px;padding:10px 14px; }
:is(.studio,[data-voice]) .ledger-card .card-line { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,max-content);align-items:baseline;gap:10px; }
:is(.studio,[data-voice]) .card-line > :last-child { text-align:end;max-width:40vw;overflow-wrap:anywhere;font-variant-numeric:tabular-nums; }
:is(.studio,[data-voice]) .ledger-card .entry-title { text-align:start;font-size:var(--text-sm);padding:2px; }
:is(.studio,[data-voice]) .card-line:first-child > div { display:flex;align-items:center;padding-inline-start:0!important; }
:is(.studio,[data-voice]) .card-line:nth-child(2) { font-size:var(--text-sm);color:var(--fg-muted); }
:is(.studio,[data-voice]) .ledger-filters > * { flex:1 1 130px;max-width:100%; }
:is(.studio,[data-voice]) .ledger-window th { position:sticky;top:0;z-index:1;background:var(--bg-surface); }
:is(.studio,[data-voice]) .ledger-window th[scope="row"] { position:sticky;left:0;top:auto;z-index:auto; }
:is(.studio,[data-voice]) .ledger-window button[aria-label="More actions"] { min-width:44px;min-height:44px; }
:is(.studio,[data-voice]) .board-lanes > section { align-content:start; }
:is(.studio,[data-voice]) .board-lanes [draggable="true"] { cursor:grab; }
:is(.studio,[data-voice]) .board-lanes h4 button { text-align:start; }
:is(.studio,[data-voice]) .entity-picker [role="listbox"] { max-height:calc(var(--vvh,var(--panel-height,100dvh)) * .32);overflow:auto; }
:is(.studio,[data-voice]) .entity-picker [role="option"] { width:100%;display:flex;text-align:start;align-items:center;gap:12px;border:1px solid transparent; }
:is(.studio,[data-voice]) .entity-picker [data-active="true"] { border-color:var(--accent); }
:is(.studio,[data-voice]) .entity-picker [aria-selected="true"] { background:var(--bg-surface); }
:is(.studio,[data-voice]) .entity-picker small { display:block; }
:is(.studio,[data-voice]) .thumb { width:46px;flex:none; }
:is(.studio,[data-voice]) .thumb :is(img,svg) { width:100%;height:44px;object-fit:cover; }
:is(.studio,[data-voice]) .extension-warning { padding:8px 12px;border-inline-start:3px solid var(--tone-warn);background:var(--bg-surface); }
:is(.studio,[data-voice]) .full-stage { position:fixed;inset:0;margin:0;width:100vw;max-width:none;height:100dvh;max-height:none;
  border-radius:0;border:0;background:var(--bg-canvas);color:var(--fg-primary);
  padding: max(28px,env(safe-area-inset-top)) max(28px,env(safe-area-inset-right)) max(28px,env(safe-area-inset-bottom)) max(28px,env(safe-area-inset-left)); }
:is(.studio,[data-voice]) .full-stage > .dialog-head { position:sticky;top:0;padding:0 0 12px;z-index:4;background:var(--bg-canvas);margin-bottom:12px; }
:is(.studio,[data-voice]) .full-stage .floors { position:static; }
:is(.studio,[data-voice]) .full-stage .canvas > svg { height:clamp(220px,48dvh,760px); }
:is(.studio,[data-voice]) .canvas svg:focus-within [role="button"]:focus-visible { outline:3px solid var(--accent);outline-offset:4px; }
:is(.studio,[data-voice]) .studio-nav { display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding-block:6px; }
:is(.studio,[data-voice]) .studio-nav a { display:inline-flex;align-items:center;color:var(--accent);min-height:44px;padding:4px 12px;border-radius:var(--radius-sm);font-size:var(--text-sm); }
:is(.studio,[data-voice]) .studio-nav a[aria-current] { color:var(--fg-on-accent);background:var(--accent);text-decoration:none; }
@media(max-width:767px) {
  :is(.studio,[data-voice]) dialog.drawer {
    bottom:var(--kb-inset,var(--panel-inset,0px));
    max-height:calc(var(--vvh,var(--panel-height,100dvh)) * .9);
  }
  :is(.studio,[data-voice]) .drawer form footer { max-height:calc(var(--vvh,var(--panel-height,100dvh)) * .4);overflow:auto; }
  :is(.studio,[data-voice]) .chapter .view[data-workspace="dossier"]:not([data-compact="true"]) { grid-template-columns:minmax(0,1fr); }
  :is(.studio,[data-voice]) .ledger-window { overflow-x:hidden; }
  :is(.studio,[data-voice]) .card-line button.tree { min-width:44px; }
  :is(.studio,[data-voice]) .ledger-card .pill { max-width:100%;white-space:normal; }
  :is(.studio,[data-voice]) .floors { position:static; }
}
@media(pointer:coarse) {
  :is(.studio,[data-voice]) .view :is(button,input,select),:is(.studio,[data-voice]) .drawer :is(button,input,select),:is(.studio,[data-voice]) .full-stage button { min-height:44px; }
}

:is(.studio,[data-voice]) .workspace-settlement {
  margin:0; padding:var(--space-2) var(--space-3); border-inline-start:3px solid var(--tone-info);
  color:var(--tone-info); background:var(--bg-surface); font:var(--text-sm)/var(--leading-ui) var(--font-ui);
}

/* UX §13.3. All tracks shrink to their own panel, including in a 356px drawer. */
.ws-shell,.ws-shell *,.ws-grid > *,.ws-inbox > * { min-inline-size:0; overflow-wrap:anywhere; }
.ws-shell :is(button,select,summary,input:not([type="checkbox"])) { min-height:44px; min-width:min(44px,100%); max-width:100%; white-space:normal; }
.ws-controls { justify-content:space-between; }
.ws-controls label { flex:1 1 12rem; }
.ws-tabs { display:flex; gap:6px; overflow:auto; scrollbar-width:thin; }
.ws-tabs button { flex:0 0 auto; }
.ws-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,16rem),1fr)); gap:12px; }
.ws-panel { padding:14px; background:var(--bg-surface); color:var(--fg-primary); border:1px solid var(--border-subtle); border-radius:var(--radius-md); }
.ws-panel img { max-width:100%; object-fit:contain; }
.ws-stat { font-size:1.45rem; font-variant-numeric:tabular-nums; }
.ws-item { padding-block:8px; border-block-start:1px solid var(--border-subtle); justify-content:space-between; }
.ws-item small { display:block; }
.ws-inbox { display:grid; grid-template-columns:minmax(10rem,30%) minmax(0,1fr); align-items:start; gap:16px; }
.ws-inbox[data-mobile="true"] { grid-template-columns:minmax(0,1fr); }
.ws-inbox nav button { text-align:start; }
.ws-thread { overflow:auto; max-height:58dvh; overscroll-behavior:contain; }
.ws-thread article { width:fit-content; max-width:90%; }
.ws-thread article[data-outgoing="true"] { margin-inline-start:auto; border-inline-end:3px solid var(--accent); }
.ws-thread p { white-space:pre-wrap; }
.ws-toolbar { display:flex; flex-wrap:wrap; align-items:center; gap:var(--space-2); }
.ws-toolbar > .action { max-width:100%; }

.ws-spatial { min-width:0; max-width:100%; overflow-wrap:anywhere; }
.ws-spatial :is(input,select,label,button) { max-width:100%; min-width:0; min-height:44px; white-space:normal; }
.ws-spatial label { display:grid; gap:3px; }
.ws-spatial .row { align-items:end; flex-wrap:wrap; gap:6px; }
.ws-map,.ws-web { position:relative; isolation:isolate; border:1px solid var(--border-control); border-radius:var(--radius-md);
  height:clamp(18rem,56dvh,52rem); width:100%; box-sizing:border-box; background:var(--bg-surface); }
.ws-map { overflow:hidden; user-select:none; cursor:grab; }
.ws-map:active { cursor:grabbing; }
.ws-map[data-full="true"] { height:65dvh; }
.ws-map > :is(svg,img,.ws-underlay,.ws-scale,.ws-crosshair) { position:absolute; pointer-events:none; max-width:none; max-height:none; }
.ws-map > svg { inset:0; }
.ws-underlay img { width:100%; height:100%; max-width:none; max-height:none; object-fit:fill; }
.ws-map .ws-pin,.ws-web .ws-vertex { position:absolute; transform:translate(-50%,-50%); font-weight:600; text-align:center;
  color:var(--fg-primary); background:var(--bg-elevated); border:2px solid var(--accent); box-shadow:var(--shadow-card); }
.ws-map .ws-pin { width:44px; height:44px; border-radius:50%; padding:0; }
.ws-scale { bottom:8px; left:8px; display:grid; gap:3px; color:var(--fg-primary); background:var(--bg-surface); padding:6px; }
.ws-scale i { border:solid currentColor; border-width:0 2px 2px; height:5px; }
.ws-crosshair { top:50%; left:50%; transform:translate(-50%,-50%); font-size:24px; background:var(--bg-surface); }
.ws-half { max-height:48dvh; overflow:auto; }
.ws-half label { min-height:44px; }
.ws-web { overflow:auto; overscroll-behavior:contain; }
.ws-web[data-mode="caseboard"] { background-image:radial-gradient(var(--border-control) 1px,transparent 1px); background-size:16px 16px; }
.ws-web svg { position:absolute; max-width:none; pointer-events:none; }
.ws-web text { fill:var(--fg-primary); stroke:var(--bg-surface); stroke-width:5px; paint-order:stroke; font-size:.85rem; }
.ws-web .ws-vertex { min-height:54px; padding:8px; }
.ws-vertex[aria-pressed="true"] { outline:3px solid var(--fg-primary); outline-offset:1px; }
.ws-web .ws-vertex[data-drag="true"] { cursor:grab; touch-action:none; user-select:none; }
.ws-web .ws-vertex[data-drag="true"]:active { cursor:grabbing; z-index:2; }
.ws-vertex span { display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
@media (max-width:767px) {
  .ws-map,.ws-web { height:52dvh; }
  .ws-spatial input[type="search"] { width:100%; }
}
`;

// src/studio/components/ViewSpecRenderer.tsx
function primitive(node) {
  switch (node.type) {
    case "WorkspaceShell":
      return u3(WorkspaceShell, {
        nodes: node.children,
        children: node.title && u3("h3", {
          children: node.title
        })
      });
    case "PortfolioHeader":
      return u3(PortfolioHeader, {
        node
      });
    case "ToolbarActions":
      return u3(ToolbarActions, {
        actions: node.actions
      });
    case "RowActions":
      return u3(RowActions, {
        actions: node.actions
      });
    case "CardGrid":
      return u3(CardGrid, {
        node
      });
    case "TabGroup":
      return u3(TabGroup, {
        node
      });
    case "TransferAndSlotBoard":
      return u3(TransferAndSlotBoard, {
        node
      });
    case "ClockAndTrackGrid":
      return u3(ClockAndTrackGrid, {
        node
      });
    case "ThreadedChannelDeck":
      return u3(ThreadedChannelDeck, {
        node
      });
    case "MapCanvas":
      return u3(MapCanvas, {
        node
      });
    case "GraphCanvas":
      return u3(GraphCanvas, {
        node
      });
    case "MatrixGrid":
      return u3(MatrixGrid, {
        node
      });
    case "BoardView":
      return u3(BoardView, {
        node
      });
    case "MetricRow":
      return u3(MetricRow, {
        node
      });
    case "ProgressBar":
      return u3(ProgressBar, {
        node
      });
    case "LedgerTable":
      return u3(LedgerTable, {
        node
      });
    case "KeyValueList":
      return u3(KeyValueList, {
        node
      });
    case "BadgeStrip":
      return u3(BadgeStrip, {
        node
      });
    case "Callout":
      return u3(Callout, {
        node
      });
    case "Accordion":
      return u3(Accordion, {
        node
      });
    case "ActionButton":
      return u3(ActionButton, {
        node
      });
    case "VerbForm":
      return u3(ActionDrawer, {
        node
      });
    case "ComparisonSplit":
      return u3(ComparisonSplit, {
        node
      });
    case "TimelineList":
      return u3(TimelineList, {
        node
      });
    case "EntityLink":
      return u3(EntityLink, {
        node
      });
    case "EmptyNotice":
      return u3(EmptyNotice, {
        node
      });
    case "Constellation":
      return u3(Constellation, {
        node
      });
    case "ParcelMap":
      return u3(ParcelMap, {
        node
      });
    case "CycleDial":
      return u3(CycleDial, {
        node
      });
    case "FolioCard":
      return u3(FolioCard, {
        node
      });
    default:
      return node;
  }
}
function render(nodes) {
  const children = [];
  for (let i = 0;i < nodes.length; i++) {
    const n = nodes[i];
    if (n.type !== "CycleDial")
      children.push(primitive(n));
    else {
      const clocks = [primitive(n)];
      while (nodes[i + 1]?.type === "CycleDial")
        clocks.push(primitive(nodes[++i]));
      children.push(u3("div", {
        class: "clocks",
        children: clocks
      }));
    }
  }
  return children;
}
function useMedia(query) {
  const [matches, set] = d2(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  A(() => {
    const media = window.matchMedia(query);
    const update = () => set(media.matches);
    media.addEventListener("change", update);
    update();
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}
function ViewSpecRenderer(props) {
  const { document: document2, host, scope, compact } = props;
  const small = useMedia("(max-width: 767px)");
  const large = useMedia("(min-width: 1024px) and (pointer: fine)");
  const input = b2(() => {
    if (document2 && typeof document2 === "object" && "spec" in document2)
      return document2;
    const { document: spec, host, scope, compact, ...page } = props;
    return { ...page, spec };
  }, [document2, props.extensions, props.extensionFaults, props.asOfStateSeq, props.nextCursor, props.related, props.activePlaceId, props.selectedId, props.blueprintId, props.specId, props.entityId, props.items, props.realityId, props.offices, props.povEntityId, props.actingAsOfficeId, props.wholeWorld]);
  const view = useWorkspace(input, host, scope);
  const result = b2(() => validateViewSpec(view.document, {
    ...scope,
    povEntityId: view.host.povEntityId,
    audiences: host.veil === "down" ? ["pov_actor"] : scope?.audiences,
    runtimeBound: scope?.runtimeBound ?? true
  }), [view.document, scope, host.veil, view.host.povEntityId]);
  if (result.ok && !result.value.nodes.length || input.spec === null)
    return null;
  const workspace = result.ok && (result.value.workspace?.archetype ?? (result.value.nodes.some((n) => n.type === "MatrixGrid" || n.type === "BoardView" || n.type === "Constellation" && n.poolBar) ? "wide" : undefined));
  const shell = result.ok && result.value.hostSlot === "world.systems.workspace";
  return u3(View.Provider, {
    value: {
      host: view.host,
      render,
      mobile: compact || small,
      desktop: !compact && large,
      workspace: shell,
      composition: view.composition,
      readOnly: scope?.readOnly || scope?.readOnlyCompanion
    },
    children: [
      u3("style", {
        children: workspace_studio_default
      }),
      result.ok ? u3(M, {
        children: [
          view.header,
          u3("div", {
            class: "view stack",
            "data-workspace": workspace,
            "data-compact": compact,
            hidden: !!view.tab,
            children: shell ? u3(WorkspaceShell, {
              page: view.page,
              change: view.switchScope,
              nodes: result.value.nodes
            }) : render(result.value.nodes)
          }),
          view.tab,
          view.dialog,
          view.entity && u3(EntityQuickInspector, {
            host: view.host,
            entityId: view.entity,
            close: () => view.inspect("")
          }, JSON.stringify([view.entity, host.worldId, host.branchId, host.seatId, host.veil, view.host.asOfStateSeq, view.host.realityId]))
        ]
      }) : u3(Callout, {
        node: { type: "Callout", tone: "warn", title: "This view needs attention in Blueprint Forge", body: result.errors.join(" ") }
      })
    ]
  });
}
// src/studio/hud/HudApp.tsx
function human(value, fallback = "") {
  return value && !value.includes("{{") && !auditHumanCopy(value).length ? value : fallback;
}
function heading(value) {
  const label = human(value?.trim());
  return /^r\d+$/.test(label) ? "" : label;
}
function settlement(snapshot) {
  if (!snapshot)
    return "Connecting…";
  if (snapshot.now.settling)
    return "World updating…";
  if (!snapshot.live)
    return "Idle";
  const { phaseB1Status: first, phaseB2Status: second } = snapshot.live;
  if (first === "faulted" || second === "faulted")
    return "Update needs attention";
  if (first === "pending" || second === "pending")
    return snapshot.now.settling === false ? "Idle" : "World updating…";
  return first === "settled" && second === "settled" ? "Idle" : "Checking updates…";
}
function StudioLink({ snapshot }) {
  return u3("a", {
    class: "hud-link",
    href: playLink(snapshot.studioUrl, snapshot.headSeq).split("?")[0],
    target: "_blank",
    rel: "noopener noreferrer",
    children: "Open Full Studio ↗"
  });
}
var scope = { hostSlot: "play.pov.folio", audiences: ["pov_actor"], readOnlyCompanion: true };
function Folio({ snapshot }) {
  const link = playLink(snapshot.studioUrl, snapshot.headSeq).split("?")[0];
  function open() {
    window.open(link, "_blank", "noopener,noreferrer");
  }
  function restricted() {
    throw Error("Open Studio to make changes.");
  }
  const host = {
    asOfStateSeq: snapshot.headSeq,
    openEntity: open,
    openReceipt: open,
    page: open,
    moveToken: restricted,
    illustration: () => u3("button", {
      onClick: open,
      children: "View illustration ↗"
    }),
    preview: restricted,
    commit: restricted
  };
  return u3("section", {
    class: "stack",
    children: [
      u3("h2", {
        children: "Story Folio"
      }),
      snapshot.folio.length ? snapshot.folio.map(({ viewSpec }, i) => u3(ViewSpecRenderer, {
        document: viewSpec,
        host,
        scope,
        compact: true
      }, i)) : u3("p", {
        class: "hud-hint",
        children: snapshot.pov === null ? "No character bound. Choose a character in Studio." : "Your character’s cards will appear here as you play."
      })
    ]
  });
}
function Cast({ snapshot, feed }) {
  const [page, setPage] = d2(), [trail, move] = d2([]);
  const [error, fail] = d2(false), [busy, wait] = d2(false);
  const current = page ?? snapshot.cast;
  const names = current?.items.map((i) => human(i.name)).filter(Boolean) ?? [];
  async function go(next) {
    if (!next.length) {
      setPage(undefined);
      move([]);
      fail(false);
      return;
    }
    if (!feed.castPage || busy)
      return;
    wait(true);
    fail(false);
    try {
      setPage(await feed.castPage(next.at(-1), snapshot.headSeq));
      move(next);
    } catch {
      fail(true);
    } finally {
      wait(false);
    }
  }
  return u3("div", {
    class: "row",
    "aria-label": "On stage",
    children: [
      names.map((name, index) => u3("span", {
        class: "hud-pill",
        children: name
      }, index)),
      !!trail.length && u3("button", {
        disabled: busy,
        onClick: () => go(trail.slice(0, -1)),
        children: "Previous"
      }),
      current?.nextCursor && feed.castPage && u3("button", {
        disabled: busy,
        onClick: () => go([...trail, current.nextCursor]),
        children: "Next people"
      }),
      error && u3("div", {
        role: "alert",
        children: [
          "Couldn’t load the cast. ",
          u3("button", {
            onClick: () => feed.refresh(),
            children: "Refresh"
          })
        ]
      })
    ]
  });
}
function NowStrip({ snapshot }) {
  const { activeTurn, needsYouNow } = snapshot.now;
  const pending = !!needsYouNow && needsYouNow.count > 0;
  const phase = activeTurn?.phase;
  const label = phase === "cast" ? "Characters reacting" : phase === "narrator" ? "Writing the scene" : phase === "stopping" ? "Stopping…" : phase === "b1" || phase === "b2" ? "World updating…" : "Setting the scene";
  const status = activeTurn ? "Turn #" + activeTurn.turnSeq + " · " + label : settlement(snapshot);
  if (!pending && status === "Idle")
    return null;
  return u3("aside", {
    class: "hud-now",
    "data-tone": pending ? "warn" : "info",
    children: [
      u3("div", {
        role: "status",
        children: [
          pending && u3("strong", {
            children: "Needs You Now"
          }),
          pending && human(needsYouNow.oldestPrompt) && u3("p", {
            children: human(needsYouNow.oldestPrompt)
          }),
          status !== "Idle" && u3("small", {
            children: status
          })
        ]
      }),
      pending && u3("a", {
        class: "hud-link",
        href: playLink(snapshot.studioUrl, snapshot.headSeq).split("?")[0],
        target: "_blank",
        rel: "noopener noreferrer",
        children: "Answer in Play ↗"
      })
    ]
  });
}
function Now({ snapshot, feed }) {
  const { now, cast, quests: q } = snapshot;
  const quests = Array.isArray(q) ? q : q?.items ?? [];
  const clock = new Date(now.clockEpochMs);
  const scene = heading(now.label);
  const title = placeTitle(heading(cast?.place), scene === "Main timeline" ? "" : scene) || heading(cast?.branchLabel) || heading(cast?.worldTitle) || "Current scene";
  return u3("div", {
    class: "hud-body stack",
    children: [
      u3(NowStrip, {
        snapshot
      }),
      u3("section", {
        class: "hud-scene stack",
        children: [
          u3("div", {
            class: "hud-line",
            children: [
              u3("span", {
                class: "eyebrow",
                children: "Current scene"
              }),
              !now.calendar && u3("time", {
                title: "Story time",
                children: clock.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" })
              })
            ]
          }),
          u3("h1", {
            children: title
          }),
          now.calendar && u3("time", {
            children: human(now.calendar)
          }),
          now.sky && u3("p", {
            children: [
              "☁ ",
              human(now.sky)
            ]
          }),
          snapshot.pov && u3("strong", {
            children: [
              "Through ",
              human(snapshot.pov.name),
              "’s eyes"
            ]
          }),
          u3(Cast, {
            snapshot,
            feed
          }, snapshot.studioUrl + snapshot.headSeq)
        ]
      }),
      !!snapshot.tracks?.length && u3("section", {
        class: "stack",
        children: [
          u3("h2", {
            children: "Tracks"
          }),
          snapshot.tracks.map((t) => u3("label", {
            class: "stack",
            children: [
              u3("span", {
                class: "hud-line",
                children: [
                  human(t.label),
                  u3("span", {
                    children: [
                      t.current,
                      " / ",
                      t.max
                    ]
                  })
                ]
              }),
              u3("progress", {
                max: t.max,
                value: t.current
              })
            ]
          }))
        ]
      }),
      u3(Folio, {
        snapshot
      }),
      u3("section", {
        class: "stack",
        children: [
          u3("h2", {
            children: "Quest Journal"
          }),
          quests.length ? u3("ul", {
            children: quests.map((q) => u3("li", {
              children: human(q.title, "A new quest")
            }))
          }) : u3("p", {
            class: "hud-hint",
            children: "Explore your story to discover quests."
          })
        ]
      })
    ]
  });
}
function Live({ snapshot }) {
  const { live } = snapshot;
  const phase = (v) => v === "settled" ? "Done" : v === "pending" ? "Pending" : "Needs attention";
  return u3("section", {
    class: "hud-body stack",
    children: [
      u3("div", {
        class: "hud-line",
        children: [
          u3("h2", {
            children: live ? "Turn " + live.turnSeq : "Your story"
          }),
          u3("span", {
            class: "hud-pill",
            role: "status",
            children: settlement(snapshot)
          })
        ]
      }),
      live ? u3("dl", {
        class: "stack",
        children: [
          u3("div", {
            class: "hud-line",
            children: [
              u3("dt", {
                children: "Scene updates"
              }),
              u3("dd", {
                children: phase(live.phaseB1Status)
              })
            ]
          }),
          u3("div", {
            class: "hud-line",
            children: [
              u3("dt", {
                children: "Memory updates"
              }),
              u3("dd", {
                children: phase(live.phaseB2Status)
              })
            ]
          })
        ]
      }) : u3("p", {
        children: "Start a turn in Studio to see updates here."
      }),
      settlement(snapshot) === "Update needs attention" && u3("p", {
        "data-tone": "warn",
        children: "Open Studio to review the interrupted update."
      })
    ]
  });
}
function Assistant({ feed, snapshot }) {
  const [draft, setDraft] = d2("");
  const [result, setResult] = d2();
  const [busy, setBusy] = d2(false);
  const [error, setError] = d2("");
  const sending = T2(false);
  async function send() {
    if (sending.current || !draft.trim())
      return;
    sending.current = true;
    setBusy(true);
    setError("");
    try {
      const reply = await feed.ask(draft, snapshot.headSeq, snapshot.studioUrl);
      setResult({ question: draft, reply });
      setDraft("");
    } catch (e) {
      setError(e instanceof Error && e.message === "changed" ? "The scene changed. Refresh before sending again." : "I couldn’t get an answer. Try again or open Studio.");
    } finally {
      sending.current = false;
      setBusy(false);
    }
  }
  const source = result?.reply.provenance;
  return u3("section", {
    class: "hud-body stack",
    children: [
      u3("h2", {
        children: "Ask about this story"
      }),
      u3("p", {
        class: "hud-hint",
        children: "Answers use only what you’ve discovered."
      }),
      result && u3("article", {
        class: "hud-reply stack",
        "aria-live": "polite",
        children: [
          u3("strong", {
            children: "You"
          }),
          u3("p", {
            children: result.question
          }),
          u3("strong", {
            children: "Assistant"
          }),
          source ? u3("small", {
            children: [
              human(source.connection),
              " · ",
              human(source.model),
              " · ",
              human(source.effort),
              " · ",
              new Date(source.time).toLocaleString("en-US", { month: "2-digit", day: "2-digit", year: "numeric", hour: "numeric", minute: "2-digit" })
            ]
          }) : u3("small", {
            children: "From your story records"
          }),
          source?.thinking && u3("details", {
            children: [
              u3("summary", {
                children: "Thoughts"
              }),
              human(source.thinking)
            ]
          }),
          u3("p", {
            children: human(result.reply.answer, "Open Studio to review this answer.")
          })
        ]
      }),
      u3("form", {
        class: "stack",
        onSubmit: (e) => {
          e.preventDefault();
          send();
        },
        children: [
          u3("label", {
            children: [
              "Your question",
              u3("textarea", {
                rows: 3,
                placeholder: "Who’s here with me?",
                value: draft,
                readOnly: busy,
                onInput: (e) => setDraft(e.currentTarget.value)
              })
            ]
          }),
          error && u3("p", {
            role: "alert",
            children: error
          }),
          u3("button", {
            class: "primary",
            disabled: busy || !draft.trim(),
            children: busy ? "Asking…" : "Send"
          })
        ]
      })
    ]
  });
}
function Pair({ feed, rejected }) {
  const [error, setError] = d2(rejected ? "Pairing failed. Check the link, character and key, then try again." : "");
  return u3("form", {
    class: "hud-body stack",
    onSubmit: (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const data = new FormData(form);
      const get = (name) => String(data.get(name) ?? "").trim();
      try {
        const input = parsePairing(get("address"), "", get("key"));
        form.reset();
        feed.refresh(input);
      } catch {
        setError("Paste the Play link from Studio and check the pairing details.");
      }
    },
    children: [
      u3("h2", {
        children: "Pair your story"
      }),
      u3("p", {
        children: "Open Play in Studio and paste the address here."
      }),
      u3("label", {
        children: [
          "Play link",
          u3("input", {
            type: "url",
            name: "address",
            required: true
          })
        ]
      }),
      u3("label", {
        children: [
          "Pairing key",
          u3("input", {
            type: "password",
            autoComplete: "off",
            name: "key",
            required: true
          })
        ]
      }),
      error && u3("p", {
        role: "alert",
        children: error
      }),
      u3("button", {
        class: "primary",
        children: "Pair with Studio"
      })
    ]
  });
}
function Update({ feed }) {
  const [busy, setBusy] = d2(false);
  const [note, setNote] = d2("");
  async function restart() {
    setBusy(true);
    try {
      const state = await feed.update();
      setNote(state === "by hand" ? "RPE was started by hand — run rpe-restart to switch builds" : state === "waiting" ? "RPE will restart when the current work finishes." : state === "restarting" ? "RPE is restarting…" : "The update isn’t ready yet. Try again shortly.");
    } catch {
      setNote("Couldn’t confirm the restart. Check RPE and try again.");
    } finally {
      setBusy(false);
    }
  }
  return u3("section", {
    class: "hud-body stack",
    children: u3("article", {
      class: "hud-reply stack",
      children: [
        u3("h2", {
          children: "Finish updating RPE"
        }),
        u3("p", {
          children: "The new Story Companion is installed. Restart RPE to finish switching onto this build."
        }),
        u3("button", {
          class: "primary",
          disabled: busy,
          onClick: () => void restart(),
          children: "Update now"
        }),
        note && u3("p", {
          role: "status",
          children: note
        })
      ]
    })
  });
}
function HudApp({ feed, visible, liveStore }) {
  const { snapshot, status, rejected } = useFeed(feed, visible, liveStore);
  const [tab, select] = d2("Now");
  const cast = snapshot?.cast;
  const title = heading(cast?.worldTitle) || heading(snapshot?.now.label) || "Story Companion";
  const branch = heading(cast?.branchLabel) || "Story";
  const road = status === "direct" ? "● Direct" : status === "relay" ? "◐ Relay" : status === "connecting" ? "▲ Reconnecting" : "✕ Offline";
  return u3("main", {
    class: "hud",
    "data-voice": cast?.voice ?? "parchment",
    "data-mode": useMode(),
    children: [
      u3("header", {
        class: "hud-line",
        children: [
          u3("strong", {
            title: title + " · " + branch,
            children: [
              title,
              snapshot && " · " + branch
            ]
          }),
          u3("span", {
            role: "status",
            "aria-label": road.slice(2),
            title: road.slice(2),
            class: "hud-road " + status,
            children: road
          }),
          snapshot && u3(StudioLink, {
            snapshot
          })
        ]
      }),
      snapshot ? u3(M, {
        children: [
          u3("nav", {
            "aria-label": "Story Companion",
            children: ["Now", "Live", "Assistant"].map((name) => u3("button", {
              "aria-pressed": name === tab,
              onClick: () => select(name),
              children: name
            }))
          }),
          status === "offline" && u3("div", {
            class: "hud-line hud-hint",
            role: "status",
            children: [
              "Showing the last known scene.",
              u3("button", {
                onClick: () => void feed.refresh(),
                children: "Retry"
              })
            ]
          }),
          u3("div", {
            hidden: tab !== "Now",
            children: u3(Now, {
              snapshot,
              feed
            })
          }),
          u3("div", {
            hidden: tab !== "Live",
            children: u3(Live, {
              snapshot
            })
          }),
          u3("div", {
            hidden: tab !== "Assistant",
            children: u3(Assistant, {
              feed,
              snapshot
            }, snapshot.studioUrl.split("?")[0])
          }),
          u3("footer", {
            class: "hud-line",
            children: [
              u3("small", {
                children: "Spoiler-safe view"
              }),
              u3("button", {
                class: "ghost",
                onClick: () => void feed.refresh(),
                children: "Refresh"
              })
            ]
          })
        ]
      }) : status === "offline" ? u3("p", {
        class: "hud-body",
        children: "Couldn’t load your story. Check your connection and try again."
      }) : status === "skew" ? u3(Update, {
        feed
      }) : status === "pair" ? u3(Pair, {
        feed,
        rejected
      }) : u3("div", {
        class: "hud-loading stack",
        "aria-busy": "true",
        "aria-label": "Connecting",
        children: [
          u3("i", {}),
          u3("i", {}),
          u3("i", {})
        ]
      })
    ]
  });
}

// src/studio/hud/widget.tsx
function Widget({ feed, toggle }) {
  const { snapshot, status } = useFeed(feed);
  const [failed, setFailed] = d2(false);
  const label = failed ? "Retry drawer" : status === "offline" ? "Offline" : status === "pair" ? "Pair story" : settlement(snapshot);
  return u3("aside", {
    class: "hud-widget hud-line",
    "data-voice": snapshot?.cast?.voice ?? "parchment",
    "data-mode": useMode(),
    children: [
      u3("button", {
        "aria-label": "Toggle story drawer · " + label,
        title: label,
        onClick: () => void toggle().then(() => setFailed(false), () => setFailed(true)),
        children: [
          u3("span", {
            "aria-hidden": "true",
            children: "☰"
          }),
          " ",
          label
        ]
      }),
      snapshot && u3(StudioLink, {
        snapshot
      })
    ]
  });
}
function mountWidget(ctx, feed, toggle) {
  const widget = ctx.ui.createFloatWidget({ width: 300, height: 48, chromeless: true, tooltip: "Story Companion" });
  const root = surface(widget.root);
  G(u3(Widget, {
    feed,
    toggle
  }), root);
  return () => {
    G(null, root);
    widget.destroy();
  };
}

// src/studio/hud/frontend.tsx
function setup(ctx) {
  const drawer = ctx.ui.registerDrawerTab({ id: "rpe-companion", title: tabTitle, shortName: "Story" });
  const client = spindleClient(ctx);
  const feed = hudFeed(client);
  const root = surface(drawer.root);
  const active = () => {
    const { open, tabId } = ctx.ui.events.getDrawerState();
    return open && tabId === drawer.tabId;
  };
  const draw = () => G(u3(HudApp, {
    feed,
    visible: active()
  }), root);
  draw();
  const unsubscribe = ctx.ui.events.onDrawerChange(draw);
  const unmount = mountWidget(ctx, feed, async () => {
    if (active())
      await client.toggle(true);
    else
      drawer.activate();
  });
  return () => {
    unsubscribe();
    unmount();
    G(null, root);
    client.close();
    drawer.destroy();
  };
}
export {
  setup
};
