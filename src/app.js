import { LitElement, html } from "lit";
import "./components/products/product-list.js";
import "./components/cart/shopping-cart.js";
import "./components/header/site-header.js";
import "./pages/about-page.js";
import "./pages/blog-page.js";
import "./pages/faq-page.js";
import "./pages/home-page.js";
import "./pages/shop-page.js";
import "./pages/zines-page.js";
import "./pages/not-found-page.js";
import { router } from "./services/router.js";

class StoreApp extends LitElement {
    static properties = {
        cartBusy: { type: Boolean },
        currentRoute: { type: Object }
    };

    constructor() {
        super();
        this.cartBusy = true;
        this.currentRoute = { name: "home", params: {}, query: {} };
        this.router = new router();
        this.unsubscribeFromRouter;
    }

    connectedCallback() {
        super.connectedCallback();
        this.router.listenForBack();
        this.unsubscribeFromRouter = this.router.subscribeToRoutes((route) => {
            this.currentRoute = route;
        });
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        this.router.listenForBack(false);
        this.unsubscribeFromRouter();
    }

    async passToCart(event) {
        //needs a try catch and also to check if cart exists before calling this.
        await this.renderRoot.querySelector("shopping-cart").addToCart(event.detail.id);
    }

    handleCartStateChange(event) {
        this.cartBusy = event.detail.cartBusy;
    }

    handlePageNavigation(event) {
        this.router.navigate(event.detail.page);
    }

    displayActivePage() {
        switch (this.currentRoute.name) {
            case "blog":
                return html`<blog-page .currentEntry="${this.currentRoute.params.slug}" .currentFilters=${{ tags: this.currentRoute.query.tags, sort: this.currentRoute.query.sort.length === 0 ? ["dateNewest"] : this.currentRoute.query.sort, creator: this.currentRoute.query.creator }}></blog-page>`;
            case "shop":
                return html`<shop-page .currentProduct="${this.currentRoute.params.slug}" .currentTags="${this.currentRoute.query.tags}" .currentSort="${this.currentRoute.query.sort}"></shop-page>`;
            case "zines":
                return html`<zines-page .currentZine="${this.currentRoute.params.slug}" .currentTags="${this.currentRoute.query.tags}" .currentSort="${this.currentRoute.query.sort}"></zines-page>`;
            case "FAQ":
                return html`<faq-page></faq-page>`;
            case "about":
                return html`<about-page></about-page>`;
            case "home":
                return html`<home-page></home-page>`;
            default:
                return html`<not-found-page></not-found-page>`;
        }
    }

    render() {
        return html` <div @page-navigation=${this.handlePageNavigation}>
            <site-header></site-header>
            ${this.displayActivePage()}
            <!--<shopping-cart @cart-state=${this.handleCartStateChange}></shopping-cart>-->
            <site-footer></site-footer>
        </div>`;
    }
}

customElements.define("store-app", StoreApp);
