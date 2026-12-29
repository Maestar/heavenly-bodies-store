import { LitElement, css, html } from "lit";

export class FaqItem extends LitElement {
    static styles = css`
        h3 {
            font-family: var(--headingFont);
            color: var(--secondary);
            margin: 0;
        }

        .faq-item-container {
            background-color: var(--background);
            color: var(--text);
            padding: 1rem;
            margin: 0.8rem 0;
            border-radius: 4px;
        }
    `;

    static properties = {
        question: { type: String },
        answer: { type: String }
    };

    render() {
        return html`
            <div class="faq-item-container">
                <h3>${this.question}</h3>
                <div>${this.answer}</div>
            </div>
        `;
    }
}

customElements.define("faq-item", FaqItem);
