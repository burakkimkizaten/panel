export const metadata = {
  title: "Blacklist Panel",
  description: "Vercel üzerinde blacklist kontrol ve yönetim paneli",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif", background: "#f6f7f9" }}>
        {children}
      </body>
    </html>
  );
}