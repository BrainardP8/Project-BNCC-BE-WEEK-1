let lostFoundReports = [
  {
    id: "lf-101",
    itemName: "Tumbler Corkcicle Hitam 16oz",
    reportType: "Ditemukan",
    category: "Aksesoris Pribadi",
    location: "Meja Diskusi Perpustakaan Lt. 2",
    itemCount: 1,
    claimStatus: "Belum Kembali",
    reporterEmail: "security.pusat@kampus.ac.id",
  },
  {
    id: "lf-102",
    itemName: "Dompet Kulit Cokelat & KTM",
    reportType: "Hilang",
    category: "Dokumen & Kartu",
    location: "Kantin Basement Gedung Anggrek",
    itemCount: 1,
    claimStatus: "Belum Kembali",
    reporterEmail: "andi.pratama@email.com",
  },
  {
    id: "lf-103",
    itemName: "Charger MacBook USB-C 67W",
    reportType: "Ditemukan",
    category: "Elektronik",
    location: "Lab Komputer Ruang 504",
    itemCount: 1,
    claimStatus: "Sudah Dikembalikan",
    reporterEmail: "asisten.lab@kampus.ac.id",
  },
];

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
    itemCount,
    claimStatus,
    reporterEmail,
  } = payload;

  const duplicateIndex = lostFoundReports.findIndex(
    (report) =>
      report.itemName.toLowerCase() === itemName.toLowerCase() &&
      report.location.toLowerCase() === location.toLowerCase() &&
      report.claimStatus === "Belum Kembali",
  );

  if (duplicateIndex !== -1) {
    throw new Error(
      `Laporan aktif untuk "${itemName}" di lokasi "${location}" sudah terdaftar.`,
    );
  }

  const newReport = {
    id: `lf-${Date.now()}`,
    itemName,
    reportType,
    category,
    location,
    itemCount: Number(itemCount),
    claimStatus,
    reporterEmail,
  };

  lostFoundReports.push(newReport);
  return newReport;
};

export const editReport = (id, updatedPayload) => {
  const targetIndex = lostFoundReports.findIndex((report) => report.id === id);

  if (targetIndex === -1) {
    throw new Error("Data laporan yang akan diubah tidak ditemukan.");
  }

  lostFoundReports = lostFoundReports.map((report, index) => {
    if (index === targetIndex) {
      return {
        ...report,
        ...updatedPayload,
        itemCount: Number(updatedPayload.itemCount),
      };
    }
    return report;
  });

  return lostFoundReports[targetIndex];
};

export const deleteReport = (id) => {
  const targetReport = findReportById(id);

  if (!targetReport) {
    throw new Error("Data laporan yang ingin dihapus tidak ditemukan.");
  }

  lostFoundReports = lostFoundReports.filter((report) => report.id !== id);
  return targetReport;
};
