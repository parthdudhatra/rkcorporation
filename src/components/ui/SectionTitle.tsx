interface SectionTitleProps {
    title: string;
    subtitle?: string;
    align?: 'left' | 'center' | 'right';
    className?: string;
}

const SectionTitle = ({ title, subtitle, align = 'left', className = '' }: SectionTitleProps) => {
    const alignMap = {
        left: 'text-left',
        center: 'text-center',
        right: 'text-right',
    };

    return (
        <div className={`mb-10 ${alignMap[align]} ${className}`}>
            {subtitle && (
                <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">
                    {subtitle}
                </span>
            )}
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark mb-4">
                {title}
            </h2>
            <div className={`h-1 w-20 bg-primary rounded ${align === 'center' ? 'mx-auto' : align === 'right' ? 'ml-auto' : ''}`} />
        </div>
    );
};

export default SectionTitle;
