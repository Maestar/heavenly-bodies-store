import { LitElement, html, css } from "lit";
import "../components/faq/faq-item.js";

export class FaqPage extends LitElement {
    static styles = css`
        .faq-container {
            display: flex;
            flex-direction: column;
            background-color: var(--text);
            max-width: 60%;
            margin: 1rem auto;
            padding: 1rem;
            border-radius: 4px;
        }

        h1,
        h2,
        h3,
        summary {
            font-family: var(--headingFont);
            margin: 0;
            padding: 0%.5 0;
        }

        h1 {
            color: var(--accent);
            margin-bottom: 0.4rem;
        }

        h2,
        summary {
            color: var(--primary);
        }

        details {
            margin-bottom: 1rem;
            summary {
                font-size: 1.5rem;
                font-weight: bolder;
            }
        }

        a {
            display: inline-block;
            text-decoration: none;
            background-color: var(--background);
            padding: 0.4rem 1rem;
            margin: 0.2rem;
            border-radius: 9999px;
            color: var(--text);
            transition: transform 0.3s;

            &:hover {
                background-color: var(--secondary);
                color: var(--background);
                transform: translateY(-2px);
            }
        }

        p {
            margin-top: 0;
        }
    `;

    static properties = {
        faqQuestions: { type: Object }
    };

    constructor() {
        super();
        this.faqQuestions = {
            shop: [],
            zines: []
        };
    }

    connectedCallback() {
        super.connectedCallback();
        this.loadFaqQuestions();
    }

    async loadFaqQuestions() {
        const response = await fetch("../../assets/faqQuestions.json");

        if (response.ok) {
            this.faqQuestions = await response.json();
        }
    }

    render() {
        return html`
            <div class="faq-container">
                <h1>Frequently Asked Questions</h1>
                <details open>
                    <summary>Zine Questions</summary>
                    ${this.faqQuestions.zines.map((faq) => {
                        return html`<faq-item .question=${faq.question} .answer=${faq.answer}></faq-item>`;
                    })}
                </details>
                <details open>
                    <summary>Shop Questions</summary>
                    ${this.faqQuestions.shop.map((faq) => {
                        return html`<faq-item .question=${faq.question} .answer=${faq.answer}></faq-item>`;
                    })}
                </details>
                <h2>Disclaimer</h2>
                <p>Our zines are offered for free to our community within the boundaries of common sense! We reserve the right to decline anyone we feel uncomfortable sending to. Please don't take advantage of our hobby and kindness.</p>
                <h2>Contact Us</h2>
                <p>Have questions, feedback, or issues with a zine?</p>
                <p>Email: team@heavenlybodies.space</p>
                <h2>Support Our Zines?</h2>
                <p>Enjoy our zines? Consider following us on Bluesky or sending us a tip to help cover printing and shipping costs!</p>
                <div class="faq-links"><a href="https://bsky.app/profile/hb-circle.bsky.social">Bluesky</a><a href="https://ko-fi.com/heavenlybodies">Ko-Fi</a></div>
            </div>
        `;
    }
}

customElements.define("faq-page", FaqPage);
