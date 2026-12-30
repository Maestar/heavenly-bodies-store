import { LitElement, html, css } from "lit";
import { BlogFetcher } from "../services/blog-fetcher.js";
import "../components/blogs/blog-card.js";
import "../components/global/filter-pill.js";

export class BlogPage extends LitElement {
    static styles = css`
        .filters-bar {
            margin-top: 1rem;
        }
        .blog-container {
            display: flex;
            flex-direction: column;
            align-items: center;

            :nth-child(3n + 1) {
                --blog-card-background: var(--accent);
            }
            :nth-child(3n + 2) {
                --blog-card-background: var(--secondary);
            }
            :nth-child(3n + 3) {
                --blog-card-background: var(--primary);
            }
        }
    `;
    static properties = {
        currentEntry: { type: String },
        currentTags: { type: String },
        currentSort: { type: String },
        posts: { type: Array },
        tagOptions: { type: Array }
    };

    constructor() {
        super();
        this.currentEntry = "";
        this.currentTags = "";
        this.currentSort = "dateNewest";
        this.posts = [];
        this.tagOptions = [];
        this.BlogFetcher = new BlogFetcher();
    }

    sortOptions = [
        { title: "Newest First", value: "dateNewest" },
        { title: "Oldest First", value: "dateOldest" }
    ];

    authorOptions = [
        { title: "Fast Puck", value: "fastPuck" },
        { title: "Cyborg Nachte", value: "cyborgNachte" }
    ];

    connectedCallback() {
        super.connectedCallback();
        this._loadPosts();
    }

    async _loadPosts() {
        const allPosts = await this.BlogFetcher.fetchPosts();
        this.posts = this.BlogFetcher.sortPostsByType(this.currentSort, allPosts);
        this._loadTags();
    }

    _loadTags() {
        this.tagOptions = this.BlogFetcher.getBlogTags(this.posts);
    }

    render() {
        return html`
            <div class="blog-container">
                <div class="filters-bar">
                    <filter-pill .options=${this.tagOptions} .icon=${"tags"} .title=${"Tags"} .multiPick=${true} .urlKey=${"tags"}></filter-pill>
                    <filter-pill .options=${this.sortOptions} .icon=${"sort"} .title=${"Sort"} .multiPick=${false} .urlKey=${"sort"}></filter-pill>
                    <filter-pill .options=${this.authorOptions} .icon=${"creator"} .title=${"Author"} .multiPick=${false} .urlKey=${"creator"}></filter-pill>
                </div>
                    <div class="blog-cards-container">
                        ${this.posts.map((post) => {
                            return html`<blog-card .blogPost=${post}></blog-card>`;
                        })}
                    </div>
                </div>
            </div>
        `;
    }
}

customElements.define("blog-page", BlogPage);
