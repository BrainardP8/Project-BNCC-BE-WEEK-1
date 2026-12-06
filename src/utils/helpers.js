export const validateReportInput = (values) => {
  const {
    itemName,
    reportType,
    category,
    location,
    eventDate,
    itemCount,
    claimStatus,
    reporterEmail,
    notes,
    confirmAccuracy,
  } = values;

  const errors = {};

  if (!itemName) {
    errors["item-name"] = "Nama barang wajib diisi.";
  } else if (itemName.length < 3) {
    errors["item-name"] = "Nama barang minimal 3 karakter.";
  } else if (itemName.length > 60) {
    errors["item-name"] = "Nama barang maksimal 60 karakter.";
  }

  if (!reportType) {
    errors["report-type"] = "Pilih jenis laporan.";
  }

  if (!category) {
    errors["category"] = "Pilih kategori barang.";
  }

  if (!location) {
    errors["location"] = "Lokasi wajib diisi.";
  } else if (location.length < 5) {
    errors["location"] = "Lokasi minimal 5 karakter agar jelas.";
  }

  if (!eventDate) {
    errors["event-date"] = "Tanggal kejadian wajib diisi.";
  } else {
    const selected = new Date(`${eventDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(selected.getTime())) {
      errors["event-date"] = "Format tanggal tidak valid.";
    } else if (selected > today) {
      errors["event-date"] = "Tanggal kejadian tidak boleh di masa depan.";
    }
  }

  const countNumber = Number(itemCount);
  if (!itemCount) {
    errors["item-count"] = "Jumlah barang wajib diisi.";
  } else if (!Number.isInteger(countNumber) || countNumber < 1 || countNumber > 50) {
    errors["item-count"] = "Jumlah harus angka bulat antara 1-50.";
  }

  if (!claimStatus) {
    errors["claim-status"] = "Pilih status penanganan.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!reporterEmail) {
    errors["reporter-email"] = "Email kontak wajib diisi.";
  } else if (!emailPattern.test(reporterEmail)) {
    errors["reporter-email"] = "Format email tidak valid.";
  }

  if (notes && notes.length > 80) {
    errors["notes"] = "Catatan maksimal 80 karakter.";
  }

  if (!confirmAccuracy) {
    errors["confirm-accuracy"] = "Centang konfirmasi data sebelum menyimpan.";
  }

  return errors;
};

export const filterReports = (reports, typeFilter, keyword) => {
  const normalizedKeyword = keyword.trim().toLowerCase();

  return reports.filter((report) => {
    const { itemName, location, category, reporterEmail, reportType, notes } = report;
    const matchesType = typeFilter === "ALL" || reportType === typeFilter;
    const haystack = `${itemName} ${location} ${category} ${reporterEmail} ${notes}`.toLowerCase();
    const matchesKeyword =
      normalizedKeyword === "" || haystack.includes(normalizedKeyword);

    return matchesType && matchesKeyword;
  });
};

export const calculateReportStats = (reports) => {
  const totalReports = reports.length;

  const unclaimedCount = reports.filter(
    ({ claimStatus }) => claimStatus === "Belum Kembali",
  ).length;

  const totalUnits = reports.reduce((sum, { itemCount }) => {
    return sum + Number(itemCount || 0);
  }, 0);

  return { totalReports, unclaimedCount, totalUnits };
};

export const formatUnitLabel = (count) => {
  const n = Number(count);
  return `${n} unit`;
};

export const formatDate = (isoDate) => {
  if (!isoDate) return "-";
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};
