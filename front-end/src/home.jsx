import { useState, useEffect, useRef } from 'react'
import './App.css'
import { CiShoppingBasket, CiHeart } from "react-icons/ci";
import { HiOutlineChevronLeft, HiOutlineChevronRight } from "react-icons/hi";

import { FiEye, FiFeather, FiShield, FiTruck, FiRefreshCw, FiLock } from 'react-icons/fi';
import { FiArrowRight, FiArrowDown } from 'react-icons/fi';
import { FaCheck } from "react-icons/fa6";
import watchGold from "./assets/images/02.png"
import watchSilver from "./assets/images/01.png"
import titleIcon from "./assets/images/logo/title-icon.png"
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Link, useNavigate } from 'react-router-dom';
import { BsShieldCheck, BsTruck, BsHeadset, BsGem, BsArrowRight, BsPlayCircle, BsPeople, BsGeoAlt } from "react-icons/bs";
import { HiArrowTurnDownRight } from "react-icons/hi2";
import SEO from './seo';
import { FaQuoteLeft, FaStar, FaHeart, FaRegHandshake } from "react-icons/fa";
import { LuWatch, LuAward, LuPackageCheck, LuGift, LuClock, LuShoppingBag, LuRefreshCw } from "react-icons/lu";


// Redux
import { useSelector, useDispatch } from 'react-redux';
import { selectAllProducts, setSelectedProduct } from './redux/productSlice';
import { addToCart } from './redux/cartSlice';
import { toggleWishlist, selectWishlistItems } from './redux/wishlistSlice';

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const colors = [
    { id: 'silver', hex: '#cfd0d2', img: watchSilver },
    { id: 'gold', hex: '#F2D16B', img: watchGold },
    { id: 'black', hex: '#111111', img: watchSilver },
];

const features = [
    'Livraison gratuite',
    'Authenticité garantie',
    'Paiement 100% sécurisé',
    'Support client réactif'
];

const testimonials = [
    {
        id: 1,
        avatar: "https://images.unsplash.com/photo-1771584969936-571ef1c3f130?fm=jpg&q=60&w=600&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        quote: "J'étais sceptique au début, mais la montre reçue à Cotonou est juste sublime. Finitions précises, poids agréable au poignet et coffret impeccable.",
        author: "Malik Ferrand",
        city: "Cotonou",
    },
    {
        id: 2,
        avatar: "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?fm=jpg&q=60&w=600&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        quote: "Livraison rapide et service client très réactif. J'ai choisi un modèle doré, tout le monde me demande d'où il vient.",
        author: "Pamela Diallo",
        city: "Porto-Novo",
    },
    {
        id: 3,
        avatar: "https://images.unsplash.com/photo-1735317146081-f8671e25855c?fm=jpg&q=60&w=600&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        quote: "Le coffret est arrivé soigné avec tout le nécessaire. On sent tout de suite qu'on a affaire à une maison sérieuse qui respecte ses clients.",
        author: "Amara N'kosi",
        city: "Abomey-Calavi",
    },
    {
        id: 4,
        avatar: "https://images.unsplash.com/photo-1668752600261-e56e7f3780b6?fm=jpg&q=60&w=600&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        quote: "Troisième commande chez Central Luxe et la qualité ne bouge pas. Le programme fidélité rend chaque nouvel achat encore plus intéressant.",
        author: "Kévin Adjovi",
        city: "Cotonou",
    },
    {
        id: 5,
        avatar: "https://images.unsplash.com/photo-1770393391946-7d9b658deec3?fm=jpg&q=60&w=600&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        quote: "Offerte pour l'anniversaire de mon mari : il ne la quitte plus. Le rendu est vraiment haut de gamme pour un prix très juste.",
        author: "Sonia Houngbo",
        city: "Parakou",
    },
    {
        id: 6,
        avatar: "https://images.unsplash.com/photo-1769636929261-e913ed023c83?fm=jpg&q=60&w=600&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        quote: "Paiement simple, suivi clair et montre totalement conforme aux photos. Une vraie adresse de confiance pour se faire plaisir.",
        author: "Brice Koudou",
        city: "Cotonou",
    },
];

