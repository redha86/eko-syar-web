import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ClipboardList,
  HelpCircle,
  Clock,
  Check,
  Archive,
  ChevronLeft,
  ChevronRight,
  ListChecks,
} from "lucide-react";
import { Button } from "@/components/ui";
import { getModulesRequest } from "@/api/module.api";
import {
  createQuestionRequest,
  createQuizRequest,
  closeQuizRequest,
  deleteQuestionRequest,
  deleteQuizRequest,
  getQuizByIdRequest,
  getQuizzesRequest,
  publishQuizRequest,
  updateQuestionRequest,
  updateQuizRequest,
} from "@/api/quiz.api";

interface ModuleOption {
  id: string;
  title: string;
}

interface QuizQuestionOption {
  id?: string;
  optionLabel: string;
  optionText: string;
  isCorrect: boolean;
}

interface QuizQuestion {
  id?: string;
  question: string;
  type: "MULTIPLE_CHOICE" | "TRUE_FALSE";
  explanation?: string;
  orderNumber: number;
  score: number;
  options: QuizQuestionOption[];
}

interface QuizItem {
  id: string;
  title: string;
  description?: string;
  moduleId: string;
  module?: { title?: string; name?: string };
  duration: number;
  passingScore: number;
  maxAttempt: number;
  status: "DRAFT" | "PUBLISHED" | "CLOSED";
  questions?: QuizQuestion[];
}

interface QuizFormState {
  title: string;
  description: string;
  moduleId: string;
  duration: string;
  passingScore: string;
  maxAttempt: string;
}

const emptyQuizForm: QuizFormState = {
  title: "",
  description: "",
  moduleId: "",
  duration: "30",
  passingScore: "70",
  maxAttempt: "3",
};

const createEmptyQuestion = (): QuizQuestion => ({
  question: "",
  type: "MULTIPLE_CHOICE",
  explanation: "",
  orderNumber: 1,
  score: 10,
  options: [
    { optionLabel: "A", optionText: "", isCorrect: false },
    { optionLabel: "B", optionText: "", isCorrect: false },
    { optionLabel: "C", optionText: "", isCorrect: false },
    { optionLabel: "D", optionText: "", isCorrect: false },
  ],
});

