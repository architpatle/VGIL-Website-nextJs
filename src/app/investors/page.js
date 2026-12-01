
import Image from "next/image";
import Link from "next/link";
import { INVESTORS_DATA } from "@/data/investorsData";
import heroBg from "@/assets/home/hero-bg-img.jpg";
import styles from "./Investors.module.css";

export const metadata = {
    title: "Investor Information | Virtual Galaxy Infotech (VGIL)",
    description:
        "Explore Virtual Galaxy Infotech's investor information, financial disclosures, annual reports, corporate governance, shareholder resources, and statutory filings.",
    alternates: {
        canonical: "/investors",
    },
};

export default function InvestorsPage() {
    return (
        <main className={styles.investorsPage}>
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
                                Investor Information
                            </span>

                            <br />

                            <div className="title2 d-flex justify-content-center flex-wrap mt-2">
                                <span
                                    className="fw-semibold text-gradient-1"
                                    style={{ fontSize: "0.6em", opacity: 0.85 }}
                                >
                                    Transparency, Governance & Investor Relations
                                </span>
                            </div>
                        </div>

                        <p className="text effectFade fadeUp prod-hero-text">
                            Access important investor resources, financial
                            disclosures, corporate announcements, and statutory
                            information that reflect our commitment to transparency
                            and responsible governance.
                        </p>

                        <div className="bot-btns effectFade fadeRotateX">
                            <Link href="/contact" className="tf-btn">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Investor Information Listing */}
            <section className={styles.investorsSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <div>
                            <span className={styles.sectionEyebrow}>
                                INVESTOR RESOURCES
                            </span>
                            <h2>Investor Information</h2>
                        </div>

                        <p>
                            Explore our investor resources, disclosures, reports,
                            and corporate information.
                        </p>
                    </div>

                    <div className={styles.investorsGrid}>
                        {INVESTORS_DATA.map((investor) => (
                            <article
                                className={styles.investorCard}
                                key={investor.slug}
                            >
                                <Link
                                    href={`/investors/${investor.slug}`}
                                    className={styles.investorLink}
                                    aria-label={`Explore ${investor.title}`}
                                >
                                    <div className={styles.logoWrapper}>
                                        <Image
                                            src={investor.logo}
                                            alt={`${investor.title} icon`}
                                            width={180}
                                            height={90}
                                            className={styles.investorLogo}
                                        />
                                    </div>

                                    <div className={styles.cardContent}>
                                        <h3>{investor.title}</h3>

                                        <p>{investor.desc}</p>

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
