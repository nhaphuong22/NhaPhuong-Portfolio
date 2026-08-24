"use client";

import { useCallback, useState } from "react";
import { Hero } from "@/components/home/hero";
import { Trust } from "@/components/home/trust";
import { Programs } from "@/components/home/programs";
import { Facilities } from "@/components/home/facilities";
import { Stats } from "@/components/home/stats";
import { Testimonials } from "@/components/home/testimonials";
import { Footer } from "@/components/home/footer";
import { ContactModal } from "@/components/home/contact-modal";
import { FullscreenMenu } from "@/components/home/fullscreen-menu";
import { Loader } from "@/components/home/loader";

export const HomeView = () => {
  const [isReady, setIsReady] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleReady = useCallback(() => {
    setIsReady(true);
  }, []);

  const handleOpenModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const handleOpenMenu = useCallback(() => {
    setIsMenuOpen(true);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  return (
    <>
      <Loader onReady={handleReady} />
      <main className="relative w-full overflow-x-clip p-2 sm:p-3">
        <Hero
          isReady={isReady}
          onOpenModal={handleOpenModal}
          onOpenMenu={handleOpenMenu}
        />
        <Trust />
        <Programs />
        <Facilities />
        <Stats />
        <Testimonials />
        <Footer onOpenModal={handleOpenModal} />
      </main>

      <ContactModal isOpen={isModalOpen} onClose={handleCloseModal} />
      <FullscreenMenu
        isOpen={isMenuOpen}
        onClose={handleCloseMenu}
        onOpenModal={handleOpenModal}
      />
    </>
  );
};
