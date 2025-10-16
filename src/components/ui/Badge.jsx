 function Badge({ 
  children, 
  variant = 'default', 
  className = '' 
}) {
  const variants = {
    default: 'bg-secondary-100 text-secondary-800',
    completed: 'bg-success-100 text-success-800 border border-success-200',
    incomplete: 'bg-warning-100 text-warning-800 border border-warning-200',
    missing: 'bg-danger-100 text-danger-800 border border-danger-200',
    primary: 'bg-primary-100 text-primary-800 border border-primary-200'
  };

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}

export default Badge
