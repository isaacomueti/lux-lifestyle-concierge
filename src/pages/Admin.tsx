import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { isAdminLoggedIn, clearAdminToken, adminApi } from "@/lib/admin-auth";
import luxLogo from "@/assets/lux-logo.png";

type Tab = "content" | "team" | "collections" | "testimonials";

interface ContentRow {
  id: string;
  section: string;
  key: string;
  value: string;
}

interface TeamRow {
  id: string;
  name: string;
  role: string;
  bio: string;
  image_url: string | null;
  instagram_url: string | null;
  sort_order: number;
}

interface CollectionRow {
  id: string;
  slug: string;
  name: string;
  category: string;
  collection_label: string;
  description: string;
  image_url: string | null;
  image_hover_url: string | null;
  meta: string | null;
  sort_order: number;
}

interface TestimonialRow {
  id: string;
  quote: string;
  author_name: string;
  author_detail: string;
  sort_order: number;
}

const Admin = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("content");
  const [content, setContent] = useState<ContentRow[]>([]);
  const [team, setTeam] = useState<TeamRow[]>([]);
  const [collections, setCollections] = useState<CollectionRow[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialRow[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!isAdminLoggedIn()) {
      navigate("/admin/login");
      return;
    }
    loadAll();
  }, [navigate]);

  const loadAll = async () => {
    try {
      const [c, t, col, test] = await Promise.all([
        adminApi("list", "site_content"),
        adminApi("list", "team_members"),
        adminApi("list", "cms_collections"),
        adminApi("list", "testimonials"),
      ]);
      setContent(c || []);
      setTeam(t || []);
      setCollections(col || []);
      setTestimonials(test || []);
    } catch (err) {
      if ((err as Error).message === "Session expired") {
        navigate("/admin/login");
      }
    }
  };

  const showMessage = (msg: string) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleUploadImage = async (file: File): Promise<string | null> => {
    setUploading(true);
    try {
      const reader = new FileReader();
      const base64 = await new Promise<string>((resolve) => {
        reader.onload = () => {
          const result = reader.result as string;
          resolve(result.split(",")[1]);
        };
        reader.readAsDataURL(file);
      });

      const result = await adminApi("upload", "site_content", {
        fileName: `${Date.now()}-${file.name}`,
        fileData: base64,
        contentType: file.type,
      });
      return result.url;
    } catch {
      showMessage("Upload failed");
      return null;
    } finally {
      setUploading(false);
    }
  };

  // Content section
  const saveContent = async (row: ContentRow) => {
    setSaving(true);
    try {
      if (row.id) {
        await adminApi("update", "site_content", row);
      } else {
        await adminApi("upsert", "site_content", row);
      }
      showMessage("Saved!");
      loadAll();
    } catch {
      showMessage("Error saving");
    }
    setSaving(false);
  };

  const addContent = () => {
    setContent((prev) => [...prev, { id: "", section: "", key: "", value: "" }]);
  };

  const deleteRow = async (table: string, id: string) => {
    if (!confirm("Delete this item?")) return;
    try {
      await adminApi("delete", table, { id });
      showMessage("Deleted");
      loadAll();
    } catch {
      showMessage("Error deleting");
    }
  };

  // Team
  const saveTeam = async (row: TeamRow) => {
    setSaving(true);
    try {
      if (row.id) {
        await adminApi("update", "team_members", row);
      } else {
        const { id, ...rest } = row;
        await adminApi("create", "team_members", rest);
      }
      showMessage("Saved!");
      loadAll();
    } catch {
      showMessage("Error saving");
    }
    setSaving(false);
  };

  const addTeam = () => {
    setTeam((prev) => [...prev, { id: "", name: "", role: "", bio: "", image_url: null, instagram_url: null, sort_order: prev.length }]);
  };

  // Collections
  const saveCollection = async (row: CollectionRow) => {
    setSaving(true);
    try {
      if (row.id) {
        await adminApi("update", "cms_collections", row);
      } else {
        const { id, ...rest } = row;
        await adminApi("create", "cms_collections", rest);
      }
      showMessage("Saved!");
      loadAll();
    } catch {
      showMessage("Error saving");
    }
    setSaving(false);
  };

  const addCollection = () => {
    setCollections((prev) => [...prev, {
      id: "", slug: "", name: "", category: "", collection_label: "",
      description: "", image_url: null, image_hover_url: null, meta: null, sort_order: prev.length,
    }]);
  };

  // Testimonials
  const saveTestimonial = async (row: TestimonialRow) => {
    setSaving(true);
    try {
      if (row.id) {
        await adminApi("update", "testimonials", row);
      } else {
        const { id, ...rest } = row;
        await adminApi("create", "testimonials", rest);
      }
      showMessage("Saved!");
      loadAll();
    } catch {
      showMessage("Error saving");
    }
    setSaving(false);
  };

  const addTestimonial = () => {
    setTestimonials((prev) => [...prev, { id: "", quote: "", author_name: "", author_detail: "", sort_order: prev.length }]);
  };

  const logout = () => {
    clearAdminToken();
    navigate("/admin/login");
  };

  const tabs: { key: Tab; label: string }[] = [
    { key: "content", label: "Site Content" },
    { key: "team", label: "Team" },
    { key: "collections", label: "Collections" },
    { key: "testimonials", label: "Testimonials" },
  ];

  const inputClass = "w-full font-sans text-[13px] md:text-[13px] text-[12px] bg-[hsl(30,8%,12%)] border border-[hsla(0,0%,100%,0.08)] px-2.5 md:px-3 py-2 md:py-2.5 text-warm outline-none focus:border-gold/40 transition-colors";
  const textareaClass = inputClass + " min-h-[60px] md:min-h-[80px] resize-y";
  const labelClass = "font-sans font-extralight text-[8px] md:text-[9px] tracking-[0.35em] uppercase text-stone mb-1 md:mb-1.5 block";
  const cardClass = "bg-[hsl(30,8%,9%)] border border-[hsla(0,0%,100%,0.06)] p-3 md:p-6 mb-3 md:mb-4";
  const btnSave = "btn-lux btn-lux-gold text-[9px] py-2 md:py-2.5 px-4 md:px-5";
  const btnDanger = "font-sans text-[10px] text-destructive cursor-pointer hover:underline";
  const btnAdd = "btn-lux btn-lux-outline text-[9px] py-2 md:py-2.5 px-4 md:px-5 border-gold/30 text-gold";

  return (
    <div className="min-h-screen bg-ink">
      {/* Header */}
      <div className="border-b border-[hsla(0,0%,100%,0.06)] px-4 md:px-6 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 md:gap-0">
        <div className="flex items-center gap-4">
          <img src={luxLogo} alt="LUX" className="h-7 w-auto invert brightness-200" />
          <span className="font-sans font-extralight text-[10px] md:text-[9px] tracking-[0.4em] uppercase text-gold/60">Admin</span>
        </div>
        <div className="flex items-center gap-4 md:gap-6 mt-2 md:mt-0">
          {message && <span className="font-sans text-[12px] md:text-[11px] text-gold">{message}</span>}
          {uploading && <span className="font-sans text-[12px] md:text-[11px] text-gold/60">Uploading...</span>}
          <button onClick={logout} className="font-sans font-extralight text-[10px] md:text-[9px] tracking-[0.3em] uppercase text-stone hover:text-warm cursor-pointer">
            Logout
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <div className="w-full md:w-52 border-b md:border-b-0 md:border-r border-[hsla(0,0%,100%,0.06)] min-h-[auto] md:min-h-[calc(100vh-57px)] p-2 md:p-4 flex md:block flex-row overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`block w-full md:w-auto text-left font-sans text-[13px] md:text-[12px] px-2 md:px-3 py-2 mb-1 md:mb-1 mr-2 md:mr-0 transition-colors cursor-pointer ${
                tab === t.key ? "text-gold bg-[hsla(39,52%,47%,0.08)]" : "text-stone hover:text-warm"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Main */}
        <div className="flex-1 p-3 md:p-8 max-w-full md:max-w-[900px]">
          {/* Content Tab */}
          {tab === "content" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-[28px] text-warm">Site Content</h2>
                <button onClick={addContent} className={btnAdd}>+ Add Entry</button>
              </div>
              <p className="font-sans text-[11px] text-stone mb-6">
                Key-value pairs for editable text on the site. Use section/key to target specific areas (e.g. "home_hero" / "tagline").
              </p>
              {content.map((row, i) => (
                <div key={row.id || `new-${i}`} className={cardClass}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3 mb-3">
                    <div>
                      <label className={labelClass}>Section</label>
                      <input className={inputClass} value={row.section} onChange={(e) => {
                        const updated = [...content];
                        updated[i] = { ...row, section: e.target.value };
                        setContent(updated);
                      }} placeholder="e.g. home_hero" />
                    </div>
                    <div>
                      <label className={labelClass}>Key</label>
                      <input className={inputClass} value={row.key} onChange={(e) => {
                        const updated = [...content];
                        updated[i] = { ...row, key: e.target.value };
                        setContent(updated);
                      }} placeholder="e.g. tagline" />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className={labelClass}>Value</label>
                    <textarea className={textareaClass} value={row.value} onChange={(e) => {
                      const updated = [...content];
                      updated[i] = { ...row, value: e.target.value };
                      setContent(updated);
                    }} />
                  </div>
                  <div className="flex items-center gap-4">
                    <button onClick={() => saveContent(row)} disabled={saving} className={btnSave}>Save</button>
                    {row.id && <button onClick={() => deleteRow("site_content", row.id)} className={btnDanger}>Delete</button>}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Team Tab */}
          {tab === "team" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-[28px] text-warm">Team Members</h2>
                <button onClick={addTeam} className={btnAdd}>+ Add Member</button>
              </div>
              {team.map((row, i) => (
                <div key={row.id || `new-${i}`} className={cardClass}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3 mb-3">
                    <div>
                      <label className={labelClass}>Name</label>
                      <input className={inputClass} value={row.name} onChange={(e) => {
                        const updated = [...team];
                        updated[i] = { ...row, name: e.target.value };
                        setTeam(updated);
                      }} />
                    </div>
                    <div>
                      <label className={labelClass}>Role</label>
                      <input className={inputClass} value={row.role} onChange={(e) => {
                        const updated = [...team];
                        updated[i] = { ...row, role: e.target.value };
                        setTeam(updated);
                      }} />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className={labelClass}>Bio</label>
                    <textarea className={textareaClass} value={row.bio} onChange={(e) => {
                      const updated = [...team];
                      updated[i] = { ...row, bio: e.target.value };
                      setTeam(updated);
                    }} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3 mb-3">
                    <div>
                      <label className={labelClass}>Image URL</label>
                      <div className="flex gap-2">
                        <input className={inputClass} value={row.image_url || ""} onChange={(e) => {
                          const updated = [...team];
                          updated[i] = { ...row, image_url: e.target.value };
                          setTeam(updated);
                        }} />
                        <label className="btn-lux btn-lux-outline text-[8px] py-2 px-3 cursor-pointer whitespace-nowrap border-gold/30 text-gold">
                          Upload
                          <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const url = await handleUploadImage(file);
                            if (url) {
                              const updated = [...team];
                              updated[i] = { ...row, image_url: url };
                              setTeam(updated);
                            }
                          }} />
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Instagram URL</label>
                      <input className={inputClass} value={row.instagram_url || ""} onChange={(e) => {
                        const updated = [...team];
                        updated[i] = { ...row, instagram_url: e.target.value || null };
                        setTeam(updated);
                      }} />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className={labelClass}>Sort Order</label>
                    <input type="number" className={inputClass + " w-20"} value={row.sort_order} onChange={(e) => {
                      const updated = [...team];
                      updated[i] = { ...row, sort_order: parseInt(e.target.value) || 0 };
                      setTeam(updated);
                    }} />
                  </div>
                  {row.image_url && (
                    <img src={row.image_url} alt={row.name} className="w-16 h-16 object-cover mb-3" />
                  )}
                  <div className="flex items-center gap-4">
                    <button onClick={() => saveTeam(row)} disabled={saving} className={btnSave}>Save</button>
                    {row.id && <button onClick={() => deleteRow("team_members", row.id)} className={btnDanger}>Delete</button>}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Collections Tab */}
          {tab === "collections" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-[28px] text-warm">Collections</h2>
                <button onClick={addCollection} className={btnAdd}>+ Add Collection</button>
              </div>
              {collections.map((row, i) => (
                <div key={row.id || `new-${i}`} className={cardClass}>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3 mb-3">
                    <div>
                      <label className={labelClass}>Name</label>
                      <input className={inputClass} value={row.name} onChange={(e) => {
                        const updated = [...collections];
                        updated[i] = { ...row, name: e.target.value };
                        setCollections(updated);
                      }} />
                    </div>
                    <div>
                      <label className={labelClass}>Slug</label>
                      <input className={inputClass} value={row.slug} onChange={(e) => {
                        const updated = [...collections];
                        updated[i] = { ...row, slug: e.target.value };
                        setCollections(updated);
                      }} />
                    </div>
                    <div>
                      <label className={labelClass}>Category</label>
                      <input className={inputClass} value={row.category} onChange={(e) => {
                        const updated = [...collections];
                        updated[i] = { ...row, category: e.target.value };
                        setCollections(updated);
                      }} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3 mb-3">
                    <div>
                      <label className={labelClass}>Label</label>
                      <input className={inputClass} value={row.collection_label} onChange={(e) => {
                        const updated = [...collections];
                        updated[i] = { ...row, collection_label: e.target.value };
                        setCollections(updated);
                      }} />
                    </div>
                    <div>
                      <label className={labelClass}>Meta</label>
                      <input className={inputClass} value={row.meta || ""} onChange={(e) => {
                        const updated = [...collections];
                        updated[i] = { ...row, meta: e.target.value };
                        setCollections(updated);
                      }} />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className={labelClass}>Description</label>
                    <textarea className={textareaClass} value={row.description} onChange={(e) => {
                      const updated = [...collections];
                      updated[i] = { ...row, description: e.target.value };
                      setCollections(updated);
                    }} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3 mb-3">
                    <div>
                      <label className={labelClass}>Image URL</label>
                      <div className="flex gap-2">
                        <input className={inputClass} value={row.image_url || ""} onChange={(e) => {
                          const updated = [...collections];
                          updated[i] = { ...row, image_url: e.target.value };
                          setCollections(updated);
                        }} />
                        <label className="btn-lux btn-lux-outline text-[8px] py-2 px-3 cursor-pointer whitespace-nowrap border-gold/30 text-gold">
                          Upload
                          <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const url = await handleUploadImage(file);
                            if (url) {
                              const updated = [...collections];
                              updated[i] = { ...row, image_url: url };
                              setCollections(updated);
                            }
                          }} />
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className={labelClass}>Hover Image URL</label>
                      <div className="flex gap-2">
                        <input className={inputClass} value={row.image_hover_url || ""} onChange={(e) => {
                          const updated = [...collections];
                          updated[i] = { ...row, image_hover_url: e.target.value };
                          setCollections(updated);
                        }} />
                        <label className="btn-lux btn-lux-outline text-[8px] py-2 px-3 cursor-pointer whitespace-nowrap border-gold/30 text-gold">
                          Upload
                          <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            const url = await handleUploadImage(file);
                            if (url) {
                              const updated = [...collections];
                              updated[i] = { ...row, image_hover_url: url };
                              setCollections(updated);
                            }
                          }} />
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className={labelClass}>Sort Order</label>
                    <input type="number" className={inputClass + " w-20"} value={row.sort_order} onChange={(e) => {
                      const updated = [...collections];
                      updated[i] = { ...row, sort_order: parseInt(e.target.value) || 0 };
                      setCollections(updated);
                    }} />
                  </div>
                  <div className="flex gap-2">
                    {row.image_url && <img src={row.image_url} alt="" className="w-16 h-16 object-cover" />}
                    {row.image_hover_url && <img src={row.image_hover_url} alt="" className="w-16 h-16 object-cover" />}
                  </div>
                  <div className="flex items-center gap-4 mt-3">
                    <button onClick={() => saveCollection(row)} disabled={saving} className={btnSave}>Save</button>
                    {row.id && <button onClick={() => deleteRow("cms_collections", row.id)} className={btnDanger}>Delete</button>}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Testimonials Tab */}
          {tab === "testimonials" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-[28px] text-warm">Testimonials</h2>
                <button onClick={addTestimonial} className={btnAdd}>+ Add Testimonial</button>
              </div>
              {testimonials.map((row, i) => (
                <div key={row.id || `new-${i}`} className={cardClass}>
                  <div className="mb-3">
                    <label className={labelClass}>Quote</label>
                    <textarea className={textareaClass} value={row.quote} onChange={(e) => {
                      const updated = [...testimonials];
                      updated[i] = { ...row, quote: e.target.value };
                      setTestimonials(updated);
                    }} />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3 mb-3">
                    <div>
                      <label className={labelClass}>Author Name</label>
                      <input className={inputClass} value={row.author_name} onChange={(e) => {
                        const updated = [...testimonials];
                        updated[i] = { ...row, author_name: e.target.value };
                        setTestimonials(updated);
                      }} />
                    </div>
                    <div>
                      <label className={labelClass}>Detail</label>
                      <input className={inputClass} value={row.author_detail} onChange={(e) => {
                        const updated = [...testimonials];
                        updated[i] = { ...row, author_detail: e.target.value };
                        setTestimonials(updated);
                      }} />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className={labelClass}>Sort Order</label>
                    <input type="number" className={inputClass + " w-20"} value={row.sort_order} onChange={(e) => {
                      const updated = [...testimonials];
                      updated[i] = { ...row, sort_order: parseInt(e.target.value) || 0 };
                      setTestimonials(updated);
                    }} />
                  </div>
                  <div className="flex items-center gap-4">
                    <button onClick={() => saveTestimonial(row)} disabled={saving} className={btnSave}>Save</button>
                    {row.id && <button onClick={() => deleteRow("testimonials", row.id)} className={btnDanger}>Delete</button>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
