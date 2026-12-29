import { LitElement, css, html } from "lit";

export class FilterPill extends LitElement {
    static styles = css`
        :host {
            display: block;
        }
    `;

    static properties = {
        title: { type: String },
        icon: { type: String },
        multiPick: { type: Boolean },
        options: { type: Array },
        urlKey: { type: String }
    };

    iconMap = {
        tags: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hash preview-icon"><line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/></svg>`,
        sort: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-down preview-icon"><path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/></svg>`,
        creator: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-round-pen preview-icon"><path d="M2 21a8 8 0 0 1 10.821-7.487"/><path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/><circle cx="10" cy="8" r="5"/></svg>`
    };

    constructor() {
        super();
        this.title = "default";
        this.icon = "default";
        this.multiPick = false;
        this.options = [
            {
                title: "default",
                value: "default"
            }
        ];
        this.urlKey = "tags";
    }

    render() {
        return html`<div>${iconMap[this.icon]}${this.title}</div>`;
    }

    //todo:: On click of that div, show hide new div with checkboxes or radios that build a param on click
}

customElements.define("filter-pill", FilterPill);
