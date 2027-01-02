import { LitElement, html, css } from "lit";
import { BlogFetcher } from "../services/blog-fetcher.js";
import "../components/blogs/blog-card.js";
import "../components/global/filter-pill.js";
import { requestNavigation, buildURI } from "../services/router.js";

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
        posts: { type: Array },
        tagOptions: { type: Array },
        currentFilters: { type: Object }
    };

    constructor() {
        super();
        this.currentEntry = "";
        this.posts = [];
        this.tagOptions = [];
        this.currentFilters = {
            tags: [],
            sort: [],
            creator: []
        };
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
        //todo: need to also filter the posts by tags and creator. NOTE if creator is empty array we show all works by all creators
        this.posts = this.BlogFetcher.sortPostsByType(this.currentFilters.sort, allPosts);

        this._loadTags();
    }

    _loadTags() {
        this.tagOptions = this.BlogFetcher.getBlogTags(this.posts);
    }

    _handleUrlUpdate(event) {
        this.currentFilters[event.detail.currentFilters.uriKey] = event.detail.currentFilters.filters;
        const newUri = buildURI(this.currentFilters);
        requestNavigation(this, newUri);
    }

    render() {
        return html`
            <div class="blog-container">
                <div class="filters-bar">
                    <filter-pill @current-filters-changed=${this._handleUrlUpdate} .selectedValues=${this.currentFilters.tags} .options=${this.tagOptions} .icon=${"tags"} .title=${"Tags"} .multiPick=${true} .uriKey=${"tags"}></filter-pill>
                    <filter-pill @current-filters-changed=${this._handleUrlUpdate} .selectedValues=${this.currentFilters.sort} .options=${this.sortOptions} .icon=${"sort"} .title=${"Sort"} .multiPick=${false} .uriKey=${"sort"}></filter-pill>
                    <filter-pill @current-filters-changed=${this._handleUrlUpdate} .selectedValues=${this.currentFilters.creator} .options=${this.authorOptions} .icon=${"creator"} .title=${"Author"} .multiPick=${true} .uriKey=${"creator"}></filter-pill>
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
