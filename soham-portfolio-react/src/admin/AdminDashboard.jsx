import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePortfolio } from "../context/PortfolioContext";
import {
  BG_CLASS_PALETTE,
  bgToHex,
  hexToClass,
} from "../components/ProjectsSection.helpers.js";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const SECTIONS = [
  { key: "nav", label: "Navbar & Links" },
  { key: "hero", label: "Hero" },
  { key: "marquee", label: "Marquee Items" },
  { key: "about", label: "About" },
  { key: "devIcons", label: "Dev Icons" },
  { key: "skills", label: "Skills" },
  { key: "projects", label: "Projects" },
  { key: "contact", label: "Contact Items" },
  { key: "social", label: "Social Links" },
];

const inputCls =
  "w-full bg-[#1f1f1f] border border-white/10 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-[blueviolet] transition-colors";
const labelCls = "block text-xs text-[#aaa] mb-1 mt-3";
const btnCls =
  "px-4 py-2 rounded-full text-sm font-semibold cursor-pointer transition-transform duration-200 hover:scale-105";
const smallBtnCls =
  "px-2.5 py-1 rounded-md text-xs cursor-pointer border border-white/15 text-white/80 hover:text-white hover:border-white/40 transition-colors";

export default function AdminDashboard() {
  document.body.classList.add("admin-page");
  useEffect(() => {
    return () => document.body.classList.remove("admin-page");
  }, []);
  const navigate = useNavigate();
  const { content, fetchContent, saveSection } = usePortfolio();
  const [token, setToken] = useState(() => localStorage.getItem("adminToken"));
  const [activeKey, setActiveKey] = useState("nav");
  const [draft, setDraft] = useState(null);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("adminToken")) navigate("/admin");
    fetchContent();
  }, [navigate, fetchContent]);

  useEffect(() => {
    if (content[activeKey]) {
      setDraft(JSON.parse(JSON.stringify(content[activeKey])));
    } else {
      setDraft(null);
    }
  }, [activeKey, content]);

  const update = (path, value) => {
    setDraft((prev) => {
      if (!prev) return prev;
      const next = structuredClone(prev);
      const keys = path.split(".");
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
      obj[keys[keys.length - 1]] = value;
      return next;
    });
  };

  const listItem = (path, index) => {
    setDraft((prev) => {
      const next = structuredClone(prev);
      const keys = path.split(".");
      let obj = next;
      for (const k of keys) obj = obj[k];
      obj.splice(index + 1, 0, structuredClone(obj[index]));
      return next;
    });
  };

  const delItem = (path, index) => {
    setDraft((prev) => {
      const next = structuredClone(prev);
      const keys = path.split(".");
      let obj = next;
      for (const k of keys) obj = obj[k];
      obj.splice(index, 1);
      return next;
    });
  };

  const addItem = (path, template) => {
    setDraft((prev) => {
      const next = structuredClone(prev);
      const keys = path.split(".");
      let obj = next;
      for (const k of keys) obj = obj[k];
      obj.push(structuredClone(template));
      return next;
    });
  };

  const handleSave = async () => {
    if (!draft) return;
    setSaving(true);
    setStatus("");
    try {
      await saveSection(activeKey, draft, token);
      setStatus("✓ Saved!");
      setTimeout(() => setStatus(""), 2500);
    } catch (err) {
      setStatus(
        err.message.includes("401") || err.message.includes("authorized")
          ? "Session expired — login again"
          : `Save failed: ${err.message}`,
      );
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    navigate("/admin");
  };

  const field = (label, path, type = "text") => (
    <div key={path}>
      <label className={labelCls}>{label}</label>
      {type === "textarea" ? (
        <textarea
          rows={3}
          value={path.split(".").reduce((o, k) => o?.[k], draft) ?? ""}
          onChange={(e) => update(path, e.target.value)}
          className={inputCls}
        />
      ) : (
        <input
          type={type}
          value={path.split(".").reduce((o, k) => o?.[k], draft) ?? ""}
          onChange={(e) => update(path, e.target.value)}
          className={inputCls}
        />
      )}
    </div>
  );

  if (!draft) {
    return (
      <div className="min-h-screen bg-[#0b0b0b] text-white flex items-center justify-center">
        Loading section... ({activeKey})
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#0b0b0b] text-white font-alan">
      {/* Topbar */}
      <header className="sticky top-0 z-50 bg-[#111]/95 backdrop-blur border-b border-white/10 px-5 py-3.5 flex items-center justify-between">
        <h1 className="font-aeonik text-xl">
          Portfolio <span className="text-blueviolet">Admin</span>
        </h1>
        <div className="flex items-center gap-3">
          {status && (
            <span className="text-sm text-[#9ad872] mr-1">{status}</span>
          )}
          <a href="/" target="_blank" rel="noreferrer" className={smallBtnCls}>
            View Site ↗
          </a>
          <button onClick={handleLogout} className={smallBtnCls}>
            Logout
          </button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="md:w-60 shrink-0 border-b md:border-b-0 md:border-r border-white/10 p-4 flex md:flex-col gap-2 overflow-x-auto">
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              onClick={() => setActiveKey(s.key)}
              className={`text-left px-4 py-2.5 rounded-xl text-sm whitespace-nowrap cursor-pointer transition-colors ${
                activeKey === s.key
                  ? "bg-blueviolet text-white"
                  : "bg-[#161616] text-[#aaa] hover:bg-[#1f1f1f] hover:text-white"
              }`}
            >
              {s.label}
            </button>
          ))}
        </aside>

        {/* Editor */}
        <main className="flex-1 p-5 md:p-8 max-w-4xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-aeonik text-2xl">
              {SECTIONS.find((s) => s.key === activeKey)?.label}
            </h2>
            <button
              onClick={handleSave}
              disabled={saving}
              className={`${btnCls} bg-[#9ad872] text-black disabled:opacity-50`}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>

          {/* ── NAV ── */}
          {activeKey === "nav" && (
            <div className="space-y-2">
              {field("Logo (First word)", "logoFirst")}
              {field("Logo (Last word)", "logoLast")}
              {field("CTA Button Text", "ctaText")}
              <h3 className="text-sm text-[#aaa] mt-6 mb-1">
                Desktop Nav Links
              </h3>
              {draft.navLinks?.map((link, i) => (
                <div
                  key={i}
                  className="flex gap-2 items-center bg-[#161616] rounded-lg p-2.5"
                >
                  <input
                    value={link.label}
                    onChange={(e) =>
                      update(`navLinks.${i}.label`, e.target.value)
                    }
                    className={inputCls}
                    placeholder="Label"
                  />
                  <input
                    value={link.href}
                    onChange={(e) =>
                      update(`navLinks.${i}.href`, e.target.value)
                    }
                    className={inputCls}
                    placeholder="#p2"
                  />
                  <button
                    onClick={() => listItem("navLinks", i)}
                    className={smallBtnCls}
                  >
                    +
                  </button>
                  <button
                    onClick={() => delItem("navLinks", i)}
                    className={smallBtnCls}
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                onClick={() =>
                  addItem("navLinks", { label: "New Link", href: "#p1" })
                }
                className={`${smallBtnCls} mt-2`}
              >
                + Add Nav Link
              </button>
              <h3 className="text-sm text-[#aaa] mt-6 mb-1">
                Mobile Menu Links
              </h3>
              {draft.mobileLinks?.map((link, i) => (
                <div
                  key={i}
                  className="flex gap-2 items-center bg-[#161616] rounded-lg p-2.5"
                >
                  <input
                    value={link.label}
                    onChange={(e) =>
                      update(`mobileLinks.${i}.label`, e.target.value)
                    }
                    className={inputCls}
                    placeholder="Label"
                  />
                  <input
                    value={link.target}
                    onChange={(e) =>
                      update(`mobileLinks.${i}.target`, e.target.value)
                    }
                    className={inputCls}
                    placeholder="#p2"
                  />
                  <button
                    onClick={() => listItem("mobileLinks", i)}
                    className={smallBtnCls}
                  >
                    +
                  </button>
                  <button
                    onClick={() => delItem("mobileLinks", i)}
                    className={smallBtnCls}
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                onClick={() =>
                  addItem("mobileLinks", {
                    id: `mobile-${Date.now()}`,
                    label: "New Link",
                    target: "#p1",
                  })
                }
                className={`${smallBtnCls} mt-2`}
              >
                + Add Mobile Link
              </button>
            </div>
          )}

          {/* ── HERO ── */}
          {activeKey === "hero" && (
            <div className="space-y-2">
              {field("Big Text", "bigText")}
              {field("Script Text (first)", "scriptFirst")}
              {field("Script Text (last)", "scriptLast")}
              {field("Chibi Image URL (khali chhodo = default)", "chibiImg")}
            </div>
          )}

          {/* ── MARQUEE ── */}
          {activeKey === "marquee" && (
            <div className="space-y-2">
              {draft.items?.map((item, i) => (
                <div
                  key={i}
                  className="flex gap-2 items-center bg-[#161616] rounded-lg p-2.5"
                >
                  <input
                    value={item}
                    onChange={(e) => update(`items.${i}`, e.target.value)}
                    className={inputCls}
                  />
                  <button
                    onClick={() => listItem("items", i)}
                    className={smallBtnCls}
                  >
                    +
                  </button>
                  <button
                    onClick={() => delItem("items", i)}
                    className={smallBtnCls}
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                onClick={() => addItem("items", "NEW ITEM")}
                className={`${smallBtnCls} mt-2`}
              >
                + Add Item
              </button>
            </div>
          )}

          {/* ── ABOUT ── */}
          {activeKey === "about" && (
            <div className="space-y-2">
              {field("Heading", "heading")}
              {field("Script Heading", "scriptHeading")}
              {field("Image URL (khali chhodo = default)", "image")}
              {field("Paragraph 1", "text", "textarea")}
              {field("Paragraph 2", "text2", "textarea")}
            </div>
          )}

          {/* ── DEV ICONS ── */}
          {activeKey === "devIcons" && (
            <div className="space-y-2">
              {draft.icons?.map((icon, i) => (
                <div
                  key={i}
                  className="bg-[#161616] rounded-lg p-2.5 flex flex-wrap gap-2 items-center"
                >
                  <select
                    value={icon.type}
                    onChange={(e) => update(`icons.${i}.type`, e.target.value)}
                    className={`${inputCls} w-28`}
                  >
                    <option value="icon">Class</option>
                    <option value="img">Image URL</option>
                  </select>
                  {icon.type === "icon" ? (
                    <input
                      value={icon.className || ""}
                      onChange={(e) =>
                        update(`icons.${i}.className`, e.target.value)
                      }
                      className={inputCls}
                      placeholder="devicon-html5-plain colored"
                    />
                  ) : (
                    <input
                      value={icon.src || ""}
                      onChange={(e) => update(`icons.${i}.src`, e.target.value)}
                      className={inputCls}
                      placeholder="https://..."
                    />
                  )}
                  <button
                    onClick={() => listItem("icons", i)}
                    className={smallBtnCls}
                  >
                    +
                  </button>
                  <button
                    onClick={() => delItem("icons", i)}
                    className={smallBtnCls}
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                onClick={() =>
                  addItem("icons", {
                    type: "icon",
                    className: "devicon-react-original colored",
                  })
                }
                className={`${smallBtnCls} mt-2`}
              >
                + Add Icon
              </button>
            </div>
          )}

          {/* ── SKILLS ── */}
          {activeKey === "skills" && (
            <div className="space-y-4">
              {draft.categories?.map((cat, i) => (
                <div key={i} className="bg-[#161616] rounded-xl p-4">
                  <div className="flex gap-2 items-center">
                    <input
                      value={cat.title}
                      onChange={(e) =>
                        update(`categories.${i}.title`, e.target.value)
                      }
                      className={inputCls}
                      placeholder="Category Title"
                    />
                    <button
                      onClick={() => listItem("categories", i)}
                      className={smallBtnCls}
                    >
                      +
                    </button>
                    <button
                      onClick={() => delItem("categories", i)}
                      className={smallBtnCls}
                    >
                      ✕
                    </button>
                  </div>
                  {cat.items?.map((skill, j) => (
                    <div key={j} className="flex gap-2 mt-2">
                      <input
                        value={skill}
                        onChange={(e) =>
                          update(`categories.${i}.items.${j}`, e.target.value)
                        }
                        className={inputCls}
                      />
                      <button
                        onClick={() => listItem(`categories.${i}.items`, j)}
                        className={smallBtnCls}
                      >
                        +
                      </button>
                      <button
                        onClick={() => delItem(`categories.${i}.items`, j)}
                        className={smallBtnCls}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() =>
                      addItem(`categories.${i}.items`, "New Skill")
                    }
                    className={`${smallBtnCls} mt-2`}
                  >
                    + Add Skill
                  </button>
                </div>
              ))}
              <button
                onClick={() =>
                  addItem("categories", {
                    title: "New Category",
                    items: ["Skill 1"],
                  })
                }
                className={smallBtnCls}
              >
                + Add Category
              </button>
            </div>
          )}

          {/* ── PROJECTS ── */}
          {activeKey === "projects" && (
            <div className="space-y-4">
              {draft.items?.map((p, i) => (
                <div key={i} className="bg-[#161616] rounded-xl p-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[#9ad872] font-bold">#{i + 1}</span>
                    <button
                      onClick={() => listItem("items", i)}
                      className={smallBtnCls}
                    >
                      +
                    </button>
                    <button
                      onClick={() => delItem("items", i)}
                      className={smallBtnCls}
                    >
                      ✕
                    </button>
                  </div>
                  {field("Title", `items.${i}.title`)}
                  {field("Description", `items.${i}.description`, "textarea")}
                  {field("Image URL", `items.${i}.image`)}
                  {field("Alt Text", `items.${i}.alt`)}
                  <div>
                    <label className={labelCls}>Card Background Colour</label>
                    <div className="flex flex-wrap gap-2 mt-1 mb-1">
                      {BG_CLASS_PALETTE.map((hex) => {
                        const current = bgToHex(
                          draft.items[i].bgClass,
                        ).toLowerCase();
                        const active = current === hex.toLowerCase();
                        return (
                          <button
                            key={hex}
                            type="button"
                            onClick={() =>
                              update(`items.${i}.bgClass`, hexToClass(hex))
                            }
                            title={hex}
                            className={`w-7 h-7 rounded-full cursor-pointer border-2 transition-transform duration-150 hover:scale-110 ${
                              active
                                ? "border-white scale-110"
                                : "border-white/25"
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                        );
                      })}
                      <input
                        type="color"
                        value={bgToHex(draft.items[i].bgClass)}
                        onChange={(e) =>
                          update(
                            `items.${i}.bgClass`,
                            hexToClass(e.target.value),
                          )
                        }
                        title="Custom colour"
                        className="w-7 h-7 rounded-full cursor-pointer bg-transparent border border-white/25 p-0"
                      />
                    </div>
                  </div>
                  {field("Live URL", `items.${i}.liveUrl`)}
                  {field("Repo URL", `items.${i}.repoUrl`)}
                  <h4 className="text-xs text-[#aaa] mt-3">Tech Icons</h4>
                  {p.techIcons?.map((icon, j) => (
                    <div key={j} className="flex flex-wrap gap-2 items-center">
                      <select
                        value={icon.type}
                        onChange={(e) =>
                          update(
                            `items.${i}.techIcons.${j}.type`,
                            e.target.value,
                          )
                        }
                        className={`${inputCls} w-28`}
                      >
                        <option value="icon">Class</option>
                        <option value="img">Image URL</option>
                      </select>
                      {icon.type === "icon" ? (
                        <input
                          value={icon.className || ""}
                          onChange={(e) =>
                            update(
                              `items.${i}.techIcons.${j}.className`,
                              e.target.value,
                            )
                          }
                          className={inputCls}
                          placeholder="devicon-html5-plain colored"
                        />
                      ) : (
                        <input
                          value={icon.src || ""}
                          onChange={(e) =>
                            update(
                              `items.${i}.techIcons.${j}.src`,
                              e.target.value,
                            )
                          }
                          className={inputCls}
                          placeholder="https://..."
                        />
                      )}
                      <button
                        onClick={() => listItem(`items.${i}.techIcons`, j)}
                        className={smallBtnCls}
                      >
                        +
                      </button>
                      <button
                        onClick={() => delItem(`items.${i}.techIcons`, j)}
                        className={smallBtnCls}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() =>
                      addItem(`items.${i}.techIcons`, {
                        type: "icon",
                        className: "devicon-html5-plain colored",
                      })
                    }
                    className={`${smallBtnCls} mt-1`}
                  >
                    + Add Tech Icon
                  </button>
                </div>
              ))}
              <button
                onClick={() =>
                  addItem("items", {
                    title: "New Project",
                    description: "",
                    image: "",
                    alt: "",
                    bgClass: hexToClass("#b2d959"),
                    liveUrl: "",
                    repoUrl: "",
                    techIcons: [],
                  })
                }
                className={smallBtnCls}
              >
                + Add Project
              </button>
            </div>
          )}

          {/* ── CONTACT ── */}
          {activeKey === "contact" && (
            <div className="space-y-2">
              {field("Heading", "heading")}
              {field("Right Heading", "rightHeading")}
              <h3 className="text-sm text-[#aaa] mt-6 mb-1">Contact Items</h3>
              {draft.items?.map((item, i) => (
                <div
                  key={i}
                  className="bg-[#161616] rounded-lg p-2.5 flex flex-wrap gap-2 items-center"
                >
                  <input
                    value={item.label}
                    onChange={(e) => update(`items.${i}.label`, e.target.value)}
                    className={`${inputCls} w-36`}
                    placeholder="Label"
                  />
                  <input
                    value={item.value}
                    onChange={(e) => update(`items.${i}.value`, e.target.value)}
                    className={inputCls}
                    placeholder="Value"
                  />
                  <input
                    value={item.href}
                    onChange={(e) => update(`items.${i}.href`, e.target.value)}
                    className={inputCls}
                    placeholder="href"
                  />
                  <label className="text-xs text-[#aaa] flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={!!item.external}
                      onChange={(e) =>
                        update(`items.${i}.external`, e.target.checked)
                      }
                    />
                    external
                  </label>
                  <button
                    onClick={() => listItem("items", i)}
                    className={smallBtnCls}
                  >
                    +
                  </button>
                  <button
                    onClick={() => delItem("items", i)}
                    className={smallBtnCls}
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                onClick={() =>
                  addItem("items", {
                    label: "New",
                    value: "",
                    href: "",
                    external: false,
                  })
                }
                className={`${smallBtnCls} mt-2`}
              >
                + Add Contact Item
              </button>
            </div>
          )}

          {/* ── SOCIAL ── */}
          {activeKey === "social" && (
            <div className="space-y-2">
              {draft.links?.map((link, i) => (
                <div
                  key={i}
                  className="bg-[#161616] rounded-lg p-2.5 flex flex-wrap gap-2 items-center"
                >
                  <select
                    value={link.type}
                    onChange={(e) => update(`links.${i}.type`, e.target.value)}
                    className={`${inputCls} w-32`}
                  >
                    <option value="icon">Devicon Class</option>
                    <option value="material">Material Icon</option>
                  </select>
                  <input
                    value={
                      link.type === "material" ? link.iconName : link.className
                    }
                    onChange={(e) =>
                      update(
                        `links.${i}.${link.type === "material" ? "iconName" : "className"}`,
                        e.target.value,
                      )
                    }
                    className={`${inputCls} w-52`}
                    placeholder={
                      link.type === "material"
                        ? "mail"
                        : "devicon-github-original"
                    }
                  />
                  <input
                    value={link.href}
                    onChange={(e) => update(`links.${i}.href`, e.target.value)}
                    className={inputCls}
                    placeholder="https://..."
                  />
                  <input
                    value={link.label}
                    onChange={(e) => update(`links.${i}.label`, e.target.value)}
                    className={`${inputCls} w-28`}
                    placeholder="Label"
                  />
                  <label className="text-xs text-[#aaa] flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={!!link.external}
                      onChange={(e) =>
                        update(`links.${i}.external`, e.target.checked)
                      }
                    />
                    external
                  </label>
                  <button
                    onClick={() => listItem("links", i)}
                    className={smallBtnCls}
                  >
                    +
                  </button>
                  <button
                    onClick={() => delItem("links", i)}
                    className={smallBtnCls}
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                onClick={() =>
                  addItem("links", {
                    type: "icon",
                    className: "devicon-react-original",
                    href: "",
                    label: "New",
                    external: true,
                  })
                }
                className={`${smallBtnCls} mt-2`}
              >
                + Add Social Link
              </button>
            </div>
          )}

          <div className="mt-8">
            <button
              onClick={handleSave}
              disabled={saving}
              className={`${btnCls} bg-blueviolet text-white disabled:opacity-50`}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
