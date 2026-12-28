import { LitElement, html, css } from "lit";
import "../components/blogs/blog-card.js";
import { BlogFetcher } from "../services/blog-fetcher.js";

export class HomePage extends LitElement {
    static styles = css`
        div {
            display: flex;
            flex-direction: column;
            align-items: center;

            :nth-child(3n + 1) {
                --blog-card-background: var(--accent);
            }
            :nth-child(3n + 2) {
                --blog-card-background: var(--secondary);
            }
        }
    `;

    static properties = {
        recentPosts: { type: Array }
    };

    constructor() {
        super();
        this.recentPosts = [];
        this.blogFetcher = new BlogFetcher();
    }

    connectedCallback() {
        super.connectedCallback();
        this.loadRecentPosts();
    }

    async loadRecentPosts() {
        this.recentPosts = await this.blogFetcher.fetchRecentPosts();
    }

    render() {
        return html`<div>
            ${this.recentPosts.map((post) => {
                return html`<blog-card .blogPost=${post}></blog-card>`;
            })}
        </div>`;
    }
}

customElements.define("home-page", HomePage);
