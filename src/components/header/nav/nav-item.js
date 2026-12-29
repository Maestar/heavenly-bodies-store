import { LitElement, html, css } from "lit";
import { requestNavigation } from "../../../services/router.js";

export class NavItem extends LitElement {
    static styles = css`
        div {
            text-align: center;
            background-color: var(--nav-item-background, var(--primary));
            color: var(--text);
            font-weight: bolder;
            padding: 1rem;
            margin: 3px;
            outline: 2px solid transparent;
            border-radius: 4px;

            &:hover {
                background-color: var(--background);
                outline: 2px solid var(--text);
            }
        }

        a {
            color: var(--text);
            text-decoration: none;

            &:visited {
                text-decoration: none;
            }
        }
    `;
    static properties = {
        link: { type: String },
        title: { type: String },
        color: { type: String }
    };

    _handleNavigation(event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
            return;
        }
        event.preventDefault();
        requestNavigation(this, this.link);
    }

    render() {
        return html`<a @click="${this._handleNavigation}" href="${this.link}"><div>${this.title}</div></a>`;
    }
}

customElements.define("nav-item", NavItem);
