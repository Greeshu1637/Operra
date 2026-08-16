import { forwardRef } from "react";

const Textarea = forwardRef(
  ({ label, error, helperText, className = "", ...props }, ref) => {
    return (
      <div>
        {label && (
          <label className="mb-2 block text-sm font-medium text-slate-700">
            {label}
            {props.required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          className={`
            w-full rounded-xl border px-4 py-2.5 text-slate-800 outline-none transition resize-none
            ${
              error
                ? "border-red-300 bg-red-50 focus:border-red-400 focus:ring-4 focus:ring-red-100"
                : "border-slate-200 bg-slate-50/50 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            }
            ${className}
          `}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        {helperText && !error && (
          <p className="mt-1 text-sm text-slate-500">{helperText}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export default Textarea;
