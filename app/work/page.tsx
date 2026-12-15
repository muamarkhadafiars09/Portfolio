import type { Metadata } from "next";
import LeafPage from "@/src/components/LeafPage";
import SelectedWork from "@/src/components/SelectedWork";
import WorkBinder from "@/src/components/WorkBinder";
import WorkTicker from "@/src/components/WorkTicker";
import { BINDER_PAGES } from "@/src/content/binderPages";

export const metadata: Metadata = {
  title: "Work · Muamar Khadafi Arsyad",
  description:
    "Event publications, educational content, and informational and promotional materials for Karang Taruna, PT Feducation, and other clients.",
};

export default function WorkPage() {
  return (
    <LeafPage
      title="Work"
      current="/work"
      lede="All the work I've done: event publications, educational content, and informational and promotional materials, much of it made for social media."
    >
      <SelectedWork />
      <WorkTicker />
      <WorkBinder pages={BINDER_PAGES} />
    </LeafPage>
  );
}
