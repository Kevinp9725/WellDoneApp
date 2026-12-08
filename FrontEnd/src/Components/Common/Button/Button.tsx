// import './Button.css';

// interface ButtonProps {
//     label: string;
//     type?: 'button' | 'submit' | 'reset';
//     disabled?: boolean;
//     onClick?: () => void
// }

// function Button({
//     label,
//     type = 'button',
//     disabled = false,
//     onClick
// }: ButtonProps) {
//     return(
//         <button
//             className="wd-button"
//             type={type}
//             disabled={disabled}
//             onClick={onClick}
//             >
//                 {label}
//             </button>

//     );
// }

// export default Button;

interface ButtonProps {
    label: string;
    type?: 'button' | 'submit' | 'reset';
    variant?: 'primary' | 'secondary' | 'success' | 'danger';
    disabled?: boolean;
    onClick?: () => void;
}

function Button({
    label,
    type = 'button',
    variant = 'primary',
    disabled = false,
    onClick
}: ButtonProps) {

    return (
        <button
            className={`btn wd-btn-${variant} arimo-regular-bold`}
            type={type}
            disabled={disabled}
            onClick={onClick}
        >
            {label}
        </button>
    );
}

export default Button;