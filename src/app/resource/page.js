import Image from "next/image";
import Link from "next/link";
import { RESOURCE_DATA } from "@/data/resourceData";
import heroBg from "@/assets/home/hero-bg-img.jpg";
import styles from "./Resources.module.css";

export const metadata = {
    title: "Resources | Virtual Galaxy Infotech (VGIL)",
    description:
        "Explore Virtual Galaxy Infotech's latest news, blogs, press coverage, media resources, and video coverage.",
    alternates: {
        canonical: "/resources",
    },
};

export default function ResourcesPage() {
    return (
        <main className={styles.resourcesPage}>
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
                                Resources
                            </span>

                            <br />

                            <div className="title2 d-flex justify-content-center flex-wrap mt-2">
                                <span
                                    className="fw-semibold text-gradient-1"
                                    style={{ fontSize: "0.6em", opacity: 0.85 }}
                                >
                                    News, Insights & Media
                                </span>
                            </div>
                        </div>

                        <p className="text effectFade fadeUp prod-hero-text">
                            Explore the latest updates, industry insights,
                            media coverage, and videos from Virtual Galaxy
                            Infotech. Discover our stories, achievements,
                            and perspectives on technology and innovation.
                        </p>

                        <div className="bot-btns effectFade fadeRotateX">
                            <Link href="/contact" className="tf-btn">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Resources Listing */}
            <section className={styles.resourcesSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <div>
                            <span className={styles.sectionEyebrow}>
                                EXPLORE OUR RESOURCES
                            </span>

                            <h2>Discover Our Resources</h2>
                        </div>

                        <p>
                            Stay informed with our latest news, articles,
                            press coverage, media resources, and videos.
                        </p>
                    </div>

                    <div className={styles.resourcesGrid}>
                        {RESOURCE_DATA.map((resource) => (
                            <article
                                className={styles.resourceCard}
                                key={resource.slug}
                            >
                                <Link
                                    href={`/resource/${resource.slug}`}
                                    className={styles.resourceLink}
                                    aria-label={`Explore ${resource.title}`}
                                >
                                    <div className={styles.logoWrapper}>
                                        <Image
                                            src={resource.heroImage}
                                            alt={`${resource.title} image`}
                                            width={180}
                                            height={90}
                                            className={styles.resourceLogo}
                                        />
                                    </div>

                                    <div className={styles.cardContent}>
                                        <h3>{resource.title}</h3>

                                        <p>{resource.desc}</p>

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
        </main>
    );
}