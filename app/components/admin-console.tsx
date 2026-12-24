"use client";

import { FormEvent, useEffect, useState } from "react";

type User = {
  id: string;
  username: string;
  role: "admin" | "editor";
  created_at?: string;
};
type Content = {
  eyebrow: string;
  title: string;
  intro: string;
  content: Record<string, unknown>;
  status: "draft" | "published";
};
type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  services: string[];
  message: string | null;
  status: string;
  internal_notes: string;
  created_at: string;
};
type Media = {
  id: string;
  filename: string;
  public_url: string;
  alt_text: string;
  created_at: string;
};
type Section =
  "overview" | "pages" | "media" | "users" | "enquiries" | "security";
type ApiData = {
  user?: User | null;
  content?: Content;
  enquiries?: Enquiry[];
  users?: User[];
  error?: string;
  [key: string]: unknown;
};

const pages = [
  ["home", "Home"],
  ["about", "About"],
  ["services", "Care & support"],
  ["programs", "Programs"],
  ["resources", "Resources"],
  ["careers", "Careers"],
  ["contact", "Contact"],
];
const blank: Content = {
  eyebrow: "",
  title: "",
  intro: "",
  content: {},
  status: "published",
};
const pageLabels = Object.fromEntries(pages);

function stringValue(
  details: Record<string, unknown>,
  key: string,
  fallback = "",
) {
  return typeof details[key] === "string" ? (details[key] as string) : fallback;
}

function stringList(details: Record<string, unknown>, key: string) {
  return Array.isArray(details[key])
    ? details[key].filter((item): item is string => typeof item === "string")
    : [];
}

function updateListItem<T>(
  details: Record<string, unknown>,
  key: string,
  index: number,
  value: T,
) {
  const list = Array.isArray(details[key]) ? [...details[key]] : [];
  list[index] = value;
  return { ...details, [key]: list };
}

function recordList(details: Record<string, unknown>, key: string) {
  return Array.isArray(details[key])
    ? details[key].filter(
        (item): item is Record<string, unknown> =>
          Boolean(item) && typeof item === "object" && !Array.isArray(item),
      )
    : [];
}

function normalizeDetails(details: Record<string, unknown>) {
  const next = { ...details };
  const fromText = (key: string, fields: string[]) => {
    if (Array.isArray(next[key])) return;
    const textKey = `${key}Text`;
    if (!Array.isArray(next[textKey])) return;
    next[key] = next[textKey]
      .filter((item): item is string => typeof item === "string")
      .map((item) => {
        const values = item.split("|").map((value) => value.trim());
        return Object.fromEntries(
          fields.map((field, index) => [field, values[index] || ""]),
        );
      });
  };
  fromText("cards", ["tag", "title", "copy", "href"]);
  fromText("services", ["number", "title", "copy"]);
  fromText("values", ["number", "title", "copy"]);
  fromText("programs", ["name", "summary", "details"]);
  fromText("questions", ["question", "answer"]);
  fromText("links", ["href", "label", "title", "copy"]);
  return next;
}

function DetailField({
  label,
  value,
  onChange,
  multiline = false,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  hint?: string;
}) {
  return (
    <label className="detail-field">
      {label}
      <textarea
        rows={multiline ? 5 : 2}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {hint && <small>{hint}</small>}
    </label>
  );
}

