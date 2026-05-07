import { BookOpen, Download, ExternalLink, Mail, ShieldCheck, UploadCloud, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import PageTransition from "../components/PageTransition.jsx";
import ResourceCard from "../components/ResourceCard.jsx";
import { useAuth } from "../contexts/AuthContext.jsx";
import api from "../services/api.js";

const ProfilePage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(user);
  const [uploads, setUploads] = useState([]);
  const [downloads, setDownloads] = useState([]);
  const [activeTab, setActiveTab] = useState("uploads");
  const [formData, setFormData] = useState({
    name: user?.name || "",
    department: user?.department || "",
  });
  const [message, setMessage] = useState("");

  const loadLibrary = async () => {
    const [uploadResponse, downloadResponse] = await Promise.all([
      api.get("/users/me/resources"),
      api.get("/users/me/downloads"),
    ]);
    setUploads(uploadResponse.data);
    setDownloads(downloadResponse.data);
  };

  useEffect(() => {
    loadLibrary().catch(() => {
      setUploads([]);
      setDownloads([]);
    });
  }, []);

  useEffect(() => {
    setFormData({
      name: profile?.name ?? "",
      department: profile?.department ?? "",
    });
  }, [profile]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const response = await api.put("/users/me", formData);
      setProfile(response.data.user);
      setMessage("Profile updated successfully");
    } catch {
      setMessage("Update failed. Please try again.");
    }
  };

  const handleOpenResource = (item) => {
    if (!item?._id) return;
    window.open(`/resources/${item._id}/view`, "_blank", "noopener,noreferrer");
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(`Delete "${item.title}" permanently?`);
    if (!confirmed) return;
    await api.delete(`/resources/${item._id}`);
    setUploads((current) => current.filter((resource) => resource._id !== item._id));
  };

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <section className="glass-card rounded-[28px] p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-5">
            <div className="brand-gradient flex h-20 w-20 items-center justify-center rounded-[24px] text-3xl font-black text-white">
              {profile?.name?.[0]?.toUpperCase() || "U"}
            </div>
            <div>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-brand-600 dark:text-blue-200">
                Student Profile
              </p>
              <h1 className="mt-2 text-4xl font-black text-slate-950 dark:text-white">
                {profile?.name || "User"}
              </h1>
              <p className="mt-2 flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <Mail size={16} /> {profile?.email}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              ["Uploads", uploads.length, UploadCloud],
              ["Downloads", downloads.length, Download],
              ["Role", profile?.role || "student", ShieldCheck],
            ].map(([label, value, Icon]) => (
              <div key={label} className="rounded-2xl bg-blue-50 px-4 py-3 text-center dark:bg-blue-500/10">
                <Icon className="mx-auto text-brand-600 dark:text-blue-200" size={20} />
                <p className="mt-2 text-lg font-black text-slate-950 dark:text-white">{value}</p>
                <p className="text-xs font-bold text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-8 lg:grid-cols-[360px_1fr]">
        <aside className="space-y-5">
          <form onSubmit={handleSave} className="glass-card rounded-2xl p-6">
            <h2 className="flex items-center gap-2 text-xl font-black text-slate-950 dark:text-white">
              <UserRound size={20} /> Profile settings
            </h2>
            <label className="mt-6 block">
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Full name</span>
              <input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-shell mt-2"
              />
            </label>
            <label className="mt-5 block">
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Department</span>
              <input
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="input-shell mt-2"
              />
            </label>
            <button type="submit" className="primary-btn mt-6 w-full">Save changes</button>
            {message && <p className="mt-4 text-sm font-semibold text-slate-500">{message}</p>}
          </form>

          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-black text-slate-950 dark:text-white">Account details</h2>
            <div className="mt-5 space-y-4 text-sm">
              <p className="flex justify-between gap-4"><span className="text-slate-500">Department</span><b>{profile?.department || "Not set"}</b></p>
              <p className="flex justify-between gap-4"><span className="text-slate-500">Role</span><b>{profile?.role || "student"}</b></p>
              <p className="flex justify-between gap-4"><span className="text-slate-500">Uploaded</span><b>{uploads.length}</b></p>
              <p className="flex justify-between gap-4"><span className="text-slate-500">Downloaded</span><b>{downloads.length}</b></p>
            </div>
          </div>
        </aside>

        <div className="space-y-5">
          <div className="glass-card flex flex-wrap gap-3 rounded-2xl p-3">
            {[
              ["uploads", "My Uploaded Resources", UploadCloud],
              ["downloads", "My Downloads", Download],
            ].map(([key, label, Icon]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-black transition ${
                  activeTab === key
                    ? "bg-brand-600 text-white"
                    : "text-slate-600 hover:bg-blue-50 dark:text-slate-300 dark:hover:bg-white/10"
                }`}
              >
                <Icon size={17} />
                {label}
              </button>
            ))}
          </div>

          {activeTab === "uploads" ? (
            <section>
              {uploads.length ? (
                <div className="grid gap-5 xl:grid-cols-2">
                  {uploads.map((item) => (
                    <ResourceCard
                      key={item._id}
                      item={item}
                      onOpen={handleOpenResource}
                      onDelete={handleDelete}
                      canDelete
                      actionLabel="Open resource"
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={UploadCloud}
                  title="No uploads yet"
                  copy="Resources you upload will appear here, with download and delete controls."
                />
              )}
            </section>
          ) : (
            <section className="glass-card rounded-2xl p-5">
              <h2 className="mb-5 flex items-center gap-2 text-xl font-black text-slate-950 dark:text-white">
                <BookOpen size={20} /> Download history
              </h2>
              {downloads.length ? (
                <div className="space-y-3">
                  {downloads.map((item) => (
                    <div key={item._id} className="flex flex-col gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-white/5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="font-black text-slate-950 dark:text-white">
                          {item.resource?.title || "Deleted resource"}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                          {item.resource?.department || "Unknown department"} • {new Date(item.createdAt || item.downloadedAt).toLocaleString()}
                        </p>
                      </div>
                      {item.resource?._id && (
                        <button onClick={() => handleOpenResource(item.resource)} className="secondary-btn">
                          <ExternalLink size={17} />
                          Open resource
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={Download}
                  title="No downloads yet"
                  copy="When you download a resource, it will be listed here."
                />
              )}
            </section>
          )}
        </div>
      </section>
    </PageTransition>
  );
};

const EmptyState = ({ icon: Icon, title, copy }) => (
  <div className="glass-card rounded-2xl p-10 text-center">
    <Icon className="mx-auto text-brand-600" size={38} />
    <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">{title}</h2>
    <p className="mt-2 text-slate-600 dark:text-slate-400">{copy}</p>
  </div>
);

export default ProfilePage;
