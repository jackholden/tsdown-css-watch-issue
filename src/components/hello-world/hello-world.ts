import css from './hello-world.css?inline';

const componentSheet = new CSSStyleSheet();
componentSheet.replaceSync(`${css}`);

export class HelloWorld extends HTMLElement {
    #internals: ElementInternals;

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.#internals = this.attachInternals();
        this.shadowRoot!.adoptedStyleSheets = [componentSheet];
    }

    connectedCallback() {
        this.#internals.ariaLabel = "A label";
        this.render();
    }

    render() {
        this.shadowRoot!.innerHTML = `
            <div>
                <h1>Hello Simon!</h1>
            </div>
        `;
    }
}

customElements.define("hello-world", HelloWorld);
