const QRCode = require('qrcode');

const generateQR = async (cropId, baseUrl = 'http://localhost:3000') => {
  const url = `${baseUrl}/verify/${cropId}`;
  return QRCode.toDataURL(url, { width: 256, margin: 2 });
};
module.exports = { generateQR };