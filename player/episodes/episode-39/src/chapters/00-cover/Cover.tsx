import { CoverSlide } from "../../../../../src/shared/presentation-runtime/components/CoverSlide";
import coverJson from "../../data/cover.json";
import type { ChapterStepProps } from "../../../../../src/shared/presentation-runtime/registry/types";

export default function Cover(_props: ChapterStepProps) {
  return <CoverSlide data={coverJson} />;
}
