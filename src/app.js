import {
  createReport,
  deleteReport,
  editReport,
  findReportById,
  getReports,
} from "./data/state.js";
import {
  getFormValues,
  hideStatusBanner,
  populateFormForEdit,
  renderReportTable,
  renderValidationErrors,
  resetFormState,
  setFormLoadingState,
  showStatusBanner,
} from "./ui/render.js";
import { simulateAsyncTask } from "./utils/asyncSim.js";
import { filterReports, validateReportInput } from "./utils/helpers.js";

const refreshTableView = () => {
  const typeFilter = document.querySelector("#filter-type").value;
  const keyword = document.querySelector("#search-keyword").value;
  const allReports = getReports();
  const filteredReports = filterReports(allReports, typeFilter, keyword);

  renderReportTable(filteredReports, {
    onEdit: handleEditClick,
    onDelete: handleDeleteClick,
  });
};

const handleEditClick = (id) => {
  const selectedReport = findReportById(id);
  if (!selectedReport) {
    showStatusBanner("error", "Data laporan tidak ditemukan.");
    return;
  }

  populateFormForEdit(selectedReport);
  showStatusBanner(
    "loading",
    `Mode edit aktif untuk: ${selectedReport.itemName}. Ubah data lalu simpan.`,
  );
};

const handleDeleteClick = async (id) => {
  const target = findReportById(id);
  if (!target) {
    showStatusBanner("error", "Laporan sudah tidak tersedia.");
    return;
  }

  const shouldDelete = window.confirm(
    `Hapus laporan "${target.itemName}"? Tindakan ini tidak bisa dibatalkan.`,
  );
  if (!shouldDelete) return;

  setFormLoadingState(true);
  showStatusBanner("loading", `Menghapus laporan "${target.itemName}"...`);

  try {
    await simulateAsyncTask("Hapus Laporan", 500);
    const removed = deleteReport(id);

    if (document.querySelector("#edit-id").value === id) {
      resetFormState();
    }

    refreshTableView();
    showStatusBanner("success", `Laporan "${removed.itemName}" berhasil dihapus.`);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Terjadi kesalahan saat menghapus data.";
    showStatusBanner("error", message);
  } finally {
    setFormLoadingState(false);
  }
};

const handleFormSubmit = async (event) => {
  event.preventDefault();

  const formValues = getFormValues();
  const validationErrors = validateReportInput(formValues);

  if (Object.keys(validationErrors).length > 0) {
    renderValidationErrors(validationErrors);
    showStatusBanner("error", "Mohon perbaiki kolom input yang belum valid.");
    return;
  }

  const { editId, confirmAccuracy, ...payload } = formValues;
  const isEditMode = Boolean(editId);
  const operationTitle = isEditMode ? "Perbarui Laporan" : "Simpan Laporan Baru";

  setFormLoadingState(true);
  showStatusBanner("loading", `Sedang memproses: ${operationTitle}...`);

  try {
    await simulateAsyncTask(operationTitle, 700);

    if (isEditMode) {
      const updated = editReport(editId, payload);
      showStatusBanner("success", `Laporan "${updated.itemName}" berhasil diperbarui.`);
    } else {
      const created = createReport(payload);
      showStatusBanner("success", `Laporan "${created.itemName}" berhasil ditambahkan.`);
    }

    resetFormState();
    refreshTableView();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Terjadi kesalahan saat menyimpan data.";
    showStatusBanner("error", message);
  } finally {
    setFormLoadingState(false);
  }
};

const initApp = async () => {
  const form = document.querySelector("#lost-found-form");
  const cancelEditBtn = document.querySelector("#cancel-edit-btn");
  const filterTypeSelect = document.querySelector("#filter-type");
  const searchKeywordInput = document.querySelector("#search-keyword");

  form.addEventListener("submit", handleFormSubmit);

  cancelEditBtn.addEventListener("click", () => {
    resetFormState();
    hideStatusBanner();
  });

  filterTypeSelect.addEventListener("change", refreshTableView);
  searchKeywordInput.addEventListener("input", refreshTableView);

  setFormLoadingState(true);
  showStatusBanner("loading", "Memuat daftar laporan barang...");

  try {
    await simulateAsyncTask("Muat Data Awal", 600);
    refreshTableView();
    hideStatusBanner();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Gagal memuat data awal.";
    showStatusBanner("error", message);
  } finally {
    setFormLoadingState(false);
  }
};

document.addEventListener("DOMContentLoaded", initApp);
