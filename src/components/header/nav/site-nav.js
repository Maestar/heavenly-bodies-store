import { LitElement, html } from "https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js";
import "./nav-item.js";

export class SiteNav extends LitElement {
    navData = [
        { link: "/blog", title: "Blog" },
        { link: "/shop", title: "Shop" },
        { link: "/zines", title: "Zines" },
        { link: "/FAQ", title: "FAQ" },
        { link: "/about", title: "About" }
    ];

    render() {
        return html`
            <div>
                ${this.navData.map((page) => {
                    return html`<nav-item .link=${page.link} .title=${page.title}></nav-item>`;
                })}
            </div>
        `;
    }
}

customElements.define("site-nav", SiteNav);
