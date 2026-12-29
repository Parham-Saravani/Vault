const calculateRate = (rate: number | undefined) => {
  if (!rate) {
    return "calculating...";
  }
  const rateFloor = Math.floor(rate);
  const kb = rateFloor / 1024;
  const mb = rateFloor / (1024 * 1024);
  const gb = rateFloor / (1024 * 1024 * 1024);

  if (mb >= 1000) {
    return `${gb.toFixed(2)} GB/s`;
  }

  if (mb >= 1) {
    return `${mb.toFixed(2)} MB/s`;
  }

  return `${kb.toFixed(2)} KB/s`;
};

export default calculateRate;
