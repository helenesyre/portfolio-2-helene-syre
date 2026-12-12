import Spline from "@splinetool/react-spline/next";
import { Suspense } from "react";

export default function SplineAnimation() {
  return (
    <div className="-z-10 absolute inset-0 overflow-hidden">
      <Suspense>
        <Spline scene="https://prod.spline.design/HApILMEsEwYgehoV/scene.splinecode" />
      </Suspense>
    </div>
  );
}
