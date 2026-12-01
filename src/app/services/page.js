import Image from "next/image";
import Link from "next/link";
import { SERVICES_DATA } from "@/data/servicesData";
import heroBg from "@/assets/home/hero-bg-img.jpg";
import styles from "./Services.module.css";

export const metadata = {
    title: "Our Services | Virtual Galaxy Infotech (VGIL)",
    description:
        "Explore Virtual Galaxy Infotech's technology services, including application development, IT infrastructure, mobile computing, digital solutions, and AI & ML.",
    alternates: {
        canonical: "/services",
    },
};

export default function ServicesPage() {
    return (
        <main className={styles.servicesPage}>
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
                                Our Services
                            </span>
                            <br />

                            <div className="title2 d-flex justify-content-center flex-wrap mt-2">
                                <span
                                    className="fw-semibold text-gradient-1"
                                    style={{ fontSize: "0.6em", opacity: 0.85 }}
                                >
                                    Technology That Moves Your Business Forward
                                </span>
                            </div>
                        </div>

                        <p className="text effectFade fadeUp prod-hero-text">
                            Discover our comprehensive range of technology services,
                            designed to solve complex business challenges, strengthen
                            digital infrastructure, and accelerate innovation.
                        </p>

                        <div className="bot-btns effectFade fadeRotateX">
                            <Link href="/contact" className="tf-btn">
                                Let's Connect
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className={styles.servicesSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <div>
                            <span className={styles.sectionEyebrow}>
                                WHAT WE OFFER
                            </span>
                            <h2>Explore Our Services</h2>
                        </div>

                        <p>
                            From custom application development to intelligent digital
                            solutions, we deliver technology that helps businesses grow.
                        </p>
                    </div>

                    <div className={styles.servicesGrid}>
                        {SERVICES_DATA.map((service) => (
                            <article
                                className={styles.serviceCard}
                                key={service.slug}
                            >
                                <Link
                                    href={`/services/${service.slug}`}
                                    className={styles.serviceLink}
                                >
                                    <div className={styles.logoWrapper}>
                                        <Image
                                            src={service.logo}
                                            alt={service.title}
                                            width={180}
                                            height={100}
                                            className={styles.serviceLogo}
                                        />
                                    </div>

                                    <div className={styles.cardContent}>
                                        <h3>{service.title}</h3>

                                        {service.subtitle && (
                                            <span className={styles.serviceSubtitle}>
                                                {service.subtitle}
                                            </span>
                                        )}

                                        <p>{service.description}</p>

                                        <span className={styles.exploreLink}>
                                            Explore Service <span aria-hidden="true">→</span>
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