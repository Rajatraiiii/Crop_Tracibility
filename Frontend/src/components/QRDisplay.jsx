import { QRCodeSVG } from 'qrcode.react';

export default function QRDisplay({ value, size = 180 }) {
  return (
    <div className="inline-block p-4 bg-white rounded-xl border border-stone-200">
      <QRCodeSVG value={value} size={size} level="M" includeMargin />
    </div>
  );
}