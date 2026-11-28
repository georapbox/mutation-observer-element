/*!
 * @georapbox/mutation-observer-element
 * A custom element that provides a declarative interface to the MutationObserver API.
 *
 * @version 3.0.0
 * @homepage https://github.com/georapbox/mutation-observer-element#readme
 * @author George Raptis <georapbox@gmail.com>
 * @license MIT
 */
var n=`
  :host {
    display: contents;
  }
`,r=document.createElement("template");r.innerHTML=`
  <style>${n}</style>
  <slot></slot>
`;var i=class extends HTMLElement{#t=null;constructor(){super();let t=this.shadowRoot;t||(t=this.attachShadow({mode:"open"}),t.appendChild(r.content.cloneNode(!0)))}static get observedAttributes(){return["attr","attr-old-value","char-data","char-data-old-value","child-list","paused"]}attributeChangedCallback(t,e,a){if(!(!this.#t||!(t==="attr"?e!==a:e===null!=(a===null)))){if(t==="paused"){this.paused?this.#s():this.#a();return}this.paused||this.#a()}}get attr(){return this.getAttribute("attr")||""}set attr(t){this.setAttribute("attr",t)}get attrOldValue(){return this.hasAttribute("attr-old-value")}set attrOldValue(t){this.toggleAttribute("attr-old-value",!!t)}get charData(){return this.hasAttribute("char-data")}set charData(t){this.toggleAttribute("char-data",!!t)}get charDataOldValue(){return this.hasAttribute("char-data-old-value")}set charDataOldValue(t){this.toggleAttribute("char-data-old-value",!!t)}get childList(){return this.hasAttribute("child-list")}set childList(t){this.toggleAttribute("child-list",!!t)}get paused(){return this.hasAttribute("paused")}set paused(t){this.toggleAttribute("paused",!!t)}connectedCallback(){this.isConnected&&(this.#e("attr"),this.#e("attrOldValue"),this.#e("charData"),this.#e("charDataOldValue"),this.#e("childList"),this.#e("paused"),typeof MutationObserver=="function"&&(this.#t=new MutationObserver(this.#i),this.paused||this.#a()))}disconnectedCallback(){this.#s(),this.#t=null}connectedMoveCallback(){}#a(){if(!this.#t)return;let t=this.attr.trim(),e=t.length>0,a=this.charData,s=this.childList;if(!e&&!a&&!s){this.#s();return}this.#t.observe(this,{subtree:!0,attributes:e,attributeOldValue:e&&this.attrOldValue,attributeFilter:e&&t!=="*"?t.split(/\s+/):void 0,childList:s,characterData:a,characterDataOldValue:a&&this.charDataOldValue})}#s(){this.#t?.disconnect()}#i=t=>{this.#r("mutation-observer-change",{mutations:t})};#r(t,e,{cancelable:a=!1}={}){let s={bubbles:!0,composed:!0,cancelable:a},h=e===void 0?new Event(t,s):new CustomEvent(t,{...s,detail:e});return this.dispatchEvent(h)}#e(t){let e=this;if(Object.hasOwn(e,t)){let a=e[t];delete e[t],e[t]=a}}static define(t={}){let{prefix:e="",registry:a=globalThis.customElements}=t;if(!a)return;let s=e?`${e}-mutation-observer`:"mutation-observer";a.get(s)||a.define(s,this)}};export{i as MutationObserverElement};
//# sourceMappingURL=mutation-observer.js.map
