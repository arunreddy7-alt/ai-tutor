import "./globals.css";
import { AuthContextProvider } from "../contexts/AuthContext";

export const metadata = {
  title: "StudyPeach — AI Tutoring",
  description: "Your personal AI tutor for every subject. Step-by-step explanations, adaptive practice, and instant feedback.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthContextProvider>
          {children}
        </AuthContextProvider>
      </body>
    </html>
  );
}
