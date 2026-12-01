import { useEffect, useState } from "react";
import { getPapers } from "../services/firebaseStorage";
import branchesData from "../data/branchesData";
import subjectsData from "../data/subjectsData";

function Papers() {
  const [course, setCourse] = useState("");
  const [branch, setBranch] = useState("");
  const [semester, setSemester] = useState("");
  const [subject, setSubject] = useState("");

  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load papers whenever subject changes
  useEffect(() => {
    const loadPapers = async () => {
      if (!course || !branch || !semester || !subject) {
        setPapers([]);
        return;
      }

      setLoading(true);

      try {
        console.log("Loading papers...");
        console.log("Course:", course);
        console.log("Branch:", branch);
        console.log("Semester:", semester);
        console.log("Subject:", subject);

        const result = await getPapers(
          course,
          branch,
          semester,
          subject
        );

        console.log("Firebase papers:", result);

        setPapers(result);
      } catch (error) {
        console.error("Error loading papers:", error);
        setPapers([]);
      } finally {
        setLoading(false);
      }
    };

    loadPapers();
  }, [course, branch, semester, subject]);

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-slate-800">
            Previous Year Papers
          </h1>

          <p className="text-slate-500 mt-3 text-lg">
            Select your Course, Branch, Semester and Subject
          </p>
        </div>

        {/* Filters */}
        <div className="grid md:grid-cols-4 gap-6">

          {/* Course */}
          <select
            className="p-4 rounded-xl border bg-white"
            value={course}
            onChange={(e) => {
              setCourse(e.target.value);
              setBranch("");
              setSemester("");
              setSubject("");
              setPapers([]);
            }}
          >
            <option value="">Select Course</option>

            {Object.keys(branchesData).map((courseName) => (
              <option key={courseName} value={courseName}>
                {courseName}
              </option>
            ))}
          </select>

          {/* Branch */}
          <select
            className="p-4 rounded-xl border bg-white"
            value={branch}
            onChange={(e) => {
              setBranch(e.target.value);
              setSemester("");
              setSubject("");
              setPapers([]);
            }}
            disabled={!course}
          >
            <option value="">Select Branch</option>

            {course &&
              branchesData[course]?.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
          </select>

          {/* Semester */}
          <select
            className="p-4 rounded-xl border bg-white"
            value={semester}
            onChange={(e) => {
              setSemester(e.target.value);
              setSubject("");
              setPapers([]);
            }}
            disabled={!branch}
          >
            <option value="">Select Semester</option>

            {Object.keys(subjectsData).map((sem) => (
              <option key={sem} value={sem}>
                {sem}
              </option>
            ))}
          </select>

          {/* Subject */}
          <select
            className="p-4 rounded-xl border bg-white"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              setPapers([]);
            }}
            disabled={!semester}
          >
            <option value="">Select Subject</option>

            {semester &&
              subjectsData[semester]?.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
          </select>

        </div>

        {/* Loading */}
        {loading && (
          <div className="mt-14 text-center">
            <div className="inline-block w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>

            <p className="mt-4 text-slate-600 font-medium">
              Loading papers...
            </p>
          </div>
        )}

        {/* Papers */}
        {!loading && subject && (
          <div className="mt-14">

            <h2 className="text-3xl font-bold mb-8">
              {subject} Previous Year Papers
            </h2>

            {papers.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">

                {papers.map((paper) => (
                  <div
                    key={paper.name}
                    className="bg-white rounded-2xl shadow-md p-6 flex justify-between items-center hover:shadow-xl transition"
                  >

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-xl text-slate-800">
                        {subject}
                      </h3>

                      <p className="text-slate-500 mt-1 break-words">
                        {paper.name}
                      </p>
                    </div>

                    <a
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl transition whitespace-nowrap"
                    >
                      View / Download
                    </a>

                  </div>
                ))}

              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-md p-10 text-center">

                <div className="text-5xl mb-5">
                  📄
                </div>

                <h3 className="text-2xl font-bold">
                  No Papers Found
                </h3>

                <p className="text-slate-500 mt-3">
                  No papers were found for this subject.
                </p>

                <p className="text-sm text-slate-400 mt-2">
                  Check the Firebase folder name and path.
                </p>

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}

export default Papers;