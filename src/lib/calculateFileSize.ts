const calculateSize = (size: string | number) => {
  let finalSize = null;
  if (typeof size === "string") {
    finalSize = +size;
  } else {
    finalSize = size;
  }
  const kb = +(finalSize * 1024).toFixed(2);
  const gb = +(finalSize / 1024).toFixed(2);
  if (finalSize >= 1 && finalSize < 1000) {
    return `${finalSize} MB`;
  } else if (gb >= 1) {
    return `${gb} GB`;
  }
  return `${kb} KB`;
};


export default calculateSize