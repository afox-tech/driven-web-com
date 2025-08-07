'use client';

import {
    BUTTON_STYLES,
    CarouselButton,
    DrivenButton,
} from '@/components/button';
import { EmailSignupForm } from '@/components/email-signup-form';
import { buttonAnim } from '@/components/home-hero/animations';
import { LeftArrow } from '@/icons/left-arrow';
import { RightArrow } from '@/icons/right-arrow';
import { RightCaret } from '@/icons/right-caret';
import styles from './page.module.css';

const StyleGuidePage = () => {
    return (
        <div className={styles.container}>
            <div>
                <h1 className={styles.title}>Typography</h1>
            </div>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>Super</p>
                </div>
                <div>
                    <p>
                        Record Laser - Weights: Black, Black Italic, Size: 84px,
                        Leading: 80%, Tracking: 0%, Case: All Caps
                    </p>
                    <br></br>
                    <h1 className="super">
                        <i>
                            Ford-bring <br></br>on tomorrow
                        </i>
                    </h1>
                </div>
            </section>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>H1</p>
                </div>
                <div>
                    <p>
                        Record Laser - Weights: Black, Black Italic, Size: 60px,
                        Leading: 80%, Tracking: 0%, Case: All Caps
                    </p>
                    <br></br>
                    <h1>
                        Welcome to <br></br>
                        <em>Driven</em>
                    </h1>
                </div>
            </section>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>H2</p>
                </div>
                <div>
                    <p>
                        Record Laser - Weights: Black, Black Italic, Size: 60px,
                        Leading: 80%, Tracking: 0%, Case: All Caps
                    </p>
                    <br></br>
                    <h2 className="lightBlue">
                        HOW MUCH <br></br>
                        DOSE IT COST?
                    </h2>
                </div>
            </section>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>H3</p>
                </div>
                <div>
                    <p>
                        Record Laser - Weights: Black, Black Italic, Size: 48px,
                        Leading: 80%, Tracking: 0%, Case: All Caps
                    </p>
                    <br></br>
                    <h3>
                        Recent <br></br>
                        <em>Posts</em>
                    </h3>
                </div>
            </section>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>H4</p>
                </div>
                <div>
                    <p>
                        Record Laser - Weights: Medium, Size: 30px, Leading:
                        105%, Tracking: 0%, Case: All Caps
                    </p>
                    <br></br>
                    <h4>
                        Join a thriving community <br></br>
                        of Automotive enthusiasts
                    </h4>
                </div>
            </section>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>H5</p>
                </div>
                <div>
                    <p>
                        Dm Sans - Weights: Bold, Size: 22px, Leading: 122%,
                        Tracking: 0%
                    </p>
                    <br></br>
                    <h5>Tanner Foust</h5>
                </div>
            </section>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>body-large</p>
                </div>
                <div>
                    <p>
                        Dm Sans - Weights: Bold, Size: 22px, Leading: 165%,
                        Tracking: 0%
                    </p>
                    <br></br>
                    <p className="bodyLarge">
                        Follow Ben Collins as he navigates the life of a 50 year
                        old man trying to prove he’s still the best driver on
                        the planet. Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit, sed do eiusmod.
                    </p>
                </div>
            </section>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>body-small</p>
                </div>
                <div>
                    <p>
                        Dm Sans - Weights: 400, Black Italic, Size: 18px,
                        Leading: 165%, Tracking: 0%
                    </p>
                    <br></br>
                    <p className="bodySmall">
                        Watch curated car content, connect with other car
                        people, and stay current on the latest news and trends
                        in automotive—all in one place.
                    </p>
                </div>
            </section>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>eyebrow</p>
                </div>
                <div>
                    <p>
                        Dm Sans - Weights: 700, Size: 18px, Leading: 145%,
                        Tracking: 2%, CASE: All Caps
                    </p>
                    <br></br>
                    <h5 className="eyebrow">CREATOR SPOTLIGHT</h5>
                </div>
            </section>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>a</p>
                </div>
                <div>
                    <p>Dm Sans - Weights: 400, Size: 18px, Leading: 147%</p>
                    <br></br>
                    <a className="link">Contact Us</a>
                </div>
            </section>
            <div>
                <h1 className={styles.title}>Buttons & UI</h1>
            </div>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>Main Button</p>
                </div>
                <div className={styles.buttonContainer}>
                    <DrivenButton
                        variants={buttonAnim}
                        text="Sign up now"
                        url="#"
                        buttonStyle={BUTTON_STYLES.PRIMARY}
                    />
                    <DrivenButton
                        variants={buttonAnim}
                        text="Sign up now"
                        url="#"
                        buttonStyle={BUTTON_STYLES.SECONDARY}
                    />
                    <DrivenButton
                        variants={buttonAnim}
                        text="Sign up now"
                        url="#"
                        buttonStyle={BUTTON_STYLES.TERTIARY}
                    />
                </div>
                <div className={styles.buttonContainer}>
                    <DrivenButton
                        variants={buttonAnim}
                        text="Watch now"
                        url="#"
                        buttonStyle={BUTTON_STYLES.PRIMARY}
                        icon={<RightCaret />}
                    />
                    <DrivenButton
                        variants={buttonAnim}
                        text="Watch now"
                        url="#"
                        buttonStyle={BUTTON_STYLES.SECONDARY}
                        icon={<RightCaret color="black" />}
                    />
                    <DrivenButton
                        variants={buttonAnim}
                        text="Watch now"
                        url="#"
                        buttonStyle={BUTTON_STYLES.TERTIARY}
                        icon={<RightCaret />}
                    />
                </div>
            </section>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>Show Hero Button</p>
                </div>
                <div className={styles.buttonContainer}>
                    <DrivenButton
                        variants={buttonAnim}
                        text="Watch the trailer"
                        url="#"
                        buttonStyle={BUTTON_STYLES.PRIMARY}
                        icon={<RightCaret />}
                        split
                    />
                </div>
            </section>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>Text Only</p>
                </div>
                <div className={styles.buttonContainer}>
                    <DrivenButton
                        variants={buttonAnim}
                        text="View Profile"
                        url="#"
                        buttonStyle={BUTTON_STYLES.TEXT}
                    />
                </div>
            </section>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>Form</p>
                </div>
                <div className={styles.formContainer}>
                    <EmailSignupForm />
                </div>
            </section>
            <section className={styles.section}>
                <div className={styles.tagName}>
                    <p>Slider/Carousel Arrows</p>
                </div>
                <div className={styles.carouselButtonContainer}>
                    <CarouselButton>
                        <LeftArrow />
                    </CarouselButton>
                    <CarouselButton>
                        <RightArrow />
                    </CarouselButton>
                </div>
            </section>
        </div>
    );
};

export default StyleGuidePage;
