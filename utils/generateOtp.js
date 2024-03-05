export const generateOTP = () => {
  const randomInt = Math.floor(Math.random() * 1000000);
  const paddedNumber = randomInt.toString().padStart(6, "0");
  return paddedNumber;
};
