const le = globalThis, Ee = le.ShadowRoot && (le.ShadyCSS === void 0 || le.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ce = /* @__PURE__ */ Symbol(), Me = /* @__PURE__ */ new WeakMap();
let Ke = class {
  constructor(e, t, o) {
    if (this._$cssResult$ = !0, o !== Ce) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Ee && e === void 0) {
      const o = t !== void 0 && t.length === 1;
      o && (e = Me.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), o && Me.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const dt = (r) => new Ke(typeof r == "string" ? r : r + "", void 0, Ce), ze = (r, ...e) => {
  const t = r.length === 1 ? r[0] : e.reduce((o, a, i) => o + ((s) => {
    if (s._$cssResult$ === !0) return s.cssText;
    if (typeof s == "number") return s;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + s + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(a) + r[i + 1], r[0]);
  return new Ke(t, r, Ce);
}, ht = (r, e) => {
  if (Ee) r.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const o = document.createElement("style"), a = le.litNonce;
    a !== void 0 && o.setAttribute("nonce", a), o.textContent = t.cssText, r.appendChild(o);
  }
}, De = Ee ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const o of e.cssRules) t += o.cssText;
  return dt(t);
})(r) : r;
const { is: pt, defineProperty: ut, getOwnPropertyDescriptor: _t, getOwnPropertyNames: ft, getOwnPropertySymbols: gt, getPrototypeOf: yt } = Object, _e = globalThis, Ie = _e.trustedTypes, mt = Ie ? Ie.emptyScript : "", bt = _e.reactiveElementPolyfillSupport, J = (r, e) => r, we = { toAttribute(r, e) {
  switch (e) {
    case Boolean:
      r = r ? mt : null;
      break;
    case Object:
    case Array:
      r = r == null ? r : JSON.stringify(r);
  }
  return r;
}, fromAttribute(r, e) {
  let t = r;
  switch (e) {
    case Boolean:
      t = r !== null;
      break;
    case Number:
      t = r === null ? null : Number(r);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(r);
      } catch {
        t = null;
      }
  }
  return t;
} }, Ye = (r, e) => !pt(r, e), Ne = { attribute: !0, type: String, converter: we, reflect: !1, useDefault: !1, hasChanged: Ye };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), _e.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let V = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Ne) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const o = /* @__PURE__ */ Symbol(), a = this.getPropertyDescriptor(e, o, t);
      a !== void 0 && ut(this.prototype, e, a);
    }
  }
  static getPropertyDescriptor(e, t, o) {
    const { get: a, set: i } = _t(this.prototype, e) ?? { get() {
      return this[t];
    }, set(s) {
      this[t] = s;
    } };
    return { get: a, set(s) {
      const h = a?.call(this);
      i?.call(this, s), this.requestUpdate(e, h, o);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Ne;
  }
  static _$Ei() {
    if (this.hasOwnProperty(J("elementProperties"))) return;
    const e = yt(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(J("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(J("properties"))) {
      const t = this.properties, o = [...ft(t), ...gt(t)];
      for (const a of o) this.createProperty(a, t[a]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [o, a] of t) this.elementProperties.set(o, a);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, o] of this.elementProperties) {
      const a = this._$Eu(t, o);
      a !== void 0 && this._$Eh.set(a, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const o = new Set(e.flat(1 / 0).reverse());
      for (const a of o) t.unshift(De(a));
    } else e !== void 0 && t.push(De(e));
    return t;
  }
  static _$Eu(e, t) {
    const o = t.attribute;
    return o === !1 ? void 0 : typeof o == "string" ? o : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const o of t.keys()) this.hasOwnProperty(o) && (e.set(o, this[o]), delete this[o]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ht(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, o) {
    this._$AK(e, o);
  }
  _$ET(e, t) {
    const o = this.constructor.elementProperties.get(e), a = this.constructor._$Eu(e, o);
    if (a !== void 0 && o.reflect === !0) {
      const i = (o.converter?.toAttribute !== void 0 ? o.converter : we).toAttribute(t, o.type);
      this._$Em = e, i == null ? this.removeAttribute(a) : this.setAttribute(a, i), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const o = this.constructor, a = o._$Eh.get(e);
    if (a !== void 0 && this._$Em !== a) {
      const i = o.getPropertyOptions(a), s = typeof i.converter == "function" ? { fromAttribute: i.converter } : i.converter?.fromAttribute !== void 0 ? i.converter : we;
      this._$Em = a;
      const h = s.fromAttribute(t, i.type);
      this[a] = h ?? this._$Ej?.get(a) ?? h, this._$Em = null;
    }
  }
  requestUpdate(e, t, o, a = !1, i) {
    if (e !== void 0) {
      const s = this.constructor;
      if (a === !1 && (i = this[e]), o ??= s.getPropertyOptions(e), !((o.hasChanged ?? Ye)(i, t) || o.useDefault && o.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(s._$Eu(e, o)))) return;
      this.C(e, t, o);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: o, reflect: a, wrapped: i }, s) {
    o && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, s ?? t ?? this[e]), i !== !0 || s !== void 0) || (this._$AL.has(e) || (this.hasUpdated || o || (t = void 0), this._$AL.set(e, t)), a === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [a, i] of this._$Ep) this[a] = i;
        this._$Ep = void 0;
      }
      const o = this.constructor.elementProperties;
      if (o.size > 0) for (const [a, i] of o) {
        const { wrapped: s } = i, h = this[a];
        s !== !0 || this._$AL.has(a) || h === void 0 || this.C(a, void 0, i, h);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((o) => o.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (o) {
      throw e = !1, this._$EM(), o;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((t) => t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((t) => this._$ET(t, this[t])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
V.elementStyles = [], V.shadowRootOptions = { mode: "open" }, V[J("elementProperties")] = /* @__PURE__ */ new Map(), V[J("finalized")] = /* @__PURE__ */ new Map(), bt?.({ ReactiveElement: V }), (_e.reactiveElementVersions ??= []).push("2.1.2");
const He = globalThis, Fe = (r) => r, ce = He.trustedTypes, We = ce ? ce.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, Xe = "$lit$", D = `lit$${Math.random().toFixed(9).slice(2)}$`, Je = "?" + D, vt = `<${Je}>`, B = document, ee = () => B.createComment(""), te = (r) => r === null || typeof r != "object" && typeof r != "function", Pe = Array.isArray, wt = (r) => Pe(r) || typeof r?.[Symbol.iterator] == "function", ge = `[ 	
\f\r]`, Z = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Oe = /-->/g, Re = />/g, N = RegExp(`>|${ge}(?:([^\\s"'>=/]+)(${ge}*=${ge}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ue = /'/g, Be = /"/g, Qe = /^(?:script|style|textarea|title)$/i, et = (r) => (e, ...t) => ({ _$litType$: r, strings: e, values: t }), k = et(1), H = et(2), j = /* @__PURE__ */ Symbol.for("lit-noChange"), g = /* @__PURE__ */ Symbol.for("lit-nothing"), Ve = /* @__PURE__ */ new WeakMap(), R = B.createTreeWalker(B, 129);
function tt(r, e) {
  if (!Pe(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return We !== void 0 ? We.createHTML(e) : e;
}
const xt = (r, e) => {
  const t = r.length - 1, o = [];
  let a, i = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", s = Z;
  for (let h = 0; h < t; h++) {
    const l = r[h];
    let p, u, c = -1, y = 0;
    for (; y < l.length && (s.lastIndex = y, u = s.exec(l), u !== null); ) y = s.lastIndex, s === Z ? u[1] === "!--" ? s = Oe : u[1] !== void 0 ? s = Re : u[2] !== void 0 ? (Qe.test(u[2]) && (a = RegExp("</" + u[2], "g")), s = N) : u[3] !== void 0 && (s = N) : s === N ? u[0] === ">" ? (s = a ?? Z, c = -1) : u[1] === void 0 ? c = -2 : (c = s.lastIndex - u[2].length, p = u[1], s = u[3] === void 0 ? N : u[3] === '"' ? Be : Ue) : s === Be || s === Ue ? s = N : s === Oe || s === Re ? s = Z : (s = N, a = void 0);
    const f = s === N && r[h + 1].startsWith("/>") ? " " : "";
    i += s === Z ? l + vt : c >= 0 ? (o.push(p), l.slice(0, c) + Xe + l.slice(c) + D + f) : l + D + (c === -2 ? h : f);
  }
  return [tt(r, i + (r[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), o];
};
class re {
  constructor({ strings: e, _$litType$: t }, o) {
    let a;
    this.parts = [];
    let i = 0, s = 0;
    const h = e.length - 1, l = this.parts, [p, u] = xt(e, t);
    if (this.el = re.createElement(p, o), R.currentNode = this.el.content, t === 2 || t === 3) {
      const c = this.el.content.firstChild;
      c.replaceWith(...c.childNodes);
    }
    for (; (a = R.nextNode()) !== null && l.length < h; ) {
      if (a.nodeType === 1) {
        if (a.hasAttributes()) for (const c of a.getAttributeNames()) if (c.endsWith(Xe)) {
          const y = u[s++], f = a.getAttribute(c).split(D), m = /([.?@])?(.*)/.exec(y);
          l.push({ type: 1, index: i, name: m[2], strings: f, ctor: m[1] === "." ? kt : m[1] === "?" ? At : m[1] === "@" ? St : fe }), a.removeAttribute(c);
        } else c.startsWith(D) && (l.push({ type: 6, index: i }), a.removeAttribute(c));
        if (Qe.test(a.tagName)) {
          const c = a.textContent.split(D), y = c.length - 1;
          if (y > 0) {
            a.textContent = ce ? ce.emptyScript : "";
            for (let f = 0; f < y; f++) a.append(c[f], ee()), R.nextNode(), l.push({ type: 2, index: ++i });
            a.append(c[y], ee());
          }
        }
      } else if (a.nodeType === 8) if (a.data === Je) l.push({ type: 2, index: i });
      else {
        let c = -1;
        for (; (c = a.data.indexOf(D, c + 1)) !== -1; ) l.push({ type: 7, index: i }), c += D.length - 1;
      }
      i++;
    }
  }
  static createElement(e, t) {
    const o = B.createElement("template");
    return o.innerHTML = e, o;
  }
}
function q(r, e, t = r, o) {
  if (e === j) return e;
  let a = o !== void 0 ? t._$Co?.[o] : t._$Cl;
  const i = te(e) ? void 0 : e._$litDirective$;
  return a?.constructor !== i && (a?._$AO?.(!1), i === void 0 ? a = void 0 : (a = new i(r), a._$AT(r, t, o)), o !== void 0 ? (t._$Co ??= [])[o] = a : t._$Cl = a), a !== void 0 && (e = q(r, a._$AS(r, e.values), a, o)), e;
}
class $t {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: o } = this._$AD, a = (e?.creationScope ?? B).importNode(t, !0);
    R.currentNode = a;
    let i = R.nextNode(), s = 0, h = 0, l = o[0];
    for (; l !== void 0; ) {
      if (s === l.index) {
        let p;
        l.type === 2 ? p = new ae(i, i.nextSibling, this, e) : l.type === 1 ? p = new l.ctor(i, l.name, l.strings, this, e) : l.type === 6 && (p = new Et(i, this, e)), this._$AV.push(p), l = o[++h];
      }
      s !== l?.index && (i = R.nextNode(), s++);
    }
    return R.currentNode = B, a;
  }
  p(e) {
    let t = 0;
    for (const o of this._$AV) o !== void 0 && (o.strings !== void 0 ? (o._$AI(e, o, t), t += o.strings.length - 2) : o._$AI(e[t])), t++;
  }
}
class ae {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, o, a) {
    this.type = 2, this._$AH = g, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = o, this.options = a, this._$Cv = a?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = q(this, e, t), te(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== j && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : wt(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && te(this._$AH) ? this._$AA.nextSibling.data = e : this.T(B.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: o } = e, a = typeof o == "number" ? this._$AC(e) : (o.el === void 0 && (o.el = re.createElement(tt(o.h, o.h[0]), this.options)), o);
    if (this._$AH?._$AD === a) this._$AH.p(t);
    else {
      const i = new $t(a, this), s = i.u(this.options);
      i.p(t), this.T(s), this._$AH = i;
    }
  }
  _$AC(e) {
    let t = Ve.get(e.strings);
    return t === void 0 && Ve.set(e.strings, t = new re(e)), t;
  }
  k(e) {
    Pe(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let o, a = 0;
    for (const i of e) a === t.length ? t.push(o = new ae(this.O(ee()), this.O(ee()), this, this.options)) : o = t[a], o._$AI(i), a++;
    a < t.length && (this._$AR(o && o._$AB.nextSibling, a), t.length = a);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const o = Fe(e).nextSibling;
      Fe(e).remove(), e = o;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class fe {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, o, a, i) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = e, this.name = t, this._$AM = a, this.options = i, o.length > 2 || o[0] !== "" || o[1] !== "" ? (this._$AH = Array(o.length - 1).fill(new String()), this.strings = o) : this._$AH = g;
  }
  _$AI(e, t = this, o, a) {
    const i = this.strings;
    let s = !1;
    if (i === void 0) e = q(this, e, t, 0), s = !te(e) || e !== this._$AH && e !== j, s && (this._$AH = e);
    else {
      const h = e;
      let l, p;
      for (e = i[0], l = 0; l < i.length - 1; l++) p = q(this, h[o + l], t, l), p === j && (p = this._$AH[l]), s ||= !te(p) || p !== this._$AH[l], p === g ? e = g : e !== g && (e += (p ?? "") + i[l + 1]), this._$AH[l] = p;
    }
    s && !a && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class kt extends fe {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class At extends fe {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class St extends fe {
  constructor(e, t, o, a, i) {
    super(e, t, o, a, i), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = q(this, e, t, 0) ?? g) === j) return;
    const o = this._$AH, a = e === g && o !== g || e.capture !== o.capture || e.once !== o.once || e.passive !== o.passive, i = e !== g && (o === g || a);
    a && this.element.removeEventListener(this.name, this, o), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Et {
  constructor(e, t, o) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = o;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    q(this, e);
  }
}
const Ct = He.litHtmlPolyfillSupport;
Ct?.(re, ae), (He.litHtmlVersions ??= []).push("3.3.3");
const zt = (r, e, t) => {
  const o = t?.renderBefore ?? e;
  let a = o._$litPart$;
  if (a === void 0) {
    const i = t?.renderBefore ?? null;
    o._$litPart$ = a = new ae(e.insertBefore(ee(), i), i, void 0, t ?? {});
  }
  return a._$AI(r), a;
};
const Le = globalThis;
class U extends V {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = zt(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return j;
  }
}
U._$litElement$ = !0, U.finalized = !0, Le.litElementHydrateSupport?.({ LitElement: U });
const Ht = Le.litElementPolyfillSupport;
Ht?.({ LitElement: U });
(Le.litElementVersions ??= []).push("4.2.2");
const Pt = /* @__PURE__ */ new Set(["unknown", "unavailable", "none", ""]);
function Te(r) {
  if (!r || Pt.has(r.state.toLowerCase())) return;
  const e = Number(r.state);
  return Number.isFinite(e) ? e : void 0;
}
function I(r) {
  const e = Te(r);
  if (e === void 0) return;
  const t = r?.attributes.unit_of_measurement?.toLowerCase().replace(/\s/g, "");
  return t === "w" ? e / 1e3 : t === "mw" ? e / 1e6 : e;
}
function X(r) {
  const e = Te(r);
  if (e === void 0) return;
  const t = r?.attributes.unit_of_measurement?.toLowerCase().replace(/\s/g, "");
  return t === "wh" ? e / 1e3 : t === "mwh" ? e * 1e3 : e;
}
function rt(r, e, t = {}) {
  if (r === void 0) return "—";
  const o = t.digits ?? 2;
  return `${new Intl.NumberFormat(t.locale, {
    minimumFractionDigits: o,
    maximumFractionDigits: o,
    signDisplay: t.signed ? "exceptZero" : "auto"
  }).format(r)} ${e}`;
}
function S(r, e) {
  return e && r ? r.states[e] : void 0;
}
function Lt(r, e, t, o = /* @__PURE__ */ new Date()) {
  if (r === void 0 || !t || t <= 0 || e <= 0 || r >= 100)
    return;
  const a = (100 - r) / 100 * t;
  return new Date(o.getTime() + a / e * 60 * 60 * 1e3);
}
function Q(r, e = "kW", t = {}) {
  return rt(r === void 0 ? void 0 : r * (e === "W" ? 1e3 : 1), e, {
    ...t,
    digits: e === "W" ? 0 : 2
  });
}
function de(r, e = "kWh", t) {
  return rt(r === void 0 ? void 0 : r * (e === "Wh" ? 1e3 : 1), e, {
    locale: t,
    digits: e === "Wh" ? 0 : 1
  });
}
function Tt(r) {
  const e = r?.attributes.unit_of_measurement?.toLowerCase().replace(/\s/g, "");
  if (!e || !["wh", "kwh", "mwh"].includes(e) || !r?.state.trim()) return;
  const t = X(r);
  return t !== void 0 && Number.isFinite(t) && t >= 0 ? t : void 0;
}
const G = /* @__PURE__ */ new Map();
function xe(r, e) {
  const t = new Intl.DateTimeFormat("en-CA", {
    timeZone: e,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }), o = (u) => {
    const c = t.formatToParts(u);
    return ["year", "month", "day"].map((y) => c.find((f) => f.type === y).value).join("-");
  }, a = r.getTime(), i = o(a), s = `${t.resolvedOptions().timeZone}:${i}`, h = G.get(s);
  if (h) return h;
  const l = (u, c, y) => {
    for (; c - u > 1; ) {
      const f = Math.floor((u + c) / 2), m = o(f);
      m < i || y && m === i ? u = f : c = f;
    }
    return c;
  }, p = {
    start: l(a - 36 * 36e5, a, !1),
    end: l(a, a + 36 * 36e5, !0)
  };
  return G.size >= 8 && G.delete(G.keys().next().value), G.set(s, p), p;
}
function ye(r, e) {
  return e.split(".").reduce((t, o) => t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, o) ? t[o] : void 0, r);
}
function Mt(r) {
  if (typeof r != "string" || !/T.*(?:Z|[+-]\d{2}:\d{2})$/i.test(r)) return;
  const e = Date.parse(r);
  return Number.isFinite(e) ? e : void 0;
}
function ot(r, e, t) {
  const o = (c) => ({ status: c, points: [] });
  if (!r) return o("missing");
  if (e.solar_forecast_mode !== "hourly") {
    const c = Tt(r);
    return c === void 0 ? o("missing") : {
      status: "ok",
      totalKwh: c,
      points: [{ timestamp: t.start, kwh: c }, { timestamp: t.end, kwh: c }]
    };
  }
  const a = ye(r.attributes, e.solar_forecast_attribute ?? "forecast");
  if (!Array.isArray(a) || a.length === 0) return o("missing");
  const i = (e.solar_forecast_interval_minutes ?? 60) * 6e4, s = e.solar_forecast_input_unit ?? "kWh";
  if (!Number.isFinite(i) || i <= 0 || !["Wh", "kWh", "MWh", "W", "kW"].includes(s)) return o("invalid");
  const h = [];
  for (const c of a) {
    const y = Mt(ye(c, e.solar_forecast_time_field ?? "start"));
    if (y === void 0) return o("invalid");
    const f = e.solar_forecast_time_is_end ? y - i : y, m = f + i;
    if (m <= t.start || f >= t.end) continue;
    const x = ye(c, e.solar_forecast_value_field ?? "energy");
    if (typeof x != "number" && typeof x != "string" || String(x).trim() === "") return o("invalid");
    const w = Number(x);
    if (!Number.isFinite(w) || w < 0) return o("invalid");
    const E = s === "Wh" ? w / 1e3 : s === "MWh" ? w * 1e3 : s === "W" ? w / 1e3 * i / 36e5 : s === "kW" ? w * i / 36e5 : w, _ = Math.max(f, t.start), b = Math.min(m, t.end);
    h.push({ start: _, end: b, kwh: E * (b - _) / i });
  }
  h.sort((c, y) => c.start - y.start);
  let l = t.start, p = 0;
  const u = [{ timestamp: l, kwh: 0 }];
  for (const c of h) {
    if (c.start < l) return o("invalid");
    if (c.start > l) return o("incomplete");
    if (p += c.kwh, !Number.isFinite(p)) return o("invalid");
    l = c.end, u.push({ timestamp: l, kwh: p });
  }
  return l !== t.end ? o("incomplete") : { status: "ok", points: u, totalKwh: p };
}
function je(r, e) {
  for (const t of r)
    for (let o = 0; o < t.length; o++) {
      const a = t[o];
      if (e === a.timestamp) return a.kwh;
      const i = t[o - 1];
      if (i && e > i.timestamp && e < a.timestamp)
        return i.kwh + (a.kwh - i.kwh) * (e - i.timestamp) / (a.timestamp - i.timestamp);
    }
}
const at = {
  "editor.field.battery_color_by_soc_fill": "Colour battery fill",
  "editor.field.battery_color_by_soc_percentage": "Colour charge percentage",
  "editor.helper.battery_color_by_soc_fill": "Apply charge-level colours to the battery fill when Colour by charge level is enabled. Default: on.",
  "editor.helper.battery_color_by_soc_percentage": "Apply charge-level colours to the percentage when Colour by charge level is enabled. Turn off to keep its default text colour. Default: on.",
  "editor.field.show_card_shadow": "Show card shadow",
  "editor.field.battery_color_by_soc": "Colour by charge level",
  "editor.field.battery_soc_warning": "Yellow below",
  "editor.field.battery_soc_critical": "Red below",
  "editor.helper.show_card_shadow": "Turn off to remove the outer card shadow. Default: on.",
  "editor.helper.battery_color_by_soc": "Enable green, yellow or red charge colours for the selected battery elements. Charging status stays separate. Default: off.",
  "editor.helper.battery_soc_warning": "Yellow below this percentage; green at or above it. Default: 20%.",
  "editor.helper.battery_soc_critical": "Red below this percentage. Must be lower than the yellow threshold. Default: 10%.",
  "editor.error.soc_thresholds": "Charge thresholds must be finite percentages from 0 to 100, with red below yellow.",
  "editor.field.show_solar": "Show solar",
  "editor.field.show_battery": "Show battery",
  "editor.helper.show_solar": "Show solar readings and forecasts. Turn off for a system without solar; solar sensors are then optional.",
  "editor.helper.show_battery": "Show battery status and readings. Turn off for a system without a battery; battery sensors are then optional.",
  "card.title_home": "Home energy",
  "card.title_battery": "Battery & home",
  "card.title_solar": "Solar & home",
  "card.subtitle_power": "Power overview",
  "footer.overview": "Home energy overview",
  "editor.section.solar_forecast": "Solar forecast",
  "editor.section.hourly_forecast": "Hourly input mapping",
  "forecast.mode.daily": "Daily total",
  "forecast.mode.hourly": "Hourly / interval data",
  "forecast.heading": "Power & forecast · today",
  "forecast.inspect": "Inspect power and forecast. Use left/right arrows, Home, End or Escape.",
  "forecast.aria": "Today’s power on the left axis, solar forecast energy on the right axis",
  "forecast.expected": "Forecast curve",
  "forecast.target": "Daily target",
  "forecast.history_failed": "Power history unavailable. Only current readings are shown.",
  "forecast.missing": "Forecast unavailable. Select a forecast sensor and check its data.",
  "forecast.invalid": "Invalid hourly forecast. Check timestamps, values, units and overlapping intervals.",
  "forecast.incomplete": "Hourly forecast is incomplete for today. Include every interval, with zeros overnight, or select a daily total.",
  "editor.error.forecast_mode": "Forecast format must be daily or hourly.",
  "editor.error.boolean": "{field} must be true or false.",
  "editor.error.forecast_path": "{field} must be a field name or a dotted path.",
  "editor.error.forecast_interval": "Forecast interval must be a whole number of minutes from 1 to 1440.",
  "editor.field.show_forecast_line": "Show forecast line on power chart",
  "editor.field.solar_forecast_mode": "Forecast data format",
  "editor.field.solar_forecast_attribute": "Forecast array attribute",
  "editor.field.solar_forecast_time_field": "Timestamp field",
  "editor.field.solar_forecast_value_field": "Value field",
  "editor.field.solar_forecast_input_unit": "Hourly input unit",
  "editor.field.solar_forecast_interval_minutes": "Interval length",
  "editor.field.solar_forecast_time_is_end": "Timestamps mark interval ends",
  "editor.helper.show_forecast_line": "Adds a blue energy forecast to the power chart and shows today, including future hours. Power uses the left axis; forecast energy uses the right axis.",
  "editor.helper.solar_forecast_mode": "Daily uses the sensor total as a target. Hourly accumulates interval forecasts into a curve.",
  "editor.helper.solar_forecast_attribute": "Hourly only. Attribute containing an array of interval records; dotted paths are supported. Default: forecast.",
  "editor.helper.solar_forecast_time_field": "Hourly only. ISO timestamp with Z or a UTC offset. Default: start. Dotted paths are supported.",
  "editor.helper.solar_forecast_value_field": "Hourly only. Energy per interval or average power, not a running total. Default: energy.",
  "editor.helper.solar_forecast_input_unit": "Energy is per interval; W/kW means average power over the interval. Independent of display units.",
  "editor.helper.solar_forecast_interval_minutes": "Hourly only. Default 60; use 30 for half-hourly data. Supply the full day, including zero-generation intervals.",
  "editor.helper.solar_forecast_time_is_end": "Hourly only. Off means timestamps mark interval starts.",
  "card.default_title": "Solar & storage",
  "card.subtitle": "Battery outlook",
  "card.today": "Today",
  "status.charging": "Charging",
  "status.discharging": "Discharging",
  "status.idle": "Idle",
  "battery.aria_status": "Battery status",
  "battery.full_by": "Full by {time}",
  "battery.reserve_by": "Reserve reached by {time}",
  "battery.reserve_by_short": "Reserve by {time}",
  "battery.at_reserve": "At/below reserve",
  "editor.field.battery_total_capacity": "Total battery capacity",
  "editor.field.battery_lower_soc": "Lower SOC limit",
  "editor.helper.battery_total_capacity": "Optional kWh for the sensor’s full 0–100% SOC range. Overrides usable battery capacity. Requires absolute SOC, not reserve-rescaled SOC.",
  "editor.helper.battery_lower_soc": "Discharge reserve in percent (default 0). A nonzero reserve requires total battery capacity. Does not reduce charging headroom.",
  "editor.error.total_capacity": "Total battery capacity must be a finite number greater than zero.",
  "editor.error.lower_soc": "Lower SOC limit must be a finite percentage from 0 to below 100.",
  "editor.error.reserve_requires_capacity": "Set total battery capacity before using a nonzero lower SOC limit.",
  "battery.charging_now": "Charging now",
  "battery.aria_graphic": "Battery {percent} percent charged",
  "battery.charging": "Charging battery",
  "battery.supplying": "Supplying home",
  "battery.idle": "Battery idle",
  "power.aria": "Current power",
  "power.solar": "Solar",
  "power.home": "Home",
  "power.battery": "Battery",
  "power.grid": "Grid",
  "power.import": "Import",
  "power.export": "Export",
  "chart.heading": "Power · 24 hours",
  "chart.aria": "Inspect power history",
  "chart.svg_aria": "Power for the past 24 hours",
  "chart.axis_start": "24h ago",
  "chart.axis_now": "Now",
  "chart.legend_aria": "Chart legend",
  "chart.history_unavailable": "Live history unavailable · showing current profile",
  "energy.aria": "Energy today",
  "energy.generated": "Generated",
  "energy.forecast_today": "Forecast today",
  "editor.field.solar_forecast_today": "Solar forecast today",
  "editor.helper.solar_forecast_today": "Daily: full-day energy sensor in Wh/kWh/MWh, not remaining today. Hourly: sensor containing the configured interval array.",
  "editor.error.forecast_entity": "Solar forecast today must be a sensor entity ID.",
  "energy.consumed": "Consumed",
  "energy.stored": "Stored",
  "energy.exported": "Exported",
  "footer.solar_home_battery_export": "Solar covering home, charging battery and exporting",
  "footer.solar_home_battery": "Solar covering home and charging the battery",
  "footer.solar_home": "Solar covering the current home load",
  "footer.drawing": "Home load is drawing from battery or grid",
  "editor.section.live_power": "Live power",
  "editor.section.daily_energy": "Daily energy",
  "editor.section.behaviour": "Behaviour",
  "editor.field.title": "Title",
  "editor.field.power_unit": "Power display unit",
  "editor.field.energy_unit": "Energy display unit",
  "editor.error.unit": "{field} must use one of the listed units.",
  "editor.field.battery_soc": "Battery state of charge",
  "editor.field.solar_power": "Solar power",
  "editor.field.home_power": "Home power",
  "editor.field.battery_power": "Battery power",
  "editor.field.grid_power": "Grid power",
  "editor.field.solar_energy_today": "Solar energy today",
  "editor.field.home_energy_today": "Home energy today",
  "editor.field.battery_energy_today": "Battery energy stored today",
  "editor.field.export_energy_today": "Grid energy exported today",
  "editor.field.battery_capacity": "Usable battery capacity",
  "editor.field.battery_positive_is_charging": "Positive battery power means charging",
  "editor.field.grid_positive_is_export": "Positive grid power means export",
  "editor.field.show_power_chart": "Show 24-hour power chart",
  "editor.helper.battery_capacity": "Optional legacy capacity in kWh. Used to estimate full time only when total battery capacity is not set.",
  "editor.helper.battery_positive_is_charging": "Turn this off if your integration reports charging as a negative value.",
  "editor.helper.grid_positive_is_export": "Turn this off if your integration reports grid export as a negative value.",
  "editor.error.required": "{field} is required."
}, Dt = {
  "editor.field.battery_color_by_soc_fill": "Batteriefüllung einfärben",
  "editor.field.battery_color_by_soc_percentage": "Ladeprozentwert einfärben",
  "editor.helper.battery_color_by_soc_fill": "Ladezustandsfarben auf die Batteriefüllung anwenden, wenn Farbe nach Ladezustand aktiviert ist. Standard: ein.",
  "editor.helper.battery_color_by_soc_percentage": "Ladezustandsfarben auf den Prozentwert anwenden, wenn Farbe nach Ladezustand aktiviert ist. Ausschalten für die normale Textfarbe. Standard: ein.",
  "editor.field.show_card_shadow": "Kartenschatten anzeigen",
  "editor.field.battery_color_by_soc": "Farbe nach Ladezustand",
  "editor.field.battery_soc_warning": "Gelb unter",
  "editor.field.battery_soc_critical": "Rot unter",
  "editor.helper.show_card_shadow": "Ausschalten, um den äußeren Kartenschatten zu entfernen. Standard: ein.",
  "editor.helper.battery_color_by_soc": "Grüne, gelbe oder rote Ladezustandsfarben für die ausgewählten Batterieelemente aktivieren. Der Ladestatus bleibt separat. Standard: aus.",
  "editor.helper.battery_soc_warning": "Unter diesem Prozentwert gelb, ab diesem Wert grün. Standard: 20%.",
  "editor.helper.battery_soc_critical": "Unter diesem Prozentwert rot. Muss unter der gelben Grenze liegen. Standard: 10%.",
  "editor.error.soc_thresholds": "Ladegrenzen müssen endliche Prozentwerte von 0 bis 100 sein; die rote Grenze muss unter der gelben liegen.",
  "editor.field.show_solar": "Solar anzeigen",
  "editor.field.show_battery": "Batterie anzeigen",
  "editor.helper.show_solar": "Solarwerte und Prognosen anzeigen. Für Anlagen ohne Solar ausschalten; Solarsensoren sind dann optional.",
  "editor.helper.show_battery": "Batteriestatus und Werte anzeigen. Für Anlagen ohne Batterie ausschalten; Batteriesensoren sind dann optional.",
  "card.title_home": "Hausenergie",
  "card.title_battery": "Batterie & Haus",
  "card.title_solar": "Solar & Haus",
  "card.subtitle_power": "Leistungsübersicht",
  "footer.overview": "Energieübersicht des Hauses",
  "editor.section.solar_forecast": "Solarprognose",
  "editor.section.hourly_forecast": "Zuordnung der Intervalldaten",
  "forecast.mode.daily": "Tagessumme",
  "forecast.mode.hourly": "Stündliche / Intervalldaten",
  "forecast.heading": "Leistung & Prognose · heute",
  "forecast.inspect": "Leistung und Prognose untersuchen. Pfeiltasten, Pos1, Ende oder Escape verwenden.",
  "forecast.aria": "Heutige Leistung links, Solarprognoseenergie rechts",
  "forecast.expected": "Prognosekurve",
  "forecast.target": "Tagesziel",
  "forecast.history_failed": "Leistungsverlauf nicht verfügbar. Nur aktuelle Werte werden angezeigt.",
  "forecast.missing": "Prognose nicht verfügbar. Prognosesensor auswählen und Daten prüfen.",
  "forecast.invalid": "Ungültige Intervallprognose. Zeitstempel, Werte, Einheiten und überlappende Intervalle prüfen.",
  "forecast.incomplete": "Die Intervallprognose für heute ist unvollständig. Alle Intervalle mit nächtlichen Nullwerten liefern oder eine Tagessumme wählen.",
  "editor.error.forecast_mode": "Das Prognoseformat muss daily oder hourly sein.",
  "editor.error.boolean": "{field} muss true oder false sein.",
  "editor.error.forecast_path": "{field} muss ein Feldname oder ein Pfad mit Punkten sein.",
  "editor.error.forecast_interval": "Das Prognoseintervall muss eine ganze Minutenzahl von 1 bis 1440 sein.",
  "editor.field.show_forecast_line": "Prognoselinie im Leistungsdiagramm anzeigen",
  "editor.field.solar_forecast_mode": "Format der Prognosedaten",
  "editor.field.solar_forecast_attribute": "Attribut mit Prognoseliste",
  "editor.field.solar_forecast_time_field": "Zeitstempelfeld",
  "editor.field.solar_forecast_value_field": "Wertefeld",
  "editor.field.solar_forecast_input_unit": "Einheit der Intervallwerte",
  "editor.field.solar_forecast_interval_minutes": "Intervalllänge",
  "editor.field.solar_forecast_time_is_end": "Zeitstempel markieren das Intervallende",
  "editor.helper.show_forecast_line": "Ergänzt eine blaue Energieprognose im Leistungsdiagramm für den heutigen Tag, einschließlich zukünftiger Stunden. Leistung links, Prognoseenergie rechts.",
  "editor.helper.solar_forecast_mode": "Täglich nutzt den Sensorwert als Tagesziel. Stündlich summiert Intervallprognosen zu einer Kurve.",
  "editor.helper.solar_forecast_attribute": "Nur stündlich. Attribut mit einer Liste von Intervallen; Pfade mit Punkten sind möglich. Standard: forecast.",
  "editor.helper.solar_forecast_time_field": "Nur stündlich. ISO-Zeitstempel mit Z oder UTC-Versatz. Standard: start. Pfade mit Punkten sind möglich.",
  "editor.helper.solar_forecast_value_field": "Nur stündlich. Energie pro Intervall oder mittlere Leistung, keine laufende Summe. Standard: energy.",
  "editor.helper.solar_forecast_input_unit": "Energie gilt pro Intervall; W/kW bedeutet mittlere Leistung im Intervall. Unabhängig von der Anzeigeeinheit.",
  "editor.helper.solar_forecast_interval_minutes": "Nur stündlich. Standard 60; für halbstündliche Daten 30 wählen. Den ganzen Tag einschließlich Null-Intervallen liefern.",
  "editor.helper.solar_forecast_time_is_end": "Nur stündlich. Aus bedeutet: Zeitstempel markieren den Intervallbeginn.",
  "card.default_title": "Solar & Speicher",
  "card.subtitle": "Batterie-Prognose",
  "card.today": "Heute",
  "status.charging": "Lädt",
  "status.discharging": "Entlädt",
  "status.idle": "Bereit",
  "battery.aria_status": "Batteriestatus",
  "battery.full_by": "Voll um {time}",
  "battery.reserve_by": "Reserve erreicht um {time}",
  "battery.reserve_by_short": "Reserve um {time}",
  "battery.at_reserve": "Reserve erreicht/unterschritten",
  "editor.field.battery_total_capacity": "Gesamte Batteriekapazität",
  "editor.field.battery_lower_soc": "Untere SOC-Grenze",
  "editor.helper.battery_total_capacity": "Optionale kWh für den gesamten SOC-Bereich von 0–100 %. Hat Vorrang vor der nutzbaren Kapazität. Benötigt absoluten, nicht auf die Reserve umgerechneten SOC.",
  "editor.helper.battery_lower_soc": "Entladereserve in Prozent (Standard 0). Eine Reserve größer als null benötigt die Gesamtkapazität. Verringert nicht die zum Vollladen benötigte Energie.",
  "editor.error.total_capacity": "Die Gesamtkapazität muss eine endliche Zahl größer als null sein.",
  "editor.error.lower_soc": "Die untere SOC-Grenze muss ein endlicher Prozentwert von 0 bis unter 100 sein.",
  "editor.error.reserve_requires_capacity": "Für eine untere SOC-Grenze größer als null zuerst die Gesamtkapazität angeben.",
  "battery.charging_now": "Lädt gerade",
  "battery.aria_graphic": "Batterie zu {percent} Prozent geladen",
  "battery.charging": "Batterie wird geladen",
  "battery.supplying": "Versorgt das Haus",
  "battery.idle": "Batterie im Leerlauf",
  "power.aria": "Aktuelle Leistung",
  "power.solar": "Solar",
  "power.home": "Haus",
  "power.battery": "Batterie",
  "power.grid": "Netz",
  "power.import": "Netzbezug",
  "power.export": "Einspeisung",
  "chart.heading": "Leistung · 24 Stunden",
  "chart.aria": "Leistungsverlauf untersuchen",
  "chart.svg_aria": "Leistung der letzten 24 Stunden",
  "chart.axis_start": "vor 24 h",
  "chart.axis_now": "Jetzt",
  "chart.legend_aria": "Diagrammlegende",
  "chart.history_unavailable": "Verlauf nicht verfügbar · aktuelles Profil wird gezeigt",
  "energy.aria": "Energie heute",
  "energy.generated": "Erzeugt",
  "energy.forecast_today": "Prognose heute",
  "editor.field.solar_forecast_today": "Solarprognose heute",
  "editor.helper.solar_forecast_today": "Täglich: Energie für den ganzen Tag in Wh/kWh/MWh, nicht verbleibende Energie. Stündlich: Sensor mit der konfigurierten Intervallliste.",
  "editor.error.forecast_entity": "Solarprognose heute muss die Entitäts-ID eines Sensors sein.",
  "energy.consumed": "Verbraucht",
  "energy.stored": "Gespeichert",
  "energy.exported": "Eingespeist",
  "footer.solar_home_battery_export": "Solar deckt das Haus, lädt die Batterie und speist ein",
  "footer.solar_home_battery": "Solar deckt das Haus und lädt die Batterie",
  "footer.solar_home": "Solar deckt den aktuellen Hausverbrauch",
  "footer.drawing": "Hausverbrauch wird aus Batterie oder Netz gedeckt",
  "editor.section.live_power": "Aktuelle Leistung",
  "editor.section.daily_energy": "Tagesenergie",
  "editor.section.behaviour": "Verhalten",
  "editor.field.title": "Titel",
  "editor.field.power_unit": "Anzeigeeinheit für Leistung",
  "editor.field.energy_unit": "Anzeigeeinheit für Energie",
  "editor.error.unit": "{field} muss eine der aufgeführten Einheiten verwenden.",
  "editor.field.battery_soc": "Batterieladestand",
  "editor.field.solar_power": "Solarleistung",
  "editor.field.home_power": "Hausverbrauch",
  "editor.field.battery_power": "Batterieleistung",
  "editor.field.grid_power": "Netzleistung",
  "editor.field.solar_energy_today": "Solarenergie heute",
  "editor.field.home_energy_today": "Hausverbrauch heute",
  "editor.field.battery_energy_today": "Heute in die Batterie geladen",
  "editor.field.export_energy_today": "Heute ins Netz eingespeist",
  "editor.field.battery_capacity": "Nutzbare Batteriekapazität",
  "editor.field.battery_positive_is_charging": "Positive Batterieleistung bedeutet Laden",
  "editor.field.grid_positive_is_export": "Positive Netzleistung bedeutet Einspeisung",
  "editor.field.show_power_chart": "24-Stunden-Diagramm anzeigen",
  "editor.helper.battery_capacity": "Optionale bisherige Kapazität in kWh. Wird nur ohne Gesamtkapazität zur Ladezeitschätzung verwendet.",
  "editor.helper.battery_positive_is_charging": "Deaktivieren, wenn deine Integration das Laden als negativen Wert meldet.",
  "editor.helper.grid_positive_is_export": "Deaktivieren, wenn deine Integration die Einspeisung als negativen Wert meldet.",
  "editor.error.required": "{field} ist erforderlich."
}, It = {
  en: at,
  de: Dt
};
function Nt(r) {
  if (!r) return "en";
  const [e] = r.toLowerCase().split(/[-_]/);
  return e || "en";
}
function n(r, e, t) {
  const o = Nt(e), a = It[o]?.[r] ?? at[r];
  return t ? Object.entries(t).reduce(
    (i, [s, h]) => i.split(`{${s}}`).join(String(h)),
    a
  ) : a;
}
const Ft = {
  battery_positive_is_charging: !0,
  grid_positive_is_export: !0,
  show_power_chart: !0,
  show_solar: !0,
  show_battery: !0,
  show_card_shadow: !0,
  battery_color_by_soc: !1,
  battery_color_by_soc_fill: !0,
  battery_color_by_soc_percentage: !0,
  battery_soc_warning: 20,
  battery_soc_critical: 10,
  power_unit: "kW",
  energy_unit: "kWh",
  battery_lower_soc: 0,
  show_forecast_line: !1,
  solar_forecast_mode: "daily",
  solar_forecast_attribute: "forecast",
  solar_forecast_time_field: "start",
  solar_forecast_value_field: "energy",
  solar_forecast_input_unit: "kWh",
  solar_forecast_interval_minutes: 60,
  solar_forecast_time_is_end: !1
}, Wt = [
  "battery_soc",
  "solar_power",
  "home_power",
  "battery_power",
  "grid_power"
], Ot = [
  "show_card_shadow",
  "battery_color_by_soc",
  "battery_color_by_soc_fill",
  "battery_color_by_soc_percentage",
  "battery_soc_warning",
  "battery_soc_critical",
  "show_solar",
  "show_battery",
  "title",
  "power_unit",
  "energy_unit",
  "battery_soc",
  "solar_power",
  "home_power",
  "battery_power",
  "grid_power",
  "solar_energy_today",
  "solar_forecast_today",
  "show_forecast_line",
  "solar_forecast_mode",
  "solar_forecast_attribute",
  "solar_forecast_time_field",
  "solar_forecast_value_field",
  "solar_forecast_input_unit",
  "solar_forecast_interval_minutes",
  "solar_forecast_time_is_end",
  "home_energy_today",
  "battery_energy_today",
  "export_energy_today",
  "battery_capacity",
  "battery_total_capacity",
  "battery_lower_soc",
  "battery_positive_is_charging",
  "grid_positive_is_export",
  "show_power_chart"
], Rt = [
  "show_card_shadow",
  "battery_color_by_soc",
  "battery_color_by_soc_fill",
  "battery_color_by_soc_percentage",
  "battery_soc_warning",
  "battery_soc_critical",
  "show_solar",
  "show_battery",
  "solar_forecast_today",
  "show_forecast_line",
  "solar_forecast_mode",
  "solar_forecast_attribute",
  "solar_forecast_time_field",
  "solar_forecast_value_field",
  "solar_forecast_input_unit",
  "solar_forecast_interval_minutes",
  "solar_forecast_time_is_end",
  "battery_capacity",
  "battery_total_capacity",
  "battery_lower_soc",
  "battery_positive_is_charging",
  "grid_positive_is_export"
];
function Ut(r) {
  return Ot.includes(r);
}
function Bt(r) {
  return Rt.includes(r);
}
function T(r, e) {
  return n(`editor.field.${r}`, e);
}
function Vt(r, e) {
  return n(`editor.helper.${r}`, e);
}
function $e(r) {
  return [
    ...r?.show_solar === !1 ? [] : ["solar"],
    "home",
    ...r?.show_battery === !1 ? [] : ["battery"]
  ];
}
function jt(r, e) {
  const t = (o) => o.filter((a) => !(e?.show_solar === !1 && (a.name.startsWith("solar_") || a.name === "show_forecast_line" || a.title === n("editor.section.solar_forecast", r)) || e?.show_battery === !1 && a.name.startsWith("battery_"))).map((a) => a.schema ? { ...a, schema: t(a.schema) } : a);
  return {
    schema: t([
      { name: "show_solar", selector: { boolean: {} } },
      { name: "show_battery", selector: { boolean: {} } },
      { name: "show_card_shadow", selector: { boolean: {} } },
      { name: "title", selector: { text: {} } },
      {
        type: "expandable",
        name: "",
        title: n("editor.section.live_power", r),
        flatten: !0,
        schema: [
          {
            type: "grid",
            name: "",
            flatten: !0,
            column_min_width: "220px",
            schema: [
              { name: "battery_soc", required: !0, selector: { entity: { domain: "sensor" } } },
              { name: "solar_power", required: !0, selector: { entity: { domain: "sensor" } } },
              { name: "home_power", required: !0, selector: { entity: { domain: "sensor" } } },
              { name: "battery_power", required: !0, selector: { entity: { domain: "sensor" } } },
              { name: "grid_power", required: !0, selector: { entity: { domain: "sensor" } } }
            ]
          }
        ]
      },
      {
        type: "expandable",
        name: "",
        title: n("editor.section.daily_energy", r),
        flatten: !0,
        schema: [
          {
            type: "grid",
            name: "",
            flatten: !0,
            column_min_width: "220px",
            schema: [
              { name: "solar_energy_today", selector: { entity: { domain: "sensor" } } },
              { name: "home_energy_today", selector: { entity: { domain: "sensor" } } },
              { name: "battery_energy_today", selector: { entity: { domain: "sensor" } } },
              { name: "export_energy_today", selector: { entity: { domain: "sensor" } } }
            ]
          }
        ]
      },
      {
        type: "expandable",
        name: "",
        flatten: !0,
        title: n("editor.section.solar_forecast", r),
        schema: [
          { name: "solar_forecast_today", selector: { entity: { domain: "sensor" } } },
          { name: "show_forecast_line", selector: { boolean: {} } },
          { name: "solar_forecast_mode", selector: { select: { options: [
            { value: "daily", label: n("forecast.mode.daily", r) },
            { value: "hourly", label: n("forecast.mode.hourly", r) }
          ] } } },
          {
            type: "expandable",
            name: "",
            flatten: !0,
            title: n("editor.section.hourly_forecast", r),
            schema: [
              { name: "solar_forecast_attribute", selector: { text: {} } },
              { name: "solar_forecast_time_field", selector: { text: {} } },
              { name: "solar_forecast_value_field", selector: { text: {} } },
              { name: "solar_forecast_input_unit", selector: { select: { options: ["Wh", "kWh", "MWh", "W", "kW"] } } },
              { name: "solar_forecast_interval_minutes", selector: { number: { min: 1, max: 1440, step: 1, mode: "box", unit_of_measurement: "min" } } },
              { name: "solar_forecast_time_is_end", selector: { boolean: {} } }
            ]
          }
        ]
      },
      {
        type: "expandable",
        name: "",
        title: n("editor.section.behaviour", r),
        flatten: !0,
        schema: [
          { name: "power_unit", selector: { select: { options: ["W", "kW"] } } },
          { name: "energy_unit", selector: { select: { options: ["Wh", "kWh"] } } },
          {
            name: "battery_capacity",
            selector: { number: { min: 0, max: 500, step: 0.1, unit_of_measurement: "kWh" } }
          },
          { name: "battery_total_capacity", selector: { number: { min: 0.01, step: 0.01, mode: "box", unit_of_measurement: "kWh" } } },
          { name: "battery_lower_soc", selector: { number: { min: 0, max: 99.99, step: 0.01, mode: "box", unit_of_measurement: "%" } } },
          { name: "battery_color_by_soc", selector: { boolean: {} } },
          { name: "battery_color_by_soc_fill", selector: { boolean: {} } },
          { name: "battery_color_by_soc_percentage", selector: { boolean: {} } },
          { name: "battery_soc_warning", selector: { number: { min: 0, max: 100, step: 0.1, mode: "box", unit_of_measurement: "%" } } },
          { name: "battery_soc_critical", selector: { number: { min: 0, max: 100, step: 0.1, mode: "box", unit_of_measurement: "%" } } },
          { name: "battery_positive_is_charging", selector: { boolean: {} } },
          { name: "grid_positive_is_export", selector: { boolean: {} } },
          { name: "show_power_chart", selector: { boolean: {} } }
        ]
      }
    ]),
    computeLabel: (o) => o.name && Ut(o.name) ? T(o.name, r) : void 0,
    computeHelper: (o) => o.name && Bt(o.name) ? Vt(o.name, r) : void 0,
    assertConfig: (o) => it(o, r)
  };
}
function it(r, e) {
  r = oe(r);
  for (const [t, o] of [["power_unit", ["W", "kW"]], ["energy_unit", ["Wh", "kWh"]]])
    if (!o.includes(r[t]))
      throw new Error(n("editor.error.unit", e, { field: T(t, e) }));
  for (const t of ["show_solar", "show_battery", "show_card_shadow"])
    if (typeof r[t] != "boolean") throw new Error(n("editor.error.boolean", e, { field: T(t, e) }));
  if (r.show_solar !== !1) {
    if (r.solar_forecast_today !== void 0 && (typeof r.solar_forecast_today != "string" || !/^sensor\.[a-z0-9_]+$/.test(r.solar_forecast_today)))
      throw new Error(n("editor.error.forecast_entity", e));
    if (!["daily", "hourly"].includes(r.solar_forecast_mode))
      throw new Error(n("editor.error.forecast_mode", e));
    for (const t of ["show_forecast_line", "solar_forecast_time_is_end"])
      if (typeof r[t] != "boolean") throw new Error(n("editor.error.boolean", e, { field: T(t, e) }));
    if (r.solar_forecast_mode === "hourly") {
      for (const o of ["solar_forecast_attribute", "solar_forecast_time_field", "solar_forecast_value_field"])
        if (typeof r[o] != "string" || !/^[a-zA-Z0-9_]+(?:\.[a-zA-Z0-9_]+)*$/.test(r[o]))
          throw new Error(n("editor.error.forecast_path", e, { field: T(o, e) }));
      if (!["Wh", "kWh", "MWh", "W", "kW"].includes(r.solar_forecast_input_unit))
        throw new Error(n("editor.error.unit", e, { field: T("solar_forecast_input_unit", e) }));
      const t = r.solar_forecast_interval_minutes;
      if (typeof t != "number" || !Number.isInteger(t) || t < 1 || t > 1440)
        throw new Error(n("editor.error.forecast_interval", e));
    }
  }
  if (r.show_battery !== !1) {
    for (const s of ["battery_color_by_soc", "battery_color_by_soc_fill", "battery_color_by_soc_percentage"])
      if (typeof r[s] != "boolean")
        throw new Error(n("editor.error.boolean", e, { field: T(s, e) }));
    const t = r.battery_soc_warning, o = r.battery_soc_critical;
    if (typeof t != "number" || !Number.isFinite(t) || t < 0 || t > 100 || typeof o != "number" || !Number.isFinite(o) || o < 0 || o > 100 || o >= t)
      throw new Error(n("editor.error.soc_thresholds", e));
    const a = r.battery_total_capacity, i = r.battery_lower_soc ?? 0;
    if (a !== void 0 && (typeof a != "number" || !Number.isFinite(a) || a <= 0))
      throw new Error(n("editor.error.total_capacity", e));
    if (typeof i != "number" || !Number.isFinite(i) || i < 0 || i >= 100)
      throw new Error(n("editor.error.lower_soc", e));
    if (i !== 0 && a === void 0)
      throw new Error(n("editor.error.reserve_requires_capacity", e));
  }
  for (const t of Wt)
    if (!(t === "solar_power" && r.show_solar === !1) && !(t.startsWith("battery_") && r.show_battery === !1) && (!r[t] || typeof r[t] != "string"))
      throw new Error(
        n("editor.error.required", e, {
          field: T(t, e)
        })
      );
}
function qt(r, e) {
  return r.title !== void 0 ? r.title : n(r.show_solar === !1 ? r.show_battery === !1 ? "card.title_home" : "card.title_battery" : r.show_battery === !1 ? "card.title_solar" : "card.default_title", e);
}
function oe(r) {
  const e = { ...r };
  for (const t of ["show_card_shadow", "battery_color_by_soc_fill", "battery_color_by_soc_percentage", "battery_color_by_soc", "battery_soc_warning", "battery_soc_critical", "show_solar", "show_battery", "power_unit", "energy_unit", "solar_forecast_today", "battery_total_capacity", "battery_lower_soc", "show_forecast_line", "solar_forecast_mode", "solar_forecast_attribute", "solar_forecast_time_field", "solar_forecast_value_field", "solar_forecast_input_unit", "solar_forecast_interval_minutes", "solar_forecast_time_is_end"]) {
    const o = e[t];
    (o == null || o === "") && delete e[t];
  }
  return {
    ...Ft,
    ...e,
    type: r.type || "custom:solar-battery-card"
  };
}
function K(r, e, t) {
  return r ? Object.values(r.states).find((a) => {
    if (a.attributes.device_class !== e) return !1;
    const i = `${a.entity_id} ${a.attributes.friendly_name ?? ""}`.toLowerCase();
    return t.some((s) => i.includes(s));
  })?.entity_id ?? "" : "";
}
function Zt(r) {
  return oe({
    type: "custom:solar-battery-card",
    battery_soc: K(r, "battery", ["battery", "storage"]) || "sensor.battery_state_of_charge",
    solar_power: K(r, "power", ["solar", "pv"]) || "sensor.solar_power",
    home_power: K(r, "power", ["home", "house", "load"]) || "sensor.home_power",
    battery_power: K(r, "power", ["battery", "storage"]) || "sensor.battery_power",
    grid_power: K(r, "power", ["grid"]) || "sensor.grid_power"
  });
}
const F = 64, Y = 416, W = 28, z = 162, he = class he extends U {
  constructor() {
    super(...arguments), this.history = [], this.historyFailed = !1;
  }
  connectedCallback() {
    super.connectedCallback(), this._timer = setInterval(() => this.requestUpdate(), 6e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), clearInterval(this._timer);
  }
  inspect(e, t, o) {
    const a = e.currentTarget.getBoundingClientRect();
    if (!a.width) return;
    const i = (e.clientX - a.left) / a.width * 480;
    this._selected = t + Math.min(1, Math.max(0, (i - F) / (Y - F))) * (o - t);
  }
  navigate(e, t, o, a) {
    if (e.key === "Escape") {
      this._selected = void 0;
      return;
    }
    ["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key) && (e.preventDefault(), this._selected = e.key === "Home" ? t : e.key === "End" ? o : Math.min(o, Math.max(t, (this._selected ?? a) + (e.key === "ArrowLeft" ? -1 : 1) * 36e5)));
  }
  render() {
    if (!this.hass || !this.config) return g;
    const e = this.config, t = this.hass.locale?.language ?? this.hass.language, o = this.hass.config?.time_zone, a = Date.now(), i = xe(new Date(a), o), s = ot(S(this.hass, e.solar_forecast_today), e, i), h = $e(e), l = e.battery_positive_is_charging === !1 ? -1 : 1, p = {
      solar: I(S(this.hass, e.solar_power)),
      home: I(S(this.hass, e.home_power)),
      battery: I(S(this.hass, e.battery_power))
    };
    p.solar !== void 0 && (p.solar = Math.max(0, p.solar)), p.home !== void 0 && (p.home = Math.max(0, p.home)), p.battery !== void 0 && (p.battery *= l);
    const u = this.history.filter((d) => d.timestamp >= i.start && d.timestamp <= a && d.timestamp < i.end).sort((d, v) => d.timestamp - v.timestamp), c = h.map((d) => ({ key: d, points: [
      ...u.filter((v) => Number.isFinite(v[d])).map((v) => ({ timestamp: v.timestamp, kwh: v[d] * (d === "battery" ? l : 1) })),
      ...p[d] === void 0 ? [] : [{ timestamp: a, kwh: p[d] }]
    ] })), y = c.flatMap((d) => d.points.map((v) => v.kwh)), f = Math.min(0, ...y), m = Math.max(0.1, ...y), x = Math.max(1, s.totalKwh ?? 0), w = (d) => F + (d - i.start) / (i.end - i.start) * (Y - F), E = (d) => z - (d - f) / (m - f) * (z - W), _ = (d) => z - d / x * (z - W), b = (d, v) => d.map((ie, se) => `${se ? "L" : "M"} ${w(ie.timestamp)} ${v(ie.kwh)}`).join(" "), A = this._selected !== void 0 && this._selected >= i.start && this._selected <= i.end ? this._selected : void 0, P = n(e.solar_forecast_mode === "hourly" ? "forecast.expected" : "forecast.target", t), C = new Intl.DateTimeFormat(t, { timeZone: o, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }), L = (d) => d === i.end ? "24:00" : C.format(d);
    return k`
      <section aria-label=${n("forecast.heading", t)}>
        <h2>${n("forecast.heading", t)}</h2>
        <div class="plot" role="group" tabindex="0" aria-label=${n("forecast.inspect", t)}
          @keydown=${(d) => this.navigate(d, i.start, i.end, a)}
          @blur=${() => {
      this._selected = void 0;
    }}>
          <svg viewBox="0 0 480 195" preserveAspectRatio="none" role="img" aria-label=${n("forecast.aria", t)}
            @pointerdown=${(d) => this.inspect(d, i.start, i.end)}
            @pointermove=${(d) => this.inspect(d, i.start, i.end)}
            @pointerleave=${(d) => {
      d.pointerType === "mouse" && (this._selected = void 0);
    }}
            @pointercancel=${() => {
      this._selected = void 0;
    }}>
            <text x=${F} y="12">${e.power_unit ?? "kW"}</text>
            <text class="energy-axis" x=${Y} y="12" text-anchor="end">${e.energy_unit ?? "kWh"}</text>
            ${[0, 0.5, 1].map((d) => H`
              <line class="grid" x1=${F} x2=${Y} y1=${z - d * (z - W)} y2=${z - d * (z - W)}></line>
              <text x=${F - 6} y=${z - d * (z - W) + 4} text-anchor="end">${Q(f + (m - f) * d, e.power_unit, { locale: t }).replace(/\s*(kW|W)$/, "")}</text>
              <text class="energy-axis" x=${Y + 6} y=${_(x * d) + 4}>${de(x * d, e.energy_unit, t).replace(/\s*(kWh|Wh)$/, "")}</text>
            `)}
            ${[0, 0.25, 0.5, 0.75, 1].map((d) => {
      const v = i.start + d * (i.end - i.start);
      return H`<text x=${w(v)} y="187" text-anchor=${d === 0 ? "start" : d === 1 ? "end" : "middle"}>${L(v)}</text>`;
    })}
            <line class="now" x1=${w(a)} x2=${w(a)} y1=${W} y2=${z}></line>
            ${c.map(({ key: d, points: v }) => H`
              <path class="line ${d}" d=${b(v, E)}></path>
              ${v.length ? H`<circle class=${d} fill="currentColor" cx=${w(v.at(-1).timestamp)} cy=${E(v.at(-1).kwh)} r="3"></circle>` : g}
            `)}
            ${s.points.length ? H`<path class="line prediction" d=${b(s.points, _)}></path>` : g}
            ${A === void 0 ? g : H`<line class="selected" x1=${w(A)} x2=${w(A)} y1=${W} y2=${z}></line>`}
          </svg>
        </div>
        <div class="legend">
          ${h.map((d) => k`<span class=${d}><i></i>${n(`power.${d}`, t)}</span>`)}
          <span class="prediction"><i></i>${P}</span>
        </div>
        <div class="inspection" aria-live="polite">
          <span>${A === void 0 ? n("chart.axis_now", t) : L(A)}</span>
          ${c.map(({ key: d, points: v }) => k`<span>${n(`power.${d}`, t)}: ${Q(A === void 0 ? p[d] : je([v], A), e.power_unit, { locale: t, signed: d === "battery" })}</span>`)}
          <span>${A === void 0 && e.solar_forecast_mode === "hourly" ? n("energy.forecast_today", t) : P}: ${de(A === void 0 ? s.totalKwh : je([s.points], A), e.energy_unit, t)}</span>
        </div>
        ${s.status === "ok" ? g : k`<p class="note">${n(
      s.status === "incomplete" ? "forecast.incomplete" : s.status === "invalid" ? "forecast.invalid" : "forecast.missing",
      t
    )}</p>`}
        ${this.historyFailed ? k`<p class="note">${n("forecast.history_failed", t)}</p>` : g}
      </section>
    `;
  }
};
he.properties = {
  hass: { attribute: !1 },
  config: { attribute: !1 },
  history: { attribute: !1 },
  historyFailed: { type: Boolean },
  _selected: { state: !0 }
}, he.styles = ze`
    :host { display: block; color: var(--primary-text-color, #101521); --forecast-color: #168bba; }
    h2 { font-size: 14px; margin: 0 0 8px; }
    .plot { outline-offset: 3px; border-radius: 4px; }
    svg { display: block; width: 100%; height: auto; min-height: 170px; touch-action: pan-y; }
    text { fill: var(--secondary-text-color, #687286); font-size: 11px; }
    @container (max-width: 360px) { text { font-size: 16px; } }
    .grid { stroke: var(--divider-color, #e2e5e9); stroke-width: 1; }
    .line { fill: none; stroke-width: 2.5; }
    .solar { color: var(--solar-color, #c78a32); stroke: var(--solar-color, #c78a32); }
    .home { color: var(--home-color, #6942b5); stroke: var(--home-color, #6942b5); }
    .battery { color: var(--battery-color, #57874c); stroke: var(--battery-color, #57874c); }
    .line.battery { stroke-dasharray: 7 5; }
    .prediction { color: var(--forecast-color); stroke: var(--forecast-color); }
    .line.prediction { stroke-dasharray: 3 4; }
    .energy-axis { fill: var(--forecast-color); }
    .now { stroke: var(--secondary-text-color, #687286); stroke-dasharray: 2 4; opacity: .5; }
    .selected { stroke: var(--primary-text-color, #101521); opacity: .5; }
    .legend, .inspection { display: flex; flex-wrap: wrap; gap: 6px 14px; font-size: 12px; line-height: 1.5; }
    .legend span { display: inline-flex; align-items: center; gap: 5px; }
    .legend i { display: inline-block; width: 16px; border-top: 2px solid currentColor; }
    .legend .prediction i { border-top-style: dotted; }
    .legend .battery i { border-top-style: dashed; }
    .inspection { margin-top: 6px; overflow-wrap: anywhere; }
    .note { margin: 6px 0 0; font-size: 12px; line-height: 1.5; color: var(--secondary-text-color, #687286); }
  `;
let ke = he;
typeof customElements < "u" && !customElements.get("solar-forecast-chart") && customElements.define("solar-forecast-chart", ke);
var Gt = "M16.67,4H15V2H9V4H7.33A1.33,1.33 0 0,0 6,5.33V20.66C6,21.4 6.6,22 7.33,22H16.66C17.4,22 18,21.4 18,20.67V5.33C18,4.6 17.4,4 16.67,4M11,20V14.5H9L13,7V12.5H15", Kt = "M12 3L2 12H5V20H19V12H22L12 3M11.5 18V14H9L12.5 7V11H15L11.5 18Z", Yt = "M11.45,2V5.55L15,3.77L11.45,2M10.45,8L8,10.46L11.75,11.71L10.45,8M2,11.45L3.77,15L5.55,11.45H2M10,2H2V10C2.57,10.17 3.17,10.25 3.77,10.25C7.35,10.26 10.26,7.35 10.27,3.75C10.26,3.16 10.17,2.57 10,2M17,22V16H14L19,7V13H22L17,22Z";
function Xt(r, e = 20, t = 10) {
  if (!(r === void 0 || !Number.isFinite(r) || r < 0 || r > 100))
    return r < t ? "critical" : r < e ? "warning" : "normal";
}
function Jt(r, e, t) {
  if (!(r === void 0 || !Number.isFinite(r) || r < 0 || r > 100 || !Number.isFinite(e) || e <= 0 || !Number.isFinite(t) || t < 0 || t >= 100))
    return {
      usableKwh: e * ((100 - t) / 100),
      toFullKwh: e * ((100 - r) / 100),
      aboveReserveKwh: e * (Math.max(r - t, 0) / 100)
    };
}
function Qt(r, e, t, o = 0, a = /* @__PURE__ */ new Date()) {
  const i = Jt(r, t, o);
  if (!i || e === void 0 || !Number.isFinite(e) || !Number.isFinite(a.getTime()))
    return;
  if (e <= 0.05 && i.aboveReserveKwh === 0) return { kind: "at_reserve" };
  const s = e > 0.05 ? "full" : e < -0.05 ? "reserve" : void 0;
  if (!s) return;
  const h = s === "full" ? i.toFullKwh : i.aboveReserveKwh;
  if (h <= 0) return;
  const l = new Date(a.getTime() + h / Math.abs(e) * 36e5);
  return Number.isFinite(l.getTime()) ? { kind: s, time: l } : void 0;
}
function ne(r, e, t = /* @__PURE__ */ new Date(), o, a = !1, i) {
  const s = i?.time_zone === "local" ? void 0 : o, h = i?.date_format === "system" ? void 0 : e, l = i?.time_format === "system" ? void 0 : e, p = i?.time_format === "24" ? "h23" : i?.time_format === "12" ? "h12" : void 0, u = new Intl.DateTimeFormat(l, {
    timeZone: s,
    hour: "numeric",
    minute: "2-digit",
    ...p ? { hourCycle: p } : {}
  }).format(r), c = new Intl.DateTimeFormat("en-CA", { timeZone: s, year: "numeric", month: "2-digit", day: "2-digit" });
  if (c.format(r) === c.format(t)) return u;
  const y = new Intl.DateTimeFormat("en", { timeZone: s, year: "numeric" }), f = !a || y.format(r) !== y.format(t), m = i?.date_format, x = m === "DMY" || m === "MDY" || m === "YMD", w = new Intl.DateTimeFormat(h, {
    timeZone: s,
    ...f ? { year: "numeric" } : {},
    month: a || x ? "2-digit" : "short",
    day: a || x ? "2-digit" : "numeric"
  });
  let E = w.format(r);
  if (x) {
    const _ = w.formatToParts(r), b = Object.fromEntries(_.map((C) => [C.type, C.value])), A = _.find((C) => C.type === "literal")?.value ?? "/";
    E = (m === "DMY" ? ["day", "month", "year"] : m === "MDY" ? ["month", "day", "year"] : ["year", "month", "day"]).filter((C) => C !== "year" || f).map((C) => b[C]).join(A);
  }
  return `${E}, ${u}`;
}
const er = ze`
  :host {
    display: block;
    min-width: 0;
    container-type: inline-size;
    color: var(--primary-text-color, #111522);
    font-family: var(
      --paper-font-body1_-_font-family,
      ui-sans-serif,
      -apple-system,
      BlinkMacSystemFont,
      "Segoe UI",
      sans-serif
    );
  }

  * {
    box-sizing: border-box;
  }

  ha-card {
    display: block;
    overflow: hidden;
    padding: 18px;
    border-radius: var(--ha-card-border-radius, 16px);
    background: var(--ha-card-background, var(--card-background-color, #fff));
    box-shadow: var(
      --ha-card-box-shadow,
      0 10px 28px rgba(25, 37, 55, 0.11)
    );
  }

  ha-card.no-shadow {
    --ha-card-box-shadow: none;
    box-shadow: none;
  }

  .battery-hero[data-charge-level="normal"] { --battery-charge-color: var(--success-color, #2d963f); }
  .battery-hero[data-charge-level="warning"] { --battery-charge-color: var(--warning-color, #ffb300); }
  .battery-hero[data-charge-level="critical"] { --battery-charge-color: var(--error-color, #db4437); }
  .battery-hero[data-charge-level="unknown"] { --battery-charge-color: var(--secondary-text-color, #707785); }
  .battery-hero:not([data-charge-level="off"])[data-color-percentage="true"] .percentage { color: var(--battery-charge-color); }

  .card {
    container-type: inline-size;
  }

  .header,
  .title-group,
  .status,
  .charge-line,
  .section-heading,
  .legend,
  .footer {
    display: flex;
    align-items: center;
  }

  .header {
    justify-content: space-between;
    gap: 16px;
    padding-bottom: 14px;
  }

  .title-group {
    min-width: 0;
    gap: 14px;
  }

  .title-group > div:last-child {
    min-width: 0;
  }

  .icon-tile {
    display: grid;
    width: 42px;
    height: 42px;
    flex: 0 0 auto;
    place-items: center;
    border-radius: 11px;
    color: var(--info-color, #1976d2);
    background: color-mix(in srgb, var(--info-color, #1976d2) 10%, transparent);
  }

  .icon-tile svg {
    width: 25px;
    height: 25px;
    fill: currentColor;
  }

  h1,
  h2,
  p {
    margin: 0;
  }

  h1 {
    overflow: hidden;
    color: var(--primary-text-color, #101521);
    font-size: 21px;
    font-weight: 720;
    line-height: 1.15;
    letter-spacing: -0.35px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .subtitle {
    margin-top: 4px;
    color: var(--secondary-text-color, #687286);
    font-size: 14px;
  }

  .status {
    gap: 8px;
    flex: 0 0 auto;
    padding: 9px 14px;
    border-radius: 999px;
    color: var(--success-color, #27863a);
    background: color-mix(
      in srgb,
      var(--success-color, #2d963f) 11%,
      var(--ha-card-background, var(--card-background-color, #fff))
    );
    font-size: 13px;
    font-weight: 700;
  }

  .status.discharging {
    color: var(--warning-color, #d97706);
    background: color-mix(
      in srgb,
      var(--warning-color, #d97706) 11%,
      var(--ha-card-background, var(--card-background-color, #fff))
    );
  }

  .status.idle {
    color: var(--secondary-text-color, #687286);
    background: color-mix(
      in srgb,
      var(--secondary-text-color, #687286) 9%,
      var(--ha-card-background, var(--card-background-color, #fff))
    );
  }

  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: currentColor;
  }

  .battery-hero {
    display: grid;
    grid-template-columns: minmax(132px, 1fr) minmax(155px, 1.7fr);
    align-items: center;
    gap: 13px 24px;
    padding: 15px 20px 13px;
    border: 1px solid
      color-mix(in srgb, var(--success-color, #2d963f) 28%, transparent);
    border-radius: 11px;
    background: color-mix(
      in srgb,
      var(--success-color, #2d963f) 4%,
      var(--ha-card-background, var(--card-background-color, #fff))
    );
  }

  .percentage {
    color: var(--primary-text-color, #101521);
    font-size: 54px;
    font-weight: 780;
    line-height: 0.95;
    letter-spacing: -3px;
  }

  .percentage span {
    margin-left: 3px;
    font-size: 27px;
    letter-spacing: -1px;
  }

  .forecast {
    grid-column: 1 / -1;
    display: block;
    margin-top: 8px;
    color: var(--success-color, #2d963f);
    font-size: 14px;
    line-height: 1.3;
    overflow-wrap: normal;
    word-break: normal;
  }

  .battery-graphic {
    position: relative;
    width: 100%;
    max-width: 220px;
    height: 66px;
    margin-left: auto;
  }

  .battery-shell {
    position: absolute;
    inset: 0 10px 0 0;
    overflow: hidden;
    padding: 7px;
    border: 3px solid var(--primary-text-color, #2f394c);
    border-radius: 11px;
  }

  .battery-hero:not([data-charge-level="off"])[data-color-fill="true"] .battery-fill {
    background: var(--battery-charge-color);
  }

  .battery-fill {
    height: 100%;
    border-radius: 5px;
    background: var(--success-color, #2d963f);
    transition: width 300ms ease;
  }

  .battery-cap {
    position: absolute;
    right: 0;
    top: 22px;
    width: 11px;
    height: 23px;
    border-radius: 0 4px 4px 0;
    background: var(--primary-text-color, #2f394c);
  }

  .charge-line {
    grid-column: 1 / -1;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 18px;
    padding-top: 12px;
    border-top: 1px solid
      color-mix(in srgb, var(--success-color, #2d963f) 18%, transparent);
    color: var(--secondary-text-color, #687286);
    font-size: 16px;
  }

  .charge-line strong {
    color: var(--primary-text-color, #101521);
    font-size: 25px;
    letter-spacing: -0.7px;
    white-space: nowrap;
  }

  .power-stats {
    display: grid;
    grid-template-columns: repeat(var(--power-columns, 4), minmax(0, 1fr));
    padding: 18px 1px 16px;
    border-bottom: 1px solid var(--divider-color, #e2e5e9);
  }

  .power-stat {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 0;
    padding: 0 7px;
    text-align: center;
  }

  .power-stat + .power-stat {
    border-left: 1px solid var(--divider-color, #e2e5e9);
  }

  .power-stat span,
  .power-stat strong,
  .energy-stat span,
  .energy-stat > div {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .solar-forecast {
    margin-top: 4px;
    line-height: 1.4;
  }

  .energy-stat strong {
    display: block;
  }

  .power-stat span {
    font-size: 14px;
    font-weight: 700;
  }

  .power-stat strong {
    margin-top: 5px;
    color: var(--primary-text-color, #101521);
    font-size: 19px;
    letter-spacing: -0.35px;
    white-space: nowrap;
  }

  .solar {
    color: var(--warning-color, #df8700);
  }

  .home {
    color: #6d35c4;
  }

  .battery {
    color: var(--success-color, #2d963f);
  }

  .export {
    color: var(--info-color, #1976d2);
  }

  .chart-section {
    padding: 12px 9px 13px;
  }

  .section-heading {
    justify-content: space-between;
    gap: 16px;
  }

  .section-heading h2 {
    font-size: 14px;
    font-weight: 750;
  }

  .section-heading time,
  .chart-axis,
  .legend {
    color: var(--secondary-text-color, #687286);
  }

  .section-heading time {
    font-size: 13px;
  }

  .chart-wrap {
    position: relative;
    height: 126px;
    margin-top: 10px;
    border-radius: 5px;
    outline: none;
    touch-action: pan-y;
    user-select: none;
  }

  .chart-wrap:focus-visible {
    outline: 2px solid var(--info-color, #1976d2);
    outline-offset: 3px;
  }

  .chart-wrap svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }

  .grid-line {
    stroke: var(--divider-color, #e5e8ed);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }

  .zero-line {
    stroke: var(--secondary-text-color, #687286);
    stroke-width: 1.5;
    stroke-opacity: 0.55;
    vector-effect: non-scaling-stroke;
  }

  .chart-line {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 3;
    vector-effect: non-scaling-stroke;
  }

  .chart-line.solar {
    stroke: var(--warning-color, #df8700);
  }

  .end-dot.solar {
    fill: var(--warning-color, #df8700);
  }

  .chart-line.home {
    stroke: #6d35c4;
  }

  .end-dot.home {
    fill: #6d35c4;
  }

  .chart-line.battery {
    stroke: var(--success-color, #2d963f);
  }

  .end-dot.battery {
    fill: var(--success-color, #2d963f);
  }

  .chart-line.battery {
    stroke-dasharray: 7 7;
  }

  .inspection-line {
    stroke: var(--primary-text-color, #101521);
    stroke-dasharray: 3 4;
    stroke-opacity: 0.45;
    stroke-width: 1.5;
    vector-effect: non-scaling-stroke;
  }

  .inspection-dot {
    stroke: var(--ha-card-background, var(--card-background-color, #fff));
    stroke-width: 2.5;
    vector-effect: non-scaling-stroke;
  }

  .inspection-dot.solar {
    fill: var(--warning-color, #df8700);
  }

  .inspection-dot.home {
    fill: #6d35c4;
  }

  .inspection-dot.battery {
    fill: var(--success-color, #2d963f);
  }

  .chart-tooltip {
    position: absolute;
    z-index: 2;
    top: 8px;
    width: 166px;
    padding: 9px 10px;
    border: 1px solid
      color-mix(in srgb, var(--primary-text-color, #101521) 14%, transparent);
    border-radius: 10px;
    color: var(--primary-text-color, #101521);
    background: color-mix(
      in srgb,
      var(--ha-card-background, var(--card-background-color, #fff)) 94%,
      transparent
    );
    box-shadow: 0 7px 22px rgba(18, 26, 42, 0.18);
    pointer-events: none;
    backdrop-filter: blur(8px);
  }

  .chart-tooltip.place-right {
    margin-left: 14px;
  }

  .chart-tooltip.place-left {
    margin-left: -14px;
    transform: translateX(-100%);
  }

  .chart-tooltip time {
    display: block;
    margin-bottom: 5px;
    color: var(--secondary-text-color, #687286);
    font-size: 10px;
    font-weight: 700;
  }

  .tooltip-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    font-size: 11px;
  }

  .tooltip-item + .tooltip-item {
    margin-top: 4px;
  }

  .tooltip-item span {
    display: flex;
    align-items: center;
    gap: 6px;
    font-weight: 700;
  }

  .tooltip-item i {
    width: 7px;
    height: 7px;
    flex: 0 0 auto;
    border-radius: 50%;
    background: currentColor;
  }

  .tooltip-item strong {
    color: var(--primary-text-color, #101521);
    font-size: 11px;
    white-space: nowrap;
  }

  .chart-axis {
    display: flex;
    justify-content: space-between;
    margin-top: 5px;
    font-size: 11px;
  }

  .legend {
    gap: clamp(24px, 10cqw, 64px);
    margin-top: 12px;
    font-size: 12px;
  }

  .legend span {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .legend i {
    width: 19px;
    height: 3px;
    border-radius: 3px;
    background: currentColor;
  }

  .legend .battery i {
    background: repeating-linear-gradient(
      90deg,
      currentColor 0 8px,
      transparent 8px 13px
    );
  }

  .energy-stats {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    border-top: 1px solid var(--divider-color, #e2e5e9);
    border-bottom: 1px solid var(--divider-color, #e2e5e9);
  }

  .energy-stat {
    display: flex;
    min-height: 65px;
    align-items: center;
    gap: 14px;
    padding: 10px 17px;
  }

  .energy-stat:nth-child(odd) {
    border-right: 1px solid var(--divider-color, #e2e5e9);
  }

  .energy-stat:last-child:nth-child(odd) {
    grid-column: 1 / -1;
    border-right: 0;
  }

  .energy-stat:nth-child(n + 3) {
    border-top: 1px solid var(--divider-color, #e2e5e9);
  }

  .energy-stat i {
    width: 3px;
    height: 43px;
    flex: 0 0 auto;
    border-radius: 3px;
    background: currentColor;
  }

  .energy-stat span {
    color: var(--secondary-text-color, #687286);
    font-size: 12px;
  }

  .energy-stat > div {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .solar-forecast {
    margin-top: 4px;
    line-height: 1.4;
  }

  .energy-stat strong {
    margin-top: 3px;
    color: var(--primary-text-color, #101521);
    font-size: 19px;
    letter-spacing: -0.35px;
  }

  .footer {
    gap: 14px;
    padding-top: 14px;
    color: var(--success-color, #2d963f);
  }

  .footer span:last-child {
    color: var(--secondary-text-color, #687286);
    font-size: 12px;
    line-height: 1.35;
  }

  .history-note {
    margin: 8px 0 -2px;
    color: var(--secondary-text-color, #687286);
    font-size: 11px;
    text-align: right;
  }

  @container (max-width: 430px) {
    ha-card {
      padding: 14px;
    }

    .header {
      gap: 9px;
    }

    .title-group {
      gap: 10px;
    }

    h1 {
      font-size: 19px;
    }

    .subtitle {
      font-size: 12px;
    }

    .status {
      padding: 8px 10px;
      font-size: 12px;
    }

    .battery-hero {
      gap: 13px;
      padding-inline: 15px;
    }

    .percentage {
      font-size: 49px;
    }

    .battery-graphic {
      height: 59px;
    }

    .battery-cap {
      top: 19px;
      height: 22px;
    }

    .power-stat {
      padding-inline: 4px;
    }

    .power-stat span {
      font-size: 12px;
    }

    .power-stat strong {
      font-size: 16px;
    }
  }

  @container (max-width: 335px) {
    .battery-hero {
      grid-template-columns: 1fr;
    }

    .battery-graphic {
      width: 90%;
      max-width: none;
      margin-inline: auto;
    }

    .power-stats {
      grid-template-columns: repeat(2, 1fr);
      row-gap: 14px;
    }

    .power-stat:last-child:nth-child(odd) {
      grid-column: 1 / -1;
    }

    .power-stat:nth-child(3) {
      border-left: 0;
    }

    .energy-stats {
      grid-template-columns: 1fr;
    }

    .energy-stat:nth-child(odd) {
      border-right: 0;
    }

    .energy-stat + .energy-stat {
      border-top: 1px solid var(--divider-color, #e2e5e9);
    }
  }
`;
async function tr() {
  if (customElements.get("ha-form")) return;
  if (await (await (await window.loadCardHelpers?.())?.createCardElement({ type: "button" }))?.constructor?.getConfigElement?.(), !customElements.get("ha-form"))
    throw new Error("Home Assistant's form editor is unavailable.");
}
const pe = class pe extends U {
  setConfig(e) {
    this.getLocalizedForm().assertConfig(e), this._config = oe(e), this._error = void 0;
  }
  getLocalizedForm() {
    const e = this.hass?.locale?.language ?? this.hass?.language;
    return jt(e, this._config);
  }
  render() {
    if (!this.hass || !this._config) return g;
    const e = this.getLocalizedForm();
    return k`
      ${this._error ? k`<p role="alert">${this._error}</p>` : g}
      <ha-form
        .hass=${this.hass}
        .data=${this._config}
        .schema=${e.schema}
        .computeLabel=${e.computeLabel}
        .computeHelper=${e.computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }
  _valueChanged(e) {
    e.stopPropagation();
    const t = oe(e.detail.value);
    this._config = t;
    try {
      this.getLocalizedForm().assertConfig(t), this._error = void 0;
    } catch (o) {
      this._error = o.message;
      return;
    }
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        bubbles: !0,
        composed: !0,
        detail: { config: t }
      })
    );
  }
};
pe.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _error: { state: !0 }
}, pe.styles = ze`
    :host {
      display: block;
    }
    [role="alert"] {
      color: var(--error-color, #db4437);
    }
  `;
let Ae = pe;
function rr(r, e, t, o) {
  if (o <= 1 || t <= 0) return 0;
  const a = Math.min(1, Math.max(0, (r - e) / t));
  return Math.round(a * (o - 1));
}
function or(r, e) {
  return e <= 1 ? 0 : Math.min(e - 1, Math.max(0, r)) / (e - 1) * 100;
}
function ar(r, e, t, o, a = 166, i = 88, s = 14) {
  const h = Math.min(t, Math.max(0, r)), l = Math.min(
    Math.max(4, o - i - 4),
    Math.max(4, e - i / 2)
  );
  return {
    x: h,
    top: l,
    placement: h + s + a > t ? "place-left" : "place-right"
  };
}
const ir = 24, qe = 24;
function me(r, e) {
  return e ? r.find((t) => t.some((o) => o.entity_id === e)) ?? [] : [];
}
function Ze(r, e) {
  return r ? I({
    ...r,
    attributes: {
      ...e?.attributes,
      ...r.attributes
    }
  }) ?? 0 : 0;
}
function be(r, e, t) {
  if (r.length === 0) return 0;
  let o = r[0], a = r.at(-1) ?? r[0];
  for (const u of r) {
    const c = Date.parse(u.last_changed ?? u.last_updated ?? "");
    if (Number.isFinite(c) && (c <= e && (o = u), c >= e)) {
      a = u;
      break;
    }
  }
  const i = Date.parse(o.last_changed ?? o.last_updated ?? ""), s = Date.parse(a.last_changed ?? a.last_updated ?? ""), h = Ze(o, t), l = Ze(a, t);
  if (!Number.isFinite(i) || !Number.isFinite(s) || i === s)
    return h;
  const p = Math.min(
    1,
    Math.max(0, (e - i) / (s - i))
  );
  return h + (l - h) * p;
}
async function sr(r, e, t = /* @__PURE__ */ new Date(), o = new Date(t.getTime() - ir * 60 * 60 * 1e3)) {
  const a = t, i = [e.solar, e.home, e.battery].filter((c) => !!c), s = `history/period/${encodeURIComponent(o.toISOString())}?end_time=${encodeURIComponent(a.toISOString())}&filter_entity_id=${encodeURIComponent(i.join(","))}&minimal_response&no_attributes&significant_changes_only=0`, h = await r.callApi("GET", s), l = me(h, e.solar), p = me(h, e.home), u = me(h, e.battery);
  return !l.length && !p.length && !u.length ? [] : Array.from({ length: qe }, (c, y) => {
    const f = o.getTime() + y / (qe - 1) * (a.getTime() - o.getTime());
    return {
      timestamp: f,
      solar: Math.max(0, be(l, f, e.solar ? r.states[e.solar] : void 0)),
      home: Math.max(0, be(p, f, r.states[e.home])),
      battery: be(u, f, e.battery ? r.states[e.battery] : void 0)
    };
  });
}
const M = 480, O = 126, nr = 300 * 1e3;
function ve(r, e, t) {
  return Math.min(t, Math.max(e, r));
}
function Ge(r, e, t, o) {
  if (r.length === 0) return [];
  const a = Math.max(0.1, o - t);
  return r.map((i, s) => [
    s / Math.max(1, r.length - 1) * M,
    4 + (o - i[e]) / a * (O - 8)
  ]);
}
function lr(r) {
  return r.length === 0 ? "" : r.length === 1 ? `M 0 ${r[0][1]} L ${M} ${r[0][1]}` : r.slice(1).reduce((e, [t, o], a) => {
    const [i, s] = r[a], h = (i + t) / 2;
    return `${e} C ${h} ${s}, ${h} ${o}, ${t} ${o}`;
  }, `M ${r[0][0]} ${r[0][1]}`);
}
function cr(r, e, t, o = Date.now()) {
  const a = [0, 0.02, 0.08, 0.28, 0.58, 0.86, 1, 0.93, 0.7, 0.32, 0.08], i = [0.58, 0.59, 0.6, 0.68, 0.76, 0.78, 0.92, 0.88, 1, 0.98, 1.04], s = [0.25, 0.25, 0.27, 0.38, 0.58, 0.78, 1, 0.96, 0.7, 0.36, 0.2];
  return a.map((h, l) => ({
    timestamp: o - (a.length - 1 - l) * 2.4 * 60 * 60 * 1e3,
    solar: h * Math.max(r, 0.1),
    home: i[l] * Math.max(e, 0.1),
    battery: s[l] * t
  }));
}
const ue = class ue extends U {
  constructor() {
    super(...arguments), this._history = [], this._historyLoading = !1, this._historyFailed = !1, this._lastHistoryKey = "", this._lastHistoryFetch = 0, this._historyRequest = 0;
  }
  connectedCallback() {
    super.connectedCallback(), this._lastHistoryFetch = 0, this._historyTimer = setInterval(() => {
      this._loadHistoryIfNeeded();
    }, 6e4), this._loadHistoryIfNeeded();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), clearInterval(this._historyTimer), this._historyRequest++, this._historyLoading = !1;
  }
  static async getConfigElement() {
    return await tr(), document.createElement("solar-battery-card-editor");
  }
  static getStubConfig(e) {
    return Zt(e);
  }
  setConfig(e) {
    it(e), this._config = oe({ ...e });
  }
  getCardSize() {
    return (this._config?.show_power_chart === !1 ? 8 : 12) - (this._config?.show_battery === !1 ? 4 : 0);
  }
  getGridOptions() {
    return {
      columns: 12,
      min_columns: 3
    };
  }
  updated(e) {
    (e.has("hass") || e.has("_config")) && queueMicrotask(() => {
      this._loadHistoryIfNeeded();
    });
  }
  async _loadHistoryIfNeeded() {
    const e = this._config, t = this.hass;
    if (!e || !t) return;
    if (e.show_power_chart === !1) {
      this._historyRequest++, this._historyLoading = !1, this._lastHistoryFetch = 0;
      return;
    }
    const o = Date.now(), a = e.show_solar !== !1 && e.show_forecast_line ? xe(new Date(o), t.config?.time_zone).start : void 0, i = {
      solar: e.show_solar === !1 ? void 0 : e.solar_power,
      home: e.home_power,
      battery: e.show_battery === !1 ? void 0 : e.battery_power
    }, s = [i.solar, i.home, i.battery, a ?? "rolling"].join("|");
    if (s === this._lastHistoryKey && (this._historyLoading || o - this._lastHistoryFetch < nr))
      return;
    s !== this._lastHistoryKey && (this._history = []);
    const h = ++this._historyRequest;
    this._historyLoading = !0, this._historyFailed = !1, this._lastHistoryKey = s, this._lastHistoryFetch = o;
    try {
      const l = await sr(t, i, new Date(o), a === void 0 ? void 0 : new Date(a));
      h === this._historyRequest && (this._history = l);
    } catch {
      h === this._historyRequest && (this._history = [], this._historyFailed = !0);
    } finally {
      h === this._historyRequest && (this._historyLoading = !1);
    }
  }
  _inspectChart(e, t) {
    const o = e.currentTarget.getBoundingClientRect();
    this._chartPointer = ar(
      e.clientX - o.left,
      e.clientY - o.top,
      o.width,
      o.height
    );
    const a = rr(
      e.clientX,
      o.left,
      o.width,
      t
    );
    a !== this._activeChartIndex && (this._activeChartIndex = a);
  }
  _leaveChart(e) {
    e.pointerType === "mouse" && this._clearChartInspection();
  }
  _clearChartInspection() {
    this._activeChartIndex = void 0, this._chartPointer = void 0;
  }
  _navigateChart(e, t) {
    if (this._chartPointer = void 0, e.key === "Escape") {
      this._activeChartIndex = void 0;
      return;
    }
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const o = this._activeChartIndex ?? t - 1;
    this._activeChartIndex = e.key === "Home" ? 0 : e.key === "End" ? t - 1 : ve(o + (e.key === "ArrowLeft" ? -1 : 1), 0, t - 1);
  }
  _renderChart(e, t) {
    const o = $e(this._config), a = e.flatMap((_) => o.map((b) => _[b])), i = Math.min(0, ...a), s = Math.max(
      0.1,
      ...a
    ), h = Math.max(0.1, s - i), l = 4 + s / h * (O - 8), p = o.map((_) => {
      const b = Ge(e, _, i, s);
      return {
        key: _,
        path: lr(b),
        end: b.at(-1) ?? [M, O]
      };
    }), u = this._activeChartIndex === void 0 ? void 0 : ve(this._activeChartIndex, 0, e.length - 1), c = u === void 0 ? void 0 : e[u], y = u === void 0 ? void 0 : u / Math.max(1, e.length - 1) * M, f = u === void 0 ? void 0 : or(u, e.length), m = u === void 0 ? [] : o.map((_) => ({
      key: _,
      coordinate: Ge(e, _, i, s)[u]
    })), x = this._chartPointer?.placement ?? (f !== void 0 && f > 64 ? "place-left" : "place-right"), w = this._chartPointer ? `left: ${this._chartPointer.x}px; top: ${this._chartPointer.top}px` : `left: ${f ?? 0}%`, E = c ? new Intl.DateTimeFormat(t, {
      hour: "numeric",
      minute: "2-digit"
    }).format(c.timestamp) : "";
    return k`
      <div
        class="chart-wrap"
        role="group"
        tabindex="0"
        aria-label=${n("chart.aria", t)}
        @pointerdown=${(_) => this._inspectChart(_, e.length)}
        @pointermove=${(_) => this._inspectChart(_, e.length)}
        @pointerleave=${this._leaveChart}
        @pointercancel=${this._clearChartInspection}
        @keydown=${(_) => this._navigateChart(_, e.length)}
        @blur=${this._clearChartInspection}
      >
        <svg
          viewBox="0 0 ${M} ${O}"
          role="img"
          aria-label=${n("chart.svg_aria", t)}
          preserveAspectRatio="none"
        >
          ${[0, 1, 2, 3].map((_) => {
      const b = _ / 3 * O;
      return H`<line class="grid-line" x1="0" y1=${b} x2=${M} y2=${b}></line>`;
    })}
          ${[0, 1, 2, 3, 4].map((_) => {
      const b = _ / 4 * M;
      return H`<line class="grid-line" x1=${b} y1="0" x2=${b} y2=${O}></line>`;
    })}
          <line
            class="zero-line"
            x1="0"
            y1=${l}
            x2=${M}
            y2=${l}
          ></line>
          ${p.map(
      ({ key: _, path: b, end: A }) => H`
              <path class="chart-line ${_}" d=${b}></path>
              <circle class="end-dot ${_}" cx=${A[0]} cy=${A[1]} r="4.5"></circle>
            `
    )}
          ${y === void 0 ? g : H`
                <line
                  class="inspection-line"
                  x1=${y}
                  y1="0"
                  x2=${y}
                  y2=${O}
                ></line>
                ${m.map(
      ({ key: _, coordinate: b }) => H`
                    <circle
                      class="inspection-dot ${_}"
                      cx=${b[0]}
                      cy=${b[1]}
                      r="5"
                    ></circle>
                  `
    )}
              `}
        </svg>
        ${c && f !== void 0 ? k`
              <div
                class="chart-tooltip ${x}"
                style=${w}
                aria-live="polite"
              >
                <time>${E}</time>
                ${[
      { key: "solar", label: n("power.solar", t), value: c.solar, signed: !1 },
      { key: "home", label: n("power.home", t), value: c.home, signed: !1 },
      {
        key: "battery",
        label: n("power.battery", t),
        value: c.battery,
        signed: !0
      }
    ].filter((_) => o.includes(_.key)).map(
      (_) => k`
                    <div class="tooltip-item ${_.key}">
                      <span><i></i>${_.label}</span>
                      <strong>
                        ${Q(_.value, this._config?.power_unit, {
        signed: _.signed,
        locale: t
      })}
                      </strong>
                    </div>
                  `
    )}
              </div>
            ` : g}
      </div>
    `;
  }
  render() {
    const e = this._config;
    if (!e) return g;
    const t = e.show_solar !== !1, o = e.show_battery !== !1, a = ($) => ($ !== "solar" || t) && ($ !== "battery" || o), i = this.hass, s = i?.locale?.language ?? i?.language, h = Te(S(i, o ? e.battery_soc : void 0)), l = ve(
      h ?? 0,
      0,
      100
    ), p = Math.max(0, I(S(i, t ? e.solar_power : void 0)) ?? 0), u = Math.max(0, I(S(i, e.home_power)) ?? 0), c = I(S(i, o ? e.battery_power : void 0)), y = c ?? 0, f = I(S(i, e.grid_power)), m = e.battery_positive_is_charging === !1 ? -1 : 1, x = m * y, w = f === void 0 ? void 0 : (e.grid_positive_is_export === !1 ? -1 : 1) * f, E = Math.max(0, w ?? 0), _ = Math.max(0, -(w ?? 0)), b = n(
      E > 0 ? "power.export" : _ > 0 ? "power.import" : "power.grid",
      s
    ), A = w === void 0 ? void 0 : E + _, P = x > 0.05 ? "charging" : x < -0.05 ? "discharging" : "idle", C = n(P === "charging" ? "status.charging" : P === "discharging" ? "status.discharging" : "status.idle", s), L = /* @__PURE__ */ new Date(), d = e.battery_total_capacity === void 0 ? void 0 : Qt(
      h,
      c === void 0 ? void 0 : m * c,
      e.battery_total_capacity,
      e.battery_lower_soc,
      L
    ), v = e.battery_total_capacity !== void 0 ? void 0 : Lt(
      l,
      Math.max(0, x),
      e.battery_capacity,
      L
    ), ie = new Intl.DateTimeFormat(s, {
      hour: "numeric",
      minute: "2-digit"
    }), se = d?.kind === "at_reserve" ? n("battery.at_reserve", s) : d ? n(d.kind === "full" ? "battery.full_by" : "battery.reserve_by", s, {
      time: ne(d.time, s, L, i?.config?.time_zone, !1, i?.locale)
    }) : v ? n("battery.full_by", s, { time: ne(v, s, L, i?.config?.time_zone, !1, i?.locale) }) : P === "charging" ? n("battery.charging_now", s) : C, st = d && "time" in d ? n(d.kind === "full" ? "battery.full_by" : "battery.reserve_by_short", s, {
      time: ne(d.time, s, L, i?.config?.time_zone, !0, i?.locale)
    }) : v ? n("battery.full_by", s, {
      time: ne(v, s, L, i?.config?.time_zone, !0, i?.locale)
    }) : se, nt = this._history.length > 1 ? this._history.map(($) => ({
      ...$,
      battery: m * $.battery
    })) : cr(p, u, x), lt = [
      {
        label: n("energy.generated", s),
        value: X(S(i, e.solar_energy_today)),
        tone: "solar"
      },
      {
        label: n("energy.consumed", s),
        value: X(S(i, e.home_energy_today)),
        tone: "home"
      },
      {
        label: n("energy.stored", s),
        value: X(S(i, e.battery_energy_today)),
        tone: "battery"
      },
      {
        label: n("energy.exported", s),
        value: X(S(i, e.export_energy_today)),
        tone: "export"
      }
    ].filter(($) => a($.tone)), ct = !t || !o ? n("footer.overview", s) : p >= u && x > 0.05 && E > 0.05 ? n("footer.solar_home_battery_export", s) : p >= u && x > 0.05 ? n("footer.solar_home_battery", s) : p >= u ? n("footer.solar_home", s) : n("footer.drawing", s);
    return k`
      <ha-card class=${e.show_card_shadow === !1 ? "no-shadow" : ""}>
        <div class="card">
          <header class="header">
            <div class="title-group">
              <div class="icon-tile" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d=${o ? Gt : t ? Yt : Kt}></path></svg>
              </div>
              <div>
                <h1>${qt(e, s)}</h1>
                <p class="subtitle">
                  ${n(o ? "card.subtitle" : "card.subtitle_power", s)}
                  <span aria-hidden="true">·</span>
                  ${n("card.today", s)}
                </p>
              </div>
            </div>
            ${o ? k`<div class="status ${P}">
              <span class="dot"></span>
              ${C}
            </div>` : g}
          </header>

          ${o ? k`<section class="battery-hero" data-color-fill=${e.battery_color_by_soc_fill !== !1} data-color-percentage=${e.battery_color_by_soc_percentage !== !1} data-charge-level=${e.battery_color_by_soc ? Xt(h, e.battery_soc_warning, e.battery_soc_critical) ?? "unknown" : "off"} aria-label=${n("battery.aria_status", s)}>
            <div>
              <div class="percentage">${Math.round(l)}<span>%</span></div>
            </div>
            <div
              class="battery-graphic"
              role="img"
              aria-label=${n("battery.aria_graphic", s, {
      percent: Math.round(l)
    })}
            >
              <div class="battery-shell">
                <div class="battery-fill" style="width: ${l}%"></div>
              </div>
              <div class="battery-cap"></div>
            </div>
            <strong class="forecast" title=${se}>
              ${st}
            </strong>
            <div class="charge-line">
              <span>
                ${n(P === "charging" ? "battery.charging" : P === "discharging" ? "battery.supplying" : "battery.idle", s)}
              </span>
              <strong>
                ${Q(x, e.power_unit, {
      signed: !0,
      locale: s
    })}
              </strong>
            </div>
          </section>` : g}

          <section class="power-stats" style=${`--power-columns: ${2 + Number(t) + Number(o)}`} aria-label=${n("power.aria", s)}>
            ${[
      { label: n("power.solar", s), value: p, tone: "solar", signed: !1 },
      { label: n("power.home", s), value: u, tone: "home", signed: !1 },
      { label: n("power.battery", s), value: x, tone: "battery", signed: !0 },
      { label: b, value: A, tone: "export", signed: !1 }
    ].filter(($) => a($.tone)).map(
      ($) => k`
                <div class="power-stat ${$.tone}">
                  <span>${$.label}</span>
                  <strong>
                    ${Q($.value, this._config?.power_unit, {
        signed: $.signed,
        locale: s
      })}
                  </strong>
                </div>
              `
    )}
          </section>

          ${e.show_power_chart === !1 ? g : t && e.show_forecast_line ? k`
                <section class="chart-section">
                  <solar-forecast-chart .hass=${i} .config=${e} .history=${this._history} .historyFailed=${this._historyFailed}></solar-forecast-chart>
                </section>
              ` : k`
                <section class="chart-section">
                  <div class="section-heading">
                    <h2>${n("chart.heading", s)}</h2>
                    <time>${ie.format(/* @__PURE__ */ new Date())}</time>
                  </div>
                  ${this._renderChart(nt, s)}
                  <div class="chart-axis" aria-hidden="true">
                    <span>${n("chart.axis_start", s)}</span>
                    <span>18h</span>
                    <span>12h</span>
                    <span>6h</span>
                    <span>${n("chart.axis_now", s)}</span>
                  </div>
                  <div class="legend" aria-label=${n("chart.legend_aria", s)}>
                    ${$e(e).map(($) => k`<span class=${$}><i></i>${n(`power.${$}`, s)}</span>`)}
                  </div>
                  ${this._historyFailed ? k`<p class="history-note">${n("chart.history_unavailable", s)}</p>` : g}
                </section>
              `}

          <section class="energy-stats" aria-label=${n("energy.aria", s)}>
            ${lt.map(
      ($) => k`
                <div class="energy-stat ${$.tone}">
                  <i aria-hidden="true"></i>
                  <div>
                    <span>${$.label}</span>
                    <strong>${de($.value, e.energy_unit, s)}</strong>
                    ${$.tone === "solar" && e.solar_forecast_today ? k`<span class="solar-forecast">${n("energy.forecast_today", s)}
                          ${de(ot(S(i, e.solar_forecast_today), e, xe(L, i?.config?.time_zone)).totalKwh, e.energy_unit, s)}</span>` : g}
                  </div>
                </div>
              `
    )}
          </section>

          <footer class="footer">
            <span class="dot" aria-hidden="true"></span>
            <span>${ct}</span>
          </footer>
        </div>
      </ha-card>
    `;
  }
};
ue.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _history: { state: !0 },
  _historyLoading: { state: !0 },
  _historyFailed: { state: !0 },
  _activeChartIndex: { state: !0 },
  _chartPointer: { state: !0 }
}, ue.styles = er;
let Se = ue;
typeof customElements < "u" && (customElements.get("solar-battery-card-editor") || customElements.define("solar-battery-card-editor", Ae), customElements.get("solar-battery-card") || customElements.define("solar-battery-card", Se));
typeof window < "u" && (window.customCards = window.customCards || [], window.customCards.some((r) => r.type === "solar-battery-card") || window.customCards.push({
  type: "solar-battery-card",
  name: "Solar & Battery Card",
  preview: !0,
  description: "A battery-first solar, power and daily energy overview."
}));
export {
  Se as SolarBatteryCard
};
//# sourceMappingURL=solar-battery-card.js.map
