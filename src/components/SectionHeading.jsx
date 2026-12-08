import { motion } from 'framer-motion';

export default function SectionHeading({ index, eyebrow, title, italicAccent, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mb-12 max-w-3xl"
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="font-mono-tech inline-flex items-center rounded-full border border-[#7137A8]/30 bg-[#7137A8]/10 px-3 py-1 text-xs font-medium tracking-wider text-[#7137A8] dark:border-[#F5DF91]/30 dark:bg-[#21102F] dark:text-[#F5DF91]">
          {index} // {eyebrow}
        </span>
        <span className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-[#7137A8]/50 to-transparent dark:from-[#F5DF91]/45" />
      </div>

      <h2 className="text-3xl font-bold tracking-tight text-[#21102F] dark:text-[#FAF7FC] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}{' '}
        {italicAccent ? (
          <span className="font-serif-luxury font-semibold italic text-[#7137A8] dark:text-[#F5DF91]">
            {italicAccent}
          </span>
        ) : null}
      </h2>

      {subtitle ? (
        <p className="mt-4 text-base leading-relaxed text-[#4E3B63] dark:text-[#D7C7E8] sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
