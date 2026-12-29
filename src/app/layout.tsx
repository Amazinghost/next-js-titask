import ThemeProvider from "@/components/ThemeProvider";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <>Layout start</>
          {children}
          <>Layout end</>
        </ThemeProvider>
      </body>
    </html>
  );
}
