import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../services/api";

interface Chapter {
  id: string;
  title: string;
  sequence: number;
}

export default function CourseViewer() {
  const { courseId } = useParams();
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);

    const chapterRes = await api.get(`/courses/${courseId}/chapters`);
    const progressRes = await api.get("/progress/my");

    const courseProgress = progressRes.data.find(
      (p: any) => p.courseId === courseId
    );

    // completed chapters inferred sequentially
    const completedCount = Math.floor(
      (courseProgress?.percentage || 0) / (100 / chapterRes.data.length)
    );

    setCompleted(
      chapterRes.data
        .slice(0, completedCount)
        .map((c: Chapter) => c.id)
    );

    setChapters(chapterRes.data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const completeChapter = async (chapterId: string) => {
    await api.post(`/progress/${chapterId}/complete`);
    await loadData();
  };

  if (loading) return <p>Loading chapters...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "600px" }}>
      <h2>📘 Course Chapters</h2>

      {chapters.map((chapter, index) => {
        const isCompleted = completed.includes(chapter.id);
        const isNext =
          !isCompleted &&
          (index === 0 || completed.includes(chapters[index - 1].id));

        return (
          <div
            key={chapter.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "6px",
              opacity: isCompleted || isNext ? 1 : 0.5
            }}
          >
            <strong>
              {chapter.sequence}. {chapter.title}
            </strong>

            <div style={{ marginTop: "10px" }}>
              {isCompleted && <span>✅ Completed</span>}

              {!isCompleted && isNext && (
                <button onClick={() => completeChapter(chapter.id)}>
                  ▶️ Complete Chapter
                </button>
              )}

              {!isCompleted && !isNext && <span>🔒 Locked</span>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
