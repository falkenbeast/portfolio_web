import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accent?: 'cyan' | 'magenta' | 'gradient';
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
    accent === 'magenta'
      ? 'bg-[#FF2B72]'
      : accent === 'gradient'
        ? 'signature-accent-line'
        : 'bg-[#00D9FF]';

  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div
        className={`mb-3 inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#A8B2CF] font-mono-tech ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className={`h-1.5 w-6 rounded-full ${dotClass}`} aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-[#F5F7FF] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-[15px] leading-relaxed text-[#A8B2CF] sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
};
