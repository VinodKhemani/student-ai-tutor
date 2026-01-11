import "./globals.css";
export default function RootLayout({ children }){
  return(
    <html lang="en" className="dark">
      <body className="bg-zinc-900 text-zinc-100">
        {children}
      </body>
    
    </html>
  )
}