const calculateFileSize = (size: number) => {
  return +(size / (1024 * 1024)).toFixed(2);
};
export default calculateFileSize;
