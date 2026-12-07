import React, { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import { Reveal, RevealGroup, revealItem } from './ui/Reveal';
import ImageDuo from './ui/ImageDuo';
import Modal from './ui/Modal';
import { WHATSAPP_URL } from './NavbarMain';

import TurmericDried from '../images/salem-turmeric.jpg';
import TurmericPowder from '../images/lakadong-powder.jpg';
import Chilli1 from '../images/guntur-dried1.jpg';
import Chilli2 from '../images/guntur-dried2.jpg';
import Ginger from '../images/ginger.jpg';
import Ginger2 from '../images/ginger2.jpg';
import Cardamom1 from '../images/cardamom1.jpg';
import Cardamom2 from '../images/cardamom2.jpg';
import BlackPepper1 from '../images/black-pepper.jpg';
import BlackPepper2 from '../images/black-pepper2.jpg';
import Rice from '../images/rice.jpg';
import FoxNut from '../images/foxnut.jpg';
import Maize from '../images/maize.jpg';
import TurDal from '../images/turdal.jpg';
import Moringa1 from '../images/moringa1.jpeg';
import Moringa2 from '../images/moringa2.jpeg';
import Moringa3 from '../images/moringa3.jpeg';
import BioCup from '../images/biocup.jpg';
import BioCupSquare from '../images/biocup-square.jpg';
import Areca from '../images/areca.jpg';
import KraftPaper from '../images/kraftpaper.jpg';
import Coconut from '../images/coconut.jpg';
import Disposable from '../images/disposable.jpg';

const spiceItems = [
    {
        name: 'Turmeric',
        images: [TurmericDried, TurmericPowder],
        alt: 'Dried turmeric fingers',
        text: [
            'Our premium turmeric collection — from the picturesque landscapes of North-East India to the iconic Finger Turmeric from the vibrant South.',
            'Our turmeric is widely used in cooking and medicine, including home remedies and Ayurvedic preparations. It acts as an antioxidant, aids in reducing inflammation, supports joint health and helps with digestion.',
        ],
    },
    {
        name: 'Red Chillies',
        images: [Chilli1, Chilli2],
        alt: 'Dried red chillies',
        text: [
            'Journey through the diverse landscapes of India with our red chilli collection, so you can choose the spice level that suits your culinary adventures.',
            'Our red chillies range from a deep red color and mild flavor, perfect for a touch of spice without the heat, to a fiery and pungent spice profile. They are available whole and as powder.',
        ],
    },
    {
        name: 'Black Pepper',
        images: [BlackPepper1, BlackPepper2],
        alt: 'Black peppercorns',
        text: [
            "Dive into the bold world of pepper with our Black Pepper Collection. Known for its strong and pungent flavor, black pepper is a staple in kitchens worldwide.",
            "Our black pepper is a culinary delight, known for its bold flavor and aroma. Whether you're adding it to your favorite curry or brewing a cup of tea, our black pepper is a versatile ingredient that elevates your dishes.",
        ],
    },
    {
        name: 'Cardamom',
        images: [Cardamom1, Cardamom2],
        alt: 'Green cardamom pods',
        text: [
            'Our Cardamom Collection brings the exquisite fragrance and flavor of this spice right to your kitchen, from the bold and aromatic to the subtly sweet.',
            "Our cardamom is a culinary delight, known for its bold flavor and aroma. Whether you're adding it to your favorite curry or brewing a cup of tea, our cardamom is a versatile ingredient that elevates your dishes.",
        ],
    },
    {
        name: 'Ginger',
        images: [Ginger, Ginger2],
        alt: 'Fresh ginger',
        text: [
            "Our ginger collection is a celebration of the spice's versatility. From the iconic Cochin Ginger, known for its pungent aroma and flavor, to the milder, more delicate varieties, our ginger collection offers a range of options to suit your culinary needs.",
            "Our ginger is a zesty wonder, known for its distinctive aroma and bold taste. In addition to its culinary versatility, ginger is renowned for its potential health benefits. It's been used for centuries to ease digestive discomfort, reduce inflammation, and boost the immune system.",
        ],
    },
];

const agroItems = [
    { name: 'Rice', images: [Rice], alt: 'Bowl of rice grains' },
    { name: 'Maize', images: [Maize], alt: 'Corn and corn kernels on a wooden table' },
    { name: 'Toor Dal', images: [TurDal], alt: 'Toor dal in a white bowl' },
    { name: 'Foxnut', images: [FoxNut], alt: 'White bowl containing foxnuts' },
    { name: 'Moringa', images: [Moringa1, Moringa2, Moringa3], alt: 'Powdered moringa leaves in a bowl' },
];

const bioItems = [
    { name: 'Biodegradable cups', images: [BioCupSquare], alt: 'Biodegradable cup' },
    { name: 'Areca leaf plates', images: [Areca], alt: 'Areca leaf plates' },
    { name: 'Kraft paper products', images: [KraftPaper], alt: 'Kraft paper products' },
    { name: 'Coconut-based products', images: [Coconut], alt: 'Coconut-based products' },
    { name: 'Disposable cutlery', images: [Disposable], alt: 'Disposable cutlery' },
];

const categories = [
    {
        id: 'spices',
        label: 'Spices',
        thumb: TurmericDried,
        items: spiceItems,
        more: 'Here are five of our spices. We have others too.',
        intro: 'Welcome to our Spices section, where we unlock a world of flavor, color, and health benefits that only the finest spices can provide. Our treasury of spices includes offerings from the lush North-Eastern corners to the vibrant South of India.',
    },
    {
        id: 'agro',
        label: 'Agro Products',
        thumb: Maize,
        items: agroItems,
        more: 'Here are five of our agro products. We have others too.',
        intro: "At SkyHarbour, our commitment to quality transcends spices. Our Agro Products section presents a versatile range of nature's bounty — cereals and millets, vegetables, edible oils, and protein-packed pulses, alongside herbal treasures like Moringa leaves. Our Toor Dal proudly carries a GI tag.",
    },
    {
        id: 'bio',
        label: 'Biodegradable Products',
        thumb: BioCup,
        // These files have wide white side margins; a square frame trims only those.
        aspect: 'aspect-square',
        items: bioItems,
        more: 'Here are five of our biodegradable products. We have others too.',
        intro: "SkyHarbour's biodegradable cutlery collection is a response to an urgent global need — crafted from areca leaves, sugarcane bagasse, coconut, and kraft paper. It breaks down naturally, releasing no harmful toxins or microplastics. From spoons and forks to plates, salad bowls, coffee cups, and straws — our range enhances your dining experience while contributing to a greener, more sustainable world.",
    },
];

// Every panel is always in the DOM (toggled with `hidden`, not conditionally
// rendered) so the full catalog stays crawlable. `panel-in` replays its
// entrance each time a panel is un-hidden.
function panelClass(isActive) {
    return isActive ? 'panel-in' : 'hidden';
}

// Phones: three equal photo tiles. Larger screens: one compact row of buttons.
// The selected one fills in dark at every size.
function CategoryTabs({ active, onChange }) {
    return (
        <div role="tablist" aria-label="Product categories" className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-3">
            {categories.map((tab) => {
                const isActive = tab.id === active;
                return (
                    <button
                        key={tab.id}
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onChange(tab.id)}
                        className="btn-press group relative flex flex-col items-center gap-2 rounded-2xl px-1.5 pb-3 pt-2 text-center sm:flex-row sm:gap-3 sm:rounded-full sm:py-2 sm:pl-2 sm:pr-6 sm:text-left"
                    >
                        {isActive ? (
                            <motion.span
                                layoutId="category-fill"
                                className="absolute inset-0 rounded-2xl bg-ink sm:rounded-full"
                                transition={{ type: 'spring', duration: 0.45, bounce: 0.15 }}
                            />
                        ) : (
                            <span className="absolute inset-0 rounded-2xl ring-1 ring-ink/[0.15] transition-colors duration-200 sm:rounded-full [@media(hover:hover)]:group-hover:bg-paper-50" aria-hidden="true" />
                        )}
                        <span className="relative block aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-paper-200 sm:aspect-square sm:w-11 sm:rounded-full">
                            <img src={tab.thumb} alt="" loading="lazy" className="h-full w-full object-cover mix-blend-multiply" />
                        </span>
                        <span className={`relative block text-[0.8125rem] font-medium leading-tight transition-colors duration-200 sm:text-base ${isActive ? 'text-paper' : 'text-ink/75'}`}>
                            {tab.label}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}

// One product: its photo, framed at the photo's own shape, and name. Products with
// a description open it on click.
function ProductTile({ name, images, alt, text, onOpen, aspect = 'aspect-[3/2]', className = '' }) {
    const body = (
        <>
            <span className={`relative block overflow-hidden rounded-[6px] bg-paper-200 ${aspect}`}>
                <ImageDuo images={images} alt={alt} className="absolute inset-0" blend dots={false} />
            </span>
            <span className="mt-3 flex items-center justify-between gap-2 text-lg tracking-[-0.01em] text-ink">
                {name}
                {text && (
                    <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className="shrink-0 text-ink/40 transition-[color,transform] duration-200 [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:text-ink"
                    />
                )}
            </span>
        </>
    );

    return (
        <motion.li variants={revealItem} className={className}>
            {text ? (
                <button type="button" onClick={onOpen} aria-haspopup="dialog" className="btn-press group block w-full text-left">
                    {body}
                </button>
            ) : (
                <div className="group">{body}</div>
            )}
            {text && <p className="sr-only">{text.join(' ')}</p>}
        </motion.li>
    );
}

export default function Product() {
    const [mainTab, setMainTab] = useState('spices');
    const [selected, setSelected] = useState(null);
    // Kept separately so the dialog still has content while it animates out.
    const [shown, setShown] = useState(null);

    useEffect(() => {
        const handler = (e) => {
            const tab = e.detail?.tab;
            if (categories.some((c) => c.id === tab)) {
                setMainTab(tab);
            }
        };
        window.addEventListener('sh:select-product-tab', handler);
        return () => window.removeEventListener('sh:select-product-tab', handler);
    }, []);

    const open = (item) => {
        setShown(item);
        setSelected(item);
    };
    const close = useCallback(() => setSelected(null), []);

    return (
        <section id="productsection" className="py-28 sm:py-36">
            <div className="container-page">
                <SectionHeading
                    eyebrow="Our Catalog"
                    title={['Explore our', 'exquisite products']}
                    description="Explore our product showcase, where each flavor, color, and aroma narrates a tale of quality and authenticity. At SkyHarbour Impex, we're dedicated to presenting an extensive array of premium spices, agro products, and biodegradable goods."
                />

                <Reveal className="mt-14 sm:mt-16" y={24}>
                    <CategoryTabs active={mainTab} onChange={setMainTab} />
                </Reveal>

                {categories.map((category) => (
                    <div key={category.id} role="tabpanel" aria-label={category.label} className={`mt-8 sm:mt-10 ${panelClass(mainTab === category.id)}`}>
                        <h3 className="sr-only">{category.label}</h3>
                        <p className="mx-auto max-w-3xl text-base leading-relaxed text-ink-muted text-pretty sm:text-center">
                            {category.intro}
                        </p>

                        <RevealGroup as="ul" className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-5" stagger={0.07}>
                            {category.items.map((item, i) => (
                                <ProductTile
                                    key={item.name}
                                    {...item}
                                    aspect={category.aspect}
                                    onOpen={() => open(item)}
                                    // Five in a two-column grid: the last one takes its own row
                                    // (full width on phones, centred half width on tablets).
                                    className={i === category.items.length - 1 ? 'col-span-2 sm:w-[calc(50%-0.75rem)] sm:justify-self-center lg:col-span-1 lg:w-full' : ''}
                                />
                            ))}
                        </RevealGroup>

                        <div className="mt-10 flex flex-col items-start gap-x-6 gap-y-3 border-t border-ink/[0.15] pt-6 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-lg tracking-[-0.01em] text-ink">{category.more}</p>
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noreferrer"
                                className="group inline-flex items-center gap-2 text-[0.9375rem] font-medium text-ink underline decoration-ink/25 underline-offset-[6px] transition-[text-decoration-color] duration-200 hover:decoration-ink"
                            >
                                Ask us on WhatsApp
                                <ArrowRight size={16} aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            <Modal
                open={Boolean(selected)}
                onClose={close}
                title={shown?.name}
                images={shown?.images}
                imageAlt={shown?.alt}
            >
                {shown?.text?.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-[0.9375rem] leading-relaxed text-ink-muted text-pretty first:mt-0">
                        {paragraph}
                    </p>
                ))}
            </Modal>
        </section>
    );
}
