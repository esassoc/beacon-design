import{a as e,n as t,s as n,t as r}from"./typography.Dt-sBkj4.js";import{t as i}from"./a11y.CplpE3OP.js";import"./esa-switch-toggle.DG-fqCyQ.js";import"./esa-textarea.CjH4Yiu4.js";import{n as a}from"./snackbar.H3KXlm3D.js";import"./esa-side-dialog.BCuyTdth.js";import"./esa-select.CwOdHpSg.js";import{At as o,I as s,L as c,Mt as l,Nt as u,a as d,d as f,et as p,f as m,r as h,yt as g}from"./work-area-store.BPqZHV7c.js";import{a as _,c as v,f as y,i as b,l as x,n as S,p as C,r as w}from"./work-area-dom.CZcmF9vt.js";import"./esa-tab-layout.Bmm3pJ7y.js";var T={xs:`microcopy-2xs-strong`,sm:`microcopy-xs-strong`,md:`microcopy-md-strong`,lg:`microcopy-lg-strong`},E=class extends t{static formAssociated=!0;static properties={options:{type:Array},value:{type:String,reflect:!0},values:{type:Array},multiple:{type:Boolean,reflect:!0},size:{type:String,reflect:!0},name:{type:String,reflect:!0},label:{type:String}};internals;constructor(){super(),this.options=[],this.value=``,this.values=[],this.multiple=!1,this.size=`md`,this.label=``,this.internals=this.attachInternals()}willUpdate(e){if(e.has(`options`)&&typeof this.options==`string`)try{this.options=JSON.parse(this.options)}catch{this.options=[]}if(e.has(`values`)&&typeof this.values==`string`)try{this.values=JSON.parse(this.values)}catch{this.values=[]}(e.has(`value`)||e.has(`values`)||e.has(`multiple`))&&this.syncFormValue()}connectedCallback(){super.connectedCallback(),this.internals.role=this.multiple?`group`:`radiogroup`,this.label&&(this.internals.ariaLabel=this.label),this.syncFormValue()}updated(){this.label&&(this.internals.ariaLabel=this.label)}syncFormValue(){this.multiple?this.internals.setFormValue(this.values.length?this.values.join(`,`):null):this.internals.setFormValue(this.value||null)}isActive(e){return this.multiple?this.values.includes(e.value):e.value===this.value}select(e){if(this.multiple){this.values=this.values.includes(e.value)?this.values.filter(t=>t!==e.value):[...this.values,e.value],this.syncFormValue(),this.dispatchEvent(new CustomEvent(`change`,{detail:{values:[...this.values]},bubbles:!0,composed:!0}));return}e.value!==this.value&&(this.value=e.value,this.syncFormValue(),this.dispatchEvent(new CustomEvent(`change`,{detail:{value:this.value},bubbles:!0,composed:!0})))}onKeydown=e=>{let t=this.options;if(!t||t.length===0)return;let n=this.renderRoot.querySelectorAll(`.chip`),r=Array.from(n).indexOf(this.renderRoot.activeElement),i=this.multiple?Math.max(0,r):Math.max(0,t.findIndex(e=>e.value===this.value)),a;switch(e.key){case`ArrowRight`:case`ArrowDown`:a=(i+1)%t.length;break;case`ArrowLeft`:case`ArrowUp`:a=(i-1+t.length)%t.length;break;case`Home`:a=0;break;case`End`:a=t.length-1;break;case`Enter`:case` `:e.preventDefault(),this.select(t[i]);return;default:return}e.preventDefault(),this.multiple||this.select(t[a]),n[a]?.focus()};render(){return e`
      <div class="root" @keydown=${this.onKeydown}>
        ${(this.options??[]).map((t,n)=>{let r=this.isActive(t),i=this.multiple?n===0:r;return e`
            <button
              type="button"
              role=${this.multiple?`checkbox`:`radio`}
              class="chip chip--${t.tone??`neutral`} ${r?`chip--active`:``} typography-${T[this.size]}"
              part="chip"
              tabindex=${i?0:-1}
              aria-checked=${r}
              @click=${()=>this.select(t)}
            >
              <span class="chip__label" part="label">${t.label}</span>
            </button>
          `})}
      </div>
    `}static styles=[r,i,n`
    :host {
      --_gap: var(--spacing-150, 0.375rem);
      --_pad-y: var(--spacing-150, 0.375rem);
      --_pad-x: var(--spacing-300, 0.75rem);
      /* --radius-chip — shared with esa-badge and esa-pill; becomes the capsule under
         a 'round' corner language, tracks --radius-sm otherwise. */
      --_radius: var(--radius-chip, var(--radius-sm, 0.25rem));

      /* Resting (unselected) chrome. */
      --_bg: var(--color-background-elevation-raised, #fcfcfc);
      --_border: var(--color-border-default, #cecece);
      --_color: var(--color-content-default-secondary, #646464);
      --_bg-hover: var(--color-background-elevation-sunken, #f0f0f0);
      --_border-hover: var(--color-border-default-strong, #bbbbbb);
      --_color-hover: var(--color-content-default, #202020);

      display: inline-flex;
    }
    /* --_pad-x walks --spacing-200/250/300/400 — the CONTROL ramp, shared with the
       inputs and buttons, because a chip is interactive and lines up beside them.
       esa-badge and esa-pill look identical in shape but walk 100/150/200/300: they
       are static marks, not controls. Same code, different ramp; don't sync them.
       --_pad-y is its OWN ramp (--spacing-100/100/150/200), NOT a copy of --_pad-x.
       That is the one place this component must not follow the control ramp: --_pad-x
       walks 200/250/300/400 because a chip sits beside an input, but 12-16px of
       VERTICAL padding makes it as tall as a button (measured: md rendered 50px).
       A chip is wider than it is tall. There is no height token any more:
       --chip-group-height-* and the shared --chip-height-* ramp behind it went on
       2026-08-15. This box also carries a 1px border per side. */
    :host([size='xs']) { --_pad-y: var(--spacing-100, 0.25rem); --_pad-x: var(--spacing-200, 0.5rem); }
    :host([size='sm']) { --_pad-y: var(--spacing-100, 0.25rem); --_pad-x: var(--spacing-250, 0.625rem); }
    :host([size='lg']) { --_pad-y: var(--spacing-200, 0.5rem); --_pad-x: var(--spacing-400, 1rem); }

    .root {
      display: inline-flex;
      align-items: center;
      flex-wrap: wrap;
      gap: var(--_gap);
    }

    .chip {
      display: inline-flex;
      align-items: center;
      gap: var(--spacing-100, 0.25rem);
      box-sizing: border-box;
      padding-block: var(--_pad-y);
      padding-inline: var(--_pad-x);
      border-radius: var(--_radius, 0.25rem);
      border: var(--border-width-default, 1px) solid var(--_border);
      background: var(--_bg);
      color: var(--_color);
      white-space: nowrap;
      cursor: pointer;
      transition:
        background-color var(--transition-fast, 150ms ease),
        border-color var(--transition-fast, 150ms ease),
        color var(--transition-fast, 150ms ease);
    }

    .chip:hover:not(.chip--active) {
      background: var(--_bg-hover);
      border-color: var(--_border-hover);
      color: var(--_color-hover);
    }

    .chip:focus-visible {
      outline: var(--focus-ring-width, 2px) solid var(--focus-ring-color, #3e9b4f);
      outline-offset: var(--focus-ring-offset, 2px);
    }

    /* Active palettes mirror Ecology semantic tokens. */
    .chip--active.chip--neutral {
      background: var(--color-background-elevation-sunken, #f0f0f0);
      border-color: var(--color-border-default-strong, #bbbbbb);
      color: var(--color-content-default-secondary, #646464);
    }
    .chip--active.chip--neutral-strong {
      background: var(--color-border-default, #cecece);
      border-color: var(--color-border-default-strong, #bbbbbb);
      color: var(--color-content-default, #202020);
    }
    /* Reads the SEMANTIC primary chain so spoke themes re-skin it — hub
       default is brand blue, a forest-green theme goes forest. */
    .chip--active.chip--brand {
      background: var(--color-background-brand-subtle, #fbfefb);
      border-color: var(--color-border-brand, #b2ddb5);
      color: var(--color-content-brand, #2a7e3b);
    }
    .chip--active.chip--amber {
      background: var(--color-background-utility-warning-subtle, #fefdfb);
      border-color: var(--color-border-utility-warning, #f3d673);
      color: var(--color-content-utility-warning, #ab6400);
    }
  `]};customElements.get(`esa-chip-group`)||customElements.define(`esa-chip-group`,E);var D=document.querySelector(`[data-aa-drawer]`),O=e=>D.querySelector(e),k=O(`[data-aa-tabs]`),A=O(`[data-aa-filter]`),j=O(`[data-aa-text]`),M=O(`[data-aa-category]`),N=O(`[data-aa-pin]`),P=``,F=``,I=`All`,L=()=>{let e=d(P);if(!e)return;let t=s(P),n=m(e);O(`[data-aa-title]`).textContent=e.id,O(`[data-aa-owner]`).textContent=e.owner,O(`[data-aa-head]`).innerHTML=`${w(e.status.replace(`soon`,`Soon`),e.status===`Active`?`green`:e.status===`Negotiating`?`blue`:e.status===`Expired`?`neutral`:`amber`)}<span class="bcn-wap-muted">${b(e.type)}${e.expires?` · expires ${o(e.expires,!0)}`:``}</span>`;let r=(e,t,n)=>n?`<div>${_(e)}<dt>${t}</dt><dd>${b(n)}</dd></div>`:``;O(`[data-aa-terms]`).innerHTML=r(`map-pin`,`Parcels`,e.parcels.length?`APN ${e.parcels.join(`, `)}${e.parcelNote?` · ${e.parcelNote}`:``}`:`County right-of-way`)+r(`clock`,`Notice`,e.noticeLong??e.notice)+r(`eye`,`Access`,e.access)+r(`users`,`Contacts`,e.contacts),k.tabs=[{label:`Notes`,badge:t.length},{label:`Work Areas`,badge:n.length},{label:`Files`,badge:e.files.length}];let i=g.filter(e=>t.some(t=>t.category===e));I!==`All`&&!i.includes(I)&&(I=`All`),A.options=[{value:`All`,label:`All ${t.length}`},...i.map(e=>({value:e,label:`${e} ${t.filter(t=>t.category===e).length}`}))],A.value=I;let a=t.filter(e=>I===`All`||e.category===I);O(`[data-aa-notes]`).innerHTML=a.filter(e=>e.pinned).map(e=>`<div class="bcn-wap-safety">${_(`triangle-alert`)}<span class="bcn-wap-safety__title">Pinned safety note</span><button type="button" class="bcn-wap-link bcn-wap-link--quiet" data-pin="${b(e.id)}" data-on="false">Unpin</button><p>${C(e.text)}</p><small>${b(u(e.by).name)}, ${o(e.at,!0)} · shown on all ${n.length} work areas</small></div>`).join(``)+a.filter(e=>!e.pinned).map(e=>{let t=u(e.by);return`<div class="bcn-wap-post">${S(e.by)}<span class="bcn-wap-post__by"><strong>${b(t.name)}</strong> ${b(t.role)}, ${l(e.at)} · ${b(e.category)}</span>
            <p class="bcn-wap-post__text">${C(e.text)}</p>
            ${e.re?.length?`<p class="bcn-wap-post__text bcn-wap-muted">About ${e.re.map(e=>`<button type="button" class="bcn-wap-link" data-wa="${b(e)}">${b(e)}</button>`).join(`, `)}</p>`:``}
            ${e.category===`Safety`?`<p class="bcn-wap-post__text"><button type="button" class="bcn-wap-link bcn-wap-link--quiet" data-pin="${b(e.id)}" data-on="true">Pin to all work areas</button></p>`:``}</div>`}).join(``)||`<p class="bcn-wap-muted typography-body-sm">No notes yet.</p>`,O(`[data-aa-areas]`).innerHTML=[...n,...f(e)].map((e,t)=>`<li><button type="button" class="bcn-wap-link" data-wa="${b(e.uid)}">${b(e.id)}</button>${y(e.status)}<span class="bcn-wap-muted">${[t>=n.length&&`Archived`,e.type,e.depth!=null&&`${e.depth} ft`,e.feature].filter(Boolean).map(b).join(` · `)}</span></li>`).join(``)||`<li class="bcn-wap-muted">No work areas on this owner’s parcels.</li>`,O(`[data-aa-files]`).innerHTML=e.files.map(e=>`<li>${_(`file-text`)}<span>${b(e.name)}</span><span class="bcn-wap-muted">${o(e.date,!0)} · ${b(e.size)}</span></li>`).join(``)||`<li class="bcn-wap-muted">No files yet.</li>`};A.addEventListener(`change`,()=>{I=A.value,L()}),D.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`[data-pin]`);n&&p(n.dataset.pin,n.dataset.on===`true`);let r=t.closest(`[data-wa]`)?.dataset.wa;r&&(document.querySelector(`[data-record]`)?(D.close(),x(`record`,{uid:r})):location.href=`${D.dataset.planHref}?open=${encodeURIComponent(r)}`)}),N.addEventListener(`change`,()=>{N.checked&&(M.value=`Safety`)}),O(`[data-aa-send]`).addEventListener(`click`,()=>{let e=j.value.trim();j.errorText=e?``:`Write a note first`,e&&(h(P,M.value||`General`,e,N.checked,F?[F]:void 0),a(N.checked?`Safety alert pinned to every work area here`:`Note added`,`success`),j.value=``,N.checked=!1,I=`All`,L())}),v(`agreement`,e=>{d(e.id)&&(P=e.id,F=e.re??``,I=`All`,j.value=``,j.errorText=``,M.value=`Tenant contact`,N.checked=!1,L(),k.activeIndex=0,D.show(),e.compose&&setTimeout(()=>j.focus(),250))}),c([`agreements`,`rows`],()=>D.open&&L());