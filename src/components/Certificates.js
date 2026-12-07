import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import Apeda from '../images/apeda-logo.png';
import Spices from '../images/spices-board-logo.png';
import MSME from '../images/msme-logo.png';
import FSSAI from '../images/fssai.png';
import StartupKarnataka from '../images/startup-karnataka-logo.png';
import DPIIT from '../images/dpiit-startup-india-logo.png';
import StartupKarnatakaCert from '../images/startup-karnataka-certificate.jpg';
import DPIITCert from '../images/dpiit-certificate.jpg';
import SectionHeading from './ui/SectionHeading';
import Lightbox from './ui/Lightbox';
import { easeOut } from './ui/Reveal';

const certificates = [
    { src: Apeda, alt: 'Apeda Logo', name: 'APEDA', tilt: -3 },
    { src: Spices, alt: 'Spices Board India Logo', name: 'Spices Board', tilt: 2 },
    { src: MSME, alt: 'MSME Logo', name: 'MSME', tilt: -1.5 },
    { src: FSSAI, alt: 'FSSAI Logo', name: 'FSSAI', tilt: 3 },
    {
        src: DPIIT,
        alt: 'DPIIT Startup India Logo',
        name: 'DPIIT Startup India',
        tilt: -2,
        full: DPIITCert,
        fullAlt: 'DPIIT Certificate of Recognition, SkyHarbour Impex Private Limited',
    },
    {
        src: StartupKarnataka,
        alt: 'Startup Karnataka Logo',
        name: 'Startup Karnataka',
        tilt: 1.5,
        full: StartupKarnatakaCert,
        fullAlt: 'Startup Karnataka Registration Certificate, SkyHarbour Impex Private Limited',
    },
];

// Each certificate is a postage stamp that gets pressed onto the page.
const stamp = {
    hidden: { opacity: 0, scale: 1.25, rotate: 0 },
    show: (tilt) => ({
        opacity: 1,
        scale: 1,
        rotate: tilt,
        transition: { duration: 0.5, ease: easeOut },
    }),
};

function Certificates() {
    const [enlarged, setEnlarged] = useState(null);

    return (
        <section id="certificates" className="grain bg-paper-200 py-28 sm:py-36">
            <div className="container-page">
                <SectionHeading
                    eyebrow="Trust & Compliance"
                    title="Certificates"
                    description="Our commitment to excellence extends beyond the products we offer. We understand the importance of adhering to international standards and regulations to ensure that every shipment meets the highest quality and safety benchmarks. Our dedication to transparency and integrity is reflected in the certificates we hold."
                />

                <motion.ul
                    className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-24 sm:gap-x-6 md:grid-cols-3 lg:gap-x-10"
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.14 } } }}
                >
                    {certificates.map((cert) => {
                        const tile = (
                            <div className="perforated h-[180px] w-[144px] bg-paper-50 lg:h-[240px] lg:w-[192px]">
                                <div className="relative flex h-full w-full items-center justify-center border border-ink/10 bg-white p-3 sm:p-4">
                                    <img src={cert.src} alt={cert.alt} loading="lazy" className="max-h-full max-w-full object-contain" />
                                    {cert.full && (
                                        <ZoomIn
                                            size={16}
                                            aria-hidden="true"
                                            className="absolute bottom-2 right-2 text-ink/40 transition-colors group-hover:text-ink/80"
                                        />
                                    )}
                                </div>
                            </div>
                        );
                        return (
                            <li key={cert.name} className="flex justify-center">
                                <motion.div
                                    custom={cert.tilt}
                                    variants={stamp}
                                    className="drop-shadow-[0_6px_14px_rgba(28,26,22,0.14)]"
                                >
                                    {cert.full ? (
                                        <motion.button
                                            type="button"
                                            onClick={() => setEnlarged(cert)}
                                            aria-label={`View ${cert.name} certificate`}
                                            className="group block cursor-zoom-in"
                                            whileHover={{ scale: 1.04 }}
                                            whileTap={{ scale: 0.98 }}
                                            transition={{ duration: 0.2, ease: easeOut }}
                                        >
                                            {tile}
                                        </motion.button>
                                    ) : (
                                        tile
                                    )}
                                </motion.div>
                            </li>
                        );
                    })}
                </motion.ul>

                <Lightbox
                    open={Boolean(enlarged)}
                    onClose={() => setEnlarged(null)}
                    src={enlarged?.full}
                    alt={enlarged?.fullAlt}
                />
            </div>
        </section>
    );
}

export default Certificates;
