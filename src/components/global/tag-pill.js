import { LitElement, css, html } from "lit";

export class TagPill extends LitElement {
    static properties = {
        label: { type: String },
        variant: { type: String, reflect: true }
    };

    static styles = css`
        :host {
            display: inline-block;
            padding: 0.25em 0.75em;
            border-radius: 9999px;
            background: var(--background);
            color: var(--text);
            font-size: 0.875em;
        }
    `;

    constructor() {
        super();
        this.label = "";
        this.variant = "";
    }

    render() {
        return html`<slot>${this.label}</slot>`;
    }
}

customElements.define("tag-pill", TagPill);
