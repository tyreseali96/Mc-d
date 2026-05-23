/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { FanFavorites } from "./components/FanFavorites";
import { Promotions } from "./components/Promotions";
import { FooterAndTrust } from "./components/FooterAndTrust";

export default function App() {
  return (
    <div className="h-screen w-full overflow-hidden flex flex-col bg-[#F5F5F5] font-sans text-gray-900">
      <Header />
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden p-3 gap-3">
        <main className="flex-[2] flex flex-col gap-3 overflow-y-auto dense-col pb-8">
          <Hero />
          <FanFavorites />
        </main>
        <aside className="flex-1 flex flex-col gap-3 overflow-y-auto dense-col pb-8">
          <Promotions />
        </aside>
      </div>
      <FooterAndTrust />
    </div>
  );
}
