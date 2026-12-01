import { useState } from "react";
import { Check, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Field, Input, Select, Textarea } from "./ui/input";
import { Panel } from "./ui/card";
import { CATS } from "@/lib/data";

const LOCATIONS = ["LAB A", "LAB B", "LAB C", "T308", "TR09", "T3010", "Other"];
const URGENCY = [
  { label: "Cannot work or study", impact: 2, urgency: 0, detail: "This is blocking my work" },
  { label: "Affects my work or studies", impact: 2, urgency: 1, detail: "I can continue with difficulty" },
  { label: "Minor issue", impact: 2, urgency: 2, detail: "I can work around it for now" },
];
const FOLLOW_UPS = {
  "Wi-Fi & Network": { label: "Which connection is affected?", placeholder: "e.g. Campus Wi-Fi, internet connection" },
  "Account & Password": { label: "Which account or service?", placeholder: "e.g. Student portal, campus email" },
  "Email & Microsoft 365": { label: "Which app or service?", placeholder: "e.g. Outlook, Teams, OneDrive" },
  "Software & Applications": { label: "Which software?", placeholder: "e.g. MATLAB, Adobe, browser" },
  "Computer & Hardware": { label: "Which device or equipment?", placeholder: "e.g. Laptop, keyboard, monitor" },
  Printing: { label: "Which printer or service?", placeholder: "Optional — e.g. LAB A printer" },
  "Classroom Technology": { label: "Which classroom equipment?", placeholder: "e.g. Projector, display, microphone" },
  "Student Systems": { label: "Which student system?", placeholder: "e.g. Student portal, registration" },
};

function detectDevice() {
  const ua = navigator.userAgent || "";
  const platform = navigator.userAgentData?.platform || navigator.platform || "";
  const os = /iPhone|iPad|iPod/i.test(ua) ? "iOS"
    : /Android/i.test(ua) ? "Android"
      : /Windows/i.test(platform + ua) ? "Windows"
        : /Mac/i.test(platform + ua) ? "macOS"
          : /Linux/i.test(platform + ua) ? "Linux" : "";
  const mobile = navigator.userAgentData?.mobile ?? /Android|iPhone|iPod|Mobile/i.test(ua);
  const deviceType = /iPad|Tablet/i.test(ua) ? "Tablet" : mobile ? "Mobile" : "Desktop";
  return [os, deviceType].filter(Boolean).join(" · ");
}

