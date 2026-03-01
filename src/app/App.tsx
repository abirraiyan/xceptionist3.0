/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Outlet } from "react-router-dom";
import CustomCursor from "../components/layout/CustomCursor";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-charcoal text-white selection:bg-electric selection:text-charcoal flex flex-col">
      <CustomCursor />
      <Navbar />
      
      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
