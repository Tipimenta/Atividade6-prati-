import styles from './Button.module.css';

function Button({ children, variant = 'solid', className = '', ...props }) {
    const buttonClassName = `${styles.button} ${styles[variant]} ${className}`;

    return (
        <button className={buttonClassName} {...props}>
            {children}
        </button>
    );
}

export default Button;