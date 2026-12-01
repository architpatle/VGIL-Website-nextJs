"use client";

import React, { useState, useEffect } from 'react';
import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from './Navbar.module.css';
import vgilLogo from '../assets/home/ownwer-img/vg-logo-2.png';
import { getImageSrc } from "../utils/getImageSrc";

// Import raw data for rich mega-menu content
import { PRODUCTS_DATA } from '../data/productsData';
import { SERVICES_DATA } from '../data/servicesData';
import { INVESTORS_DATA } from '../data/investorsData';
import { RESOURCE_DATA } from '../data/resourceData';
import { CAREERS_DATA } from '../data/careersData';

import allProductsPreview from '../assets/Products-img/all-products.png';
import allServicesPreview from '../../public/assets/images/services/all-services.png';
import investorsOverview from '../assets/Investors-Info-img/investorsOverview.png';
import allResources from '../../public/assets/images/resources/all-resources.png';
import careersOverview from '../assets/careers-bg-img/careers-overview.jpg'

function Navbar() {
  const [activeMega, setActiveMega] = useState(null); // 'products', 'services', etc.
  const [activeItem, setActiveItem] = useState(null);
  const pathname = usePathname();

  const [isHidden, setIsHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    let lastScrollY = window.scrollY;
    let ticking = false;

    const SCROLL_THRESHOLD = 8;
    const TOP_OFFSET = 80;

    const updateNavbar = () => {

      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 20);

      const diff = currentScrollY - lastScrollY;

      // Ignore tiny wheel movements
      if (Math.abs(diff) < SCROLL_THRESHOLD) {
        ticking = false;
        return;
      }

      // Always visible near top
      if (currentScrollY <= TOP_OFFSET) {

        setIsHidden(false);

      }

      // Hide while scrolling down
      else if (diff > 0) {

        // Don't hide while mega menu is open
        if (!activeMega) {

          setIsHidden(true);

        }

      }

      // Show while scrolling up
      else {

        setIsHidden(false);

      }

      lastScrollY = currentScrollY;

      ticking = false;

    };

    const onScroll = () => {

      if (!ticking) {

        window.requestAnimationFrame(updateNavbar);

        ticking = true;

      }

    };

    window.addEventListener("scroll", onScroll, {

      passive: true,

    });

    return () =>

      window.removeEventListener("scroll", onScroll);

  }, [activeMega]);

  // Close mega menu on route change
  useEffect(() => {
    setActiveMega(null);
    setActiveItem(null);
  }, [pathname]);

  // Data normalization for mega menu
  const getMegaData = (type) => {
    switch (type) {
      case 'products':
        return [
          {
            id: 'all-products',
            title: 'All Products',
            description:
              'Explore our complete portfolio of innovative products and technology solutions.',
            image: allProductsPreview,
            logo: null,
            link: '/products',
            icon: 'all-products',
            imageFit: 'contain'
          },
          ...PRODUCTS_DATA.map(p => ({
            id: p.slug,
            title: p.title,
            description: p.shortDescription,
            image: p.heroImage,
            logo: p.logo,
            link: `/products/${p.slug}`,
            icon: p.icon || 'box',
            imageFit: 'contain'
          }))
        ];
      case 'services':
        return [
          {
            id: 'all-services',
            title: 'All Services',
            description:
              'Explore our complete range of technology, infrastructure, and digital transformation services.',
            image: allServicesPreview,
            logo: null,
            link: '/services',
            icon: 'all-services',
            imageFit: 'cover'
          },
          ...SERVICES_DATA.map(s => ({
            id: s.slug,
            title: s.title,
            description: s.description,
            image: s.heroImage,
            logo: s.logo,
            link: `/services/${s.slug}`,
            icon: s.icon || 'cog',
            imageFit: 'cover'
          }))
        ];

      case 'investors':
        return [
          {
            id: 'investor-overview',
            title: 'Investor Overview',
            description:
              'Explore investor information, financial disclosures, corporate governance, annual reports, and shareholder resources.',
            image: investorsOverview,
            logo: null,
            link: '/investors',
            icon: 'investor-overview',
            imageFit: 'cover'
          },
          ...INVESTORS_DATA.map(i => ({
            id: i.slug,
            title: i.title,
            description: i.desc,
            image: i.heroImage,
            logo: i.logo,
            link: `/investors/${i.slug}`,
            icon: i.icon || 'chart-line',
            imageFit: 'cover'
          }))
        ];

      case 'resource':
        return [
          {
            id: 'all-resources',
            title: 'All Resources',
            description:
              'Explore our latest news, blogs, press coverage, media resources, and video coverage.',
            image: allResources,
            logo: null,
            link: '/resource',
            icon: 'all-resources',
            imageFit: 'cover'
          },
          ...RESOURCE_DATA.map(r => ({
            id: r.slug,
            title: r.title,
            description: r.description || r.desc || r.shortDescription,
            image: r.heroImage,
            logo: r.logo,
            link: `/resource/${r.slug}`,
            icon: r.icon || 'file-alt',
            imageFit: 'cover'
          }))
        ];


      case 'careers':
        return [
          {
            id: 'careers-overview',
            title: 'Careers Overview',
            description:
              'Explore careers at Virtual Galaxy, discover our people and culture, and find your next opportunity.',
            image: careersOverview,
            logo: null,
            link: '/careers',
            icon: 'careers-overview',
            imageFit: 'cover'
          },
          ...CAREERS_DATA.map(c => ({
            id: c.slug,
            title: c.title,
            description: c.description,
            image: c.heroImage,
            logo: null,
            link: c.slug === 'lets-connect' ? '/contact' : `/careers/${c.slug}`,
            icon: c.icon || 'users',
            imageFit: 'cover'
          }))
        ];

      default:
        return [];
    }
  };

  const handleMenuHover = (type) => {
    setActiveMega(type);
    const data = getMegaData(type);
    if (data.length > 0) setActiveItem(data[0]);
  };

  const renderMegaMenu = (type) => {
    const data = getMegaData(type);
    if (!data.length) return null;

    return (
      <div className={styles.megaMenuWrapper}>
        <div className={styles.megaMenuContent} onMouseLeave={() => { }}>
          {/* Left Sidebar */}
          <div className={styles.megaSidebar}>
            <ul className={styles.categoryList}>
              {data.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.link}
                    className={`${styles.categoryItem} ${activeItem?.id === item.id ? styles.categoryActive : ''}`}
                    onMouseEnter={() => setActiveItem(item)}
                    style={{ textDecoration: 'none' }}
                  >
                    <div className={styles.categoryIcon}>

                      {item.id === 'careers-overview' ? (
                        <svg
                          viewBox="0 0 48 48"
                          width="16"
                          height="16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle
                            cx="24"
                            cy="15"
                            r="7"
                            stroke="currentColor"
                            strokeWidth="2.8"
                          />
                          <path
                            d="M10 40C10 32 16 27 24 27C32 27 38 32 38 40"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                          />
                          <path
                            d="M34 10L37 7M37 7L40 10M37 7V15"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : item.id === 'all-resources' ? (

                        <svg
                          viewBox="0 0 48 48"
                          width="16"
                          height="16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M13 8H29L37 16V39H13V8Z"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M29 8V16H37"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M19 23H31M19 29H31M19 35H27"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                          />
                          <path
                            d="M7 14V43H31"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : item.id === 'investor-overview' ? (
                        <svg
                          viewBox="0 0 48 48"
                          width="16"
                          height="16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle
                            cx="17"
                            cy="15"
                            r="6"
                            stroke="currentColor"
                            strokeWidth="2.8"
                          />
                          <circle
                            cx="34"
                            cy="18"
                            r="4"
                            stroke="currentColor"
                            strokeWidth="2.8"
                          />
                          <path
                            d="M5 39V35C5 29.5 9.5 25 15 25H19C24.5 25 29 29.5 29 35V39H5Z"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M30 27C31.2 26.4 32.5 26 34 26C39 26 43 30 43 35V39H34"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : item.id === 'all-products' ? (

                        <svg
                          viewBox="0 0 48 48"
                          width="16"
                          height="16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M24 4L42 14V34L24 44L6 34V14L24 4Z"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M24 4V24M6 14L24 24L42 14M24 24V44"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M15 19L24 14L33 19M15 29L24 34L33 29"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : item.id === 'all-services' ? (
                        <svg
                          viewBox="0 0 48 48"
                          width="16"
                          height="16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            x="5"
                            y="5"
                            width="15"
                            height="15"
                            rx="3"
                            stroke="currentColor"
                            strokeWidth="2.8"
                          />
                          <rect
                            x="28"
                            y="5"
                            width="15"
                            height="15"
                            rx="3"
                            stroke="currentColor"
                            strokeWidth="2.8"
                          />
                          <rect
                            x="5"
                            y="28"
                            width="15"
                            height="15"
                            rx="3"
                            stroke="currentColor"
                            strokeWidth="2.8"
                          />
                          <rect
                            x="28"
                            y="28"
                            width="15"
                            height="15"
                            rx="3"
                            stroke="currentColor"
                            strokeWidth="2.8"
                          />
                          <path
                            d="M20 12.5H28M12.5 20V28M35.5 20V28M20 35.5H28"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                          />
                        </svg>
                      ) : (
                        <i className={`icon icon-${item.icon}`}></i>
                      )
                      }
                    </div>
                    <span>{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Preview Card */}
          <div className={styles.megaPreview}>
            {activeItem && (
              <Link href={activeItem.link} className={styles.previewCard} style={{ textDecoration: 'none' }}>
                <div
                  className={`${styles.previewImageWrapper} ${type === 'products'
                    ? styles.productsPreviewImageWrapper
                    : ''
                    }`}
                  style={activeItem.imageFit === 'cover' ? { padding: '0px', background: 'transparent' } : {}}
                >
                  {activeItem.image ? (
                    <img
                      src={getImageSrc(activeItem.image)}
                      alt={activeItem.title}
                      className={`${styles.previewImage} ${type === 'products'
                        ? styles.productsPreviewImage
                        : ''
                        }`}
                      style={{ objectFit: activeItem.imageFit || 'contain' }}
                    />
                  ) : activeItem.logo ? (
                    <img src={getImageSrc(activeItem.logo)} alt={activeItem.title} className={styles.previewLogo} />
                  ) : (
                    <div className={styles.imagePlaceholder}>No Preview</div>
                  )}
                </div>
                <div className={styles.previewInfo}>
                  <h3 className={styles.previewTitle}>{activeItem.title}</h3>
                  <p className={styles.previewDesc}>{activeItem.description}</p>
                </div>
                <div className={`${styles.previewBtn} tf-btn`}>
                  Learn More
                  {/* <i className="icon icon-long-arrow-alt-right-solid"></i> */}
                </div>
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <header
      className={`
        ${styles.header}
        ${scrolled ? styles.headerScrolled : ""}
        ${isHidden ? styles.headerHidden : ""}
    `}
    >
      <nav className={`${styles.navContainer} `}>
        {/* Left: Logo */}
        <div className={styles.logoSection}>
          <Link href="/" className={styles.logoLink}>
            <img src={vgilLogo.src} alt="VGIL Logo" className={styles.logoImg} />
          </Link>
        </div>

        {/* Center: Menu */}
        <div className={styles.menuSection}>
          <ul className={styles.menuList}>
            <li className={styles.menuItem}>
              <Link href="/about" className={styles.menuLink}>About Us</Link>
            </li>
            <li
              className={`${styles.menuItem} ${activeMega === 'products' ? styles.menuItemActive : ''}`}
              onMouseEnter={() => handleMenuHover('products')}
              onMouseLeave={() => setActiveMega(null)}
            >
              <span className={styles.menuLink}>
                Products
                <svg className={styles.dropdownArrow} width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {renderMegaMenu('products')}
            </li>
            <li
              className={`${styles.menuItem} ${activeMega === 'services' ? styles.menuItemActive : ''}`}
              onMouseEnter={() => handleMenuHover('services')}
              onMouseLeave={() => setActiveMega(null)}
            >
              <span className={styles.menuLink}>
                Services
                <svg className={styles.dropdownArrow} width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {renderMegaMenu('services')}
            </li>
            <li
              className={`${styles.menuItem} ${activeMega === 'investors' ? styles.menuItemActive : ''}`}
              onMouseEnter={() => handleMenuHover('investors')}
              onMouseLeave={() => setActiveMega(null)}
            >
              <span className={styles.menuLink}>
                Investors
                <svg className={styles.dropdownArrow} width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {renderMegaMenu('investors')}
            </li>
            <li className={styles.menuItem}>
              <Link href="/ipo" className={styles.menuLink}>IPO</Link>
            </li>
            <li
              className={`${styles.menuItem} ${activeMega === 'resource' ? styles.menuItemActive : ''}`}
              onMouseEnter={() => handleMenuHover('resource')}
              onMouseLeave={() => setActiveMega(null)}
            >
              <span className={styles.menuLink}>
                Resources
                <svg className={styles.dropdownArrow} width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {renderMegaMenu('resource')}
            </li>
            <li
              className={`${styles.menuItem} ${activeMega === 'careers' ? styles.menuItemActive : ''}`}
              onMouseEnter={() => handleMenuHover('careers')}
              onMouseLeave={() => setActiveMega(null)}
            >
              <span className={styles.menuLink}>
                Careers
                <svg className={styles.dropdownArrow} width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {renderMegaMenu('careers')}
            </li>
          </ul>
        </div>

        {/* Right: Actions */}
        <div className={styles.actionSection}>
          {/* <div className={styles.socialList}>
            {[
              { icon: 'linkedin-in', link: 'https://linkedin.com' },
              { icon: 'instagram', link: 'https://instagram.com' },
              { icon: 'facebook-f', link: 'https://facebook.com' },
              { icon: 'twitter-x', link: 'https://x.com' },
              { icon: 'youtube', link: 'https://youtube.com' }
            ].map((s, i) => (
              <a key={i} href={s.link} target="_blank" rel="noreferrer" className={styles.socialIcon}>
                <i className={`icon icon-${s.icon}`}></i>
              </a>
            ))}
          </div> */}

          <Link href="/contact" className={`${styles.contactBtn} tf-btn`}>
            Contact Us
            {/* <div className={styles.arrowCircle}>
              <i className="icon icon-long-arrow-alt-up-solid" style={{ transform: 'rotate(45deg)' }}></i>
            </div> */}
          </Link>

          {/* Mobile Toggle */}
          <div
            className={`${styles.mobileToggle} open-mb-menu`}
            onClick={() => {
              const menu = document.querySelector('.offcanvas-menu');
              if (menu) menu.classList.add('show');
              document.body.style.overflow = "hidden";
              document.documentElement.style.overflow = "hidden";
            }}
          >
            <i className="icon icon-grip-lines-solid"></i>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;