export default function QuizManagementPage() {
  const [quizList, setQuizList] = useState<QuizItem[]>([]);
  const [modules, setModules] = useState<ModuleOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openQuestions, setOpenQuestions] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState<QuizItem | null>(null);
  const [selectedQuestion, setSelectedQuestion] = useState<QuizQuestion | null>(null);
  const [saving, setSaving] = useState(false);
  const [quizForm, setQuizForm] = useState<QuizFormState>(emptyQuizForm);
  const [questionForm, setQuestionForm] = useState<QuizQuestion>(createEmptyQuestion());

  const itemsPerPage = 8;

  const fetchQuizzes = async (page = currentPage) => {
    try {
      setLoading(true);
      setError(null);

      const params: any = { page, limit: itemsPerPage, sort: "createdAt", order: "desc" };
      if (searchQuery.trim()) params.search = searchQuery.trim();
      if (filterStatus) params.status = filterStatus;

      const response = await getQuizzesRequest(params);
      const payload = response.data?.data;
      const items = payload?.items || [];
      setQuizList(items);
      setTotalItems(payload?.meta?.total ?? items.length);
      setTotalPages(payload?.meta?.totalPages ?? 1);
    } catch (err: any) {
      setQuizList([]);
      setTotalItems(0);
      setTotalPages(1);
      setError(err.response?.data?.message || "Gagal memuat daftar kuis.");
    } finally {
      setLoading(false);
    }
  };

  const fetchModules = async () => {
    try {
      const response = await getModulesRequest({ page: 1, limit: 100 });
      const payload = response.data?.data;
      const items = payload?.items || payload || [];
      setModules(Array.isArray(items) ? items.map((item: any) => ({ id: item.id, title: item.title })) : []);
    } catch (err) {
    }
  };

  useEffect(() => {
    fetchModules();
  }, []);

  useEffect(() => {
    fetchQuizzes(currentPage);
  }, [currentPage, filterStatus]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterStatus]);

  const resetQuizForm = () => {
    setQuizForm(emptyQuizForm);
    setError(null);
  };

  const resetQuestionForm = () => {
    setSelectedQuestion(null);
    setQuestionForm(createEmptyQuestion());
  };

  const handleOpenAdd = () => {
    resetQuizForm();
    setOpenAdd(true);
  };

  const handleOpenEdit = (quiz: QuizItem) => {
    setSelectedQuiz(quiz);
    setQuizForm({
      title: quiz.title,
      description: quiz.description || "",
      moduleId: quiz.moduleId,
      duration: String(quiz.duration),
      passingScore: String(quiz.passingScore),
      maxAttempt: String(quiz.maxAttempt),
    });
    setOpenEdit(true);
  };

  const handleOpenQuestions = async (quiz: QuizItem) => {
    setSelectedQuiz(quiz);
    setOpenQuestions(true);
    setSelectedQuestion(null);
    setQuestionForm(createEmptyQuestion());

    try {
      setLoadingDetail(true);
      const response = await getQuizByIdRequest(quiz.id);
      const detail = response.data?.data || response.data;
      setSelectedQuiz({ ...quiz, ...detail, questions: detail.questions || [] });
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal memuat pertanyaan kuis.");
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleAddQuiz = async () => {
    if (!quizForm.title || !quizForm.moduleId) {
      setError("Judul dan modul wajib diisi.");
      return;
    }

    try {
      setSaving(true);
      setError(null);
      await createQuizRequest({
        moduleId: quizForm.moduleId,
        title: quizForm.title,
        description: quizForm.description,
        duration: Number(quizForm.duration),
        passingScore: Number(quizForm.passingScore),
        maxAttempt: Number(quizForm.maxAttempt),
      });
      setOpenAdd(false);
      resetQuizForm();
      await fetchQuizzes(1);
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal menambahkan kuis.");
    } finally {
      setSaving(false);
    }
  };

  const handleEditQuiz = async () => {
    if (!selectedQuiz) return;

    try {
      setSaving(true);
      setError(null);
      await updateQuizRequest(selectedQuiz.id, {
        moduleId: quizForm.moduleId,
        title: quizForm.title,
        description: quizForm.description,
        duration: Number(quizForm.duration),
        passingScore: Number(quizForm.passingScore),
        maxAttempt: Number(quizForm.maxAttempt),
      });
      setOpenEdit(false);
      resetQuizForm();
      await fetchQuizzes(currentPage);
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal memperbarui kuis.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteQuiz = async (id: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus kuis ini?")) return;

    try {
      await deleteQuizRequest(id);
      await fetchQuizzes(currentPage);
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal menghapus kuis.");
    }
  };

  const handlePublishQuiz = async (id: string) => {
    try {
      await publishQuizRequest(id);
      await fetchQuizzes(currentPage);
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal mempublikasikan kuis.");
    }
  };

  const handleArchiveQuiz = async (id: string) => {
    try {
      await closeQuizRequest(id);
      await fetchQuizzes(currentPage);
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal menutup kuis.");
    }
  };

  const handleQuestionInput = (field: keyof QuizQuestion, value: any) => {
    setQuestionForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleOptionInput = (index: number, field: keyof QuizQuestionOption, value: string | boolean) => {
    setQuestionForm((prev) => {
      const nextOptions = [...prev.options];
      nextOptions[index] = { ...nextOptions[index], [field]: value };
      return { ...prev, options: nextOptions };
    });
  };

  const validateQuestion = (data: QuizQuestion) => {
    if (!data.question.trim()) return "Pertanyaan wajib diisi.";
    if (data.options.some((option) => !option.optionText.trim())) return "Semua pilihan wajib diisi.";
    if (data.options.filter((option) => option.isCorrect).length !== 1) return "Harus ada tepat satu jawaban benar.";
    return "";
  };

  const handleSaveQuestion = async () => {
    if (!selectedQuiz) return;

    const validationMessage = validateQuestion(questionForm);
    if (validationMessage) {
      setError(validationMessage);
      return;
    }

    try {
      setSaving(true);
      setError(null);
      const payload = {
        quizId: selectedQuiz.id,
        question: questionForm.question,
        type: questionForm.type,
        explanation: questionForm.explanation,
        orderNumber: Number(questionForm.orderNumber) || 1,
        score: Number(questionForm.score) || 10,
        options: questionForm.options.map((option) => ({
          optionLabel: option.optionLabel,
          optionText: option.optionText,
          isCorrect: option.isCorrect,
        })),
      };

      if (selectedQuestion?.id) {
        await updateQuestionRequest(selectedQuestion.id, payload);
      } else {
        await createQuestionRequest(payload);
      }

      const response = await getQuizByIdRequest(selectedQuiz.id);
      const detail = response.data?.data || response.data;
      setSelectedQuiz({ ...selectedQuiz, ...detail, questions: detail.questions || [] });
      resetQuestionForm();
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal menyimpan pertanyaan.");
    } finally {
      setSaving(false);
    }
  };

  const handleEditQuestion = (question: QuizQuestion) => {
    setSelectedQuestion(question);
    setQuestionForm({ ...question, options: question.options.map((option) => ({ ...option })) });
  };

  const handleDeleteQuestion = async (questionId?: string) => {
    if (!selectedQuiz || !questionId) return;
    if (!confirm("Hapus pertanyaan ini?")) return;

    try {
      await deleteQuestionRequest(questionId);
      const response = await getQuizByIdRequest(selectedQuiz.id);
      const detail = response.data?.data || response.data;
      setSelectedQuiz({ ...selectedQuiz, ...detail, questions: detail.questions || [] });
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal menghapus pertanyaan.");
    }
  };

  const totalQuestions = useMemo(() => quizList.reduce((sum, quiz) => sum + (quiz.questions?.length || 0), 0), [quizList]);
  const averageDuration = useMemo(() => (quizList.length ? Math.round(quizList.reduce((sum, quiz) => sum + quiz.duration, 0) / quizList.length) : 0), [quizList]);
  const pageNumbers = useMemo(() => Array.from({ length: totalPages }, (_, index) => index + 1), [totalPages]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Manajemen Quiz</h1>
          <p className="text-slate-500">Kelola kuis, pertanyaan, opsi jawaban, status, dan batas waktu.</p>
        </div>
        <Button onClick={handleOpenAdd} className="flex items-center gap-2">
          <Plus size={18} />
          Tambah Quiz
        </Button>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
            <ClipboardList size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Total Quiz</p>
            <h3 className="text-2xl font-bold">{totalItems}</h3>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-green-100 p-3 text-green-600">
            <HelpCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Total Pertanyaan</p>
            <h3 className="text-2xl font-bold">{totalQuestions}</h3>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-xl bg-orange-100 p-3 text-orange-600">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Rata-rata Durasi</p>
            <h3 className="text-2xl font-bold">{averageDuration} Menit</h3>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari kuis berdasarkan judul atau modul..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-slate-300 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        >
          <option value="">Semua Status</option>
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
          <option value="CLOSED">Closed</option>
        </select>
      </div>

      {error && <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gradient-to-r from-slate-50 to-slate-100">
              <tr className="border-b border-slate-200 text-left text-sm font-semibold text-slate-700">
                <th className="px-6 py-4">Judul Quiz</th>
                <th className="px-6 py-4">Modul</th>
                <th className="px-6 py-4">Jumlah Soal</th>
                <th className="px-6 py-4">Durasi</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-slate-500">Memuat data kuis...</td>
                </tr>
              ) : quizList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-slate-500">
                    <div className="flex flex-col items-center gap-2">
                      <p className="font-semibold text-slate-700">Belum ada kuis.</p>
                      <p className="text-sm">Buat kuis baru untuk memulai.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                quizList.map((quiz) => (
                  <tr key={quiz.id} className="border-b border-slate-100 transition hover:bg-blue-50/50">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-900">{quiz.title}</div>
                      {quiz.description ? <div className="text-sm text-slate-500">{quiz.description}</div> : null}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{quiz.module?.title || quiz.module?.name || "-"}</td>
                    <td className="px-6 py-4 text-slate-600">{quiz.questions?.length || 0} Soal</td>
                    <td className="px-6 py-4 text-slate-600">{quiz.duration} Menit</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${quiz.status === "PUBLISHED" ? "bg-green-100 text-green-700" : quiz.status === "CLOSED" ? "bg-slate-100 text-slate-700" : "bg-amber-100 text-amber-700"}`}>
                        {quiz.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        {quiz.status !== "PUBLISHED" ? (
                          <button onClick={() => handlePublishQuiz(quiz.id)} className="rounded-lg p-2 text-green-600 hover:bg-green-50" title="Publikasikan">
                            <Check size={16} />
                          </button>
                        ) : (
                          <button onClick={() => handleArchiveQuiz(quiz.id)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100" title="Tutup">
                            <Archive size={16} />
                          </button>
                        )}
                        <button onClick={() => handleOpenQuestions(quiz)} className="rounded-lg p-2 text-[#7d1c27] hover:bg-blue-50" title="Kelola pertanyaan">
                          <ListChecks size={16} />
                        </button>
                        <button onClick={() => handleOpenEdit(quiz)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-[#7d1c27]" title="Edit">
                          <Pencil size={16} />
                        </button>
                        <button onClick={() => handleDeleteQuiz(quiz.id)} className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600" title="Hapus">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {!loading && quizList.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-slate-100 px-6 py-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
            <p>Menampilkan {quizList.length} dari {totalItems} kuis</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={currentPage === 1}>
                <ChevronLeft size={16} />
                Sebelumnya
              </Button>
              <div className="flex items-center gap-1">
                {pageNumbers.map((page) => (
                  <button key={page} onClick={() => setCurrentPage(page)} className={`h-9 w-9 rounded-lg border text-sm font-semibold ${currentPage === page ? "border-blue-500 bg-blue-500 text-white" : "border-slate-200 text-slate-700 hover:bg-slate-100"}`}>
                    {page}
                  </button>
                ))}
              </div>
              <Button variant="outline" onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))} disabled={currentPage === totalPages}>
                Berikutnya
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        )}
      </div>

      {openAdd && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="mb-4 text-xl font-bold text-slate-800">Tambah Quiz Baru</h2>
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-semibold">Judul Quiz</label>
                <input value={quizForm.title} onChange={(e) => setQuizForm((prev) => ({ ...prev, title: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Deskripsi</label>
                <textarea value={quizForm.description} onChange={(e) => setQuizForm((prev) => ({ ...prev, description: e.target.value }))} className="h-24 w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Modul</label>
                <select value={quizForm.moduleId} onChange={(e) => setQuizForm((prev) => ({ ...prev, moduleId: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500">
                  <option value="">Pilih modul</option>
                  {modules.map((module) => <option key={module.id} value={module.id}>{module.title}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-semibold">Durasi (Menit)</label>
                  <input type="number" value={quizForm.duration} onChange={(e) => setQuizForm((prev) => ({ ...prev, duration: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold">Passing Score</label>
                  <input type="number" value={quizForm.passingScore} onChange={(e) => setQuizForm((prev) => ({ ...prev, passingScore: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Maksimal Percobaan</label>
                <input type="number" value={quizForm.maxAttempt} onChange={(e) => setQuizForm((prev) => ({ ...prev, maxAttempt: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => { setOpenAdd(false); resetQuizForm(); }}>Batal</Button>
                <Button onClick={handleAddQuiz} disabled={saving}>{saving ? "Menyimpan..." : "Simpan"}</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {openEdit && selectedQuiz && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="mb-4 text-xl font-bold text-slate-800">Edit Quiz</h2>
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-semibold">Judul Quiz</label>
                <input value={quizForm.title} onChange={(e) => setQuizForm((prev) => ({ ...prev, title: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Deskripsi</label>
                <textarea value={quizForm.description} onChange={(e) => setQuizForm((prev) => ({ ...prev, description: e.target.value }))} className="h-24 w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Modul</label>
                <select value={quizForm.moduleId} onChange={(e) => setQuizForm((prev) => ({ ...prev, moduleId: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500">
                  <option value="">Pilih modul</option>
                  {modules.map((module) => <option key={module.id} value={module.id}>{module.title}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-semibold">Durasi (Menit)</label>
                  <input type="number" value={quizForm.duration} onChange={(e) => setQuizForm((prev) => ({ ...prev, duration: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold">Passing Score</label>
                  <input type="number" value={quizForm.passingScore} onChange={(e) => setQuizForm((prev) => ({ ...prev, passingScore: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Maksimal Percobaan</label>
                <input type="number" value={quizForm.maxAttempt} onChange={(e) => setQuizForm((prev) => ({ ...prev, maxAttempt: e.target.value }))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => { setOpenEdit(false); resetQuizForm(); }}>Batal</Button>
                <Button onClick={handleEditQuiz} disabled={saving}>{saving ? "Menyimpan..." : "Simpan Perubahan"}</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {openQuestions && selectedQuiz && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-slate-800">Kelola Pertanyaan</h2>
                <p className="text-sm text-slate-500">{selectedQuiz.title}</p>
              </div>
              <Button variant="outline" onClick={() => { setOpenQuestions(false); resetQuestionForm(); }}>Tutup</Button>
            </div>

            {error && <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-slate-800">Daftar Pertanyaan</h3>
                {loadingDetail ? (
                  <div className="rounded-2xl border border-slate-200 p-4 text-sm text-slate-500">Memuat pertanyaan...</div>
                ) : (selectedQuiz.questions?.length ? selectedQuiz.questions.map((question, index) => (
                  <div key={question.id || `${question.question}-${index}`} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-800">{index + 1}. {question.question}</p>
                        <p className="mt-1 text-sm text-slate-500">Tipe: {question.type} • Skor: {question.score}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => handleEditQuestion(question)} className="rounded-lg p-2 text-[#7d1c27] hover:bg-blue-50"><Pencil size={16} /></button>
                        <button onClick={() => handleDeleteQuestion(question.id)} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Trash2 size={16} /></button>
                      </div>
                    </div>
                    <div className="mt-3 space-y-1">
                      {question.options.map((option) => (
                        <div key={option.id || `${option.optionLabel}-${option.optionText}`} className={`rounded-xl px-3 py-2 text-sm ${option.isCorrect ? "bg-green-50 text-green-700" : "bg-slate-50 text-slate-600"}`}>
                          <span className="font-semibold">{option.optionLabel}</span> - {option.optionText}
                        </div>
                      ))}
                    </div>
                  </div>
                )) : <div className="rounded-2xl border border-slate-200 p-4 text-sm text-slate-500">Belum ada pertanyaan.</div>)}
              </div>

              <div className="rounded-2xl border border-slate-200 p-4">
                <h3 className="text-lg font-semibold text-slate-800">{selectedQuestion ? "Edit Pertanyaan" : "Tambah Pertanyaan"}</h3>
                <div className="mt-4 space-y-4">
                  <div>
                    <label className="mb-1 block text-sm font-semibold">Pertanyaan</label>
                    <textarea value={questionForm.question} onChange={(e) => handleQuestionInput("question", e.target.value)} className="h-24 w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1 block text-sm font-semibold">Tipe</label>
                      <select value={questionForm.type} onChange={(e) => handleQuestionInput("type", e.target.value as "MULTIPLE_CHOICE" | "TRUE_FALSE")} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500">
                        <option value="MULTIPLE_CHOICE">Multiple Choice</option>
                        <option value="TRUE_FALSE">True/False</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-semibold">Skor</label>
                      <input type="number" value={questionForm.score} onChange={(e) => handleQuestionInput("score", Number(e.target.value))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="mb-1 block text-sm font-semibold">Urutan</label>
                      <input type="number" value={questionForm.orderNumber} onChange={(e) => handleQuestionInput("orderNumber", Number(e.target.value))} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-semibold">Penjelasan</label>
                      <input value={questionForm.explanation} onChange={(e) => handleQuestionInput("explanation", e.target.value)} className="w-full rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold">Opsi Jawaban</label>
                    {questionForm.options.map((option, index) => (
                      <div key={`${option.optionLabel}-${index}`} className="rounded-xl border border-slate-200 p-3">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-sm font-semibold text-slate-700">{option.optionLabel}</span>
                          <label className="flex items-center gap-2 text-sm text-slate-600">
                            <input type="checkbox" checked={option.isCorrect} onChange={(e) => handleOptionInput(index, "isCorrect", e.target.checked)} />
                            Benar
                          </label>
                        </div>
                        <div className="space-y-2">
                          <input value={option.optionText} onChange={(e) => handleOptionInput(index, "optionText", e.target.value)} placeholder="Teks pilihan" className="w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-blue-500" />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end gap-3 pt-2">
                    <Button variant="outline" onClick={resetQuestionForm}>Reset</Button>
                    <Button onClick={handleSaveQuestion} disabled={saving}>{saving ? "Menyimpan..." : selectedQuestion ? "Update Pertanyaan" : "Simpan Pertanyaan"}</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
