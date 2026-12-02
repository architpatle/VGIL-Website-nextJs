
import Link from "next/link";
import styles from "./NotFound.module.css";

export const metadata = {
    title: "Page Not Found",
    description: "The page you were looking for could not be found.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function NotFound() {
    return (
        <main className={styles.notFound}>
            <div className={styles.content}>
                <span className={styles.errorCode}>404</span>

                <p className={styles.eyebrow}>PAGE NOT FOUND</p>

                <h1>
                    Oops! This page seems to have
                    <span> gone missing.</span>
                </h1>

                <p className={styles.description}>
                    The page you were looking for may have been moved,
                    removed, or is temporarily unavailable.
                </p>

                <Link href="/" className={styles.homeButton}>
                    Back to Home <span aria-hidden="true">→</span>
                </Link>
            </div>
        </main>
    );
}
