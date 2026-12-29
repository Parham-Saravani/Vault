const calculateFileSize = (size: number) => {
  return Math.floor(size / (1024 * 1024));
};
export default calculateFileSize;
