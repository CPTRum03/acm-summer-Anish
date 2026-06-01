import './Button.css';

export function Button({ children, isLoading, isDisabled, variant, onClick }) {
  

  const currentVariant = variant || "primary";
  let buttonClass = `btn btn-${currentVariant}`;

  if (isDisabled) {
    buttonClass += " btn-disabled";
  }
  if (isLoading) {
    buttonClass += " btn-loading";
  }


  return (
    <button
      className={buttonClass}
      disabled={isDisabled || isLoading} 
      onClick={onClick}
    >
      {isLoading && <span className="spinner" data-testid="spinner"></span>}
      
      {children}
    </button>
  );
}

export default Button;