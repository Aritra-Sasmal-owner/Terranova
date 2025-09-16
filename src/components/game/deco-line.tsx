
"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export const DecoLine = React.forwardRef<
  SVGSVGElement,
  React.ComponentProps<"svg">
>(({ className, ...props }, ref) => (
  <svg
    ref={ref}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 12"
    preserveAspectRatio="none"
    className={cn("fill-current", className)}
    {...props}
  >
    <path d="M100,10A21.4,21.4,0,0,1,78.5,8.2a12.6,12.6,0,0,0-10-4.4,12.6,12.6,0,0,0-10,4.4A12.6,12.6,0,0,0,48.5,8.2a12.6,12.6,0,0,0-10-4.4,12.6,12.6,0,0,0-10,4.4A12.6,12.6,0,0,0,18.5,8.2,21.4,21.4,0,0,1,0,10V12H100Z" />
    <path d="M100,2a21.4,21.4,0,0,0-21.5,1.8,12.6,12.6,0,0,1-10,4.4,12.6,12.6,0,0,1-10-4.4A12.6,12.6,0,0,1,48.5,3.8a12.6,12.6,0,0,1-10,4.4,12.6,12.6,0,0,1-10-4.4A12.6,12.6,0,0,1,18.5,3.8,21.4,21.4,0,0,0,0,2V0H100Z" />
  </svg>
))
DecoLine.displayName = "DecoLine"
