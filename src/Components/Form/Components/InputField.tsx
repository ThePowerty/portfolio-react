import { Control, Controller, FieldValues, Path } from "react-hook-form";
import "./Components.css";
import React from "react";

interface Props<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  placeholder: string;
  type?: React.HTMLInputTypeAttribute;
  autoComplete?: string;
  errorMessage?: string;
}

export const InputField = <T extends FieldValues,>({
  name,
  control,
  label,
  type = "text",
  placeholder,
  autoComplete,
  errorMessage,
}: Props<T>) => {
  const errorId = `${String(name)}-error`;

  return (
    <div className="form-group">
      <label htmlFor={String(name)}>{label}</label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <input
            id={String(name)}
            type={type}
            placeholder={placeholder}
            autoComplete={autoComplete}
            aria-invalid={Boolean(errorMessage)}
            aria-describedby={errorMessage ? errorId : undefined}
            className={`form-control ${errorMessage ? "is-invalid" : ""}`}
            {...field}
          />
        )}
      />
      {errorMessage && <p className="text-danger" id={errorId} role="alert">{errorMessage}</p>}
    </div>
  );
};