/** Simple student-facing form; impact/urgency are mapped to the existing priority model on submit. */
export default function TicketForm({ draft, tried, onSubmit }) {
  const [f, setF] = useState({
    cat: "",
    loc: "",
    customLoc: "",
    urgency: null,
    desc: tried ? [draft, "Already tried the AI troubleshooting steps without success."].filter(Boolean).join("\n\n") : draft || "",
    followUp: "",
    att: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const set = (key) => (event) => {
    setF((current) => ({ ...current, [key]: event.target.value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };
  const urgency = f.urgency === null ? null : URGENCY[f.urgency];
  const followUp = FOLLOW_UPS[f.cat];
  const subject = f.cat ? `${f.cat} support request` : "Generated from your issue category";

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!f.cat) nextErrors.cat = "Choose the category that best matches your issue.";
    if (!f.loc) nextErrors.loc = "Select the location where the issue is happening.";
    if (f.loc === "Other" && !f.customLoc.trim()) nextErrors.customLoc = "Enter your location.";
    if (f.urgency === null) nextErrors.urgency = "Choose how much this issue affects you.";
    if (!f.desc.trim()) nextErrors.desc = "Add a short description so IT knows how to help.";
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    const detail = f.followUp.trim() ? `${f.followUp.trim()}\n\n${f.desc.trim()}` : f.desc.trim();
    onSubmit({
      cat: f.cat,
      subject,
      loc: f.loc === "Other" ? f.customLoc.trim() : f.loc,
      imp: urgency.impact,
      urg: urgency.urgency,
      desc: detail,
      dev: detectDevice(),
      att: f.att,
    });
    setSubmitted(true);
  };

  if (submitted) return (
    <div role="status" className="mt-3 flex items-start gap-2 rounded-lg border border-ok/20 bg-oks p-3 text-ok">
      <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div><p className="font-semibold">Your request was sent to IT</p><p className="mt-0.5 text-xs">You can track updates in My tickets.</p></div>
    </div>
  );

  return (
    <form className="mt-3 flex flex-col gap-4" onSubmit={submit} noValidate>
      <p className="text-xs text-mu">A few details will help us get your issue to the right person.{tried ? " Your earlier message is included below." : ""}</p>

      <Field label="Issue category" required>
        <Select id="cat" value={f.cat} onChange={(event) => { set("cat")(event); setF((current) => ({ ...current, followUp: "" })); }} aria-invalid={!!errors.cat} aria-describedby={errors.cat ? "cat-error" : undefined} className="h-10">
          <option value="">Select an issue category</option>
          {CATS.map((category) => <option key={category}>{category}</option>)}
        </Select>
        {errors.cat && <span id="cat-error" className="font-normal text-er">{errors.cat}</span>}
      </Field>

      <Field label="Location" required hint="Where is the issue happening?">
        <Select id="loc" value={f.loc} onChange={set("loc")} aria-invalid={!!errors.loc} aria-describedby={errors.loc ? "loc-error" : undefined} className="h-10">
          <option value="">Select your location</option>
          {LOCATIONS.map((location) => <option key={location}>{location}</option>)}
        </Select>
        {errors.loc && <span id="loc-error" className="font-normal text-er">{errors.loc}</span>}
        {f.loc === "Other" && <Input id="customLoc" value={f.customLoc} onChange={set("customLoc")} placeholder="Enter your location" aria-label="Custom location" aria-invalid={!!errors.customLoc} />}
        {errors.customLoc && <span className="font-normal text-er">{errors.customLoc}</span>}
      </Field>

      <fieldset aria-describedby={errors.urgency ? "urgency-error" : undefined}>
        <legend className="mb-1.5 text-xs font-medium text-mu">How much does this affect you? <span className="text-er" aria-hidden="true">*</span></legend>
        <div className="grid gap-2 sm:grid-cols-3" aria-invalid={!!errors.urgency}>
          {URGENCY.map((option, index) => (
            <button key={option.label} type="button" aria-pressed={f.urgency === index} onClick={() => { setF((current) => ({ ...current, urgency: index })); setErrors((current) => ({ ...current, urgency: "" })); }} className={`min-h-[72px] rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-foc ${f.urgency === index ? "border-ac bg-acs text-acx ring-1 ring-ac" : "border-bd2 bg-sf text-tx hover:bg-b2"}`}>
              <span className="block text-xs font-semibold">{option.label}</span>
              <span className={`mt-1 block text-[11px] font-normal ${f.urgency === index ? "text-acx" : "text-mu"}`}>{option.detail}</span>
            </button>
          ))}
        </div>
        {errors.urgency && <p id="urgency-error" className="mt-1 text-xs font-normal text-er" role="alert">{errors.urgency}</p>}
      </fieldset>

      {followUp && <Field label={followUp.label} hint="Optional"><Input value={f.followUp} onChange={set("followUp")} placeholder={followUp.placeholder} className="h-10" /></Field>}

      <Field label="Problem description" required hint="A sentence or two is plenty.">
        <Textarea id="desc" rows={4} value={f.desc} onChange={set("desc")} placeholder="Briefly describe the problem you're experiencing..." aria-invalid={!!errors.desc} aria-describedby={errors.desc ? "desc-error" : undefined} className="min-h-[100px]" />
        {errors.desc && <span id="desc-error" className="font-normal text-er">{errors.desc}</span>}
      </Field>

      <Field label="Screenshot or attachment" hint="Optional">
        <Input type="file" accept="image/*,.pdf,.txt,.log" className="h-10 py-1.5 text-xs file:mr-2 file:rounded file:border-0 file:bg-b2 file:px-2 file:py-1 file:text-xs file:font-medium file:text-tx" onChange={(event) => setF((current) => ({ ...current, att: event.target.files?.[0]?.name || "" }))} />
      </Field>

      <Panel className="flex flex-col gap-3 bg-sbg sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium">Ticket subject</p>
          <p className="truncate text-xs text-mu">{subject}</p>
          <p className="mt-0.5 text-[11px] text-mt">Priority will be confirmed by IT support.</p>
        </div>
        <Button type="submit" variant="primary" className="h-10 w-full sm:w-auto">
          <Send className="size-3.5" aria-hidden="true" /> Send to IT support
        </Button>
      </Panel>
    </form>
  );
}
