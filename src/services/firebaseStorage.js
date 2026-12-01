import { ref, listAll, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase";
import subjectFolderMap from "../data/subjectFolderMap";

export const getPapers = async (
  course,
  branch,
  semester,
  subject
) => {
  try {
    const folderName = subjectFolderMap[subject] || subject;

    const path = `papers/${course}/${branch}/${semester}/${folderName}`;

    console.log("Firebase Storage Path:", path);

    const folderRef = ref(storage, path);

    const result = await listAll(folderRef);

    console.log("Files found:", result.items);

    const files = await Promise.all(
      result.items.map(async (item) => ({
        name: item.name,
        url: await getDownloadURL(item),
      }))
    );

    return files;

  } catch (error) {
    console.error("Firebase Storage Error:", error);
    return [];
  }
};