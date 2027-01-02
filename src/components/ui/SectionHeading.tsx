import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accent?: 'crimson' | 'silver' | 'gradient';
  description?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  accent = 'cyan',
  description,
  align = 'left',
}) => {
  const dotClass =
    accent === 'silver'
      ? 'bg-[#C8C8C8]'
      : accent === 'gradient'
        ? 'signature-accent-line'
        : 'bg-[#C8102E]';

  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div
        className={`mb-3 inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#C8C8C8] font-mono-tech ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className={`h-[2px] w-7 rounded-full ${dotClass}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-[#EEEEEE] sm:text-4xl lg:text-[2.7rem] lg:leading-[1.1]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-[15px] leading-relaxed text-[#A8A8A8] sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
};
