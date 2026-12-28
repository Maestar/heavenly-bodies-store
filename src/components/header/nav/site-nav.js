import { LitElement, html, css } from "lit";
import "./nav-item.js";

export class SiteNav extends LitElement {
    static styles = css`
        div {
            display: flex;
            justify-content: center;
            :nth-child(3n + 1) {
                --nav-item-background: var(--accent);
            }
            :nth-child(3n + 2) {
                --nav-item-background: var(--secondary);
            }
        }
    `;
    navData = [
        { link: "/", title: "Home" },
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
