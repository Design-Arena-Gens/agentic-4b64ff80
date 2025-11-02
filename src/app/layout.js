import "./globals.css";

export const metadata = {
  title: "Сделай бочку",
  description: "Интерактивная бочка с эффектом barrel roll"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
