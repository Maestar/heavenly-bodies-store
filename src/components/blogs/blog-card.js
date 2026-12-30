import { LitElement, html, css } from "lit";
import "../global/tag-pill.js";
export class BlogCard extends LitElement {
    static styles = css`
        .blog-card-container {
            background-color: var(--blog-card-background, var(--primary));
            display: flex;
            flex-direction: column;
            padding: 0.5rem;
            padding-bottom: 0;
            margin-bottom: 1rem;
            border-radius: 4px;
            h2 {
                font-family: var(--headingFont);
                margin: 0;
                padding: 0;
            }
        }

        .blog-post {
            display: flex;
            flex-direction: row;
            background-color: var(--text);
            padding: 0.3rem;
            border-radius: 4px;

            img {
                flex: 0 0 30%;
                width: 30%;
                object-fit: cover;
                margin-right: 0.5rem;
                border-radius: 4px;
            }
        }

        .blog-post-info {
            display: flex;
            flex-direction: column;
            flex: 1;
            min-width: 0;
        }

        .blog-post-tags {
            margin-top: auto;
            margin-bottom: 0.3rem;
            tag-pill {
                margin: 0 0.3rem;
            }
        }

        .blog-post-meta {
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            font-size: small;
            padding-bottom: 2px;
            color: var(--text);
            font-weight: bold;
        }
    `;

    static properties = {
        blogPost: { type: Object }
    };

    render() {
        return html`<div class="blog-card-container">
            <div class="blog-post">
                <img src="${this.blogPost.headerImg}" />
                <div class="blog-post-info">
                    <h2>${this.blogPost.title}</h2>
                    <div>${this.blogPost.blurb}</div>
                    <div class="blog-post-tags">
                        ${this.blogPost.tags.map((tag) => {
                            return html`<tag-pill>${tag}</tag-pill>`;
                        })}
                    </div>
                </div>
            </div>
            <div class="blog-post-meta">
                <div>Posted: ${this.blogPost.date.toLocaleDateString("en-US")}</div>
                <div>Author: ${this.blogPost.author}</div>
            </div>
        </div>`;
    }
}

customElements.define("blog-card", BlogCard);
