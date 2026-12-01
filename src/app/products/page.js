
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS_DATA } from "@/data/productsData";
import heroBg from "@/assets/home/hero-bg-img.jpg";
import styles from "./Products.module.css";

export const metadata = {
    title: "Our Products | Virtual Galaxy Infotech (VGIL)",
    description:
        "Explore Virtual Galaxy Infotech's innovative technology products and enterprise solutions for banking, business management, digital payments, cybersecurity, and more.",
    alternates: {
        canonical: "/products",
    },
};

export default function ProductsPage() {
    return (
        <main className={styles.productsPage}>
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
                                Our Products
                            </span>

                            <br />

                            <div className="title2 d-flex justify-content-center flex-wrap mt-2">
                                <span
                                    className="fw-semibold text-gradient-1"
                                    style={{ fontSize: "0.6em", opacity: 0.85 }}
                                >
                                    Technology Solutions for a Digital Future
                                </span>
                            </div>
                        </div>

                        <p className="text effectFade fadeUp prod-hero-text">
                            Explore our portfolio of innovative, reliable, and scalable
                            technology products designed to empower businesses and
                            accelerate digital transformation.
                        </p>

                        <div className="bot-btns effectFade fadeRotateX">
                            <Link href="/contact" className="tf-btn">
                                Let's Connect
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Products listing */}
            <section className={styles.productsSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <div>
                            <span className={styles.sectionEyebrow}>
                                EXPLORE OUR PORTFOLIO
                            </span>
                            <h2>Discover Our Products</h2>
                        </div>

                        <p>
                            Purpose-built solutions that address real-world business
                            challenges.
                        </p>
                    </div>

                    <div className={styles.productsGrid}>
                        {PRODUCTS_DATA.map((product) => (
                            <article
                                className={styles.productCard}
                                key={product.slug}
                            >
                                <Link
                                    href={`/products/${product.slug}`}
                                    className={styles.productLink}
                                    aria-label={`Explore ${product.title}`}
                                >
                                    <div className={styles.logoWrapper}>
                                        <Image
                                            src={product.logo}
                                            alt={`${product.title} logo`}
                                            width={180}
                                            height={90}
                                            className={styles.productLogo}
                                        />
                                    </div>

                                    <div className={styles.cardContent}>
                                        <h3>{product.title}</h3>

                                        <p>{product.shortDescription}</p>

                                        <span className={styles.exploreLink}>
                                            Explore Product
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
