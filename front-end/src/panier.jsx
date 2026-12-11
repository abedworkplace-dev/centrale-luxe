// src/panier.jsx
import React, { useState, useEffect } from 'react';
import watchGold from "./assets/images/02.png";
import {
    LuX,
    LuMinus,
    LuPlus,
    LuShoppingBag,
    LuTag,
    LuShieldCheck,
    LuTruck,
    LuArrowRight
} from "react-icons/lu";
import { FaTrashAlt } from "react-icons/fa";
import './App.css';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Swal from 'sweetalert2';
import SEO from './seo';
import {
    selectCartItems,
    updateQty,
    updateVariant,
    removeFromCart,
    clearCart,
    selectCartSubtotal
} from './redux/cartSlice';
import { setSelectedProduct } from './redux/productSlice';

const API_BASE = import.meta.env.VITE_API_URL;

const VALID_PROMO_CODES = {
    'LUXE10': 0.10,
    'BIENVENUE': 0.15,
    'PROMO20': 0.20
};

const getOptionLabel = (option) => {
    if (!option) return '';
    if (typeof option === 'string') return option;
    return option.label || option.name || '';
};

export default function Panier() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const cartItems = useSelector(selectCartItems);
    const subtotal = useSelector(selectCartSubtotal);

    // Code promo
    const [promoInput, setPromoInput] = useState('');
    const [appliedCode, setAppliedCode] = useState('');
    const [appliedDiscountRate, setAppliedDiscountRate] = useState(0);
    const [promoMessage, setPromoMessage] = useState(null);

    // Modal commande
    const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
    const [customer, setCustomer] = useState({
        name: '',
        phone: '',
        email: '',
        address: '',
        notes: ''
    });
    const [orderLoading, setOrderLoading] = useState(false);
    const [orderError, setOrderError] = useState(null);

    useEffect(() => {
        if (!isCheckoutModalOpen) return;
        const onKey = (e) => {
            if (e.key === 'Escape') {
                setIsCheckoutModalOpen(false);
                setOrderError(null);
            }
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKey);
        };
    }, [isCheckoutModalOpen]);

    const handleOpenProduct = (id) => {
        dispatch(setSelectedProduct(id));
        navigate('/produit-details');
    };

    const handleApplyPromo = () => {
        const cleanCode = promoInput.trim().toUpperCase();
        if (VALID_PROMO_CODES[cleanCode]) {
            setAppliedDiscountRate(VALID_PROMO_CODES[cleanCode]);
            setAppliedCode(cleanCode);
            setPromoMessage({ type: 'success', text: `Code ${cleanCode} appliqué (−${VALID_PROMO_CODES[cleanCode] * 100}%)` });
        } else {
            setPromoMessage({ type: 'error', text: 'Code promo invalide' });
        }
    };

    const totalItemsCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
    const discountAmount = Math.round(subtotal * appliedDiscountRate);
    const total = Math.max(0, subtotal - discountAmount);

    const handleOrderSubmit = async (e) => {
        e.preventDefault();
        setOrderLoading(true);
        setOrderError(null);

        try {
            const res = await fetch(`${API_BASE}/orders`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    customer,
                    items: cartItems,
                    subtotal,
                    discount: discountAmount,
                    promoCode: appliedCode,
                    total
                })
            });

            const data = await res.json();

            if (res.ok && data.success) {
                setIsCheckoutModalOpen(false);
                dispatch(clearCart());
                setOrderLoading(false);

                Swal.fire({
                    icon: 'success',
                    title: '<span class="cl-swal-title">Commande Confirmée !</span>',
                    html: `
                        <div class="cl-swal-content">
                            <p class="cl-swal-lead">
                                Merci pour votre confiance, <strong>${customer.name}</strong>.
                            </p>
                            <p class="cl-swal-info">
                                Notre concierge vous contactera au <strong>${customer.phone}</strong> pour convenir de l'horaire de livraison à <strong>${customer.address}</strong>.
                            </p>
                        </div>
                    `,
                    confirmButtonText: 'Continuer vers la boutique',
                    buttonsStyling: false,
                    customClass: {
                        popup: 'cl-swal-popup',
                        confirmButton: 'cl-swal-btn',
                        icon: 'cl-swal-icon'
                    }
                }).then(() => {
                    navigate('/boutique');
                });
            } else {
                setOrderLoading(false);
                setOrderError(data.message || "Erreur lors de l'enregistrement de votre commande.");
            }
        } catch {
            setOrderLoading(false);
            setOrderError("Serveur momentanément inaccessible. Veuillez réessayer.");
        }
    };

    return (
        <div>
            <SEO
                title="Mon Panier"
                description="Finalisez votre commande de montre en toute sécurité chez Central Luxe. Livraison express et soignée."
            />

            <section className="cl-innerhero">
                <div className="container cl-innerhero-inner">
                    <h1 className="cl-innerhero-title">Mon<span> Panier</span></h1>
                </div>
            </section>

            <section className="cl-cart-section">
                <div className="container">


                    {cartItems.length === 0 ? (
                        <div className="cl-cart-empty">
                            <span className="cl-cart-empty-icon" aria-hidden="true">
                                <LuShoppingBag strokeWidth={1.5} />
                            </span>
                            <h3>Votre panier est actuellement vide</h3>
                            <p>Découvrez notre sélection de montres et choisissez le modèle qui vous ressemble.</p>
                            <Link to="/boutique" className="btn-secondary">
                                Découvrir la boutique
                                <span><LuArrowRight strokeWidth={1.6} /></span>
                            </Link>
                        </div>
                    ) : (
                        <div className="cl-cart">
                            <div className="cl-cart-items">
                                <div className="cl-cart-head">
                                    <h2 className="cl-cart-title">
                                        Panier <sup>{String(cartItems.length).padStart(2, '0')}</sup>
                                    </h2>
                                    <button
                                        type="button"
                                        className="cl-cart-clear"
                                        onClick={() => dispatch(clearCart())}
                                        aria-label="Vider le panier"
                                        title="Vider le panier"
                                    >
                                        <FaTrashAlt />
                                    </button>
                                </div>

                                {cartItems.map((item) => {
                                    const currentBraceletLabel = getOptionLabel(item.bracelet);

                                    return (
                                        <div className="cl-cart-item" key={item.cartItemId}>
                                            <div
                                                className="cl-cart-item-img"
                                                onClick={() => handleOpenProduct(item.id)}
                                            >
                                                <img
                                                    src={typeof item.img === 'string' ? item.img : item.img?.src || item.img}
                                                    alt={item.name}
                                                />
                                            </div>

                                            <div className="cl-cart-item-body">
                                                {(getOptionLabel(item.tag) || item.tag) && (
                                                    <span className="cl-cart-item-tag">
                                                        {getOptionLabel(item.tag) || item.tag}
                                                    </span>
                                                )}
                                                <p
                                                    className="cl-cart-item-name"
                                                    onClick={() => handleOpenProduct(item.id)}
                                                >
                                                    {item.name}
                                                </p>

                                                <div className="cl-cart-item-variants">
                                                    {item.braceletOptions?.length > 0 && (
                                                        <label className="cl-cart-select-wrap">
                                                            <span>Couleur</span>
                                                            <select
                                                                value={currentBraceletLabel}
                                                                onChange={(e) => dispatch(updateVariant({
                                                                    cartItemId: item.cartItemId,
                                                                    field: 'bracelet',
                                                                    value: e.target.value
                                                                }))}
                                                            >
                                                                {item.braceletOptions.map((opt, idx) => {
                                                                    const label = getOptionLabel(opt);
                                                                    return (
                                                                        <option key={label || idx} value={label}>
                                                                            {label}
                                                                        </option>
                                                                    );
                                                                })}
                                                            </select>
                                                        </label>
                                                    )}

                                                    {item.tailleOptions?.length > 0 && (
                                                        <label className="cl-cart-select-wrap">
                                                            <span>Taille</span>
                                                            <select
                                                                value={getOptionLabel(item.taille)}
                                                                onChange={(e) => dispatch(updateVariant({
                                                                    cartItemId: item.cartItemId,
                                                                    field: 'taille',
                                                                    value: e.target.value
                                                                }))}
                                                            >
                                                                {item.tailleOptions.map((opt, idx) => {
                                                                    const label = getOptionLabel(opt);
                                                                    return (
                                                                        <option key={label || idx} value={label}>
                                                                            {label}
                                                                        </option>
                                                                    );
                                                                })}
                                                            </select>
                                                        </label>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="cl-cart-item-right">
                                                <button
                                                    type="button"
                                                    className="cl-cart-remove"
                                                    aria-label="Supprimer"
                                                    onClick={() => dispatch(removeFromCart(item.cartItemId))}
                                                >
                                                    <LuX strokeWidth={1.6} />
                                                </button>

                                                <div className="cl-cart-item-bottom">
                                                    <div className="cl-cart-qty">
                                                        <button
                                                            type="button"
                                                            aria-label="Diminuer la quantité"
                                                            onClick={() => dispatch(updateQty({ cartItemId: item.cartItemId, delta: -1 }))}
                                                        >
                                                            <LuMinus strokeWidth={1.8} />
                                                        </button>
                                                        <span>{item.qty}</span>
                                                        <button
                                                            type="button"
                                                            aria-label="Augmenter la quantité"
                                                            onClick={() => dispatch(updateQty({ cartItemId: item.cartItemId, delta: 1 }))}
                                                        >
                                                            <LuPlus strokeWidth={1.8} />
                                                        </button>
                                                    </div>
                                                    <span className="cl-cart-item-price">
                                                        {(item.price * item.qty).toLocaleString('fr-FR')} XOF
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <aside className="cl-cart-summary">
                                <h3 className="cl-cart-summary-title">Récapitulatif</h3>
                                <div className="cl-cart-summary-box">
                                    <div className="cl-cart-summary-row">
                                        <span>Articles ({String(totalItemsCount).padStart(2, '0')})</span>
                                        <span>{subtotal.toLocaleString('fr-FR')} XOF</span>
                                    </div>
                                    <div className="cl-cart-summary-row">
                                        <span>Livraison</span>
                                        <span className="is-free">Offerte</span>
                                    </div>
                                    <div className="cl-cart-summary-row">
                                        <span>Remise</span>
                                        <span>{discountAmount > 0 ? `−${discountAmount.toLocaleString('fr-FR')} XOF` : '0 XOF'}</span>
                                    </div>

                                    <hr className="cl-cart-summary-divider" />

                                    <div className="cl-cart-summary-total">
                                        <span>Total à payer</span>
                                        <span>{total.toLocaleString('fr-FR')} XOF</span>
                                    </div>

                                    <div className="cl-cart-promo">
                                        <div className="cl-cart-promo-input">
                                            <LuTag strokeWidth={1.5} />
                                            <input
                                                type="text"
                                                placeholder="Code promo (ex: LUXE10)"
                                                value={promoInput}
                                                onChange={(e) => setPromoInput(e.target.value)}
                                            />
                                        </div>
                                        <button
                                            type="button"
                                            className="cl-cart-promo-btn"
                                            onClick={handleApplyPromo}
                                        >
                                            Appliquer
                                        </button>
                                    </div>

                                    {promoMessage && (
                                        <p className={`cl-cart-promo-msg ${promoMessage.type}`}>
                                            {promoMessage.text}
                                        </p>
                                    )}

                                    <button
                                        type="button"
                                        className="cl-cart-checkout-primary"
                                        onClick={() => setIsCheckoutModalOpen(true)}
                                    >
                                        Passer la commande
                                    </button>
                                    <Link to="/boutique" className="cl-cart-checkout-alt">
                                        Continuer mes achats
                                    </Link>
                                </div>
                            </aside>
                        </div>
                    )}
                </div>
            </section>

            {/* MODAL CHECKOUT */}
            {isCheckoutModalOpen && (
                <div
                    className="cl-modal-overlay"
                    onClick={() => {
                        setIsCheckoutModalOpen(false);
                        setOrderError(null);
                    }}
                >
                    <div className="cl-modal-card" onClick={(e) => e.stopPropagation()}>
                        <button
                            type="button"
                            className="cl-modal-close"
                            onClick={() => {
                                setIsCheckoutModalOpen(false);
                                setOrderError(null);
                            }}
                            aria-label="Fermer la boîte de dialogue"
                        >
                            <LuX strokeWidth={1.7} />
                        </button>

                        {/* Section gauche : visuel centré style Contact */}
                        <div className="cl-modal-aside">
                            <div className="cl-modal-visual">
                                <div className="cl-modal-circle" aria-hidden="true" />
                                <div className="cl-modal-avatar">
                                    <img
                                        src="/livreur.webp"
                                        alt="Livre Central Luxe"
                                    />
                                </div>

                            </div>


                        </div>

                        {/* Section droite : formulaire de commande */}
                        <div className="cl-modal-body">
                            <form className="cl-checkout-form" onSubmit={handleOrderSubmit}>
                                <div className="cl-checkout-head">
                                    <h3 className="cl-checkout-title">Finaliser votre commande</h3>
                                    <p className="cl-checkout-sub">
                                        Montant total : <strong>{total.toLocaleString('fr-FR')} XOF</strong>
                                    </p>
                                </div>

                                {orderError && (
                                    <div className="cl-checkout-error">
                                        {orderError}
                                    </div>
                                )}

                                <div className="cl-checkout-row">
                                    <div className="cl-checkout-field">
                                        <label htmlFor="checkout-name">Nom complet <span>*</span></label>
                                        <input
                                            id="checkout-name"
                                            type="text"
                                            required
                                            placeholder="Nom prénoms"
                                            value={customer.name}
                                            onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                                        />
                                    </div>

                                    <div className="cl-checkout-field">
                                        <label htmlFor="checkout-phone">Téléphone (WhatsApp) <span>*</span></label>
                                        <input
                                            id="checkout-phone"
                                            type="tel"
                                            required
                                            placeholder="Numéro de téléphone"
                                            value={customer.phone}
                                            onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="cl-checkout-field">
                                    <label htmlFor="checkout-address">Ville &amp; Quartier de livraison <span>*</span></label>
                                    <input
                                        id="checkout-address"
                                        type="text"
                                        required
                                        placeholder="Ex: Cotonou, Haie Vive"
                                        value={customer.address}
                                        onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                                    />
                                </div>

                                <div className="cl-checkout-field">
                                    <label htmlFor="checkout-email">E-mail (pour recevoir le reçu) <span>*</span></label>
                                    <input
                                        id="checkout-email"
                                        type="email"
                                        placeholder="Ex: example@gmail.com"
                                        value={customer.email}
                                        onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                                    />
                                </div>

                                <div className="cl-checkout-field">
                                    <label htmlFor="checkout-notes">Note additionnelle (optionnelle)</label>
                                    <textarea
                                        id="checkout-notes"
                                        placeholder="Précisions sur le créneau ou l'adresse..."
                                        value={customer.notes}
                                        onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn-secondary"
                                    disabled={orderLoading}
                                >
                                    {orderLoading ? 'Envoi en cours...' : 'Confirmer la commande'}
                                    <span><LuArrowRight strokeWidth={1.6} /></span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}