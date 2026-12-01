
import { useState } from "react";
import { FaCheckCircle, FaTimes, FaCloudUploadAlt } from "react-icons/fa";

function Upload() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [submittedResource, setSubmittedResource] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const resource = {
      resourceType: formData.get("resourceType"),
      course: formData.get("course"),
      branch: formData.get("branch"),
      semester: formData.get("semester"),
      subject: formData.get("subject"),
      name: formData.get("name"),
      fileName: formData.get("file")?.name,
    };

    // Show successful submission popup
    setSubmittedResource(resource);
    setShowSuccess(true);

    // Clear all form details
    form.reset();
  };

  const closePopup = () => {
    setShowSuccess(false);
    setSubmittedResource(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#080d19] px-3 py-6 sm:px-6 sm:py-10">

      <div className="w-full max-w-3xl mx-auto bg-white dark:bg-[#111b2e] p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl shadow-lg border border-slate-200 dark:border-[#283752]">

        {/* Heading */}
        <div className="flex items-center gap-3 mb-4">
          <div className="shrink-0 p-3 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
            <FaCloudUploadAlt size={24} />
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-800 dark:text-[#eaf0ff] break-words">
            Contribute Resources
          </h1>
        </div>

        <p className="text-slate-500 dark:text-[#aab7cc] mb-7 sm:mb-10 text-base sm:text-lg leading-relaxed">
          Help AKTU students by uploading papers, notes, and important updates.
        </p>

        {/* Upload Form */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:gap-6">

          {/* Resource Type */}
          <select
            name="resourceType"
            required
            defaultValue=""
            className="w-full min-w-0 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-[#283752] bg-white dark:bg-[#17243b] text-slate-700 dark:text-[#eaf0ff] outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="" disabled>Select Resource Type</option>
            <option>PYQ</option>
            <option>Notes</option>
            <option>Event</option>
            <option>News</option>
            <option>Syllabus</option>
          </select>

          {/* Course */}
          <select
            name="course"
            required
            defaultValue=""
            className="w-full min-w-0 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-[#283752] bg-white dark:bg-[#17243b] text-slate-700 dark:text-[#eaf0ff] outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="" disabled>Select Course</option>
            <option>B.Tech</option>
            <option>BCA</option>
            <option>MCA</option>
          </select>

          {/* Branch */}
          <select
            name="branch"
            required
            defaultValue=""
            className="w-full min-w-0 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-[#283752] bg-white dark:bg-[#17243b] text-slate-700 dark:text-[#eaf0ff] outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="" disabled>Select Branch</option>
            <option>CSE</option>
            <option>IT</option>
            <option>ECE</option>
            <option>EE</option>
            <option>ME</option>
            <option>CE</option>
          </select>

          {/* Semester */}
          <select
            name="semester"
            required
            defaultValue=""
            className="w-full min-w-0 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-[#283752] bg-white dark:bg-[#17243b] text-slate-700 dark:text-[#eaf0ff] outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="" disabled>Select Semester</option>
            <option>1st Semester</option>
            <option>2nd Semester</option>
            <option>3rd Semester</option>
            <option>4th Semester</option>
            <option>5th Semester</option>
            <option>6th Semester</option>
            <option>7th Semester</option>
            <option>8th Semester</option>
          </select>

          {/* Subject */}
          <input
            name="subject"
            type="text"
            required
            placeholder="Enter Subject Name"
            className="w-full min-w-0 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-[#283752] bg-white dark:bg-[#17243b] text-slate-700 dark:text-[#eaf0ff] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* File Upload */}
          <div className="w-full min-w-0 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-[#283752] bg-slate-50 dark:bg-[#17243b] p-3 sm:p-4">
            <label className="block text-sm font-semibold text-slate-700 dark:text-[#eaf0ff] mb-2">
              Choose Resource File
            </label>

            <input
              name="file"
              type="file"
              required
              accept=".pdf,.doc,.docx,.ppt,.pptx"
              className="block w-full min-w-0 max-w-full text-sm text-slate-600 dark:text-[#aab7cc] file:mr-2 file:mb-2 file:rounded-lg file:border-0 file:bg-blue-600 file:px-3 file:py-2 file:text-white file:font-semibold hover:file:bg-blue-700"
            />

            <p className="text-xs text-slate-500 dark:text-[#aab7cc] mt-2">
              PDF, Word or PowerPoint files
            </p>
          </div>

          {/* Contributor */}
          <input
            name="name"
            type="text"
            required
            placeholder="Your Name"
            className="w-full min-w-0 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-[#283752] bg-white dark:bg-[#17243b] text-slate-700 dark:text-[#eaf0ff] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full min-w-0 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 sm:py-4 px-4 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg hover:bg-blue-700 transition active:scale-[0.99]"
          >
            <FaCloudUploadAlt />
            Upload Resource
          </button>

        </form>
      </div>

      {/* Success Popup */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">

          <div className="relative w-full max-w-md bg-white dark:bg-[#111b2e] rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-[#283752] text-center animate-[fadeIn_0.3s_ease-out]">

            {/* Close Button */}
            <button
              type="button"
              onClick={closePopup}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-[#283752] transition"
              aria-label="Close popup"
            >
              <FaTimes size={18} />
            </button>

            {/* Success Icon */}
            <div className="flex justify-center mb-5">
              <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center">
                <FaCheckCircle className="text-green-600 dark:text-green-400" size={42} />
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-[#eaf0ff] mb-3">
              Successfully Submitted!
            </h2>

            
<p className="text-slate-500 dark:text-[#aab7cc] mb-4">
  Thank you for contributing to AKTU Helper. Your resource has been submitted successfully.
</p>

<p className="text-sm sm:text-base font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-xl p-4 mb-6">
  Note: Your PDF will first be checked by the admin and will be displayed in the Discover section as soon as it is approved.
</p>


            {/* Submitted Details */}
            {submittedResource && (
              <div className="text-left bg-slate-50 dark:bg-[#17243b] rounded-2xl p-4 mb-6 space-y-2">
                <p className="text-sm text-slate-600 dark:text-[#aab7cc]">
                  <span className="font-bold text-slate-800 dark:text-[#eaf0ff]">Resource:</span>{" "}
                  {submittedResource.resourceType}
                </p>

                <p className="text-sm text-slate-600 dark:text-[#aab7cc] break-words">
                  <span className="font-bold text-slate-800 dark:text-[#eaf0ff]">Subject:</span>{" "}
                  {submittedResource.subject}
                </p>

                <p className="text-sm text-slate-600 dark:text-[#aab7cc] break-words">
                  <span className="font-bold text-slate-800 dark:text-[#eaf0ff]">File:</span>{" "}
                  {submittedResource.fileName}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={closePopup}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition"
            >
              Continue
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Upload;
