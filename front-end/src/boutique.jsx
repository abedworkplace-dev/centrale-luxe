// src/boutique.jsx
import React, { useState, useRef, useEffect } from 'react';
import { CiShoppingBasket, CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { LuArrowUpDown, LuChevronDown, LuChevronLeft, LuChevronRight, LuCheck } from "react-icons/lu";
import { useNavigate } from 'react-router-dom';
import SEO from './seo';

// Redux
import { useSelector, useDispatch } from 'react-redux';
import { selectAllProducts, setSelectedProduct } from './redux/productSlice';
import { addToCart } from './redux/cartSlice';
import { toggleWishlist, selectWishlistItems } from './redux/wishlistSlice';

export default function Boutique() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const products = useSelector(selectAllProducts);
    const wishlistItems = useSelector(selectWishlistItems);

    const isItemInWishlist = (id) => wishlistItems.some((item) => item.id === id);

    const [activeFilter, setActiveFilter] = useState('tous');
    const [sortBy, setSortBy] = useState('recommandes');

    const [sortOpen, setSortOpen] = useState(false);
    const sortRef = useRef(null);

    const sortOptions = [
        { id: 'recommandes', label: 'Recommandés' },
        { id: 'nouveautes', label: 'Nouveautés' },
        { id: 'prix-asc', label: 'Prix croissant' },
        { id: 'prix-desc', label: 'Prix décroissant' },
    ];

    const activeSortLabel = sortOptions.find((o) => o.id === sortBy)?.label || 'Recommandés';

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (sortRef.current && !sortRef.current.contains(e.target)) {
                setSortOpen(false);
            }
        };
        const handleKey = (e) => {
            if (e.key === 'Escape') setSortOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKey);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKey);
        };
    }, []);

    const filters = [
        { id: 'tous', label: 'Tous' },
        { id: 'nouveautes', label: 'Nouveautés' },
        { id: 'disponibles', label: 'En stock' },
    ];

    const getNumericPrice = (p) => {
        if (typeof p.price === 'number') return p.price;
        return parseInt(String(p.price).replace(/\s/g, ''), 10) || 0;
    };

    const displayedProducts = products
        .filter((p) => {
            if (activeFilter === 'nouveautes') return p.isNew;
            if (activeFilter === 'disponibles') return p.stock !== false;
            return true;
        })
        .sort((a, b) => {
            if (sortBy === 'prix-asc') return getNumericPrice(a) - getNumericPrice(b);
            if (sortBy === 'prix-desc') return getNumericPrice(b) - getNumericPrice(a);
            return 0;
        });

    const ITEMS_PER_PAGE = 9;
    const [currentPage, setCurrentPage] = useState(1);
    const collectionRef = useRef(null);

    const totalPages = Math.ceil(displayedProducts.length / ITEMS_PER_PAGE);

    const paginatedProducts = displayedProducts.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    useEffect(() => {
        setCurrentPage(1);
    }, [activeFilter, sortBy]);

    const goToPage = (page) => {
        setCurrentPage(page);
        collectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const handleProductClick = (productId) => {
        dispatch(setSelectedProduct(productId));
        navigate('/produit-details');
    };

    return (
        <div>
            <SEO
                title="Notre Boutique & Collection"
                description="Parcourez notre collection exclusive de montres de prestige : modèles automatiques, sport-chic et chronographes au juste prix."
            />

            <section className="cl-innerhero cl-innerhero--boutique">
                <div className="container cl-innerhero-inner">
                    <h1 className="cl-innerhero-title">Notre<span> Boutique</span></h1>
                </div>
            </section>

            <section className="cl-collection cl-boutique" ref={collectionRef}>
                <div className="container">
                    {/* En-tête éditorial DA */}
                    <div className="cl-sec-head">
                        <span className="cl-sec-num">01</span>
                        <div className="cl-sec-body">
                            <h2 className="cl-sec-title">Notre <span>collection</span></h2>
                        </div>
                        <span className="cl-sec-count">
                            {String(displayedProducts.length).padStart(2, '0')} modèle{displayedProducts.length > 1 ? 's' : ''}
                        </span>
                    </div>

                    

                    {/* Barre de filtrage minimaliste (aérée, non collée à la cover) */}
                    <div className="cl-boutique-toolbar">
                        <div className="cl-filter-tabs" role="tablist" aria-label="Filtrer les montres">
                            {filters.map((f) => (
                                <button
                                    key={f.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeFilter === f.id}
                                    className={`cl-filter-tab ${activeFilter === f.id ? 'active' : ''}`}
                                    onClick={() => setActiveFilter(f.id)}
                                >
                                    {f.label}
                                </button>
                            ))}
                        </div>

                        <div className={`cl-filter-sort ${sortOpen ? 'is-open' : ''}`} ref={sortRef}>
                            <button
                                type="button"
                                className="cl-filter-sort-trigger"
                                onClick={() => setSortOpen((prev) => !prev)}
                                aria-expanded={sortOpen}
                                aria-haspopup="listbox"
                            >
                                <LuArrowUpDown className="cl-filter-sort-icon" strokeWidth={1.5} />
                                <span>{activeSortLabel}</span>
                                <LuChevronDown className="cl-filter-sort-chevron" strokeWidth={1.6} />
                            </button>

                            {sortOpen && (
                                <ul className="cl-filter-sort-menu" role="listbox">
                                    {sortOptions.map((opt) => (
                                        <li key={opt.id}>
                                            <button
                                                type="button"
                                                role="option"
                                                aria-selected={sortBy === opt.id}
                                                className={`cl-filter-sort-option ${sortBy === opt.id ? 'active' : ''}`}
                                                onClick={() => {
                                                    setSortBy(opt.id);
                                                    setSortOpen(false);
                                                }}
                                            >
                                                <span>{opt.label}</span>
                                                {sortBy === opt.id && <LuCheck strokeWidth={2} />}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>

                    {/* Grille produits */}
                    {paginatedProducts.length === 0 ? (
                        <div className="cl-boutique-empty">
                            <p>Aucun modèle disponible pour ce filtre.</p>
                            <button
                                type="button"
                                className="btn-secondary"
                                onClick={() => setActiveFilter('tous')}
                            >
                                Voir toute la collection
                            </button>
                        </div>
                    ) : (
                        <div className="cl-collection-grid">
                            {paginatedProducts.map((p) => (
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
                    )}

                    {/* Pagination circulaire épurée */}
                    {totalPages > 1 && (
                        <nav className="cl-pagination" aria-label="Pagination">
                            <button
                                type="button"
                                className="cl-pagination-btn"
                                onClick={() => goToPage(currentPage - 1)}
                                disabled={currentPage === 1}
                                aria-label="Page précédente"
                            >
                                <LuChevronLeft strokeWidth={1.6} />
                            </button>

                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                <button
                                    key={page}
                                    type="button"
                                    className={`cl-pagination-btn ${currentPage === page ? 'active' : ''}`}
                                    onClick={() => goToPage(page)}
                                    aria-current={currentPage === page ? 'page' : undefined}
                                >
                                    {page}
                                </button>
                            ))}

                            <button
                                type="button"
                                className="cl-pagination-btn"
                                onClick={() => goToPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                aria-label="Page suivante"
                            >
                                <LuChevronRight strokeWidth={1.6} />
                            </button>
                        </nav>
                    )}
                </div>
            </section>
        </div>
    );
}