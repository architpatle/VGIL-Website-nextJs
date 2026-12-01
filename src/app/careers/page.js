
import Link from "next/link";
import { CAREERS_DATA } from "@/data/careersData";
import heroBg from "@/assets/home/hero-bg-img.jpg";
import styles from "./Careers.module.css";

export const metadata = {
    title: "Careers | Build Your Future at VGIL",
    description:
        "Explore career opportunities at Virtual Galaxy Infotech. Discover our culture, meet our people, and find your path to a rewarding career.",
    alternates: {
        canonical: "/careers",
    },
};

export default function CareersPage() {
    return (
        <main className={styles.careersPage}>
            {/* Hero */}
            <section className="section-hero">
                <div
                    className="hero-image"
                    style={{
                        backgroundImage: `url("${heroBg.src}")`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                    }}
                />

                <div className="container">
                    <div className="content-wrap text-center">
                        <div className="title text-display-2 effectFade fadeRotateX prod-hero-title">
                            <span className="title1 fw-semibold text-gradient-1">
                                Careers at VGIL
                            </span>

                            <br />

                            <div className="title2 d-flex justify-content-center flex-wrap mt-2">
                                <span
                                    className="fw-semibold text-gradient-1"
                                    style={{ fontSize: "0.6em", opacity: 0.85 }}
                                >
                                    Build Your Future With Us
                                </span>
                            </div>
                        </div>

                        <p className="text effectFade fadeUp prod-hero-text">
                            Your next opportunity starts here. Discover what
                            makes Virtual Galaxy a place to grow, connect with
                            our people, and explore career opportunities that
                            align with your ambitions.
                        </p>

                        <div className="bot-btns effectFade fadeRotateX">
                            <Link href="/careers/career-path" className="tf-btn">
                                Explore Opportunities
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Careers Overview */}
            <section className={styles.careersSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <div>
                            <span className={styles.sectionEyebrow}>
                                YOUR JOURNEY STARTS HERE
                            </span>
                            <h2>Explore Careers at Virtual Galaxy</h2>
                        </div>

                        <p>
                            Learn about our workplace, get to know our people,
                            and discover the opportunities waiting for you.
                        </p>
                    </div>

                    <div className={styles.careersGrid}>
                        {CAREERS_DATA.map((career) => (
                            <article
                                className={styles.careerCard}
                                key={career.slug}
                            >
                                <Link
                                    href={`/careers/${career.slug}`}
                                    className={styles.careerLink}
                                >
                                    <div
                                        className={styles.cardImage}
                                        style={{
                                            backgroundImage: `url("${career.heroImage.src}")`,
                                        }}
                                        role="img"
                                        aria-label={career.title}
                                    />

                                    <div className={styles.cardContent}>
                                        <h3>{career.title}</h3>
                                        <p>{career.description}</p>

                                        <span className={styles.exploreLink}>
                                            Explore More
                                            <span aria-hidden="true">→</span>
                                        </span>
                                    </div>
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Closing CTA */}
            <section className={styles.careersCta}>
                <div className={styles.ctaContent}>
                    <span className={styles.sectionEyebrow}>
                        TAKE THE NEXT STEP
                    </span>

                    <h2>Ready to Shape Your Future?</h2>

                    <p>
                        Explore career paths and discover opportunities to
                        take the next step in your professional journey.
                    </p>

                    <Link href="/careers/career-path" className="tf-btn">
                        View Career Opportunities
                    </Link>
                </div>
            </section>
        </main>
    );
}
