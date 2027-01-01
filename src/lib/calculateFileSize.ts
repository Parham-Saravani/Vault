const calculateSize = (size: string | number, showSuffix = true) => {
  const bytes = Number(size);

  const kb = bytes / 1024;
  const mb = kb / 1024;
  const gb = mb / 1024;

  if (gb >= 1) {
    return showSuffix ? `${gb.toFixed(2)} GB` : `${Math.floor(gb)} GB`;
  }

  if (mb >= 1) {
    return showSuffix ? `${mb.toFixed(2)} MB` : `${Math.floor(mb)} MB`;
  }

  return kb ? `${kb.toFixed(2)} KB` : "0";
};

export default calculateSize;
