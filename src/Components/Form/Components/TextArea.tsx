import React from "react";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import './Components.css'

interface Props<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  placeholder: string;
  rows?: number;
  errorMessage?: string;
}

export const TextAreaField = <T extends FieldValues,>({ name, control, label, placeholder, rows, errorMessage }: Props<T>) => {
  const errorId = `${String(name)}-error`;

  return (
    <div className="form-group">
      <label htmlFor={String(name)}>{label}</label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <textarea
            id={String(name)}
            className={`form-control ${errorMessage ? "is-invalid" : ""}`}
            placeholder={placeholder}
            rows={rows}
            aria-invalid={Boolean(errorMessage)}
            aria-describedby={errorMessage ? errorId : undefined}
            {...field}
          />
        )}
      />
      {errorMessage && <p className="text-danger" id={errorId} role="alert">{errorMessage}</p>}
    </div>
  );
};
