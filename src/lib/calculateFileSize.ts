const calculateSize = (size: string | number) => {
  const bytes = Number(size);

  const kb = bytes / 1024;
  const mb = kb / 1024;
  const gb = mb / 1024;

  if (gb >= 1) {
    return `${gb.toFixed(2)} GB`;
  }

  if (mb >= 1) {
    return `${mb.toFixed(2)} MB`;
  }

  return `${Math.max(kb, 0.01).toFixed(2)} KB`;
};

export default calculateSize;