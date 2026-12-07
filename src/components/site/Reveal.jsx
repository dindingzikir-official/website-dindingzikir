import { motion } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];

export function Reveal({ children, delay = 0, y = 26, className = "", ...rest }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, delay, ease: EASE }}
            {...rest}
        >
            {children}
        </motion.div>
    );
}

export function MaskedLines({ lines, delay = 0, stagger = 0.11, className = "", lineClass = "" }) {
    return (
        <span className={`block ${className}`}>
            {lines.map((line, i) => (
                <span key={i} className="block overflow-hidden pb-[0.09em] -mb-[0.09em]">
                    <motion.span
                        className={`block will-change-transform ${lineClass}`}
                        initial={{ y: "112%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 1.15, delay: delay + i * stagger, ease: EASE }}
                    >
                        {line}
                    </motion.span>
                </span>
            ))}
        </span>
    );
}
