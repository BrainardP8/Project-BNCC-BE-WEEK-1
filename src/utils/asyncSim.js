export const simulateAsyncTask = (actionName, delayMs = 600) => {
  return new Promise((resolve, reject) => {
    if (!actionName) {
      reject(new Error("Nama operasi asynchronous tidak valid."));
      return;
    }

    setTimeout(() => {
      resolve({
        ok: true,
        message: `Operasi "${actionName}" selesai dalam ${delayMs}ms.`,
      });
    }, delayMs);
  });
};
