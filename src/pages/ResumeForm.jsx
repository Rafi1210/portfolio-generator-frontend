import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function ResumeForm() {
  const [portfolio, setPortfolio] = useState({
    full_name: "",
    email: "",
    phone: "",
    photo_url: "",
    bio: "",
    soft_skills: "",
    technical_skills: "",
    academic: [],
    experience: [],
    projects: []
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPortfolio() {
      const { data: sessionData } = await supabase.auth.getSession();
      const userId = sessionData?.session?.user?.id;
      if (!userId) return;

      const { data, error } = await supabase
        .from("portfolios")
        .select("*")
        .eq("user_id", userId)
        .single();

      if (error && error.code !== "PGRST116") {
        alert("Error fetching portfolio: " + error.message);
      } else if (data) {
        setPortfolio(data);
      }
      setLoading(false);
    }
    fetchPortfolio();
  }, []);

  function handleChange(e) {
    setPortfolio({ ...portfolio, [e.target.name]: e.target.value });
  }

  function handleArrayChange(section, index, field, value) {
    const updated = [...portfolio[section]];
    updated[index][field] = value;
    setPortfolio({ ...portfolio, [section]: updated });
  }

  function addSectionItem(section) {
    const template =
      section === "academic"
        ? { institute: "", degree: "", year: "", grade: "" }
        : section === "experience"
        ? { company: "", start: "", end: "", responsibilities: "" }
        : { title: "", description: "", link: "" };

    setPortfolio({
      ...portfolio,
      [section]: [...portfolio[section], template]
    });
  }

  async function handleSave(e) {
    e.preventDefault();
    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData?.session?.user?.id;
    if (!userId) return alert("User not authenticated.");

    const { error } = await supabase
      .from("portfolios")
      .upsert({ ...portfolio, user_id: userId }, { onConflict: ["user_id"] });

    if (error) alert("Error saving: " + error.message);
    else alert("Portfolio saved successfully!");
  }

  async function generatePDF() {
    const preview = document.getElementById("resume-preview");
    if (!preview) return alert("Preview not found!");

    preview.style.display = "block";

    const canvas = await html2canvas(preview, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const imgWidth = 210;
    const pageHeight = 297;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`${portfolio.full_name || "resume"}.pdf`);
  }

  if (loading) return <div className="p-4 text-center text-gray-500">Loading portfolio...</div>;

  return (
    <div className="p-8 max-w-6xl mx-auto bg-gray-50 rounded-2xl shadow-lg">
      <h1 className="text-4xl font-extrabold text-center mb-8 text-indigo-700">
        ✨ Resume Builder
      </h1>

      <form onSubmit={handleSave} className="space-y-10">
        {/* PERSONAL INFO */}
        <FormSection title="👤 Personal Info">
          <Input name="full_name" label="Full Name" value={portfolio.full_name} onChange={handleChange} required />
          <Input name="email" label="Email" value={portfolio.email} onChange={handleChange} />
          <Input name="phone" label="Phone" value={portfolio.phone} onChange={handleChange} />
          <Textarea name="bio" label="Short Bio" value={portfolio.bio} onChange={handleChange} />
        </FormSection>

        {/* SKILLS */}
        <FormSection title="💡 Skills">
          <Textarea name="soft_skills" label="Soft Skills" value={portfolio.soft_skills} onChange={handleChange} />
          <Textarea name="technical_skills" label="Technical Skills" value={portfolio.technical_skills} onChange={handleChange} />
        </FormSection>

        {/* ACADEMIC */}
        <FormSection title="🎓 Academic Background">
          {portfolio.academic.map((item, i) => (
            <div key={i} className="grid md:grid-cols-2 gap-3 p-4 bg-white rounded-xl shadow-sm border">
              <Input placeholder="Institute" value={item.institute} onChange={e => handleArrayChange("academic", i, "institute", e.target.value)} />
              <Input placeholder="Degree" value={item.degree} onChange={e => handleArrayChange("academic", i, "degree", e.target.value)} />
              <Input placeholder="Year" value={item.year} onChange={e => handleArrayChange("academic", i, "year", e.target.value)} />
              <Input placeholder="Grade" value={item.grade} onChange={e => handleArrayChange("academic", i, "grade", e.target.value)} />
            </div>
          ))}
          <AddButton onClick={() => addSectionItem("academic")} />
        </FormSection>

        {/* EXPERIENCE */}
        <FormSection title="💼 Work Experience">
          {portfolio.experience.map((item, i) => (
            <div key={i} className="grid md:grid-cols-2 gap-3 p-4 bg-white rounded-xl shadow-sm border">
              <Input placeholder="Company" value={item.company} onChange={e => handleArrayChange("experience", i, "company", e.target.value)} />
              <Input type="date" label="Start Date" value={item.start} onChange={e => handleArrayChange("experience", i, "start", e.target.value)} />
              <Input type="date" label="End Date" value={item.end} onChange={e => handleArrayChange("experience", i, "end", e.target.value)} />
              <Textarea placeholder="Responsibilities" value={item.responsibilities} onChange={e => handleArrayChange("experience", i, "responsibilities", e.target.value)} />
            </div>
          ))}
          <AddButton onClick={() => addSectionItem("experience")} />
        </FormSection>

        {/* PROJECTS */}
        <FormSection title="🚀 Projects / Publications">
          {portfolio.projects.map((item, i) => (
            <div key={i} className="grid md:grid-cols-2 gap-3 p-4 bg-white rounded-xl shadow-sm border">
              <Input placeholder="Title" value={item.title} onChange={e => handleArrayChange("projects", i, "title", e.target.value)} />
              <Input placeholder="Link" value={item.link} onChange={e => handleArrayChange("projects", i, "link", e.target.value)} />
              <Textarea placeholder="Description" value={item.description} onChange={e => handleArrayChange("projects", i, "description", e.target.value)} />
            </div>
          ))}
          <AddButton onClick={() => addSectionItem("projects")} />
        </FormSection>

        {/* ACTION BUTTONS */}
        <div className="flex flex-wrap gap-4 justify-center pt-6">
          <button type="submit" className="px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition">
            💾 Save Portfolio
          </button>
          <button type="button" onClick={generatePDF} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition">
            ⬇️ Download PDF
          </button>
        </div>
      </form>

      {/* === PREVIEW === */}
      <div id="resume-preview" className="mt-16 p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
        <h1 className="text-3xl font-bold text-center mb-2 text-indigo-700">{portfolio.full_name}</h1>
        <p className="text-center text-gray-600 mb-4">
          {portfolio.email} | {portfolio.phone}
        </p>
        <p className="italic text-gray-700 mb-6 text-center">{portfolio.bio}</p>

        <h2 className="text-xl font-semibold border-b border-indigo-200 mb-2 text-indigo-700">Skills</h2>
        <p><strong>Soft:</strong> {portfolio.soft_skills}</p>
        <p><strong>Technical:</strong> {portfolio.technical_skills}</p>

        {portfolio.academic.length > 0 && (
          <>
            <h2 className="text-xl font-semibold border-b border-indigo-200 mt-4 mb-2 text-indigo-700">Academic Background</h2>
            {portfolio.academic.map((a, i) => (
              <div key={i} className="mb-2">
                <p><strong>{a.institute}</strong> — {a.degree} ({a.year}) | Grade: {a.grade}</p>
              </div>
            ))}
          </>
        )}

        {portfolio.experience.length > 0 && (
          <>
            <h2 className="text-xl font-semibold border-b border-indigo-200 mt-4 mb-2 text-indigo-700">Work Experience</h2>
            {portfolio.experience.map((e, i) => (
              <div key={i} className="mb-2">
                <p><strong>{e.company}</strong> ({e.start} - {e.end})</p>
                <p className="text-sm text-gray-700">{e.responsibilities}</p>
              </div>
            ))}
          </>
        )}

        {portfolio.projects.length > 0 && (
          <>
            <h2 className="text-xl font-semibold border-b border-indigo-200 mt-4 mb-2 text-indigo-700">Projects / Publications</h2>
            {portfolio.projects.map((p, i) => (
              <div key={i} className="mb-2">
                <p><strong>{p.title}</strong> — <a href={p.link} className="text-blue-600 hover:underline">{p.link}</a></p>
                <p className="text-sm text-gray-700">{p.description}</p>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- Reusable UI Components ---------- */

function FormSection({ title, children }) {
  return (
    <section className="bg-white rounded-2xl shadow p-6 border border-gray-100">
      <h2 className="text-2xl font-semibold mb-4 text-indigo-600">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      <input
        {...props}
        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition"
      />
    </div>
  );
}

function Textarea({ label, ...props }) {
  return (
    <div>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      <textarea
        {...props}
        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition"
      />
    </div>
  );
}

function AddButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-3 w-full md:w-auto bg-gray-100 hover:bg-indigo-100 border border-gray-300 px-4 py-2 rounded-lg text-indigo-600 font-semibold transition"
    >
      + Add New
    </button>
  );
}