function ListEditor({
  label,
  values,
  onChange,
  placeholder,
}: {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder: string;
}) {
  return (
    <div className="detail-list-editor">
      <div className="detail-list-heading">
        <b>{label}</b>
        <button
          type="button"
          className="button-secondary"
          onClick={() => onChange([...values, ""])}
        >
          Add item
        </button>
      </div>
      {values.map((value, index) => (
        <div className="detail-list-row" key={`${label}-${index}`}>
          <input
            value={value}
            placeholder={placeholder}
            onChange={(event) =>
              onChange(
                values.map((item, itemIndex) =>
                  itemIndex === index ? event.target.value : item,
                ),
              )
            }
          />
          <button
            type="button"
            className="icon-delete"
            aria-label={`Remove ${label} item ${index + 1}`}
            onClick={() =>
              onChange(values.filter((_, itemIndex) => itemIndex !== index))
            }
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

function CollectionEditor({
  label,
  items,
  fields,
  onChange,
}: {
  label: string;
  items: Record<string, unknown>[];
  fields: { key: string; label: string; multiline?: boolean }[];
  onChange: (items: Record<string, unknown>[]) => void;
}) {
  return (
    <div className="collection-editor">
      <div className="detail-list-heading">
        <b>{label}</b>
        <button
          type="button"
          className="button-secondary"
          onClick={() =>
            onChange([
              ...items,
              Object.fromEntries(fields.map((field) => [field.key, ""])),
            ])
          }
        >
          Add item
        </button>
      </div>
      {items.map((item, index) => (
        <article className="collection-card" key={`${label}-${index}`}>
          <div className="collection-card-head">
            <span>
              {String(item[fields[0]?.key] || `${label} ${index + 1}`)}
            </span>
            <button
              type="button"
              className="icon-delete"
              aria-label={`Remove ${label} ${index + 1}`}
              onClick={() =>
                onChange(items.filter((_, itemIndex) => itemIndex !== index))
              }
            >
              ×
            </button>
          </div>
          {fields.map((field) => (
            <label className="detail-field" key={field.key}>
              {field.label}
              {field.multiline ? (
                <textarea
                  rows={4}
                  value={String(item[field.key] || "")}
                  onChange={(event) =>
                    onChange(
                      items.map((entry, itemIndex) =>
                        itemIndex === index
                          ? { ...entry, [field.key]: event.target.value }
                          : entry,
                      ),
                    )
                  }
                />
              ) : (
                <input
                  value={String(item[field.key] || "")}
                  onChange={(event) =>
                    onChange(
                      items.map((entry, itemIndex) =>
                        itemIndex === index
                          ? { ...entry, [field.key]: event.target.value }
                          : entry,
                      ),
                    )
                  }
                />
              )}
            </label>
          ))}
        </article>
      ))}
    </div>
  );
}

function PasswordField({
  id,
  value,
  onChange,
  placeholder,
  autoComplete,
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  autoComplete?: string;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <span className="password-field">
      <input
        id={id}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <button
        type="button"
        className="password-visibility"
        aria-label={visible ? "Hide password" : "Show password"}
        title={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible(!visible)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z" />
          <circle cx="12" cy="12" r="2.6" />
          {!visible && <path d="m4 4 16 16" />}
        </svg>
      </button>
    </span>
  );
}

function Spinner() {
  return <span className="admin-spinner" aria-hidden="true" />;
}

export function AdminConsole() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");
  const [section, setSection] = useState<Section>("overview");
  const [slug, setSlug] = useState("home");
  const [content, setContent] = useState<Content>(blank);
  const [details, setDetails] = useState<Record<string, unknown>>({});
  const [users, setUsers] = useState<User[]>([]);
  const [newUser, setNewUser] = useState({
    username: "",
    password: "",
    role: "editor",
  });
  const [reset, setReset] = useState<Record<string, string>>({});
  const [change, setChange] = useState({
    currentPassword: "",
    newPassword: "",
  });
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [enquiryQuery, setEnquiryQuery] = useState("");
  const [enquiryFilter, setEnquiryFilter] = useState("all");
  const [media, setMedia] = useState<Media[]>([]);
  const [mediaAltText, setMediaAltText] = useState("");
  const [mediaBusy, setMediaBusy] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [pendingDelete, setPendingDelete] = useState<{
    type: "user" | "enquiry";
    id: string;
    label: string;
  } | null>(null);
  const [pendingClearPage, setPendingClearPage] = useState(false);

  async function request(url: string, options?: RequestInit) {
    const response = await fetch(url, {
      ...options,
      cache: "no-store",
      headers: { "Content-Type": "application/json", ...options?.headers },
    });
    const raw = await response.text();
    let data: ApiData;
    try {
      data = JSON.parse(raw) as ApiData;
    } catch {
      throw new Error(
        response.ok
          ? "The server returned an invalid response. Please refresh and try again."
          : `The server returned an error (${response.status}). Please refresh and try again.`,
      );
    }
    if (!response.ok) throw new Error(data.error || "Request failed.");
    return data;
  }

  useEffect(() => {
    request("/api/admin-auth")
      .then((data) => setUser(data.user ?? null))
      .catch(() => {})
      .finally(() => setAuthLoading(false));
  }, []);

  useEffect(() => {
    if (!user) return;
    request(`/api/page-content?slug=${slug}`)
      .then((data) => {
        const next = { ...blank, ...(data.content || {}) };
        next.content = normalizeDetails(next.content || {});
        setContent(next);
        setDetails(next.content || {});
      })
      .catch((error) => setMessage(error.message));
  }, [slug, user]);

  useEffect(() => {
    if (!user) return;
    request("/api/website-enquiries")
      .then((data) => setEnquiries(data.enquiries || []))
      .catch((error) => setMessage(error.message));
    request("/api/media")
      .then((data) => setMedia((data.media || []) as Media[]))
      .catch((error) => setMessage(error.message));
    if (user.role === "admin")
      request("/api/admin-users")
        .then((data) => setUsers(data.users || []))
        .catch((error) => setMessage(error.message));
  }, [user]);

  async function submitAuth(event: FormEvent) {
    event.preventDefault();
    setBusy("login");
    setMessage("");
    try {
      const data = await request("/api/admin-auth", {
        method: "POST",
        body: JSON.stringify({ ...form, action: "login" }),
      });
      setUser(data.user ?? null);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not sign in.");
    } finally {
      setBusy(null);
    }
  }

  async function savePage(status: "draft" | "published") {
    setBusy("page-save");
    setMessage("");
    try {
      const data = await request("/api/page-content", {
        method: "PUT",
        body: JSON.stringify({ ...content, content: details, status, slug }),
      });
      setContent(data.content || { ...blank, status });
      setDetails(data.content?.content || details);
      setMessage("Page content saved.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save.");
    } finally {
      setBusy(null);
    }
  }

  async function clearPage() {
    setPendingClearPage(true);
  }

  async function confirmClearPage() {
    setPendingClearPage(false);
    setContent(blank);
    setDetails({});
    setBusy("page-save");
    try {
      await request("/api/page-content", {
        method: "PUT",
        body: JSON.stringify({ ...blank, content: {}, slug }),
      });
      setMessage("Page content cleared.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not clear the page.",
      );
    } finally {
      setBusy(null);
    }
  }

  async function addUser() {
    setBusy("user-add");
    try {
      const data = await request("/api/admin-users", {
        method: "POST",
        body: JSON.stringify(newUser),
      });
      if (!data.user)
        throw new Error("The server did not return the new user.");
      setUsers([...users, data.user]);
      setNewUser({ username: "", password: "", role: "editor" });
      setMessage("User added.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not add user.",
      );
    } finally {
      setBusy(null);
    }
  }

  async function resetPassword(id: string) {
    setBusy(`reset-${id}`);
    try {
      await request("/api/admin-users", {
        method: "PATCH",
        body: JSON.stringify({ id, password: reset[id] }),
      });
      setReset({ ...reset, [id]: "" });
      setMessage("Password reset successfully.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not reset password.",
      );
    } finally {
      setBusy(null);
    }
  }

  async function deleteUser(account: User) {
    setPendingDelete({ type: "user", id: account.id, label: account.username });
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    const target = pendingDelete;
    setPendingDelete(null);
    if (target.type === "user") {
      setBusy(`delete-${target.id}`);
      try {
        await request("/api/admin-users", {
          method: "DELETE",
          body: JSON.stringify({ id: target.id }),
        });
        setUsers((items) => items.filter((item) => item.id !== target.id));
        setMessage("User deleted.");
      } catch (error) {
        setMessage(
          error instanceof Error ? error.message : "Could not delete user.",
        );
      } finally {
        setBusy(null);
      }
      return;
    }
    setBusy(`delete-enquiry-${target.id}`);
    try {
      await request(`/api/website-enquiries/${target.id}`, {
        method: "DELETE",
      });
      setEnquiries((items) => items.filter((item) => item.id !== target.id));
      setMessage("Enquiry deleted.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not delete enquiry.",
      );
    } finally {
      setBusy(null);
    }
  }

  async function changePassword() {
    setBusy("password");
    try {
      await request("/api/admin-auth", {
        method: "POST",
        body: JSON.stringify({ action: "change-password", ...change }),
      });
      setChange({ currentPassword: "", newPassword: "" });
      setMessage("Password changed.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not change password.",
      );
    } finally {
      setBusy(null);
    }
  }

  async function logout() {
    setBusy("logout");
    try {
      await request("/api/admin-auth", {
        method: "POST",
        body: JSON.stringify({ action: "logout" }),
      });
      setUser(null);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not sign out.",
      );
    } finally {
      setBusy(null);
    }
  }

  async function updateEnquiry(
    id: string,
    changes: Partial<Pick<Enquiry, "status" | "internal_notes">>,
  ) {
    setBusy(`enquiry-${id}`);
    try {
      await request(`/api/website-enquiries/${id}`, {
        method: "PATCH",
        body: JSON.stringify(changes),
      });
      setEnquiries((items) =>
        items.map((item) => (item.id === id ? { ...item, ...changes } : item)),
      );
      setMessage("Enquiry updated.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not update enquiry.",
      );
    } finally {
      setBusy(null);
    }
  }

  async function deleteEnquiry(id: string) {
    const enquiry = enquiries.find((item) => item.id === id);
    setPendingDelete({
      type: "enquiry",
      id,
      label: enquiry?.name || "this enquiry",
    });
  }

  const visibleEnquiries = enquiries.filter((item) => {
    const matchesStatus =
      enquiryFilter === "all" || item.status === enquiryFilter;
    const query = enquiryQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      [
        item.name,
        item.email,
        item.phone || "",
        item.message || "",
        ...item.services,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);
    return matchesStatus && matchesQuery;
  });

  async function uploadMedia(file: File) {
    setMediaBusy(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("altText", mediaAltText.trim());
      const data = await fetch("/api/media", {
        method: "POST",
        body: formData,
      });
      const result = await data.json();
      if (!data.ok) throw new Error(result.error || "Upload failed.");
      setMedia((items) => [result.media, ...items]);
      setMediaAltText("");
      setMessage("Image uploaded to the media library.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not upload image.",
      );
    } finally {
      setMediaBusy(false);
    }
  }

  async function deleteMedia(item: Media) {
    if (
      !window.confirm(
        `Delete ${item.filename}? This image may disappear from any page using it.`,
      )
    )
      return;
    try {
      const response = await request("/api/media", {
        method: "DELETE",
        body: JSON.stringify({ id: item.id }),
      });
      if (response.ok)
        setMedia((items) =>
          items.filter((mediaItem) => mediaItem.id !== item.id),
        );
      setMessage("Image deleted.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not delete image.",
      );
    }
  }

  function renderPageDetails() {
    const setDetail = (key: string, value: unknown) =>
      setDetails((previous) => ({ ...previous, [key]: value }));
    if (slug === "home")
      return (
        <div className="detail-form-grid">
          <DetailField
            label="Coverage label"
            value={stringValue(details, "coverageLabel")}
            onChange={(value) => setDetail("coverageLabel", value)}
          />
          <DetailField
            label="Coverage heading"
            value={stringValue(details, "coverageTitle")}
            onChange={(value) => setDetail("coverageTitle", value)}
          />
          <DetailField
            label="Coverage description"
            value={stringValue(details, "coverageBody")}
            onChange={(value) => setDetail("coverageBody", value)}
            multiline
          />
          <DetailField
            label="Coverage region"
            value={stringValue(details, "coverageRegion")}
            onChange={(value) => setDetail("coverageRegion", value)}
          />
          <CollectionEditor
            label="Service locations"
            items={recordList(details, "locations")}
            fields={[{ key: "name", label: "Community name" }]}
            onChange={(items) => setDetail("locations", items)}
          />
          <DetailField
            label="Approach heading"
            value={stringValue(details, "introTitle")}
            onChange={(value) => setDetail("introTitle", value)}
          />
          <DetailField
            label="Approach description"
            value={stringValue(details, "introBody")}
            onChange={(value) => setDetail("introBody", value)}
            multiline
          />
          <DetailField
            label="Approach image URL"
            value={stringValue(details, "introImageUrl")}
            onChange={(value) => setDetail("introImageUrl", value)}
            hint="Paste a media-library or public image URL."
          />
          <DetailField
            label="Approach image description"
            value={stringValue(details, "introImageAlt")}
            onChange={(value) => setDetail("introImageAlt", value)}
            hint="Describe the image for visitors using assistive technology."
          />
          <CollectionEditor
            label="Hero carousel slides"
            items={recordList(details, "heroSlides")}
            fields={[
              { key: "image", label: "Image URL" },
              { key: "alt", label: "Image description" },
              { key: "label", label: "Slide label" },
              { key: "caption", label: "Slide caption" },
            ]}
            onChange={(items) => setDetail("heroSlides", items)}
          />
          <DetailField
            label="Ways to help label"
            value={stringValue(details, "offerLabel")}
            onChange={(value) => setDetail("offerLabel", value)}
          />
          <DetailField
            label="Ways to help heading"
            value={stringValue(details, "offerTitle")}
            onChange={(value) => setDetail("offerTitle", value)}
          />
          <DetailField
            label="Ways to help description"
            value={stringValue(details, "offerBody")}
            onChange={(value) => setDetail("offerBody", value)}
            multiline
          />
          <DetailField
            label="Children’s section heading"
            value={stringValue(details, "kidsTitle")}
            onChange={(value) => setDetail("kidsTitle", value)}
          />
          <DetailField
            label="Children’s section description"
            value={stringValue(details, "kidsBody")}
            onChange={(value) => setDetail("kidsBody", value)}
            multiline
          />
          <ListEditor
            label="Children’s section bullet points"
            values={stringList(details, "kidsBullets")}
            onChange={(values) => setDetail("kidsBullets", values)}
            placeholder="Bullet point"
          />
          <CollectionEditor
            label="Homepage cards"
            items={recordList(details, "cards")}
            fields={[
              { key: "tag", label: "Card label" },
              { key: "title", label: "Card title" },
              { key: "copy", label: "Card description", multiline: true },
              { key: "href", label: "Link" },
            ]}
            onChange={(items) => setDetail("cards", items)}
          />
          <DetailField
            label="Trust section description"
            value={stringValue(details, "impactNote")}
            onChange={(value) => setDetail("impactNote", value)}
            multiline
          />
          <CollectionEditor
            label="Support pathways"
            items={recordList(details, "supportPathways")}
            fields={[
              { key: "label", label: "Audience label" },
              { key: "title", label: "Pathway title" },
              { key: "copy", label: "Description", multiline: true },
              { key: "href", label: "Link" },
            ]}
            onChange={(items) => setDetail("supportPathways", items)}
          />
          <CollectionEditor
            label="Trust and quality points"
            items={recordList(details, "trustPoints")}
            fields={[
              { key: "title", label: "Point title" },
              { key: "copy", label: "Description", multiline: true },
            ]}
            onChange={(items) => setDetail("trustPoints", items)}
          />
        </div>
      );
    if (slug === "about")
      return (
        <div className="detail-form-grid">
          <DetailField
            label="Story label"
            value={stringValue(details, "storyLabel")}
            onChange={(value) => setDetail("storyLabel", value)}
          />
          <DetailField
            label="Story heading"
            value={stringValue(details, "storyTitle")}
            onChange={(value) => setDetail("storyTitle", value)}
          />
          <DetailField
            label="Story image URL"
            value={stringValue(details, "storyImageUrl")}
            onChange={(value) => setDetail("storyImageUrl", value)}
            hint="Paste a media-library or public image URL."
          />
          <DetailField
            label="Story image description"
            value={stringValue(details, "storyImageAlt")}
            onChange={(value) => setDetail("storyImageAlt", value)}
            hint="Describe the image for visitors using assistive technology."
          />
          <ListEditor
            label="Story paragraphs"
            values={stringList(details, "story")}
            onChange={(values) => setDetail("story", values)}
            placeholder="Paragraph"
          />
          <DetailField
            label="Values heading"
            value={stringValue(details, "valuesTitle")}
            onChange={(value) => setDetail("valuesTitle", value)}
          />
          <CollectionEditor
            label="Values"
            items={recordList(details, "values")}
            fields={[
              { key: "number", label: "Number" },
              { key: "title", label: "Value name" },
              { key: "copy", label: "Description", multiline: true },
            ]}
            onChange={(items) => setDetail("values", items)}
          />
        </div>
      );
    if (slug === "services")
      return (
        <div className="detail-form-grid">
          <DetailField
            label="Services section label"
            value={stringValue(details, "introLabel")}
            onChange={(value) => setDetail("introLabel", value)}
          />
          <DetailField
            label="Services section heading"
            value={stringValue(details, "introTitle")}
            onChange={(value) => setDetail("introTitle", value)}
          />
          <DetailField
            label="Services section description"
            value={stringValue(details, "intro")}
            onChange={(value) => setDetail("intro", value)}
            multiline
          />
          <DetailField
            label="Funding heading"
            value={stringValue(details, "fundingTitle")}
            onChange={(value) => setDetail("fundingTitle", value)}
          />
          <DetailField
            label="Funding description"
            value={stringValue(details, "fundingBody")}
            onChange={(value) => setDetail("fundingBody", value)}
            multiline
          />
          <CollectionEditor
            label="Services"
            items={recordList(details, "services")}
            fields={[
              { key: "number", label: "Number" },
              { key: "title", label: "Service name" },
              { key: "copy", label: "Description", multiline: true },
            ]}
            onChange={(items) => setDetail("services", items)}
          />
          <CollectionEditor
            label="Additional services"
            items={recordList(details, "additionalServices")}
            fields={[
              { key: "title", label: "Service name" },
              { key: "copy", label: "Description", multiline: true },
            ]}
            onChange={(items) => setDetail("additionalServices", items)}
          />
          <CollectionEditor
            label="Funding options"
            items={recordList(details, "fundingOptions")}
            fields={[
              { key: "title", label: "Option name" },
              { key: "copy", label: "Description", multiline: true },
            ]}
            onChange={(items) => setDetail("fundingOptions", items)}
          />
        </div>
      );
    if (slug === "programs")
      return (
        <div className="detail-form-grid">
          <DetailField
            label="Hero note"
            value={stringValue(details, "heroNote")}
            onChange={(value) => setDetail("heroNote", value)}
          />
          <CollectionEditor
            label="Programs"
            items={recordList(details, "programs")}
            fields={[
              { key: "name", label: "Program name" },
              { key: "summary", label: "Short summary", multiline: true },
              { key: "details", label: "Full details", multiline: true },
            ]}
            onChange={(items) => setDetail("programs", items)}
          />
          <CollectionEditor
            label="Group and community programs"
            items={recordList(details, "groupPrograms")}
            fields={[
              { key: "title", label: "Program name" },
              { key: "copy", label: "Description", multiline: true },
            ]}
            onChange={(items) => setDetail("groupPrograms", items)}
          />
          <CollectionEditor
            label="Group-care process steps"
            items={recordList(details, "careSteps")}
            fields={[
              { key: "number", label: "Number" },
              { key: "title", label: "Step title" },
              { key: "copy", label: "Description", multiline: true },
            ]}
            onChange={(items) => setDetail("careSteps", items)}
          />
          <CollectionEditor
            label="Frequently asked questions"
            items={recordList(details, "questions")}
            fields={[
              { key: "question", label: "Question" },
              { key: "answer", label: "Answer", multiline: true },
            ]}
            onChange={(items) => setDetail("questions", items)}
          />
        </div>
      );
    if (slug === "resources")
      return (
        <div className="detail-form-grid">
          <DetailField
            label="Feature label"
            value={stringValue(details, "featureLabel")}
            onChange={(value) => setDetail("featureLabel", value)}
          />
          <DetailField
            label="Feature heading"
            value={stringValue(details, "featureTitle")}
            onChange={(value) => setDetail("featureTitle", value)}
          />
          <DetailField
            label="Feature description"
            value={stringValue(details, "featureBody")}
            onChange={(value) => setDetail("featureBody", value)}
            multiline
          />
          <CollectionEditor
            label="Resource links"
            items={recordList(details, "links")}
            fields={[
              { key: "href", label: "Website URL" },
              { key: "label", label: "Category label" },
              { key: "title", label: "Resource title" },
              { key: "copy", label: "Description", multiline: true },
            ]}
            onChange={(items) => setDetail("links", items)}
          />
          <CollectionEditor
            label="Resource audiences"
            items={recordList(details, "audiences")}
            fields={[
              { key: "label", label: "Audience label" },
              { key: "title", label: "Audience title" },
              { key: "copy", label: "Description", multiline: true },
              { key: "href", label: "Link" },
            ]}
            onChange={(items) => setDetail("audiences", items)}
          />
        </div>
      );
    if (slug === "careers")
      return (
        <div className="detail-form-grid">
          <DetailField
            label="Intro heading"
            value={stringValue(details, "introTitle")}
            onChange={(value) => setDetail("introTitle", value)}
          />
          <DetailField
            label="Intro description"
            value={stringValue(details, "introBody")}
            onChange={(value) => setDetail("introBody", value)}
            multiline
          />
          <CollectionEditor
            label="Open roles"
            items={recordList(details, "roles")}
            fields={[
              { key: "number", label: "Number" },
              { key: "title", label: "Role title" },
              { key: "summary", label: "Role summary", multiline: true },
              { key: "requirement", label: "Requirement", multiline: true },
            ]}
            onChange={(items) => setDetail("roles", items)}
          />
        </div>
      );
    return (
      <div className="detail-form-grid">
        <DetailField
          label="Contact section label"
          value={stringValue(details, "contactLabel")}
          onChange={(value) => setDetail("contactLabel", value)}
        />
        <DetailField
          label="Contact heading"
          value={stringValue(details, "contactTitle")}
          onChange={(value) => setDetail("contactTitle", value)}
        />
        <DetailField
          label="Main phone"
          value={stringValue(details, "phone")}
          onChange={(value) => setDetail("phone", value)}
        />
        <DetailField
          label="Main email"
          value={stringValue(details, "email")}
          onChange={(value) => setDetail("email", value)}
        />
        <DetailField
          label="24/7 availability note"
          value={stringValue(details, "availability")}
          onChange={(value) => setDetail("availability", value)}
          multiline
        />
        <DetailField
          label="Address and hours"
          value={stringValue(details, "hours")}
          onChange={(value) => setDetail("hours", value)}
          multiline
        />
        <DetailField
          label="Children’s contact label"
          value={stringValue(details, "kidsLabel")}
          onChange={(value) => setDetail("kidsLabel", value)}
        />
      </div>
    );
  }

  if (authLoading)
    return (
      <main className="admin-page admin-login-page">
        <section className="admin-login-card admin-loading-card">
          <Spinner />
          <p>Loading…</p>
        </section>
      </main>
    );

  if (!user)
    return (
      <main className="admin-page admin-login-page">
        <section className="admin-login-card">
          <a className="admin-back" href="/">
            ← Back to website
          </a>
          <div className="admin-heading">
            <p className="eyebrow">
              <span />
              OASIS CARE SERVICES
            </p>
            <h1>Website admin</h1>
            <p>Sign in to edit website pages and manage the enquiry inbox.</p>
          </div>
          <form className="admin-access admin-auth-form" onSubmit={submitAuth}>
            <label htmlFor="admin-username">Email</label>
            <input
              id="admin-username"
              aria-label="Email"
              type="email"
              autoComplete="username"
              placeholder="Email address"
              value={form.username}
              onChange={(event) =>
                setForm({ ...form, username: event.target.value })
              }
              required
            />
            <label htmlFor="admin-password">Password</label>
            <PasswordField
              id="admin-password"
              autoComplete="current-password"
              placeholder="Password"
              value={form.password}
              onChange={(password) => setForm({ ...form, password })}
            />
            <button
              className="button button-dark admin-submit-button"
              disabled={busy === "login"}
              aria-busy={busy === "login"}
            >
              {busy === "login" ? (
                <>
                  <Spinner /> Signing in…
                </>
              ) : (
                <>
                  Sign in <span>↗</span>
                </>
              )}
            </button>
            {message && <p role="alert">{message}</p>}
          </form>
        </section>
      </main>
    );

  const newCount = enquiries.filter((item) => item.status === "new").length;
  const sections: { id: Section; label: string; icon: string }[] = [
    { id: "overview", label: "Overview", icon: "⌂" },
    { id: "pages", label: "Pages", icon: "✦" },
    { id: "media", label: "Media", icon: "◉" },
    { id: "enquiries", label: "Enquiries", icon: "✉" },
    ...(user.role === "admin"
      ? [{ id: "users" as Section, label: "Users", icon: "◎" }]
      : []),
    { id: "security", label: "Security", icon: "♢" },
  ];

  return (
    <main className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <img
            className="admin-brand-logo"
            src="/brand/oasis-logo-s.png"
            alt=""
          />
          <span>
            <b>Oasis Care Services</b>
            <small>Website studio</small>
          </span>
        </div>
        <nav className="admin-nav" aria-label="Admin sections">
          {sections.map((item) => (
            <button
              key={item.id}
              className={section === item.id ? "active" : ""}
              onClick={() => setSection(item.id)}
            >
              <span>{item.icon}</span>
              {item.label}
              {item.id === "enquiries" && newCount > 0 && <em>{newCount}</em>}
            </button>
          ))}
        </nav>
        <div className="admin-page-links">
          <small>EDIT PAGES</small>
          {pages.map(([key, label]) => (
            <button
              key={key}
              className={section === "pages" && slug === key ? "active" : ""}
              onClick={() => {
                setSlug(key);
                setSection("pages");
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <a className="admin-sidebar-link" href="/">
          ← View website
        </a>
      </aside>
      <section className="admin-main">
        <header className="admin-topline">
          <div>
            <span className="admin-kicker">OASIS CARE SERVICES / ADMIN</span>
            <h1>{sections.find((item) => item.id === section)?.label}</h1>
          </div>
          <div className="admin-profile">
            <span className="admin-avatar">
              {user.username[0].toUpperCase()}
            </span>
            <span>
              <b>{user.username}</b>
              <small>{user.role}</small>
            </span>
            <button onClick={logout} disabled={busy === "logout"}>
              {busy === "logout" ? <Spinner /> : "Sign out"}
            </button>
          </div>
        </header>
        {message && (
          <p className="admin-message" role="status">
            {message}
          </p>
        )}
        {pendingDelete && (
          <div className="admin-modal-backdrop" role="presentation">
            <section
              className="admin-confirm-modal"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-warning-title"
            >
              <span className="admin-warning-icon">!</span>
              <h2 id="delete-warning-title">Delete permanently?</h2>
              <p>
                You are about to delete <strong>{pendingDelete.label}</strong>.
                This action cannot be undone and the record will be removed from
                the database.
              </p>
              <div className="admin-modal-actions">
                <button
                  className="button-secondary"
                  onClick={() => setPendingDelete(null)}
                >
                  Cancel
                </button>
                <button className="button-danger" onClick={confirmDelete}>
                  Delete permanently
                </button>
              </div>
            </section>
          </div>
        )}
        {pendingClearPage && (
          <div className="admin-modal-backdrop" role="presentation">
            <section
              className="admin-confirm-modal admin-clear-modal"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="clear-warning-title"
            >
              <span className="admin-warning-icon">!</span>
              <h2 id="clear-warning-title">Clear all page content?</h2>
              <p>
                <strong>This is a destructive action.</strong> Every editable
                field on the {pageLabels[slug]} page will be emptied, including
                its hero content and page details. This cannot be undone unless
                you re-enter the content manually.
              </p>
              <div className="admin-modal-actions">
                <button
                  className="button-secondary"
                  onClick={() => setPendingClearPage(false)}
                >
                  Keep content
                </button>
                <button className="button-danger" onClick={confirmClearPage}>
                  Clear page permanently
                </button>
              </div>
            </section>
          </div>
        )}
        {section === "overview" && (
          <section className="admin-content">
            <div className="admin-welcome">
              <div>
                <span className="admin-kicker">GOOD TO SEE YOU</span>
                <h2>Your care website at a glance.</h2>
                <p>Keep your pages fresh and your enquiry inbox moving.</p>
              </div>
              <button
                className="button button-dark"
                onClick={() => setSection("pages")}
              >
                Edit website <span>↗</span>
              </button>
            </div>
            <div className="admin-stats">
              <button onClick={() => setSection("pages")}>
                <span className="stat-label">Editable pages</span>
                <strong>{pages.length}</strong>
                <small>
                  Keep your story current <b>→</b>
                </small>
              </button>
              <button onClick={() => setSection("enquiries")}>
                <span className="stat-label">Total enquiries</span>
                <strong>{enquiries.length}</strong>
                <small>
                  {newCount} need attention <b>→</b>
                </small>
              </button>
              <button onClick={() => setSection("users")}>
                <span className="stat-label">Team members</span>
                <strong>{user.role === "admin" ? users.length : "—"}</strong>
                <small>
                  {user.role === "admin" ? "Manage access" : "Admin only"}{" "}
                  <b>→</b>
                </small>
              </button>
            </div>
            <div className="admin-quick-grid">
              <article>
                <span className="admin-card-icon">✦</span>
                <h3>Page editor</h3>
                <p>Update headings and introductions without touching code.</p>
                <button onClick={() => setSection("pages")}>
                  Open pages →
                </button>
              </article>
              <article>
                <span className="admin-card-icon">✉</span>
                <h3>Enquiry inbox</h3>
                <p>
                  Review new requests, add notes, and track follow-up status.
                </p>
                <button onClick={() => setSection("enquiries")}>
                  Open inbox →
                </button>
              </article>
            </div>
          </section>
        )}
        {section === "pages" && (
          <section className="admin-content">
            <div className="admin-section-intro">
              <div>
                <span className="admin-kicker">CONTENT MANAGEMENT</span>
                <h2>{pageLabels[slug]} page</h2>
                <p>
                  Edit real website fields below. Changes appear on the public
                  website as soon as you save.
                </p>
              </div>
            </div>
            <section className="admin-panel">
              <label htmlFor="page-select">Page</label>
              <select
                id="page-select"
                value={slug}
                onChange={(event) => setSlug(event.target.value)}
              >
                {pages.map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
              <div className="detail-form-grid">
                <DetailField
                  label="Hero eyebrow"
                  value={content.eyebrow}
                  onChange={(value) =>
                    setContent({ ...content, eyebrow: value })
                  }
                />
                <DetailField
                  label="Hero heading"
                  value={content.title}
                  onChange={(value) => setContent({ ...content, title: value })}
                />
                <DetailField
                  label="Hero introduction"
                  value={content.intro}
                  onChange={(value) => setContent({ ...content, intro: value })}
                  multiline
                />
              </div>
              <div className="admin-detail-divider">
                <span>Page details</span>
              </div>
              {renderPageDetails()}
              <div className="admin-live-preview">
                <span className="admin-kicker">LIVE PREVIEW</span>
                <h3>{content.title || `${pageLabels[slug]} page heading`}</h3>
                <p>
                  {content.intro || "Your page introduction will appear here."}
                </p>
                <small>Preview of the public page hero</small>
              </div>
              <div className="admin-actions">
                <button
                  className="button-secondary"
                  disabled={busy === "page-save"}
                  onClick={() => savePage("draft")}
                >
                  {busy === "page-save" ? (
                    <>
                      <Spinner /> Saving…
                    </>
                  ) : (
                    "Save draft"
                  )}
                </button>
                <button
                  className="button button-dark"
                  disabled={busy === "page-save"}
                  onClick={() => savePage("published")}
                >
                  Publish changes
                </button>
                <button
                  className="button-secondary"
                  disabled={busy === "page-save"}
                  onClick={clearPage}
                >
                  Clear page fields
                </button>
              </div>
            </section>
          </section>
        )}
        {section === "media" && (
          <section className="admin-content">
            <div className="admin-section-intro">
              <div>
                <span className="admin-kicker">MEDIA LIBRARY</span>
                <h2>Images that make the site feel alive.</h2>
                <p>
                  Drop images here once and reuse them across your website. Add
                  meaningful alt text for accessibility.
                </p>
              </div>
            </div>
            <section className="admin-panel">
              <label className="media-alt-field">
                Image description (alt text)
                <input
                  value={mediaAltText}
                  onChange={(event) => setMediaAltText(event.target.value)}
                  placeholder="Describe what the image shows"
                />
              </label>
              <label
                className="media-dropzone"
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  const file = event.dataTransfer.files[0];
                  if (file) uploadMedia(file);
                }}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) uploadMedia(file);
                  }}
                />
                <span className="media-drop-icon">＋</span>
                <b>
                  {mediaBusy
                    ? "Uploading image…"
                    : "Drop an image here or click to browse"}
                </b>
                <small>PNG, JPG, WEBP or GIF · maximum 8 MB</small>
              </label>
              <div className="media-grid">
                {media.length ? (
                  media.map((item) => (
                    <article className="media-card" key={item.id}>
                      <img
                        src={item.public_url}
                        alt={item.alt_text || item.filename}
                      />
                      <div>
                        <b>{item.filename}</b>
                        <small>{item.alt_text || "No alt text yet"}</small>
                      </div>
                      <button
                        className="record-delete"
                        onClick={() => deleteMedia(item)}
                      >
                        Delete image
                      </button>
                    </article>
                  ))
                ) : (
                  <p className="admin-empty">No images uploaded yet.</p>
                )}
              </div>
            </section>
          </section>
        )}
        {section === "users" && user.role === "admin" && (
          <section className="admin-content">
            <div className="admin-section-intro">
              <div>
                <span className="admin-kicker">TEAM ACCESS</span>
                <h2>People with access.</h2>
                <p>Create, reset, or remove dashboard accounts.</p>
              </div>
            </div>
            <section className="admin-panel">
              <div className="panel-heading">
                <h3>
                  All users <span>{users.length}</span>
                </h3>
              </div>
              {users.map((account) => (
                <div className="admin-user" key={account.id}>
                  <div className="user-identity">
                    <span className="user-avatar">
                      {account.username[0].toUpperCase()}
                    </span>
                    <span>
                      <b>{account.username}</b>
                      <small>{account.role}</small>
                    </span>
                  </div>
                  <PasswordField
                    placeholder="New password (12+ characters)"
                    autoComplete="new-password"
                    value={reset[account.id] || ""}
                    onChange={(password) =>
                      setReset({ ...reset, [account.id]: password })
                    }
                  />
                  <button
                    className="button-secondary"
                    disabled={busy === `reset-${account.id}`}
                    onClick={() => resetPassword(account.id)}
                  >
                    {busy === `reset-${account.id}` ? (
                      <Spinner />
                    ) : (
                      "Reset password"
                    )}
                  </button>
                  {account.id !== user.id && (
                    <button
                      className="icon-delete"
                      aria-label={`Delete ${account.username}`}
                      onClick={() => deleteUser(account)}
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
              <div className="create-user">
                <h3>Add a user</h3>
                <div className="form-row">
                  <input
                    placeholder="Email or username"
                    value={newUser.username}
                    onChange={(event) =>
                      setNewUser({ ...newUser, username: event.target.value })
                    }
                  />
                  <PasswordField
                    placeholder="Temporary password (12+ characters)"
                    autoComplete="new-password"
                    value={newUser.password}
                    onChange={(password) =>
                      setNewUser({ ...newUser, password })
                    }
                  />
                  <select
                    value={newUser.role}
                    onChange={(event) =>
                      setNewUser({ ...newUser, role: event.target.value })
                    }
                  >
                    <option value="editor">Editor</option>
                    <option value="admin">Admin</option>
                  </select>
                  <button
                    className="button button-dark"
                    disabled={busy === "user-add"}
                    onClick={addUser}
                  >
                    {busy === "user-add" ? <Spinner /> : "Add user"}
                  </button>
                </div>
              </div>
            </section>
          </section>
        )}
        {section === "enquiries" && (
          <section className="admin-content">
            <div className="admin-section-intro">
              <div>
                <span className="admin-kicker">INBOX / {newCount} NEW</span>
                <h2>People reaching out.</h2>
                <p>
                  Search, triage, update, and safely remove enquiries from one
                  clear workspace.
                </p>
              </div>
            </div>
            <div className="enquiry-toolbar">
              <label htmlFor="enquiry-search">
                Search enquiries
                <input
                  id="enquiry-search"
                  value={enquiryQuery}
                  onChange={(event) => setEnquiryQuery(event.target.value)}
                  placeholder="Name, email, phone, or service"
                />
              </label>
              <label htmlFor="enquiry-filter">
                Filter by status
                <select
                  id="enquiry-filter"
                  value={enquiryFilter}
                  onChange={(event) => setEnquiryFilter(event.target.value)}
                >
                  <option value="all">
                    All enquiries ({enquiries.length})
                  </option>
                  <option value="new">
                    New (
                    {enquiries.filter((item) => item.status === "new").length})
                  </option>
                  <option value="contacted">Contacted</option>
                  <option value="in_progress">In progress</option>
                  <option value="closed">Closed</option>
                </select>
              </label>
            </div>
            <section className="admin-panel enquiry-panel">
              {visibleEnquiries.length ? (
                visibleEnquiries.map((item) => (
                  <article className="admin-record" key={item.id}>
                    <div className="record-top">
                      <div>
                        <span className="record-date">
                          {new Date(item.created_at).toLocaleString()}
                        </span>
                        <h3>{item.name}</h3>
                      </div>
                      <select
                        aria-label={`Status for ${item.name}`}
                        value={item.status}
                        onChange={(event) =>
                          updateEnquiry(item.id, { status: event.target.value })
                        }
                        disabled={busy === `enquiry-${item.id}`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="in_progress">In progress</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                    <div className="record-contacts">
                      <a href={`mailto:${item.email}`}>{item.email}</a>
                      {item.phone && (
                        <a href={`tel:${item.phone}`}>{item.phone}</a>
                      )}
                    </div>
                    <p className="record-services">
                      {item.services.join(" · ")}
                    </p>
                    {item.message && (
                      <p className="record-message">{item.message}</p>
                    )}
                    <label className="record-notes-label">
                      Private team notes
                      <textarea
                        rows={2}
                        defaultValue={item.internal_notes}
                        onBlur={(event) => {
                          if (event.target.value !== item.internal_notes)
                            updateEnquiry(item.id, {
                              internal_notes: event.target.value,
                            });
                        }}
                      />
                    </label>
                    <button
                      className="record-delete"
                      disabled={busy === `delete-enquiry-${item.id}`}
                      onClick={() => deleteEnquiry(item.id)}
                    >
                      {busy === `delete-enquiry-${item.id}` ? (
                        <Spinner />
                      ) : (
                        "Delete enquiry"
                      )}
                    </button>
                  </article>
                ))
              ) : (
                <p className="admin-empty">
                  {enquiries.length
                    ? "No enquiries match your search."
                    : "No enquiries yet."}
                </p>
              )}
            </section>
          </section>
        )}
        {section === "security" && (
          <section className="admin-content">
            <div className="admin-section-intro">
              <div>
                <span className="admin-kicker">ACCOUNT SECURITY</span>
                <h2>Keep access protected.</h2>
                <p>Use a unique password and update it regularly.</p>
              </div>
            </div>
            <section className="admin-panel security-panel">
              <h3>Change your password</h3>
              <PasswordField
                placeholder="Current password"
                autoComplete="current-password"
                value={change.currentPassword}
                onChange={(currentPassword) =>
                  setChange({ ...change, currentPassword })
                }
              />
              <PasswordField
                placeholder="New password (12+ characters)"
                autoComplete="new-password"
                value={change.newPassword}
                onChange={(newPassword) =>
                  setChange({ ...change, newPassword })
                }
              />
              <button
                className="button button-dark"
                disabled={busy === "password"}
                onClick={changePassword}
              >
                {busy === "password" ? (
                  <>
                    <Spinner /> Updating…
                  </>
                ) : (
                  "Update password"
                )}
              </button>
            </section>
          </section>
        )}
      </section>
    </main>
  );
}
