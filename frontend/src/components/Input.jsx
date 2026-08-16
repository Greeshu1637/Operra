import { forwardRef } from "react";

const Input = forwardRef(
  (
    {
      label,
      error,
      icon: Icon,
      helperText,
      className = "",
      containerClassName = "",
      ...props
    },
    ref
  ) => {
    return (
      <div className={containerClassName}>
        {label && (
          <label className="mb-2 block text-sm font-medium text-slate-700">
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          {Icon && (
            <Icon className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          )}
          <input
            ref={ref}
            className={`
              w-full rounded-xl border px-4 py-2.5 text-slate-800 outline-none transition
              ${Icon ? "pl-10" : ""}
              ${
                error
                  ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-4 focus:ring-red-100"
                  : "border-slate-200 bg-slate-50/50 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              }
              ${className}
            `}
            {...props}
          />
        </div>
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        {helperText && !error && (
          <p className="mt-1 text-sm text-slate-500">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
