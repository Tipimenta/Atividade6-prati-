import React from 'react';

function Button({ children, variant = 'solid', className = '', ...props }) {
    const baseClasses = "inline-block px-5 py-2.5 rounded border-2 font-semibold text-sm text-center transition-all duration-150 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/50 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none";

    const variants = {
        solid: 'bg-primary text-primary-text border-primary hover:bg-primary-hover hover:border-primary-hover',
        outline: 'bg-transparent text-primary border-primary hover:bg-primary hover:text-primary-text',
        ghost: 'bg-transparent text-primary border-transparent hover:bg-background',
    };

    return (
        <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>
    );
}

export default Button;