import {attachmentMessage,quoteText} from "../lib/quoteSpanish";
import {contactAttributes} from "../lib/contactTracking";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, SyntheticEvent } from "react";
import {
  ArrowRight,
  Mail,
  MessageCircle,
  MapPin,
  Paperclip,
  X,
} from "lucide-react";
import {useBuyerLanguageLink} from "../lib/useBuyerLanguageLink";
import { resolveInquiry } from "../lib/inquiryContext";
import type { InquiryContext, InquiryReference } from "../lib/inquiryContext";
import {
  attachmentAccept,
  attachmentFormatsLabel,
  attachmentPolicy,
  attachmentTotalLimitLabel,
  emptyInquiryFields,
  formatFileSize,
  inquiryLimits,
  inquiryPartTypes,
  machiningProcesses,
  parseContact,
  toggleInquiryProcess,
  validateAttachments,
  validateInquiry,
} from "../lib/inquiryForm";
import type {
  ContactMethod,
  InquiryErrors,
  InquiryFields,
  InquiryProcess,
} from "../lib/inquiryForm";
import { submitInquiry, inquiryConfiguration } from "../lib/inquirySubmission";
import type { InquiryConfiguration } from "../lib/inquirySubmission";
import InquiryCaptcha from "./InquiryCaptcha";
import { trackEvent } from "../lib/siteAnalytics";
import type { InquiryAdapter, InquiryResult } from "../lib/inquirySubmission";

type SubmissionState = "idle" | "submitting" | InquiryResult["status"];
type Props = { references: InquiryReference[]; adapter?: InquiryAdapter; locale?: "en"|"es" };

const galleryMaterials:Record<string,readonly [string,string]> = {
  'Aluminum-CNC-Parts':['Aluminum','Aluminio'],
  'Stainless-Steel-CNC-Parts':['Stainless steel','Acero inoxidable'],
  'Copper-Brass-CNC-Parts':['Copper or brass','Cobre o latón'],
  'Plastic-Machined-Parts':['Engineering plastics','Plásticos técnicos'],
  'Titanium':['Titanium','Titanio'],
  'Inconel':['Inconel','Inconel'],
  'Carbon-steel':['Carbon steel','Acero al carbono'],
};

