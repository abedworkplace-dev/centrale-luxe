import React, { useState } from 'react';
import {
    LuTruck,
    LuCreditCard,
    LuShieldCheck,
    LuRefreshCw,
    LuClock,
    LuDroplet,
    LuGift,
    LuPlus,
    LuArrowRight
} from 'react-icons/lu';
import { Link } from 'react-router-dom';
import SEO from './seo';

export default function Faq() {
    const faqs = [
        {
            icon: LuTruck,
            q: 'Quels sont les délais et frais de livraison ?',
            a: "La livraison est 100 % offerte partout au Bénin. Comptez généralement moins de 24h à Cotonou, Abomey-Calavi et Porto-Novo, et 24 à 72h vers les autres villes. Un conseiller vous appelle pour fixer l'horaire avant le passage du livreur.",
        },
        {
            icon: LuCreditCard,
            q: 'Quels modes de paiement acceptez-vous ?',
            a: "Vous pouvez régler en toute tranquillité à la livraison (en espèces ou par Mobile Money : MTN MoMo / Moov Money) après avoir vérifié votre colis. Aucun paiement à l'aveugle n'est exigé.",
        },
        {
            icon: LuShieldCheck,
            q: 'Les montres sont-elles conformes et garanties ?',
            a: "Oui. Chaque montre est inspectée avant l'expédition, livrée dans son coffret et couverte par une garantie de 2 ans sur le mouvement et le boîtier contre tout défaut de fabrication.",
        },
        {
            icon: LuRefreshCw,
            q: 'Puis-je échanger ou retourner ma montre ?',
            a: "Oui, vous disposez de 30 jours après réception pour demander un échange ou un remboursement si la montre ne vous convient pas, à condition qu'elle n'ait pas été portée et qu'elle soit dans son coffret d'origine.",
        },
        {
            icon: LuClock,
            q: 'Comment suivre ou modifier ma commande ?',
            a: "Dès que votre commande est validée, notre conciergerie vous contacte par téléphone ou WhatsApp pour confirmer l'adresse et l'heure de passage. Vous pouvez modifier le modèle, la couleur ou annuler sans frais avant l'expédition.",
        },
        {
            icon: LuDroplet,
            q: 'Les montres résistent-elles à l’eau ?',
            a: "Nos modèles sont conçus pour résister aux éclaboussures, à la pluie et au lavage des mains au quotidien. Pour préserver les joints et l'éclat des matériaux, nous déconseillons la douche chaude, la natation et la plongée.",
        },
        {
            icon: LuGift,
            q: 'Comment utiliser un code promo ou mon avantage fidélité ?',
            a: "Dans votre panier, saisissez simplement votre code personnel dans le champ « Code promo » puis cliquez sur « Appliquer » : la réduction s'affiche immédiatement sur votre total à payer.",
        }
    ];

    const [openFaq, setOpenFaq] = useState(0); // 0 = première question ouverte, null = tout fermé

    const toggleFaq = (index) => {
        setOpenFaq((prev) => (prev === index ? null : index));
    };

    return (
        <div>
            <SEO
                title="Questions Fréquentes (FAQ)"
                description="Livraison au Bénin, paiement à la réception, garantie 2 ans, retours sous 30 jours et suivi de commande : toutes les réponses à vos questions Central Luxe."
            />

            <section className="cl-innerhero cl-innerhero--faq">
                <div className="container cl-innerhero-inner">
                    <h1 className="cl-innerhero-title">Questions<span> Fréquentes</span></h1>
                </div>
            </section>

            <section className="cl-faq">
                <div className="container">
                    <div className="cl-sec-head">
                        <span className="cl-sec-num">01</span>
                        <div className="cl-sec-body">
                            <h2 className="cl-sec-title">Questions <span>fréquentes</span></h2>
                        </div>
                    </div>

                    <div className="cl-fidelite-head">
                        <h3 className="cl-fidelite-title">
                            Tout savoir avant <span>de commander.</span>
                        </h3>
                    </div>

                    <div className="cl-faq-inner">
                        <div className="cl-faq-list">
                            {faqs.map((f, index) => {
                                const Icon = f.icon;
                                return (
                                    <div className={`cl-faq-item ${openFaq === index ? 'open' : ''}`} key={f.q}>
                                        <button
                                            type="button"
                                            className="cl-faq-question"
                                            onClick={() => toggleFaq(index)}
                                        >
                                            <span className="cl-faq-icon">
                                                <Icon strokeWidth={1.5} />
                                            </span>
                                            <span className="cl-faq-question-text">{f.q}</span>
                                            <span className="cl-faq-toggle">
                                                <LuPlus strokeWidth={1.6} />
                                            </span>
                                        </button>
                                        <div className="cl-faq-answer">
                                            <div className="cl-faq-answer-inner">
                                                <p>{f.a}</p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="cl-faq-more">
                            <div>
                                <h3>Une autre <span>question ?</span></h3>
                                <p>Notre équipe vous répond sous 24h ouvrées.</p>
                            </div>
                            <Link to="/contact" className="btn-secondary">
                                Nous contacter
                                <span><LuArrowRight strokeWidth={1.6} /></span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}