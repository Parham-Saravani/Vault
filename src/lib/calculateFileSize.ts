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

  return kb ? `${kb.toFixed(2)} KB` : "0";
};

export default calculateSize;