function Home() {
    const [selectedIndex, setSelectedIndex] = useState(1); // 1 = gold par défaut

    const goPrev = () => heroSwiperRef.current?.slidePrev();
    const goNext = () => heroSwiperRef.current?.slideNext();

    const selectedColor = colors[selectedIndex];
    const heroSwiperRef = useRef(null);
    const swiperRef = useRef(null);

    const dispatch = useDispatch();
    const products = useSelector(selectAllProducts);
    const wishlistItems = useSelector(selectWishlistItems);
    const isItemInWishlist = (id) => wishlistItems.some(item => item.id === id);

    const [timeLeft, setTimeLeft] = useState({ days: 2, hours: 12, mins: 45, secs: 30 });

    useEffect(() => {
        const target = new Date();
        target.setDate(target.getDate() + timeLeft.days);
        target.setHours(target.getHours() + timeLeft.hours, target.getMinutes() + timeLeft.mins, target.getSeconds() + timeLeft.secs);

        const interval = setInterval(() => {
            const diff = Math.max(0, target - new Date());
            setTimeLeft({
                days: Math.floor(diff / 86400000),
                hours: Math.floor((diff % 86400000) / 3600000),
                mins: Math.floor((diff % 3600000) / 60000),
                secs: Math.floor((diff % 60000) / 1000),
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const pad = (n) => String(n).padStart(2, '0');
    const navigate = useNavigate();

    const handleProductClick = (productId) => {
        dispatch(setSelectedProduct(productId));
        navigate('/produit-details');
    };

    // Gestion propre du scroll vers l'ancre #avis
    const scrollToSection = (e, id) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            window.history.pushState(null, '', `#${id}`);
        }
    };

    return (
        <div>
            <SEO
                title="Horlogerie d'Exception & Montres de Luxe"
                description="Central Luxe vous propose des montres façonnées avec des matériaux soignés, alliant élégance intemporelle et précision horlogère. Livraison partout au Bénin."
            />

            <section className="cl-hero">
                {/* Vidéo en arrière-plan (garde "/hero-video.mp4" si tu l'as mise en local) */}
                <video
                    className="cl-hero-video"
                    src="https://www.pexels.com/download/video/7426425/"
                    autoPlay
                    loop
                    muted
                    playsInline
                />

                {/* Voile sombre progressif de gauche à droite */}
                <div className="cl-hero-horizon" aria-hidden="true" />

                <div className="container cl-hero-inner">
                    <div className="cl-hero-left">
                        <h1 className="cl-hero-bright-title">
                            Sublimez
                            Le <span className="cl-hero-gold-word">Temps</span>
                        </h1>

                        <p>Découvrez notre collection de montres de luxe, alliant précision, élégance et raffinement. <br /> Trouvez la montre qui reflète votre style et affirme votre personnalité</p>

                        {/* Les 3 petites cards alignées proprement en bas à gauche */}
                        <div className="cl-hero-badges">
                            <div className="cl-hero-glass-badge">
                                <span className="cl-hero-glass-icon"><BsPeople /></span>
                                <div>
                                    <strong>+600</strong>
                                    <small>Clients satisfaits</small>
                                </div>
                            </div>

                            <div className="cl-hero-glass-badge">
                                <span className="cl-hero-glass-icon"><BsShieldCheck /></span>
                                <div>
                                    <strong>2 ANS</strong>
                                    <small>Garantie certifiée</small>
                                </div>
                            </div>

                            <div className="cl-hero-glass-badge">
                                <span className="cl-hero-glass-icon"><BsTruck /></span>
                                <div>
                                    <strong>100%</strong>
                                    <small>Livraison offerte</small>
                                </div>
                            </div>
                        </div>
                        <Link to="/boutique" className="cl-hero-outline-btn">
                            <span>Découvrir notre collection</span>
                            <FiArrowRight />
                        </Link>
                    </div>
                </div>
                {/* Bouton de scroll vers le bas */}
                {/*
                <button
                    type="button"
                    className="cl-hero-scroll-btn"
                    onClick={() => document.getElementById('pillars')?.scrollIntoView({ behavior: 'smooth' })}
                    aria-label="Défiler vers le bas"
                >
                    <FiArrowDown />
                </button>
                */}
            </section>

            <section className="cl-collection">
                <div className="container">
                    <div className="cl-sec-head">
                        <span className="cl-sec-num">01</span>
                        <div className="cl-sec-body">
                            <h2 className="cl-sec-title">Notre collection</h2>

                        </div>
                        <Link to="/boutique" className="cl-sec-link">
                            Tout voir <HiArrowTurnDownRight />
                        </Link>
                    </div>




                    <div className="cl-collection-grid">
                        {products.slice(0, 6).map((p) => (
                            <div
                                className="cl-product-card"
                                key={p.id}
                                onClick={() => handleProductClick(p.id)}
                            >
                                <div className="cl-product-img-wrap">
                                    <div className="cl-product-cutout">
                                        <span className={`cl-product-badge ${p.stock === false ? 'is-out' : ''}`}>
                                            {p.stock === false ? 'Épuisé' : p.isNew ? 'Nouveau' : 'En stock'}
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        className={`cl-product-heart ${isItemInWishlist(p.id) ? 'is-active' : ''}`}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            dispatch(toggleWishlist(p));
                                        }}
                                        aria-label={isItemInWishlist(p.id) ? "Retirer des favoris" : "Ajouter aux favoris"}
                                    >
                                        {isItemInWishlist(p.id) ? (
                                            <FaHeart className="i" />
                                        ) : (
                                            <CiHeart className="i" />
                                        )}
                                    </button>

                                    <img src={p.img} alt={p.name} className="cl-product-img" />

                                    <button
                                        type="button"
                                        className="cl-product-cart-btn"
                                        aria-label="Ajouter au panier"
                                        disabled={p.stock === false}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            dispatch(addToCart(p));
                                        }}
                                    >
                                        <CiShoppingBasket className="i" />
                                    </button>
                                </div>

                                <div className="cl-product-info">
                                    <h3 className="cl-product-name">{p.name}</h3>
                                    <span className="cl-product-price">
                                        {typeof p.price === 'number' ? p.price.toLocaleString('fr-FR') : p.price} XOF
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cl-actions">
                        <Link to="/boutique" className="btn-secondary">
                            Découvrir toute la collection
                            <span><FiArrowRight /></span>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="cl-maison">
                <div className="container">
                    <div className="cl-sec-head">
                        <span className="cl-sec-num">02</span>
                        <div className="cl-sec-body">
                            <h2 className="cl-sec-title">Notre maison</h2>
                        </div>
                    </div>

                    {/* L'image et le contenu commencent uniquement SOUS .cl-sec-head */}
                    <div className="cl-maison-stage">
                        <div className="cl-maison-backdrop" aria-hidden="true">
                            <div
                                className="cl-maison-bg"
                                style={{
                                    backgroundImage:
                                        "url('/erasebg-transformed.png')",
                                }}
                            />
                            <span className="cl-maison-orbit" />
                        </div>

                        <div className="cl-maison-left">
                            <h3 className="cl-maison-title">
                                Le style et la qualité,
                                <span> au juste prix</span>
                            </h3>

                            <p className="cl-maison-desc">
                                Central Luxe est née d’une conviction simple : porter une belle montre ne devrait pas être un privilège. Nous sélectionnons chaque modèle pour son allure, sa fiabilité et sa qualité.
                                

                                Nous vous proposons des montres qui allient raffinement et prix juste, pour sublimer votre style ou offrir un cadeau précieux.
                                
                                Central Luxe, bien plus qu’une montre : votre signature.
                            </p>

                            <ul className="cl-maison-list">
                                <li>
                                    <span className="cl-maison-icon-box">
                                        <LuWatch strokeWidth={1.4} />
                                    </span>
                                    <div className="cl-maison-item-text">
                                        <strong>Un style affirmé</strong>
                                        <span>qui attire les regards</span>
                                    </div>
                                </li>
                                <li>
                                    <span className="cl-maison-icon-box">
                                        <LuAward strokeWidth={1.4} />
                                    </span>
                                    <div className="cl-maison-item-text">
                                        <strong>Matériaux nobles</strong>
                                        <span>&amp; finitions contrôlées</span>
                                    </div>
                                </li>
                                <li>
                                    <span className="cl-maison-icon-box">
                                        <LuPackageCheck strokeWidth={1.4} />
                                    </span>
                                    <div className="cl-maison-item-text">
                                        <strong>Livraison offerte</strong>
                                        <span>garantie 2 ans au Bénin</span>
                                    </div>
                                </li>
                            </ul>

                            <Link to="/boutique" className="btn-secondary">
                                Découvrir la boutique
                                <span><FiArrowRight /></span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cl-fidelite">
                <div className="container">
                    <div className="cl-sec-head">
                        <span className="cl-sec-num">01</span>
                        <div className="cl-sec-body">
                            <h2 className="cl-sec-title">Central Luxe <span>Fidélité</span></h2>
                        </div>
                    </div>

                    {/* En-tête de la section */}
                    <div className="cl-fidelite-head">
                        <h3 className="cl-fidelite-title">
                            Votre fidélité mérite <span>davantage.</span>
                        </h3>
                    </div>

                    {/* Scène centrale : personne joyeuse au milieu + 4 cards animées dans l'ordre */}
                    <div className="cl-fidelite-stage">
                        <div className="cl-fidelite-center" aria-hidden="true">
                            <svg
                                className="cl-fid-sparks cl-fid-sparks--left"
                                viewBox="0 0 48 48"
                                fill="none"
                            >
                                <path
                                    d="M31.6 39.3 L21.9 7.8 A3.2 3.2 0 1 1 28.1 6.2 L34.4 38.7 A1.4 1.4 0 1 1 31.6 39.3 Z"
                                    fill="currentColor"
                                />
                                <path
                                    d="M24.1 42.9 L4.9 25.1 A3.0 3.0 0 1 1 9.1 20.9 L25.9 41.1 A1.3 1.3 0 1 1 24.1 42.9 Z"
                                    fill="currentColor"
                                />
                            </svg>

                            <svg
                                className="cl-fid-sparks cl-fid-sparks--right"
                                viewBox="0 0 48 48"
                                fill="none"
                            >
                                <path
                                    d="M31.6 39.3 L21.9 7.8 A3.2 3.2 0 1 1 28.1 6.2 L34.4 38.7 A1.4 1.4 0 1 1 31.6 39.3 Z"
                                    fill="currentColor"
                                />
                                <path
                                    d="M24.1 42.9 L4.9 25.1 A3.0 3.0 0 1 1 9.1 20.9 L25.9 41.1 A1.3 1.3 0 1 1 24.1 42.9 Z"
                                    fill="currentColor"
                                />
                            </svg>

                            <div
                                className="cl-fidelite-img"
                                style={{
                                    backgroundImage:
                                        "url('/photo-1661860971963-e799df217d9f .png')",
                                }}
                            />
                        </div>

                        {/* Étape 1 : Haut gauche */}
                        <div className="cl-fid-card cl-fid-card--1">
                            <span className="cl-fid-icon"><LuGift strokeWidth={1.5} /></span>
                            <div className="cl-fid-body">
                                <span className="cl-fid-step">01 · Départ</span>
                                <strong>Code promo offert</strong>
                                <p>Recevez automatiquement votre code personnel après votre 1re commande.</p>
                            </div>
                        </div>

                        {/* Étape 2 : Haut droit */}
                        <div className="cl-fid-card cl-fid-card--2">
                            <span className="cl-fid-icon"><LuClock strokeWidth={1.5} /></span>
                            <div className="cl-fid-body">
                                <span className="cl-fid-step">02 · 30 jours</span>
                                <strong>Utilisable sous 30 jours</strong>
                                <p>Profitez de votre remise dès votre prochaine montre sur la boutique.</p>
                            </div>
                        </div>

                        {/* Étape 3 : Bas gauche */}
                        <div className="cl-fid-card cl-fid-card--3">
                            <span className="cl-fid-icon"><LuShoppingBag strokeWidth={1.5} /></span>
                            <div className="cl-fid-body">
                                <span className="cl-fid-step">03 · 2 commandes</span>
                                <strong>Fidélité récompensée</strong>
                                <p>Réalisez 2 achats pendant la validité pour débloquer un nouvel avantage.</p>
                            </div>
                        </div>

                        {/* Étape 4 : Bas droit */}
                        <div className="cl-fid-card cl-fid-card--4">
                            <span className="cl-fid-icon"><LuRefreshCw strokeWidth={1.5} /></span>
                            <div className="cl-fid-body">
                                <span className="cl-fid-step">04 · En boucle</span>
                                <strong>Privilèges continus</strong>
                                <p>Un nouveau code est généré automatiquement à chaque nouveau palier.</p>
                            </div>
                        </div>
                    </div>

                    {/* Bouton encadré par les 2 traits horizontaux */}
                    <div className="cl-fidelite-foot">
                        <Link to="/boutique" className="btn-secondary">
                            Découvrir mon avantage
                            <span><FiArrowRight /></span>
                        </Link>
                    </div>
                </div>
            </section>

            <section className="cl-testimonials" id="avis">
                <div className="container">
                    <div className="cl-sec-head">
                        <span className="cl-sec-num">04</span>
                        <div className="cl-sec-body">
                            <h2 className="cl-sec-title">Avis <span>clients</span></h2>
                        </div>
                    </div>
                </div>

                <div className="cl-t-wrap">
                    <Swiper
                        modules={[Autoplay, Navigation, Pagination]}
                        centeredSlides={true}
                        slidesPerView={3}
                        spaceBetween={24}
                        loop={true}
                        speed={650}
                        autoplay={{
                            delay: 4500,
                            disableOnInteraction: false,
                        }}
                        onSwiper={(swiper) => {
                            swiperRef.current = swiper;
                        }}
                        pagination={{
                            el: ".cl-t-pagination",
                            clickable: true,
                        }}
                        breakpoints={{
                            0: {
                                slidesPerView: 1,
                                spaceBetween: 16,
                            },
                            768: {
                                slidesPerView: 1.6,
                                spaceBetween: 20,
                            },
                            1100: {
                                slidesPerView: 3,
                                spaceBetween: 24,
                            },
                        }}
                        className="cl-t-swiper"
                    >
                        {testimonials.map((t) => (
                            <SwiperSlide key={t.id}>
                                <article className="cl-tcard">
                                    <div className="cl-tcard-body">
                                        <div className="cl-tcard-left">
                                            <span className="cl-tcard-quote" aria-hidden="true">
                                                <FaQuoteLeft />
                                            </span>
                                            <div className="cl-tcard-avatar">
                                                <img src={t.avatar} alt={t.author} />
                                            </div>
                                        </div>

                                        <div className="cl-tcard-right">
                                            <p className="cl-tcard-text">{t.quote}</p>

                                            <div className="cl-tcard-stars" aria-label="5 sur 5">
                                                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                                            </div>

                                            <div className="cl-tcard-author">
                                                <strong>
                                                    <span className="cl-tcard-dash"></span> {t.author}
                                                </strong>
                                                <span>{t.city}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Pointe de la bulle avec contour continu */}
                                    <svg
                                        className="cl-tcard-tail"
                                        viewBox="0 0 36 22"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path d="M1 0 L2 20 L34 0 Z" fill="#ffffff" />
                                        <path
                                            d="M1 0 L2 20 L34 0"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </article>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <div className="cl-t-controls">


                        <div className="cl-t-pagination" />


                    </div>
                </div>
            </section>


            {/* Section cible de l'ancre 
            <section className="cl-testimonials" id="avis">
                <div className="container">
                    <div className="cl-section-head center">
                        <h1 className="cl-section-title">Avis clients</h1>
                        <h2 className="cl-section-sub-title">
                            Vos mots valent mieux
                            <span>que nos promesses</span>
                        </h2>
                    </div>

                    <div className="cl-testimonials-track">
                        <div className="cl-stack-wrap">
                            <article className="cl-testimonial-card cl-testimonial-card--stat">
                                <div className="cl-testimonial-pagination swiper-pagination" aria-hidden="true"></div>
                                <p className="cl-testimonial-score"></p>
                                <div className="cl-testimonial-trust">
                                    <span className="cl-testimonial-avatars">
                                        <img
                                            src="https://images.unsplash.com/photo-1696603865152-74514c198a07?w=72&h=72&fit=crop&crop=faces&q=80"
                                            alt=""
                                            className="cl-testimonial-avatar-img"
                                        />
                                        <img
                                            src="https://images.unsplash.com/photo-1525103691634-22b8f578a199?w=72&h=72&fit=crop&crop=faces&q=80"
                                            alt=""
                                            className="cl-testimonial-avatar-img"
                                        />
                                        <img
                                            src="https://images.unsplash.com/photo-1598956066123-a6f006500ca4?w=72&h=72&fit=crop&crop=faces&q=80"
                                            alt=""
                                            className="cl-testimonial-avatar-img"
                                        />
                                    </span>
                                    <div className="cl-testimonial-trust-text">
                                        <p className="cl-testimonial-trust-count">1k+</p>
                                        <p className="cl-testimonial-trust-label">Clients de confiance</p>
                                    </div>
                                </div>
                            </article>
                        </div>

                        <Swiper
                            modules={[Autoplay, Navigation, Pagination]}
                            spaceBetween={20}
                            slidesPerView={2}
                            loop={true}
                            autoplay={{
                                delay: 5000,
                                disableOnInteraction: false,
                            }}
                            onSwiper={(swiper) => {
                                swiperRef.current = swiper;
                            }}
                            pagination={{
                                el: '.cl-testimonial-pagination',
                                clickable: true,
                            }}
                            breakpoints={{
                                0: { slidesPerView: 1 },
                                1280: { slidesPerView: 2 },
                            }}
                            className="cl-testimonials-swiper"
                        >
                            <SwiperSlide>
                                <article className="cl-testimonial-card">
                                    <span className="cl-testimonial-mark" aria-hidden="true">
                                        <FaQuoteRight />
                                    </span>
                                    <p className="cl-testimonial-quote">
                                        J'étais sceptique au début, mais en trois minutes j'avais déjà de vrais devis
                                        des plus grandes enseignes. J'ai choisi le mien et j'étais couvert le jour même.
                                        Un vrai gain de temps.
                                    </p>
                                    <div className="cl-testimonial-author">
                                        <img
                                            src="https://images.unsplash.com/photo-1696603865152-74514c198a07?w=72&h=72&fit=crop&crop=faces&q=80"
                                            alt=""
                                            className="cl-testimonial-avatar-img cl-testimonial-avatar-img--lg"
                                        />
                                        <div>
                                            <p className="cl-testimonial-name">Malik Ferrand</p>
                                            <p className="cl-testimonial-city">Lyon</p>
                                        </div>
                                    </div>
                                </article>
                            </SwiperSlide>

                            <SwiperSlide>
                                <article className="cl-testimonial-card">
                                    <span className="cl-testimonial-mark" aria-hidden="true">
                                        <FaQuoteRight />
                                    </span>
                                    <p className="cl-testimonial-quote">
                                        Le processus a été rapide, les options claires, et j'ai vraiment compris ce que
                                        j'achetais. Aucune pression, juste une aide honnête. J'ai déjà recommandé le site
                                        à mon frère.
                                    </p>
                                    <div className="cl-testimonial-author">
                                        <img
                                            src="https://images.unsplash.com/photo-1525103691634-22b8f578a199?w=72&h=72&fit=crop&crop=faces&q=80"
                                            alt=""
                                            className="cl-testimonial-avatar-img cl-testimonial-avatar-img--lg"
                                        />
                                        <div>
                                            <p className="cl-testimonial-name">Pamela Diallo</p>
                                            <p className="cl-testimonial-city">Bruxelles</p>
                                        </div>
                                    </div>
                                </article>
                            </SwiperSlide>

                            <SwiperSlide>
                                <article className="cl-testimonial-card">
                                    <span className="cl-testimonial-mark" aria-hidden="true">
                                        <FaQuoteRight />
                                    </span>
                                    <p className="cl-testimonial-quote">
                                        Le coffret est arrivé impeccable, avec le certificat et tout le nécessaire.
                                        On voit tout de suite que le produit a été pensé jusque dans les moindres détails.
                                    </p>
                                    <div className="cl-testimonial-author">
                                        <img
                                            src="https://images.unsplash.com/photo-1598956066123-a6f006500ca4?w=72&h=72&fit=crop&crop=faces&q=80"
                                            alt=""
                                            className="cl-testimonial-avatar-img cl-testimonial-avatar-img--lg"
                                        />
                                        <div>
                                            <p className="cl-testimonial-name">Amara Nkosi</p>
                                            <p className="cl-testimonial-city">Genève</p>
                                        </div>
                                    </div>
                                </article>
                            </SwiperSlide>
                        </Swiper>
                    </div>

                    <div className="cl-testimonials-nav">
                        <button
                            type="button"
                            className="cl-testimonials-nav-btn"
                            aria-label="Avis précédent"
                            onClick={() => swiperRef.current?.slidePrev()}
                        >
                            <HiOutlineChevronLeft />
                        </button>
                        <button
                            type="button"
                            className="cl-testimonials-nav-btn"
                            aria-label="Avis suivant"
                            onClick={() => swiperRef.current?.slideNext()}
                        >
                            <HiOutlineChevronRight />
                        </button>
                    </div>
                </div>
            </section>

            <section className="cl-promo-section">
                <div className="container">
                    <div className="cl-promo">
                        <div
                            className="cl-promo-bg"
                            style={{ backgroundImage: `url(${watchGold})` }}
                            aria-hidden="true"
                        />

                        <div className="cl-promo-content">
                            <span className="cl-promo-eyebrow">
                                <i /> Offre flash
                            </span>

                            <h2 className="cl-promo-title">
                                Le Méridien,
                                <span> jusqu'à -50%</span>
                            </h2>

                            <p className="cl-promo-desc">
                                Édition limitée, stock restreint. Une fois l'offre terminée,
                                le prix revient à la normale.
                            </p>

                            <div className="cl-promo-timer">
                                <div className="cl-promo-timer-item">
                                    <p className="cl-promo-timer-value">{pad(timeLeft.days)}</p>
                                    <p className="cl-promo-timer-label">Jours</p>
                                </div>
                                <div className="cl-promo-timer-item">
                                    <p className="cl-promo-timer-value">{pad(timeLeft.hours)}</p>
                                    <p className="cl-promo-timer-label">Heures</p>
                                </div>
                                <div className="cl-promo-timer-item">
                                    <p className="cl-promo-timer-value">{pad(timeLeft.mins)}</p>
                                    <p className="cl-promo-timer-label">Min</p>
                                </div>
                                <div className="cl-promo-timer-item">
                                    <p className="cl-promo-timer-value">{pad(timeLeft.secs)}</p>
                                    <p className="cl-promo-timer-label">Sec</p>
                                </div>
                            </div>

                            <Link to="/boutique" className="btn-primary">
                                Profiter de l'offre
                                <span><FiArrowRight /></span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>*/}


            <section className="cl-cta-banner">
                <div
                    className="cl-cta-banner-bg"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1697016938260-00688cca27f8?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')",
                    }}
                    aria-hidden="true"
                />

                <div className="container">
                    <div className="cl-cta-banner-content">
                        <h2 className="cl-cta-banner-title">
                            PLUS QU’UNE <br /><span>MONTRE</span>
                        </h2>
                        <p className="cl-cta-banner-desc">
                            Découvrez une sélection de montres d’exception qui allient style, caractère et raffinement. Parce que chaque détail révèle votre élégance
                        </p>
                        <Link to="/boutique" className="btn-primary">
                            Découvrir Central Luxe
                            <span><FiArrowRight /></span>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;