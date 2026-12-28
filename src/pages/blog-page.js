import { LitElement, html } from "lit";

export class BlogPage extends LitElement {
    static properties = {
        currentEntry: { type: String },
        currentTags: { type: String },
        currentSort: { type: String }
    };
    constructor() {
        super();
        this.currentEntry = "";
        this.currentTags = "";
        this.currentSort = "dateNewest";
    }

    render() {
        return html`blog page`;
    }
}

customElements.define("blog-page", BlogPage);
