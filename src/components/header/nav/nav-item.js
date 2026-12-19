import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";

export class NavItem extends LitElement {
    static properties = {
        link: { type: String },
        title: { type: String }
    };

    render() {
        return html`<div><a href="${this.link}">${this.title}</a></div>`;
    }
}

customElements.define("nav-item", NavItem);
