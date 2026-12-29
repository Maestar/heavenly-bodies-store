import { LitElement, html, css } from "lit";

export class AboutPage extends LitElement {
    static styles = css`
        .about-container {
            display: flex;
            flex-direction: column;
            background-color: var(--text);
            max-width: 60%;
            margin: 1rem auto;
            padding: 1rem;
            border-radius: 4px;
        }

        .about-card {
            display: flex;
            flex-direction: row;
            padding: 2rem 1rem;
            border-radius: 4px;
            margin: 0.5rem 0;

            &.about-nachte {
                background-color: var(--secondary);

                img {
                    margin-right: 0.8rem;
                }
            }

            &.about-puck {
                background-color: var(--primary);
                color: var(--text);
                text-align: right;

                img {
                    margin-left: 0.8rem;
                }

                .about-links {
                    align-self: flex-end;
                }
            }

            img {
                min-width: 30%;
            }

            div {
                display: flex;
                flex-direction: column;
            }

            .about-links {
                display: flex;
                flex-direction: row;
            }
        }

        h1 {
            color: var(--accent);
        }

        h1,
        h2 {
            font-family: var(--headingFont);
            margin: 0;
            padding: 0;
        }

        a {
            text-decoration: none;
            background-color: var(--background);
            padding: 0.4rem 1rem;
            margin: 0.2rem;
            border-radius: 9999px;
            color: var(--text);
            transition: transform 0.3s;

            &:hover {
                background-color: var(--text);
                color: var(--background);
                transform: translateY(-2px);
            }
        }
    `;
    render() {
        return html`
            <div class="about-container">
                <div>
                    <h1>About Us</h1>
                    <div>
                        <p>Heavenly Bodies is a small zine/doujin circle comprised of two old fujin making physical media in an a digital era..</p>
                        <p>We create and distribute physical print zines featuring illustrations, writing, and comics about various fandoms and original content. All of our zines are completely free. We just ask that you fill out a simple form with your mailing address so we can send them to you.</p>
                    </div>
                </div>
                <div class="about-nachte about-card">
                    <img src="../../assets/images/nachteAbout.png" alt="" />
                    <div>
                        <h2>Cyborg Nachte</h2>
                        <div class="about-tags">web-mistress ⭐ programmer ⭐ artist ⭐ writer</div>
                        <p>Nachte is a cyborg who spends her time working remotely from a small asteroid in deep space. She enjoys sci-fi, cyberpunk, and dark fantasy. Likes programming, drawing, video games, and gunpla.</p>
                        <div class="about-links"><a href="https://bsky.app/profile/cyborgnachte.bsky.social">Bluesky</a><a href="https://www.pixiv.net/en/users/2316298">Pixiv</a></div>
                    </div>
                </div>
                <div class="about-puck about-card">
                    <div>
                        <h2>Fast Puck</h2>
                        <div class="about-tags">artist ⭐️ writer ⭐️ weirdo</div>
                        <p>Puck is probably a fae of some kind who dedicated his life to the noble craft of yaoi webcomics. He likes depicting unconventional eroticism and guys being absolute freaks about their desires. Enjoys horror, mythology, dark fantasy, and sci-fi.</p>
                        <div class="about-links"><a href="https://bsky.app/profile/fastpuck.bsky.social">Bluesky</a><a href="https://comicfury.com/profile.php?username=FastPuck">Comicfury</a></div>
                    </div>
                    <img src="../../assets/images/puckAbout.png" alt="" />
                </div>
            </div>
        `;
    }
}

customElements.define("about-page", AboutPage);
