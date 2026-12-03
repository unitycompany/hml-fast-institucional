"use client";
import ContextualCta from "@/components/ui/ContextualCta";
import styled from "@emotion/styled";

const Content = styled.div`
    
`

import HeroSection from "./sections/HeroSection";
import Range from "../_components/Range";
import BenefitsSection from "./sections/Benefits";
import ProcessSection from "./sections/Process";

export default function FidelidadeFastPage() {
  return <Content>
    <HeroSection />
    <Range />
    <BenefitsSection />
<ContextualCta kind="loyalty" slot="after-benefits" />
    <ProcessSection />
  </Content>
}
