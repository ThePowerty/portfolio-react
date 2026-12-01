import { z } from "zod";
import "./ContactForm.css";
import { zodResolver } from "@hookform/resolvers/zod";
import { FieldErrors, SubmitHandler, useForm } from "react-hook-form";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { InputField } from "../Components/InputField";
import { TextAreaField } from "../Components";

const schema = z.object({
  name: z.string().min(1, "form.nameRequired"),
  email: z.string().min(1, "form.emailRequired").email("form.emailInvalid"),
  message: z.string().min(1, "form.messageRequired"),
});

type FormValues = z.infer<typeof schema>;

export const ContactForm = () => {
  const { t } = useTranslation();
  const {
    control,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", message: "" },
  });
  const [result, setResult] = useState<"unavailable" | "success" | "failure" | null>(null);

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setResult(null);
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setResult("unavailable");
      return;
    }

    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("message", data.message);
    formData.append("access_key", accessKey);
    formData.append("subject", "Nuevo contacto desde el portfolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const resultData = await response.json();

      if (!response.ok || !resultData.success) {
        throw new Error("Submission failed");
      }

      reset();
      setResult("success");
    } catch {
      setResult("failure");
    }
  };

  const onInvalid = (fieldErrors: FieldErrors<FormValues>) => {
    const firstError = Object.keys(fieldErrors)[0] as keyof FormValues | undefined;
    if (firstError) setFocus(firstError);
  };

  return (
    <div className="contact-form-wrap">
      <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate aria-busy={isSubmitting}>
        <InputField
          name="name"
          control={control}
          label={t("form.name")}
          placeholder={t("form.namePlaceholder")}
          autoComplete="name"
          errorMessage={errors.name?.message && t(errors.name.message)}
        />
        <InputField
          name="email"
          control={control}
          label={t("form.email")}
          type="email"
          placeholder={t("form.emailPlaceholder")}
          autoComplete="email"
          errorMessage={errors.email?.message && t(errors.email.message)}
        />
        <TextAreaField
          name="message"
          control={control}
          label={t("form.message")}
          placeholder={t("form.messagePlaceholder")}
          rows={6}
          errorMessage={errors.message?.message && t(errors.message.message)}
        />
        <button className="contact-submit button button-primary" type="submit" disabled={isSubmitting}>
          <span>{t(isSubmitting ? "form.sending" : "form.send")}</span>
          <span aria-hidden="true">{isSubmitting ? "·" : "↗"}</span>
        </button>
        <div className="form-status" aria-live="polite" aria-atomic="true">
          {result && (
            <p className={result === "success" ? "form-status-success" : "form-status-error"}>
              {t(`form.${result}`)}
            </p>
          )}
        </div>
      </form>
    </div>
  );
};
