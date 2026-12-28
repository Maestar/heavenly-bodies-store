import { LitElement, html, css } from "lit";
import { SiteNav } from "./nav/site-nav.js";

export class SiteHeader extends LitElement {
    static styles = css`
        div {
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            img {
                margin: 1rem 0;
                filter: brightness(0) invert(1);
            }
        }
    `;
    render() {
        return html` <div>
            <img src="assets/images/heavenlybodies-logo.png" />
            <site-nav></site-nav>
        </div>`;
    }
}

customElements.define("site-header", SiteHeader);
