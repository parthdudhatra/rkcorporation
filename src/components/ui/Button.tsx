import type { ElementType, ComponentPropsWithoutRef } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

type ButtonProps<T extends ElementType = 'button'> = {
    as?: T;
    variant?: ButtonVariant;
    className?: string;
} & ComponentPropsWithoutRef<T>;

const Button = <T extends ElementType = 'button'>({
    as,
    variant = 'primary',
    className = '',
    children,
    ...props
}: ButtonProps<T>) => {
    const Component = as || 'button';

    const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors rounded px-6 py-2.5';

    const variants: Record<ButtonVariant, string> = {
        primary: 'bg-primary text-white hover:bg-[#43a19c]',
        secondary: 'bg-dark text-white hover:bg-gray-800',
        outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
        ghost: 'bg-transparent text-dark hover:text-primary',
    };

    const classes = `${baseStyles} ${variants[variant]} ${className}`;

    return (
        <Component className={classes} {...props}>
            {children}
        </Component>
    );
};

export default Button;
