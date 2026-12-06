import { calculateReportStats, formatDate, formatUnitLabel } from "../utils/helpers.js";

const getField = (selector) => document.querySelector(selector);

export const getFormValues = () => {
  return {
    editId: getField("#edit-id").value.trim(),
    itemName: getField("#item-name").value.trim(),
    reportType: getField("#report-type").value.trim(),
    category: getField("#category").value.trim(),
    location: getField("#location").value.trim(),
    eventDate: getField("#event-date").value,
    itemCount: getField("#item-count").value.trim(),
    claimStatus: getField("#claim-status").value.trim(),
    reporterEmail: getField("#reporter-email").value.trim(),
    notes: getField("#notes").value.trim(),
    confirmAccuracy: getField("#confirm-accuracy").checked,
  };
};

export const renderValidationErrors = (errors) => {
  clearValidationErrors();

  Object.entries(errors).forEach(([fieldId, message]) => {
    const errorEl = document.querySelector(`#error-${fieldId}`);
    if (errorEl) {
      errorEl.textContent = message;
    }
  });
};

export const clearValidationErrors = () => {
  const errorElements = document.querySelectorAll(".error-msg");
  errorElements.forEach((el) => {
    el.textContent = "";
  });
};

export const showStatusBanner = (type, message) => {
  const banner = getField("#status-banner");
  banner.className = `status-banner ${type}`;
  banner.textContent = message;
};

export const hideStatusBanner = () => {
  const banner = getField("#status-banner");
  banner.className = "status-banner hidden";
  banner.textContent = "";
};

export const setFormLoadingState = (isLoading) => {
  const submitBtn = getField("#submit-btn");
  const cancelBtn = getField("#cancel-edit-btn");
  submitBtn.disabled = isLoading;
  cancelBtn.disabled = isLoading;
};

export const populateFormForEdit = (reportItem) => {
  const {
    id,
    itemName,
    reportType,
    category,
    location,
    eventDate,
    itemCount,
    claimStatus,
    reporterEmail,
    notes,
  } = reportItem;

  getField("#edit-id").value = id;
  getField("#item-name").value = itemName;
  getField("#report-type").value = reportType;
  getField("#category").value = category;
  getField("#location").value = location;
  getField("#event-date").value = eventDate;
  getField("#item-count").value = itemCount;
  getField("#claim-status").value = claimStatus;
  getField("#reporter-email").value = reporterEmail;
  getField("#notes").value = notes || "";
  getField("#confirm-accuracy").checked = true;

  getField("#form-title").textContent = "Edit Laporan Barang";
  getField("#submit-btn").textContent = "Simpan Perubahan";
  getField("#cancel-edit-btn").classList.remove("hidden");
  clearValidationErrors();
};

export const resetFormState = () => {
  const form = getField("#lost-found-form");
  form.reset();
  getField("#edit-id").value = "";
  getField("#form-title").textContent = "Buat Laporan Baru";
  getField("#submit-btn").textContent = "Simpan Laporan";
  getField("#cancel-edit-btn").classList.add("hidden");
  clearValidationErrors();
};

const createBadge = (text, className) => {
  const badge = document.createElement("span");
  badge.className = `badge ${className}`;
  badge.textContent = text;
  return badge;
};

export const renderReportTable = (reports, { onEdit, onDelete }) => {
  const tableBody = getField("#report-table-body");
  const emptyState = getField("#empty-state");
  const totalReportsEl = getField("#total-reports");
  const unclaimedCountEl = getField("#unclaimed-count");
  const totalUnitsEl = getField("#total-units");

  tableBody.replaceChildren();

  const { totalReports, unclaimedCount, totalUnits } = calculateReportStats(reports);
  totalReportsEl.textContent = String(totalReports);
  unclaimedCountEl.textContent = String(unclaimedCount);
  totalUnitsEl.textContent = String(totalUnits);

  if (reports.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  reports.forEach((report, index) => {
    const {
      id,
      itemName,
      reportType,
      category,
      location,
      eventDate,
      itemCount,
      claimStatus,
      reporterEmail,
      notes,
    } = report;

    const tr = document.createElement("tr");

    const tdNo = document.createElement("td");
    tdNo.textContent = String(index + 1);

    const tdItem = document.createElement("td");
    const strongName = document.createElement("strong");
    strongName.textContent = itemName;
    const spanCategory = document.createElement("span");
    spanCategory.className = "sub-text";
    spanCategory.textContent = category;
    tdItem.append(strongName, spanCategory);
    if (notes) {
      const noteLine = document.createElement("span");
      noteLine.className = "sub-text note-text";
      noteLine.textContent = `Catatan: ${notes}`;
      tdItem.appendChild(noteLine);
    }

    const tdType = document.createElement("td");
    tdType.appendChild(
      createBadge(
        reportType,
        reportType === "Hilang" ? "badge-lost" : "badge-found",
      ),
    );

    const tdLocation = document.createElement("td");
    const locMain = document.createElement("span");
    locMain.textContent = location;
    const locDate = document.createElement("span");
    locDate.className = "sub-text";
    locDate.textContent = formatDate(eventDate);
    tdLocation.append(locMain, locDate);

    const tdCount = document.createElement("td");
    tdCount.textContent = formatUnitLabel(itemCount);

    const tdStatus = document.createElement("td");
    tdStatus.appendChild(
      createBadge(
        claimStatus,
        claimStatus === "Belum Kembali" ? "badge-open" : "badge-returned",
      ),
    );

    const tdEmail = document.createElement("td");
    tdEmail.textContent = reporterEmail;

    const tdAction = document.createElement("td");
    const actionGroup = document.createElement("div");
    actionGroup.className = "action-group";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-sm btn-edit";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => onEdit(id));

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-sm btn-delete";
    deleteBtn.textContent = "Hapus";
    deleteBtn.addEventListener("click", () => onDelete(id));

    actionGroup.append(editBtn, deleteBtn);
    tdAction.appendChild(actionGroup);

    tr.append(
      tdNo,
      tdItem,
      tdType,
      tdLocation,
      tdCount,
      tdStatus,
      tdEmail,
      tdAction,
    );
    tableBody.appendChild(tr);
  });
};
