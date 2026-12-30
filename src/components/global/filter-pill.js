import { LitElement, css, html } from "lit";

export class FilterPill extends LitElement {
    static styles = css`
        .filter-container {
            position: relative;
            display: inline-block;
            margin-bottom: 1rem;
        }
        button {
            padding: 0.3rem 0.8rem;
            margin: 0 0.3rem;
            min-width: 4rem;
            background-color: var(--text);
            font-family: var(--bodyFont);
            font-weight: bolder;
            border: none;
            border-radius: 9999px;
            font-size: 14px;
        }

        fieldset {
            background-color: var(--text);
            margin-top: 3px;
            border: 2px solid black;
            border-radius: 4px;
            position: absolute;
            top: 100%;
            left: 0;
            z-index: 1;
            min-width: 6rem;
            max-height: 10rem;
            overflow-y: scroll;
        }
    `;

    static properties = {
        title: { type: String },
        icon: { type: String },
        multiPick: { type: Boolean },
        options: { type: Array },
        urlKey: { type: String },
        popupRendered: { type: Boolean }
    };

    iconMap = {
        tags: html`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-hash preview-icon">
            <line x1="4" x2="20" y1="9" y2="9" />
            <line x1="4" x2="20" y1="15" y2="15" />
            <line x1="10" x2="8" y1="3" y2="21" />
            <line x1="16" x2="14" y1="3" y2="21" />
        </svg>`,
        sort: html`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-down preview-icon">
            <path d="m21 16-4 4-4-4" />
            <path d="M17 20V4" />
            <path d="m3 8 4-4 4 4" />
            <path d="M7 4v16" />
        </svg>`,
        creator: html`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-round-pen preview-icon">
            <path d="M2 21a8 8 0 0 1 10.821-7.487" />
            <path d="M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
            <circle cx="10" cy="8" r="5" />
        </svg>`
    };

    currentFilterState = [];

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
        this.popupRendered = false;
    }

    connectedCallback() {
        super.connectedCallback();
        this._initializeFilters();
    }

    _initializeFilters() {
        for (const option in this.options) {
            this.currentFilterState.push({
                value: option.value,
                checked: false
            });
        }
    }

    _togglePopup() {
        this.popupRendered = !this.popupRendered;
        //TODO: if popupRendered === true -> get all inputs and remap their state from currentFilterState
    }

    _onChange(event) {
        if (!this.multiPick) {
            this.currentFilterState.map((option) => (option.checked = false));
        }
        this.currentFilterState.find((option) => option.value === event.target.id).checked = event.target.checked;
        this._emitFilters();
    }

    _emitFilters() {
        const currentFilters = {
            urlKey: this.urlKey,
            filters: []
        };

        currentFilters.filters = this.currentFilterState.filter((option) => option.checked === true);
        this.dispatchEvent(
            new CustomEvent("current-filters-changed", {
                detail: { currentFilters: currentFilters }
            })
        );
    }

    render() {
        return html`<div class="filter-container">
            <button @click=${this._togglePopup}>${this.iconMap[this.icon]}${this.title}</button>

            ${this.popupRendered
                ? html` <div>
                      <fieldset>
                          ${this.options.map((option) => {
                              return html` <div>
                                  <input type="${this.multiPick ? "checkbox" : "radio"}" id="${option.value}" name="${this.multiPick ? option.value : "filters"}" @change=${this._onChange} />
                                  <label for="${option.value}">${option.title}</label>
                              </div>`;
                          })}
                      </fieldset>
                  </div>`
                : ``}
        </div>`;
    }
}

customElements.define("filter-pill", FilterPill);
