import { ArrowRight, CheckCircle2, CloudUpload, FileUp, Info, Tags } from "lucide-react";
import { useEffect, useState } from "react";
import PageTransition from "../components/PageTransition.jsx";
import { departments as fallbackDepartments, resourceTypes, subjects as fallbackSubjects } from "../data/mockData.js";
import api from "../services/api.js";

const UploadResourcePage = () => {
  const [step, setStep] = useState(1);
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [status, setStatus] = useState("");
  const [progress, setProgress] = useState(0);
  const [departments, setDepartments] = useState(fallbackDepartments);
  const [subjects, setSubjects] = useState(fallbackSubjects);
  const [form, setForm] = useState({
    title: "",
    category: "Notes",
    department: "Computer Science",
    subject: "Data Structures",
    semester: "",
    description: "",
    tags: "",
  });

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await api.get("/categories");
        if (response.data.departments?.length) setDepartments(response.data.departments.map((item) => item.name));
        if (response.data.subjects?.length) setSubjects(response.data.subjects.map((item) => item.name));
      } catch (err) {
        // Built-in categories keep the form useful during first setup.
      }
    };
    loadCategories();
  }, []);

  const handleFile = (selectedFile) => {
    setFile(selectedFile);
    setStatus(selectedFile ? `Ready: ${selectedFile.name}` : "");
  };

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!file) {
      setStep(2);
      setStatus("Please attach a file before submitting.");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));

    try {
      setStatus("Uploading to Cloudinary...");
      const response = await api.post("/resources", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (event) => setProgress(Math.round((event.loaded * 100) / event.total)),
      });
      setStatus(`Uploaded ${response.data.title}`);
      setStep(3);
      setProgress(0);
    } catch (err) {
      setStatus(err.response?.data?.message || "Upload failed. Check backend and Cloudinary settings.");
      setProgress(0);
    }
  };

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-5">
          <div className="glass-card rounded-2xl p-5">
            <h2 className="text-sm font-black uppercase tracking-[0.22em] text-slate-500">Menu</h2>
            {["Resource Details", "Upload File", "Review & Submit"].map((item, index) => (
              <button key={item} type="button" onClick={() => setStep(index + 1)} className={`mt-4 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold ${step === index + 1 ? "bg-blue-50 text-brand-600 dark:bg-blue-500/10 dark:text-blue-200" : "text-slate-600 dark:text-slate-300"}`}>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm dark:bg-white/10">{index + 1}</span>
                {item}
              </button>
            ))}
          </div>
          <div className="glass-card rounded-2xl p-5">
            <CloudUpload className="text-brand-600" size={36} />
            <h3 className="mt-4 font-black text-slate-950 dark:text-white">Share Knowledge, Grow Together.</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Upload helpful resources and make a difference.</p>
          </div>
        </aside>

        <section className="glass-card rounded-[28px] p-6 sm:p-8">
          <div>
            <h1 className="text-3xl font-black text-slate-950 dark:text-white">Upload Resource</h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Share your knowledge by uploading study materials for others.</p>
          </div>

          <div className="my-8 grid grid-cols-3 gap-3">
            {[1, 2, 3].map((number) => (
              <div key={number} className="flex items-center gap-3">
                <span className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-black ${step >= number ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-500 dark:bg-white/10"}`}>{number}</span>
                <div className={`h-1 flex-1 rounded-full ${step > number ? "bg-brand-600" : "bg-slate-200 dark:bg-white/10"}`} />
              </div>
            ))}
          </div>

          <form onSubmit={handleUpload} className="space-y-6">
            {step === 1 && (
              <div className="grid gap-5 md:grid-cols-2">
                <label><span className="text-sm font-bold">Title of Resource *</span><input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-shell mt-2" placeholder="Enter resource title" /></label>
                <label><span className="text-sm font-bold">Resource Type *</span><select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-shell mt-2">{resourceTypes.map((item) => <option key={item}>{item}</option>)}</select></label>
                <label><span className="text-sm font-bold">Department *</span><select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="input-shell mt-2">{departments.map((item) => <option key={item}>{item}</option>)}</select></label>
                <label><span className="text-sm font-bold">Subject *</span><select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input-shell mt-2">{subjects.map((item) => <option key={item}>{item}</option>)}</select></label>
                <label><span className="text-sm font-bold">Semester / Year</span><input value={form.semester} onChange={(e) => setForm({ ...form, semester: e.target.value })} className="input-shell mt-2" placeholder="e.g. Semester 3" /></label>
                <label><span className="text-sm font-bold">Description</span><textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-shell mt-2 min-h-[104px]" placeholder="Enter a short description" /></label>
                <label className="md:col-span-2"><span className="flex items-center gap-2 text-sm font-bold"><Tags size={16} /> Tags</span><input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} className="input-shell mt-2" placeholder="data structures, notes, unit 1" /></label>
              </div>
            )}

            {step === 2 && (
              <label
                onDragOver={(event) => { event.preventDefault(); setDragActive(true); }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(event) => { event.preventDefault(); setDragActive(false); handleFile(event.dataTransfer.files?.[0] ?? null); }}
                className={`flex min-h-[260px] cursor-pointer flex-col items-center justify-center rounded-[28px] border-2 border-dashed p-8 text-center transition ${dragActive ? "border-brand-600 bg-blue-50 dark:bg-blue-500/10" : "border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/5"}`}
              >
                <FileUp size={46} className="text-brand-600" />
                <h2 className="mt-5 text-2xl font-black text-slate-950 dark:text-white">Drag and drop your file</h2>
                <p className="mt-2 text-slate-600 dark:text-slate-400">PDF, DOCX, PPTX, ZIP, or image files up to your Multer limit.</p>
                <input type="file" onChange={(e) => handleFile(e.target.files?.[0] ?? null)} className="hidden" />
                {file && <p className="mt-5 rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-brand-600 dark:bg-blue-500/10">{file.name}</p>}
              </label>
            )}

            {step === 3 && (
              <div className="rounded-[28px] bg-slate-50 p-6 dark:bg-white/5">
                <CheckCircle2 className="text-emerald-500" size={44} />
                <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">Ready to submit</h2>
                <p className="mt-2 text-slate-600 dark:text-slate-400">{form.title || "Untitled resource"} will be uploaded under {form.department} / {form.subject}.</p>
              </div>
            )}

            {progress > 0 && <div className="rounded-full bg-slate-100 p-1 dark:bg-white/10"><div className="brand-gradient h-2 rounded-full" style={{ width: `${progress}%` }} /></div>}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-white/10">
              <p className="flex items-center gap-2 text-sm font-semibold text-slate-500"><Info size={16} /> {status || "Make sure the content is original or shareable."}</p>
              <div className="flex gap-3">
                {step > 1 && <button type="button" onClick={() => setStep(step - 1)} className="secondary-btn">Back</button>}
                {step < 3 ? <button type="button" onClick={() => setStep(step + 1)} className="primary-btn">Next <ArrowRight size={17} /></button> : <button type="submit" className="primary-btn">Submit Resource</button>}
              </div>
            </div>
          </form>
        </section>
      </div>
    </PageTransition>
  );
};

export default UploadResourcePage;
