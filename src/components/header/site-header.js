import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";
import { SiteNav } from "./nav/site-nav.js";

export class SiteHeader extends LitElement {
    render() {
        return html`<site-nav></site-nav>`;
    }
}

customElements.define("site-header", SiteHeader);
