import mammoth from "mammoth";
import { Download, FileQuestion, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageTransition from "../components/PageTransition.jsx";
import api from "../services/api.js";

const ResourceViewerPage = () => {
  const { id } = useParams();
  const [resource, setResource] = useState(null);
  const [viewer, setViewer] = useState({ type: "loading", content: "" });
  const openUrl = `${api.defaults.baseURL.replace(/\/$/, "")}/resources/${id}/open`;

  useEffect(() => {
    const load = async () => {
      try {
        const meta = await api.get(`/resources/${id}`);
        setResource(meta.data);
        const type = meta.data.fileType || "";

        if (type.includes("pdf")) {
          setViewer({ type: "frame", content: openUrl });
          return;
        }

        if (type.includes("image")) {
          setViewer({ type: "image", content: openUrl });
          return;
        }

        if (type.includes("text") || type.includes("csv")) {
          const response = await fetch(openUrl);
          setViewer({ type: "text", content: await response.text() });
          return;
        }

        if (type.includes("wordprocessingml") || type.includes("msword")) {
          const response = await fetch(openUrl);
          const arrayBuffer = await response.arrayBuffer();
          const result = await mammoth.convertToHtml({ arrayBuffer });
          setViewer({ type: "docx", content: result.value });
          return;
        }

        setViewer({ type: "unsupported", content: "" });
      } catch (error) {
        setViewer({ type: "error", content: "Could not open this resource." });
      }
    };

    load();
  }, [id, openUrl]);

  return (
    <PageTransition className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <section className="glass-card mb-5 flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-brand-600 dark:text-blue-200">
            Resource Viewer
          </p>
          <h1 className="mt-2 text-2xl font-black text-slate-950 dark:text-white">
            {resource?.title || "Opening resource"}
          </h1>
          {resource && (
            <p className="mt-1 text-sm text-slate-500">
              {resource.department} / {resource.subject}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={openUrl} target="_blank" rel="noreferrer" className="secondary-btn">
            <Download size={17} />
            Original file
          </a>
          <Link to="/profile" className="primary-btn">
            Back to profile
          </Link>
        </div>
      </section>

      <section className="glass-card min-h-[70vh] overflow-hidden rounded-2xl p-4">
        {viewer.type === "loading" && (
          <div className="flex min-h-[60vh] items-center justify-center gap-3 text-slate-500">
            <Loader2 className="animate-spin" size={22} />
            Opening resource...
          </div>
        )}

        {viewer.type === "frame" && (
          <iframe title={resource?.title || "Resource"} src={viewer.content} className="h-[75vh] w-full rounded-xl bg-white" />
        )}

        {viewer.type === "image" && (
          <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 dark:bg-slate-950">
            <img src={viewer.content} alt={resource?.title || "Resource"} className="max-h-[72vh] max-w-full rounded-xl object-contain" />
          </div>
        )}

        {viewer.type === "text" && (
          <pre className="max-h-[75vh] overflow-auto whitespace-pre-wrap rounded-xl bg-slate-950 p-5 text-sm leading-7 text-slate-100">
            {viewer.content}
          </pre>
        )}

        {viewer.type === "docx" && (
          <article
            className="prose prose-slate max-w-none rounded-xl bg-white p-8 dark:prose-invert dark:bg-slate-950"
            dangerouslySetInnerHTML={{ __html: viewer.content }}
          />
        )}

        {(viewer.type === "unsupported" || viewer.type === "error") && (
          <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
            <FileQuestion className="text-brand-600" size={42} />
            <h2 className="mt-4 text-2xl font-black text-slate-950 dark:text-white">
              Preview is not available for this file type
            </h2>
            <p className="mt-2 max-w-md text-slate-600 dark:text-slate-400">
              PDFs, images, text, CSV, and DOCX files can open inside CampusHub. Use Original file for this format.
            </p>
          </div>
        )}
      </section>
    </PageTransition>
  );
};

export default ResourceViewerPage;
