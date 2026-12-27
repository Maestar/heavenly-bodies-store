import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";
import { requestNavigation } from "../../../services/router.js";
export class NavItem extends LitElement {
    static properties = {
        link: { type: String },
        title: { type: String }
    };

    _handleNavigation(event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
            return;
        }
        event.preventDefault();
        requestNavigation(this, this.link);
    }

    render() {
        return html`<div><a @click="${this._handleNavigation}" href="${this.link}">${this.title}</a></div>`;
    }
}

customElements.define("nav-item", NavItem);
