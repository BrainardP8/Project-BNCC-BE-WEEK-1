let lostFoundReports = [
  {
    id: "lf-101",
    itemName: "Tumbler Corkcicle Hitam 16oz",
    reportType: "Ditemukan",
    category: "Aksesoris Pribadi",
    location: "Meja Diskusi Perpustakaan Lt. 2",
    eventDate: "2026-12-01",
    itemCount: 1,
    claimStatus: "Belum Kembali",
    reporterEmail: "security.pusat@kampus.ac.id",
    notes: "Ada stiker kucing di tutup.",
  },
  {
    id: "lf-102",
    itemName: "Dompet Kulit Cokelat & KTM",
    reportType: "Hilang",
    category: "Dokumen & Kartu",
    location: "Kantin Basement Gedung Anggrek",
    eventDate: "2026-12-03",
    itemCount: 1,
    claimStatus: "Belum Kembali",
    reporterEmail: "andi.pratama@email.com",
    notes: "Berisi KTM dan kartu akses.",
  },
  {
    id: "lf-103",
    itemName: "Charger MacBook USB-C 67W",
    reportType: "Ditemukan",
    category: "Elektronik",
    location: "Lab Komputer Ruang 504",
    eventDate: "2026-11-28",
    itemCount: 1,
    claimStatus: "Sudah Dikembalikan",
    reporterEmail: "asisten.lab@kampus.ac.id",
    notes: "Dikembalikan ke pemilik.",
  },
];

const normalize = (value) => value.trim().toLowerCase();

export const getReports = () => [...lostFoundReports];

export const findReportById = (id) => {
  return lostFoundReports.find((report) => report.id === id) || null;
};

export const createReport = (payload) => {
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
  } = payload;

  const duplicateIndex = lostFoundReports.findIndex((report) => {
    return (
      normalize(report.itemName) === normalize(itemName) &&
      normalize(report.location) === normalize(location) &&
      report.eventDate === eventDate &&
      report.reportType === reportType &&
      report.claimStatus === "Belum Kembali"
    );
  });

  if (duplicateIndex !== -1) {
    throw new Error(
      `Laporan aktif untuk "${itemName}" di lokasi "${location}" pada tanggal tersebut sudah terdaftar.`,
    );
  }

  const newReport = {
    id: `lf-${Date.now()}`,
    itemName: itemName.trim(),
    reportType,
    category,
    location: location.trim(),
    eventDate,
    itemCount: Number(itemCount),
    claimStatus,
    reporterEmail: reporterEmail.trim(),
    notes: notes.trim(),
  };

  lostFoundReports.push(newReport);
  return newReport;
};

export const editReport = (id, updatedPayload) => {
  const targetIndex = lostFoundReports.findIndex((report) => report.id === id);

  if (targetIndex === -1) {
    throw new Error("Data laporan yang akan diubah tidak ditemukan.");
  }

  const updatedReport = {
    ...lostFoundReports[targetIndex],
    ...updatedPayload,
    itemName: updatedPayload.itemName.trim(),
    location: updatedPayload.location.trim(),
    reporterEmail: updatedPayload.reporterEmail.trim(),
    notes: updatedPayload.notes.trim(),
    itemCount: Number(updatedPayload.itemCount),
  };

  lostFoundReports = lostFoundReports.map((report) =>
    report.id === id ? updatedReport : report,
  );

  return updatedReport;
};

export const deleteReport = (id) => {
  const targetReport = findReportById(id);

  if (!targetReport) {
    throw new Error("Data laporan yang ingin dihapus tidak ditemukan.");
  }

  lostFoundReports = lostFoundReports.filter((report) => report.id !== id);
  return targetReport;
};
