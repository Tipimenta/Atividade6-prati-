import React from 'react';

function Button({ children, variant = 'solid', className = '', ...props }) {
      const buttonClassName = `button button--${variant} ${className}`;

    return (
        <button className={buttonClassName} {...props}>
            {children}
        </button>
    );
}

export default Button;