export default function QuoteForm({ references, adapter, locale="en" }: Props) {
  const es=locale==="es";
  const t=(message:string)=>quoteText(locale,message);
  const [context, setContext] = useState<InquiryContext>({
    part: "",
    source: "",
  });
  const [materialFilter,setMaterialFilter]=useState("");
  const [fields, setFields] = useState<InquiryFields>(emptyInquiryFields);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [fileErrors, setFileErrors] = useState<string[]>([]);
  const [state, setState] = useState<SubmissionState>("idle");
  const [ready, setReady] = useState(false);
  const [receipt, setReceipt] = useState("");
  const [configuration, setConfiguration] = useState<InquiryConfiguration>();
  const [captcha, setCaptcha] = useState("");
  const [captchaAttempt, setCaptchaAttempt] = useState(0);
  const [failureCode, setFailureCode] = useState("");
  const requestKey = useRef("");
  const sending = useRef(false);
  const nameInput = useRef<HTMLInputElement>(null);
  const contactInput = useRef<HTMLInputElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const fileButton = useRef<HTMLButtonElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const options = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const entry = resolveInquiry(window.location.search, references);
    const query = new URLSearchParams(window.location.search);
    const material = query.get("material")||"";
    setMaterialFilter(entry.reference?.kind==="product" && Object.hasOwn(galleryMaterials,material)?material:"");
    const type = inquiryPartTypes.find(item => item.value === query.get("partType"));
    const chosen = machiningProcesses.filter(item => query.getAll("process").includes(item.value));
    const processes = chosen.some(item => item.value === "not-sure")
      ? ["not-sure" as const] : chosen.map(item => item.value);
    setContext(entry);
    setFields((current) => ({
      ...current,
      product: entry.reference?.kind === "product" ? entry.reference.id : "",
      partType: query.has("partType") ? type?.value || "" : entry.reference?.partType || "",
      processes: query.has("process") ? processes : [...(entry.reference?.processes || [])],
    }));
    setReady(true);
    if (!adapter) void inquiryConfiguration().then(setConfiguration);
  }, [references]);

  useEffect(() => {
    if (state === "sent" || state === "failed" || state === "unavailable")
      result.current?.focus({ preventScroll: true });
  }, [state]);

  function update<K extends keyof InquiryFields>(
    key: K,
    value: InquiryFields[K],
  ) {
    requestKey.current = "";
    const next = { ...fields, [key]: value };
    setFields(next);
    setErrors((current) => ({
      ...current,
      [key]: current[key] ? validateInquiry(next)[key] : undefined,
    }));
    if (state !== "idle") setState("idle");
  }

  function chooseProduct(id: string) {
    const product = references.find(item => item.kind === "product" && item.id === id);
    requestKey.current = "";
    setFields(current => ({...current, product:id, partType:product?.partType || "",
      processes:[...(product?.processes || [])]}));
    setMaterialFilter("");
    setContext(current => ({source:current.source, part:product?.title || "", reference:product}));
    setErrors(current => ({...current,product:undefined,partType:undefined,processes:undefined}));
    if (state !== "idle") setState("idle");
  }

  function chooseMethod(method: ContactMethod) {
    requestKey.current = "";
    setFields((current) => ({ ...current, method }));
    setErrors((current) => ({
      ...current,
      phone: undefined,
      email: undefined,
      method: undefined,
    }));
    if (state !== "idle") setState("idle");
  }

  function chooseProcess(value: InquiryProcess) {
    requestKey.current = "";
    setFields((current) => ({
      ...current,
      processes: toggleInquiryProcess(current.processes, value),
    }));
    setErrors((current) => ({ ...current, processes: undefined }));
    if (state !== "idle") setState("idle");
  }

  function chooseFiles(event: ChangeEvent<HTMLInputElement>) {
    requestKey.current = "";
    const incoming = Array.from(event.currentTarget.files || []);
    event.currentTarget.value = "";
    if (!incoming.length) return;
    const combined = [...files, ...incoming];
    const nextErrors = validateAttachments(combined);
    setFileErrors(nextErrors);
    if (!nextErrors.length) {
      setFiles(combined);
      trackEvent('attachment_select', { position: 'quote-form', product: fields.product });
    }
    if (state !== "idle") setState("idle");
  }

  function removeFile(index: number) {
    requestKey.current = "";
    setFiles((current) => current.filter((_, position) => position !== index));
    setFileErrors([]);
    if (state !== "idle") setState("idle");
  }

  async function send(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      !ready ||
      sending.current ||
      state === "sent" ||
      (!adapter && !configuration)
    )
      return;
    const nextErrors = validateInquiry(fields);
    const nextFileErrors = validateAttachments(files);
    setErrors(nextErrors);
    setFileErrors(nextFileErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      trackEvent("form_error", {
        position: "quote-form",
        errorCode: "validation",
      });
      const first = (
        [
          "name",
          "country",
          fields.method,
          "message",
          "product",
          "partType",
          "processes",
          "company",
        ] as const
      ).find((key) => nextErrors[key]);
      if (options.current && (first === "company" || first === "product" || first === "partType" || first === "processes")) {
        options.current.open = true;
      }
      if (first === "phone" || first === "email") contactInput.current?.focus();
      else if (first === "processes")
        event.currentTarget
          .querySelector<HTMLInputElement>('[name="processes"]')
          ?.focus();
      else if (first)
        (event.currentTarget.elements.namedItem(first) as HTMLElement)?.focus();
      return;
    }
    if (nextFileErrors.length) {
      trackEvent("form_error", {
        position: "quote-form",
        errorCode: "attachment",
      });
      fileButton.current?.focus();
      return;
    }
    const contact = parseContact(fields.method, fields[fields.method]);
    if (!contact) return;
    if (!adapter && configuration?.captchaSiteKey && !captcha) {
      setState("failed");
      setFailureCode("captcha");
      trackEvent("form_error", {
        position: "quote-form",
        errorCode: "captcha",
      });
      return;
    }
    const form = event.currentTarget;
    sending.current = true;
    trackEvent('form_submit', { position: 'quote-form', product: fields.product });
    setState("submitting");
    requestKey.current ||= crypto.randomUUID();
    const selected = references.find(
      (item) => item.kind === "product" && item.id === fields.product,
    );
    const outcome = await submitInquiry(
      {
        name: fields.name.trim(),
        company: fields.company.trim(),
        product: fields.product,
        interest: selected?.title || context.part,
        destinationCountry: fields.country.trim().replace(/\s+/g, " "),
        contact,
        partType: fields.partType,
        processes: [...fields.processes],
        message: fields.message.trim(),
        attachments: files,
        context,
        requestKey: requestKey.current,
        turnstile: captcha,
        website:
          (form.elements.namedItem("website") as HTMLInputElement)?.value || "",
      },
      adapter,
    );
    if (outcome.status !== "sent") {
      const code =
        outcome.status === "failed" ? outcome.code || "server" : "unavailable";
      setFailureCode(code);
      trackEvent("form_error", {
        position: "quote-form",
        errorCode: [
          "network",
          "captcha",
          "rate_limit",
          "attachment",
          "validation",
        ].includes(code)
          ? code
          : "server",
      });
      setCaptchaAttempt((value) => value + 1);
    }
    setReceipt(outcome.status === "sent" ? outcome.reference || "" : "");
    setState(outcome.status);
    sending.current = false;
  }

  function startAgain() {
    requestKey.current = "";
    setCaptchaAttempt((value) => value + 1);
    setFields({
      ...emptyInquiryFields(context.reference),
      product:
        context.reference?.kind === "product" ? context.reference.id : "",
    });
    setFiles([]);
    setErrors({});
    setFileErrors([]);
    setReceipt("");
    setState("idle");
    requestAnimationFrame(() => nameInput.current?.focus());
  }

  const alternate = new URLSearchParams();
  if (materialFilter) alternate.set("material",materialFilter);
  if (context.source) alternate.set("source", context.source);
  if (context.reference) alternate.set(context.reference.kind,context.reference.id);
  else if (context.part) alternate.set("part",context.part);
  if (fields.partType || context.reference?.partType) alternate.set("partType",fields.partType);
  if (fields.processes.length) fields.processes.forEach(value=>alternate.append("process",value));
  else if (context.reference?.processes?.length) alternate.set("process","");
  useBuyerLanguageLink(alternate.toString(),ready);
  const typeLabel = inquiryPartTypes.find(item=>item.value===fields.partType)?.label;
  const selection = [
    ...(typeLabel ? [t(typeLabel)] : []),
    ...machiningProcesses.filter(item=>fields.processes.includes(item.value)).map(item=>t(item.label))
  ].join(" · ");
  const originPage = !context.reference && context.part && context.source;
  const sample = context.reference?.id === "starting-with-a-sample";
  const busy = state === "submitting";
  const totalBytes = files.reduce((total, file) => total + file.size, 0);
  return (
    <div className="inquiry-layout inquiry-workspace">
      <header className="inquiry-context" data-core-section={t("Send an inquiry")}>
        <h1>{t("Tell us about your part")}</h1>
        <p className="inquiry-reply">
          {t("You’ll hear from our team within 12 hours.")}
        </p>
        {!adapter && configuration && !configuration.connected && (
          <p className="inquiry-availability">
            <strong>{t("Online submission is currently unavailable.")}</strong>{" "}{t("Please use")}{" "}<a href="mailto:roger@lzz-cnc.com" {...contactAttributes("quote-availability-email","email_click","mailto:roger@lzz-cnc.com","Email","quote-contact","Contact LZZ")}>{t("email")}</a>{" "}{t("or")}{" "}
            <a
              href="https://wa.me/8613858102479" {...contactAttributes("quote-availability-whatsapp","whatsapp_click","https://wa.me/8613858102479","WhatsApp","quote-contact","Contact LZZ")}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>{" "}
            {t("if you need to send an inquiry now. Your entries remain on this page until you submit.")}
          </p>
        )}
      </header>

      <div
        className="inquiry-panel"
        data-core-section={t("Contact and optional part information")}
      >
        <h2 id="inquiry-heading" className="sr-only">
          {t("Your inquiry")}
        </h2>
        <form
          className="inquiry-form"
          aria-labelledby="inquiry-heading"
          aria-busy={busy}
          onSubmit={send}
          noValidate
        >
          <fieldset disabled={!ready || busy || state === "sent"}>
            <legend className="sr-only">
              {t("Contact details, part requirements and files")}
            </legend>
            {originPage && (
              <p className="inquiry-page-origin">
                {t("Source page")} <a href={context.source}>{context.part}</a>
              </p>
            )}
            {((context.part && !originPage) || selection) && (
              <div className="inquiry-reference" aria-label={t("Inquiry context")}>
                <div>
                  {context.part && !originPage && <strong>{context.part}</strong>}
                  {selection && <p>{selection}</p>}
                  {materialFilter && <p>{es ? "Filtro de material" : "Material filter"} · {galleryMaterials[materialFilter][es ? 1 : 0]}</p>}
                </div>
                <button type="button" onClick={()=>{
                  if (!options.current) return;
                  options.current.open = true;
                  options.current.querySelector("select")?.focus();
                }}>{t("Edit")}</button>
              </div>
            )}
            <div className="inquiry-field inquiry-attachments">
              <label htmlFor="inquiry-choose-files">
                {sample ? t("Photos of your sample") : t("Drawings or files")}{" "}
                <span className="inquiry-optional">{t("(optional)")}</span>
              </label>
              <div className="inquiry-file-picker">
                <Paperclip size={21} aria-hidden="true" />
                <button
                  ref={fileButton}
                  id="inquiry-choose-files"
                  className="inquiry-file-button"
                  type="button"
                  onClick={() => fileInput.current?.click()}
                  aria-describedby={
                    "inquiry-files-status inquiry-files-help inquiry-files-privacy" +
                    (sample ? " inquiry-sample-help" : "") +
                    (fileErrors.length ? " inquiry-file-errors" : "")
                  }
                  aria-invalid={fileErrors.length > 0}
                >
                  {t("Choose files")}
                </button>
                <span
                  id="inquiry-files-status"
                  className="inquiry-file-status" data-empty={!files.length||undefined}
                  role="status"
                >
                  {files.length
                    ? `${files.length} ${files.length === 1 ? (es?"archivo adjunto":"file selected") : (es?"archivos adjuntos":"files selected")}`
                    : t("No files selected")}
                </span>
                <input
                  ref={fileInput}
                  id="inquiry-files"
                  name="attachments"
                  type="file"
                  hidden
                  multiple
                  accept={attachmentAccept}
                  onChange={chooseFiles}
                  aria-label={sample ? t("Photos of your sample") : t("Drawings or files")}
                />
              </div>
              {sample && <p className="inquiry-field-help" id="inquiry-sample-help">
                {t("Include a ruler in the photos and show how the part fits. We’ll let you know if we need the physical sample.")}
              </p>}
              <div className="inquiry-file-notes">
                <span id="inquiry-files-help">
                  {es ? 'Hasta '+attachmentPolicy.maxFiles+' archivos, '+attachmentTotalLimitLabel+' en total' : 'Up to '+attachmentPolicy.maxFiles+' files, '+attachmentTotalLimitLabel+' total'}
                </span>
                <a href={es ? "/es/privacidad/#selected-files" : "/privacy/#selected-files"} target="_blank" rel="noopener">{t("File privacy")}</a>
              </div>
              <p className="inquiry-nda">{es
                ? "¿Necesitas un acuerdo de confidencialidad? Puedes pedirlo sin adjuntar el plano. Indica el material, las medidas aproximadas y la cantidad."
                : "Need an NDA first? You can request one without attaching a drawing. Include the material, approximate size and quantity."}</p>
              <details className="inquiry-file-help">
                <summary>{t("File formats and larger files")}</summary>
                <p>{es?attachmentFormatsLabel.replace(" or "," o "):attachmentFormatsLabel}.</p>
                <p>{t("For larger files, tell us the file size in your message. We’ll arrange a transfer with you.")}</p>
                <p id="inquiry-files-privacy">{t("Files are sent only when you submit. Only signed-in administrators can download them.")}</p>
              </details>
              {files.length > 0 && (
                <>
                  <ul className="inquiry-file-list" aria-label={t("Selected files")}>
                    {files.map((file, index) => (
                      <li key={file.name + file.size + index}>
                        <span>
                          <strong>{file.name}</strong>
                          <span>{formatFileSize(file.size)}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          aria-label={t("Remove ") + file.name}
                        >
                          <X size={18} aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <p className="inquiry-file-total" aria-live="polite">
                    {es? `${files.length} de ${attachmentPolicy.maxFiles} archivos · ${formatFileSize(totalBytes)} de ${attachmentTotalLimitLabel}` : `${files.length} of ${attachmentPolicy.maxFiles} files · ${formatFileSize(totalBytes)} of ${attachmentTotalLimitLabel} selected`}
                  </p>
                </>
              )}
              {fileErrors.length > 0 && (
                <div
                  className="inquiry-field-error"
                  id="inquiry-file-errors"
                  role="alert"
                >
                  <p>
                    {t("Those files were not added. Your earlier selection is unchanged.")}
                  </p>
                  <ul>
                    {fileErrors.map((message, index) => (
                      <li key={index}>{attachmentMessage(locale,message)}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="inquiry-person-row">
              <div className="inquiry-field">
                <label htmlFor="inquiry-name">
                  {t("Your name")}{" "}<span className="inquiry-required" aria-hidden="true">*</span><span className="sr-only">{t("(required)")}</span>
                </label>
                <input
                  ref={nameInput}
                  id="inquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={inquiryLimits.name}
                  value={fields.name}
                  onChange={(event) => update("name", event.target.value)}
                  onBlur={() =>
                    setErrors((current) => ({
                      ...current,
                      name: validateInquiry(fields).name,
                    }))
                  }
                  aria-invalid={!!errors.name}
                  aria-describedby={
                    errors.name ? "inquiry-name-error" : undefined
                  }
                />
                {errors.name && (
                  <p
                    id="inquiry-name-error"
                    className="inquiry-field-error"
                    role="alert"
                  >
                    {t(errors.name!)}
                  </p>
                )}
              </div>
              <div className="inquiry-field">
                <label htmlFor="inquiry-country">
                  {t("Destination country")}{" "}
                  <span className="inquiry-required" aria-hidden="true">*</span><span className="sr-only">{t("(required)")}</span>
                </label>
                <input
                  id="inquiry-country"
                  name="country"
                  type="text"
                  autoComplete="off"
                  required
                  maxLength={inquiryLimits.country}
                  value={fields.country}
                  onChange={(event) => update("country", event.target.value)}
                  onBlur={() =>
                    setErrors((current) => ({
                      ...current,
                      country: validateInquiry(fields).country,
                    }))
                  }
                  aria-invalid={!!errors.country}
                  aria-describedby={
                    errors.country ? "inquiry-country-error" : undefined
                  }
                />
                {errors.country && (
                  <p
                    id="inquiry-country-error"
                    className="inquiry-field-error"
                    role="alert"
                  >
                    {t(errors.country!)}
                  </p>
                )}
              </div>
            </div>
            <fieldset className="inquiry-contact-method">
              <legend>{t("How should we reply?")}</legend>
              <div className="inquiry-method-options">
                <label
                  className={fields.method === "phone" ? "is-selected" : ""}
                >
                  <input
                    className="sr-only"
                    type="radio"
                    name="method"
                    value="phone"
                    checked={fields.method === "phone"}
                    onChange={() => chooseMethod("phone")}
                  />
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>{t("WhatsApp / Phone")}</span>
                </label>
                <label
                  className={fields.method === "email" ? "is-selected" : ""}
                >
                  <input
                    className="sr-only"
                    type="radio"
                    name="method"
                    value="email"
                    checked={fields.method === "email"}
                    onChange={() => chooseMethod("email")}
                  />
                  <Mail size={18} aria-hidden="true" />
                  <span>{t("Email")}</span>
                </label>
              </div>
              <div className="inquiry-field inquiry-contact-value">
                <label htmlFor="inquiry-contact">
                  {fields.method === "phone"
                    ? t("WhatsApp / Phone number")
                    : t("Email address")}{" "}
                  <span className="inquiry-required" aria-hidden="true">*</span><span className="sr-only">{t("(required)")}</span>
                </label>
                <input
                  ref={contactInput}
                  id="inquiry-contact"
                  name={fields.method}
                  type={fields.method === "phone" ? "tel" : "email"}
                  inputMode={fields.method === "phone" ? "tel" : "email"}
                  autoComplete={fields.method === "phone" ? "tel" : "email"}
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  maxLength={inquiryLimits.contact}
                  value={fields[fields.method]}
                  onChange={(event) =>
                    update(fields.method, event.target.value)
                  }
                  onBlur={() =>
                    setErrors((current) => ({
                      ...current,
                      [fields.method]: validateInquiry(fields)[fields.method],
                    }))
                  }
                  placeholder={
                    fields.method === "phone"
                      ? "+44 7700 900123"
                      : "you@company.com"
                  }
                  aria-invalid={!!errors[fields.method]}
                  aria-describedby={[
                    fields.method === "phone" && "inquiry-contact-help",
                    errors[fields.method] && "inquiry-contact-error",
                  ].filter(Boolean).join(" ") || undefined}
                />
                {fields.method === "phone" && (
                  <p id="inquiry-contact-help" className="inquiry-field-help">
                    {t("Include your country code.")}
                  </p>
                )}
                {errors[fields.method] && (
                  <p
                    id="inquiry-contact-error"
                    className="inquiry-field-error"
                    role="alert"
                  >
                    {t(errors[fields.method]!)}
                  </p>
                )}
              </div>
            </fieldset>
            <div className="inquiry-field">
              <label htmlFor="inquiry-message">
                {t("Message")}{" "}<span className="inquiry-optional">{t("(optional)")}</span>
              </label>
              <p id="inquiry-message-help" className="inquiry-field-help">
                {t("Include quantity, material, finish and any dimensions or inspection records that matter.")}
              </p>
              <textarea
                id="inquiry-message"
                name="message"
                rows={4}
                maxLength={inquiryLimits.message}
                value={fields.message}
                onChange={(event) => update("message", event.target.value)}
                aria-invalid={!!errors.message}
                aria-describedby={
                  errors.message ? "inquiry-message-help inquiry-message-error" : "inquiry-message-help"
                }
              />
              {errors.message && (
                <p
                  id="inquiry-message-error"
                  className="inquiry-field-error"
                  role="alert"
                >
                  {t(errors.message!)}
                </p>
              )}
            </div>
            <details ref={options} className="inquiry-options">
              <summary>{t("Part, process and company")} <span>{t("(optional)")}</span></summary>
            <fieldset className="inquiry-part-fields">
              <legend className="sr-only">{t("About your part")}</legend>
              <div className="inquiry-field">
                <label htmlFor="inquiry-product">{t("Product or part example")}</label>
                <div className="inquiry-choice">
                <select
                  id="inquiry-product"
                  name="product"
                  value={fields.product}
                  onChange={(event) => chooseProduct(event.target.value)}
                >
                  <option value="">{t("Not sure / a different custom part")}</option>
                  {references
                    .filter((item) => item.kind === "product")
                    .map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.title}
                      </option>
                    ))}
                </select>
                <span aria-hidden="true">{fields.product ? context.part : t("Not sure / a different custom part")}</span>
                </div>
              </div>
              <div className="inquiry-field">
                <label htmlFor="inquiry-part-type">{t("Part type")}</label>
                <div className="inquiry-choice">
                <select
                  id="inquiry-part-type"
                  name="partType"
                  value={fields.partType}
                  onChange={(event) =>
                    update(
                      "partType",
                      event.target.value as InquiryFields["partType"],
                    )
                  }
                  aria-invalid={!!errors.partType}
                  aria-describedby={
                    errors.partType ? "inquiry-part-type-error" : undefined
                  }
                >
                  <option value="">{t("Select a part type")}</option>
                  {inquiryPartTypes.map((option) => (
                    <option key={option.value} value={option.value}>
                      {t(option.label)}
                    </option>
                  ))}
                </select>
                <span aria-hidden="true">{typeLabel ? t(typeLabel) : t("Select a part type")}</span>
                </div>
                {errors.partType && (
                  <p
                    id="inquiry-part-type-error"
                    className="inquiry-field-error"
                    role="alert"
                  >
                    {t(errors.partType!)}
                  </p>
                )}
              </div>
              <fieldset className="inquiry-process-field">
                <legend>{t("Machining process")}</legend>
                <p className="inquiry-field-help" id="inquiry-process-help">
                  {t("Choose all that apply. You can also select “Not sure yet”.")}
                </p>
                <div
                  className="inquiry-process-options"
                  aria-describedby="inquiry-process-help"
                >
                  {machiningProcesses.map((process) => (
                    <label
                      key={process.value}
                      className={
                        fields.processes.includes(process.value)
                          ? "is-selected"
                          : ""
                      }
                    >
                      <input
                        type="checkbox"
                        name="processes"
                        value={process.value}
                        checked={fields.processes.includes(process.value)}
                        onChange={() => chooseProcess(process.value)}
                      />
                      <span>{t(process.label)}</span>
                    </label>
                  ))}
                </div>
                {errors.processes && (
                  <p className="inquiry-field-error" role="alert">
                    {t(errors.processes!)}
                  </p>
                )}
              </fieldset>
            <div className="inquiry-field">
              <label htmlFor="inquiry-company">
                {t("Company")}{" "}<span className="inquiry-optional">{t("(optional)")}</span>
              </label>
              <input
                id="inquiry-company"
                type="text"
                name="company"
                autoComplete="organization"
                maxLength={inquiryLimits.company}
                value={fields.company}
                onChange={(event) => update("company", event.target.value)}
                aria-invalid={!!errors.company}
              />
              {errors.company && (
                <p className="inquiry-field-error" role="alert">
                  {t(errors.company!)}
                </p>
              )}
            </div>
            </fieldset>
              {!originPage && context.source && context.source!=="/" && context.source!=="/es/" && (
                <a className="inquiry-source" href={context.source}>{t("View source page")} <ArrowRight size={16} aria-hidden="true"/></a>
              )}
            </details>
            <div className="inquiry-form-actions">
              {configuration?.captchaSiteKey && state !== "sent" && (
                <InquiryCaptcha
                  siteKey={configuration.captchaSiteKey}
                  attempt={captchaAttempt}
                  onToken={setCaptcha}
                  locale={locale}
                />
              )}
              <button
                className="inquiry-primary"
                type="submit"
                disabled={
                  !ready ||
                  busy ||
                  state === "sent" ||
                  (!adapter && !configuration)
                }
              >
                {busy ? (
                  <>
                    <span className="site-state-spinner" aria-hidden="true" />
                    {t("Sending inquiry…")}
                  </>
                ) : (
                  <>
                    {t("Send inquiry")}{" "}<ArrowRight size={18} aria-hidden="true" />
                  </>
                )}
              </button>
              <p className="inquiry-send-note">
                {t("Submitting sends your details and selected files to LZZ for follow-up.")}{" "}
                <a href={es?"/es/privacidad/#your-inquiry":"/privacy/#your-inquiry"}>{t("Privacy and file handling")}</a>
              </p>
            </div>
          </fieldset>
          <div className="inquiry-honeypot" aria-hidden="true">
            <label htmlFor="inquiry-website">{t("Website")}</label>
            <input
              id="inquiry-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          {!ready && (
            <p className="inquiry-field-help" role="status">
              {t("Loading the form…")}
            </p>
          )}
          <div
            className={
              "inquiry-result" +
              (state === "idle" || busy ? " inquiry-result-empty" : "")
            }
            ref={result}
            tabIndex={-1}
            role={
              state === "failed" || state === "unavailable" ? "alert" : "status"
            }
            aria-live="polite"
          >
            {busy && (
              <p>
                {t("Your inquiry is being submitted. Please keep this page open.")}
              </p>
            )}
            {state === "unavailable" && (
              <>
                <h3>{t("Online submission is currently unavailable")}</h3>
                <p>
                  {t("We could not submit your inquiry. Your details and selected files are still here.")}
                </p>
                <p>
                  {t("Please")}{" "}<a href="mailto:roger@lzz-cnc.com" {...contactAttributes("quote-receipt-email","email_click","mailto:roger@lzz-cnc.com","Email","quote-contact","Contact LZZ")}>{t("email us")}</a>{" "}{t("or")}{" "}
                  <a
                    href="https://wa.me/8613858102479" {...contactAttributes("quote-receipt-whatsapp","whatsapp_click","https://wa.me/8613858102479","WhatsApp","quote-contact","Contact LZZ")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("contact us on WhatsApp")}
                  </a>{" "}
                  {t("to send your inquiry and files.")}
                </p>
              </>
            )}
            {state === "failed" && (
              <>
                <h3>{t("We could not confirm your inquiry")}</h3>
                <p>
                  {failureCode === "captcha"
                    ? t("Complete the verification, then send your inquiry again.")
                    : failureCode === "rate_limit"
                      ? t("Please wait before trying again. Your entries and files are still here.")
                      : t("We could not confirm your inquiry was saved. Your entries and files are still here. Retrying will not create a duplicate.")}{" "}
                  {t("You can also contact us by")}{" "}
                  <a href="mailto:roger@lzz-cnc.com" {...contactAttributes("quote-error-email","email_click","mailto:roger@lzz-cnc.com","Email","quote-contact","Contact LZZ")}>{t("email")}</a>{" "}{t("or")}{" "}
                  <a
                    href="https://wa.me/8613858102479" {...contactAttributes("quote-error-whatsapp","whatsapp_click","https://wa.me/8613858102479","WhatsApp","quote-contact","Contact LZZ")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                  .
                </p>
              </>
            )}
            {state === "sent" && (
              <>
                <h3>{t("Inquiry sent")}</h3>
                <p>{t("Thank you. We reply within 12 hours.")}</p>
                {receipt && (
                  <p>
                    {t("Inquiry reference:")}{" "}<strong>{receipt}</strong>
                  </p>
                )}
                <button
                  className="inquiry-text-action"
                  type="button"
                  onClick={startAgain}
                >
                  {t("Send another inquiry")}
                </button>
              </>
            )}
          </div>
          <noscript>
            <p className="inquiry-noscript">
              {t("To use this form, enable JavaScript. You can also")}{" "}
              <a href="mailto:roger@lzz-cnc.com" {...contactAttributes("quote-noscript-email","email_click","mailto:roger@lzz-cnc.com","Email","quote-contact","Contact LZZ")}>{t("email LZZ")}</a>{" "}{t("or")}{" "}
              <a href="https://wa.me/8613858102479" {...contactAttributes("quote-noscript-whatsapp","whatsapp_click","https://wa.me/8613858102479","WhatsApp","quote-contact","Contact LZZ")}>{t("contact us on WhatsApp")}</a>{" "}
              {t("directly.")}
            </p>
          </noscript>
        </form>
      </div>

      <aside
        className="inquiry-help"
        data-core-section={t("Direct contact and inquiry help")}
      >
        <h2>{t("Contact LZZ directly")}</h2>
        <address className="inquiry-contacts" aria-label={t("Contact LZZ")}>
          <a className="inquiry-contact-row" href="mailto:roger@lzz-cnc.com" {...contactAttributes("quote-contact-email","email_click","mailto:roger@lzz-cnc.com","Email","quote-contact","Contact LZZ")}>
            <Mail size={22} strokeWidth={1.6} aria-hidden="true" />
            <span>
              <strong>{t("Email")}</strong>
              <span>roger@lzz-cnc.com</span>
            </span>
          </a>
          <a
            className="inquiry-contact-row"
            href="https://wa.me/8613858102479" {...contactAttributes("quote-contact-whatsapp","whatsapp_click","https://wa.me/8613858102479","WhatsApp","quote-contact","Contact LZZ")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={22} strokeWidth={1.6} aria-hidden="true" />
            <span>
              <strong>WhatsApp</strong>
              <span>+86 138 5810 2479</span>
            </span>
          </a>
          <a className="inquiry-contact-row" href={es?"/es/empresa/contacto/":"/about/contact/"}>
            <MapPin size={22} strokeWidth={1.6} aria-hidden="true" />
            <span>
              <strong>Hangzhou, China</strong>
              <span>{t("Contact details & workshop visits")}</span>
            </span>
          </a>
        </address>
        <div className="inquiry-next-steps">
          <h3>{t("What happens next")}</h3>
          <ol>
            <li>{t("We review your drawing, material and quantity.")}</li>
            <li>{t("Within 12 hours, we reply with questions or a quotation.")}</li>
            <li>{t("Production starts only after you confirm the order.")}</li>
          </ol>
        </div>
      </aside>
    </div>
  );
}
