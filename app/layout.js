
import "./globals.css";
import Providers from "./providers";

 export const metadata = { title: "TAM Assessment", description: "TAM Technical Assessment" };

 export default function RootLayout({ children }) {
   return (
     <html lang="en">
      <body className={``}>
        <Providers>{children}</Providers>
      </body>
     </html>
   );
 }
